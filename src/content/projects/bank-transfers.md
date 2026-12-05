---
title: Transferencias bancarias entre cuentas
description: Dos microservicios en Java y Spring Boot que mueven dinero entre cuentas de ahorro sin dejar saldos negativos, ni siquiera con peticiones simultáneas.
topic: Backend
repo: https://github.com/CarlosRamosM/bank-transfers
tags: [java, spring-boot, microservicios, jwt, docker]
---

Este proyecto es mi solución a un reto técnico: construir una aplicación que transfiera fondos entre dos cuentas de ahorro aplicando reglas de negocio concretas. El reto pedía Java con Spring, una arquitectura de microservicios y un documento con las decisiones de diseño. Aquí cuento lo que construí y por qué lo hice así.

## Qué hace

Un cliente inicia sesión, recibe un token y con él consulta saldos o pide transferencias. Cada transferencia sigue estas reglas:

- Una cuenta de origen solo puede hacer 3 transferencias al día. Si intenta una cuarta, la respuesta es `limit_exceeded`.
- Las cuentas nunca quedan en negativo. Si el saldo no alcanza para cubrir el monto más la comisión, la respuesta es `insufficient-funds`.
- Se cobra una comisión de 0.5% si el monto es mayor a 100 USD, y de 0.2% en cualquier otro caso.
- Por ahora solo se acepta el dólar, pero la lista de monedas vive en la configuración, así que agregar otra no pide tocar el código.
- Cada transferencia exitosa devuelve además el tipo de cambio de USD a CAD, que se consulta a la API pública de Frankfurter.

## Arquitectura

Son dos servicios independientes, cada uno con su propia base de datos H2 en memoria.

```mermaid
flowchart LR
    C(["Cliente"])
    AS["authorization-server :8080"]
    TS["transfer-service :8081"]
    FX["api.frankfurter.dev"]
    C -->|"login"| AS
    AS -->|"JWT"| C
    C -->|"JWT en cada llamada"| TS
    AS --- UDB[("H2 usuarios")]
    TS --- TDB[("H2 cuentas y transacciones")]
    TS -->|"USD a CAD"| FX
```

El `authorization-server` verifica usuario y contraseña (guardada con BCrypt) y emite un JWT firmado. El `transfer-service` valida ese token por su cuenta, con el secreto compartido y el emisor esperado, así que nunca necesita llamar al otro servicio. Cada uno se puede desplegar y escalar por separado.

Las cuentas y las transferencias viven juntas en el `transfer-service`. Una transferencia modifica dos saldos a la vez y tiene que ser atómica. Separarlas en dos procesos me habría obligado a coordinar una transacción distribuida, con mucha complejidad y ningún beneficio para este alcance. Sí quedaron separadas a nivel de controlador y servicio, de modo que sacarlas después sería sencillo.

## Cómo se procesa una transferencia

Todo ocurre dentro de una sola transacción. El orden importa: la API externa solo se consulta cuando todas las reglas ya se cumplieron, y ninguna cuenta se modifica si algo falla.

```mermaid
sequenceDiagram
    participant C as Cliente
    participant T as transfer-service
    participant DB as Base de datos
    participant F as Frankfurter
    C->>T: POST /api/v1/transfers
    T->>DB: Bloquear ambas cuentas
    T->>DB: Contar transferencias del dia
    alt Limite alcanzado
        T-->>C: limit_exceeded
    else Saldo insuficiente
        T-->>C: insufficient-funds
    else Reglas cumplidas
        T->>F: Tipo de cambio USD a CAD
        T->>DB: Actualizar saldos y registrar
        T-->>C: OK, comision y tipo de cambio
    end
```

Si Frankfurter no responde, la transferencia completa se revierte y el cliente recibe un 502. Prefiero eso a dejar dinero movido sin poder devolver la respuesta completa.

## Decisiones que vale la pena contar

### Concurrencia

Si dos transferencias salen a la vez de la misma cuenta, ambas podrían leer el mismo saldo y pasar la validación de fondos. Para evitarlo, las dos cuentas se leen con bloqueo pesimista (`SELECT ... FOR UPDATE`) y el bloqueo dura hasta el final de la transacción.

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
Optional<Account> findForUpdateByNumber(String number);
```

Las cuentas se bloquean siempre en orden de número de cuenta, sin importar cuál es origen y cuál destino. Así, una transferencia de A a B y otra de B a A al mismo tiempo no se quedan esperando una a la otra. Elegí bloqueo pesimista y no versionado optimista porque la disputa se concentra en pocas filas muy usadas, y el enfoque optimista habría obligado al cliente a reintentar ante cada conflicto.

Hay una prueba de integración que lanza dos transferencias simultáneas, con saldo para cubrir solo una, y comprueba que exactamente una tenga éxito.

### Dinero y decimales

Todos los montos son `BigDecimal` de principio a fin, y la comisión se redondea a dos decimales. La validación rechaza montos con más de dos decimales, de modo que nunca se redondea algo que el cliente envió.

### Errores en un solo lugar

Las reglas de negocio lanzan una excepción de dominio y un manejador global la convierte en la respuesta que pide el reto. Los controladores no tienen ningún `try/catch`. Los errores de validación usan el mismo formato y devuelven todos los campos inválidos juntos, con códigos estables que un cliente puede traducir.

### Cuando la especificación no cuadra

El enunciado traía un ejemplo con `tax_collected: 50.00` para una transferencia de 5000 USD. Con la regla escrita, el 0.5% de 5000 es 25.00, así que apliqué la regla y dejé la contradicción documentada. Lo mismo hice con el campo `CAD`: lo traté como el tipo de cambio USD a CAD del día. Todos esos supuestos están en el documento de diseño del repositorio.

## Seguridad y pruebas

El token JWT usa HS256, dura una hora y se valida en cada petición, incluyendo firma, expiración y emisor. Las sesiones no guardan estado y las contraseñas se almacenan con BCrypt. Ante un login fallido, la respuesta es la misma tanto si el usuario no existe como si la contraseña es incorrecta, para no revelar qué usuarios hay.

Las pruebas cubren reglas de negocio aisladas, el flujo HTTP completo contra H2, tokens ausentes, vencidos o mal firmados, y los ejemplos exactos del reto. Frankfurter se simula, así que la suite corre sin red. También hay una colección de punta a punta para Postman y Bruno que se ejecuta contra los servicios levantados.

## Stack

| Categoría | Tecnología |
|---|---|
| Lenguaje y framework | Java 17, Spring Boot 4 |
| Seguridad | Spring Security, OAuth2 Resource Server, JWT, BCrypt |
| Persistencia | Spring Data JPA, H2 en memoria, Flyway |
| Integración | `RestClient` con `@HttpExchange` |
| Pruebas | JUnit 5, Mockito, AssertJ, MockMvc |
| Contenedores | Docker y Docker Compose |

## Probarlo

Con Docker basta un comando desde la raíz del repositorio:

```bash
docker compose up --build
```

La base de datos arranca con cuentas que reproducen cada ejemplo del reto. Por ejemplo, la cuenta `12345600` tiene 70000.00 de saldo, la `12345601` tiene 500.00 y sirve para ver `insufficient-funds`, y la `12345603` ya hizo tres transferencias hoy y devuelve `limit_exceeded`. Los pasos con `curl` están en el README del repositorio.

## Lo que haría con más tiempo

H2 pierde los datos al reiniciar. En un entorno real usaría PostgreSQL con las mismas migraciones de Flyway, y el bloqueo pesimista funcionaría igual. Un reintento del cliente hoy ejecuta otra transferencia, así que añadiría una cabecera `Idempotency-Key`. El tipo de cambio cambia una vez al día, por lo que convendría guardarlo en caché en lugar de consultarlo con las cuentas bloqueadas. Y en producción firmaría los tokens con una clave asimétrica, para que el `transfer-service` no tenga que conocer el secreto de firma.
