---
title: Operación Fuego de Quasar
description: Dos microservicios en Java y Spring Boot que localizan una nave a la deriva y reconstruyen su mensaje de auxilio a partir de señales incompletas.
topic: Backend
repo: https://github.com/CarlosRamosM/operation-quasar-fire
tags: [java, spring-boot, microservicios, jwt, docker]
---

Este proyecto es mi solución a un reto técnico con ambientación de Star Wars. Han Solo, recién nombrado General de la Alianza Rebelde, detecta el llamado de auxilio de una nave imperial atrapada en un campo de asteroides. Yo soy el jefe de comunicaciones y tengo que averiguar dónde está la nave y qué dice su mensaje. El reto pedía Java con Spring, una API REST publicada en la nube y buenas prácticas de producción. Aquí cuento cómo lo resolví.

## El problema

Hay tres satélites en servicio: Kenobi en `[-500, -200]`, Skywalker en `[100, -100]` y Sato en `[500, 100]`. Cada uno sabe a qué distancia está la nave, pero no dónde está. Y cada uno recibe el mensaje a pedazos, porque los asteroides se comen algunas palabras y además cada satélite empieza a escuchar en un momento distinto.

El reto tiene tres niveles. En el primero se escriben las dos funciones centrales: una calcula la posición y otra reconstruye el mensaje. En el segundo se expone un servicio `POST /topsecret` que recibe los datos de los tres satélites juntos. En el tercero los datos llegan de uno en uno a `/topsecret_split`, y el `GET` responde cuando ya hay información suficiente.

## Arquitectura

Son dos servicios independientes, cada uno con su propia base de datos H2 en memoria.

```mermaid
flowchart LR
    C(["Cliente"])
    AS["authorization-server :9080"]
    MS["message-service :8080"]
    C -->|"login"| AS
    AS -->|"JWT"| C
    C -->|"JWT en cada llamada"| MS
    AS --- UDB[("H2 usuarios")]
    MS --- SDB[("H2 señales")]
```

El `authorization-server` comprueba usuario y contraseña (guardada con BCrypt) y emite un JWT. El `message-service` valida ese token por su cuenta, con el secreto compartido, así que sigue funcionando aunque el otro servicio esté detenido. Ambos siguen una arquitectura en capas sencilla: controlador, servicio y acceso a datos.

## Cómo se calcula la posición

Cada satélite dibuja un círculo con su posición como centro y la distancia reportada como radio. La nave está donde se cruzan los tres círculos. Si a la ecuación de Kenobi le resto la de los otros dos satélites, los términos cuadrados desaparecen y queda un sistema lineal de dos ecuaciones con dos incógnitas, que se resuelve directamente y sin aproximaciones.

```text
2(x1 - x2)x + 2(y1 - y2)y = d2^2 - d1^2 - x2^2 + x1^2 - y2^2 + y1^2
2(x1 - x3)x + 2(y1 - y3)y = d3^2 - d1^2 - x3^2 + x1^2 - y3^2 + y1^2
```

Antes de dar el resultado compruebo que el punto quede a la distancia reportada de los tres satélites, con un margen de 1.0 unidades. Si no se cumple, la posición se considera no determinable. Lo mismo pasa con distancias negativas o con satélites alineados.

## Cómo se reconstruye el mensaje

El arreglo más corto marca el largo real del mensaje. Lo que sobra al inicio de los otros dos es el desfase y tiene que venir vacío. Después, en cada posición debe haber exactamente una palabra entre los tres satélites.

```text
Kenobi:    ["", "este", "es", "un", "mensaje"]
Skywalker: [    "este", "",   "un", "mensaje"]
Sato:      ["", "",     "es", "",   "mensaje"]

Mensaje:       "este   es    un    mensaje"
```

Si falta una palabra en alguna posición, o dos satélites oyen palabras distintas en el mismo lugar, el mensaje no se puede determinar y no intento adivinarlo. También admite palabras repetidas, como en "el que el".

## Dos peticiones, un mismo motor

Los niveles 2 y 3 comparten el mismo servicio de decodificación. La diferencia es de dónde salen los datos: en `/topsecret` vienen en la petición, y en `/topsecret_split` se van guardando por satélite hasta que están los tres.

```mermaid
sequenceDiagram
    participant C as Cliente
    participant T as message-service
    participant DB as Base de datos
    C->>T: POST /topsecret_split/kenobi
    T->>DB: Guardar o reemplazar señal
    T-->>C: 204
    C->>T: POST /topsecret_split/skywalker
    T-->>C: 204
    C->>T: GET /topsecret_split
    T->>DB: Leer señales
    alt Faltan satélites o no se puede resolver
        T-->>C: 404, información insuficiente
    else Están los tres
        T-->>C: 200, posición y mensaje
    end
```

Enviar de nuevo el mismo satélite reemplaza lo anterior. Un nombre desconocido o un cuerpo incompleto devuelve `400` y no modifica nada.

## Decisiones que vale la pena contar

### Cuando el ejemplo del reto no cuadra

El payload de ejemplo del nivel 2 trae las distancias `100.0`, `115.5` y `142.7`. Con ellas los tres círculos no tienen ningún punto en común, así que la posición no se puede determinar y mi servicio responde `404`. Las distancias que sí producen la respuesta de ejemplo `(-100, 75.5)` son `485.7`, `266.08` y `600.5`. Dejé esa contradicción documentada en el repositorio y usé las distancias correctas en las pruebas, en lugar de relajar la validación para que el ejemplo original pasara.

### Una solución cerrada en vez de una librería

Para tres satélites en un plano, un sistema de 2x2 resuelto con la regla de Cramer es exacto, corto y fácil de probar. Una librería de mínimos cuadrados habría tenido sentido con ruido en las mediciones o con más satélites, pero aquí solo añadiría una dependencia.

### Seguridad aunque el reto no la pidiera

El reto decía que imaginara una aplicación productiva, así que protegí la API con JWT firmado con HS256. El servicio rechaza tokens ausentes, vencidos, mal formados, firmados con otro secreto o con otro algoritmo. En el servicio de login, si el usuario no existe igual se compara la contraseña contra un hash ficticio, para que el tiempo de respuesta no revele qué usuarios hay. Fuera del perfil de desarrollo, el secreto es obligatorio y debe tener al menos 32 caracteres, o la aplicación no arranca.

### Errores en un solo lugar

Los controladores no tienen `try/catch`. Un manejador global convierte las excepciones de dominio en respuestas con el formato estándar `application/problem+json` (RFC 9457). Las validaciones devuelven todos los campos inválidos juntos.

## Pruebas

Hay pruebas unitarias para el cálculo de posición y la reconstrucción del mensaje, con casos como satélites alineados, distancias sin intersección, palabras en conflicto o palabras dentro del desfase. Las pruebas de integración levantan la aplicación completa contra H2 y recorren los tres niveles, además de todos los escenarios de acceso con token. Los tokens de prueba se firman dentro de la propia suite, por lo que no necesitan el servicio de login. Aparte hay una colección de punta a punta para Postman y Bruno, con 16 peticiones y 20 aserciones, que se ejecuta contra los servicios levantados.

## Stack

| Categoría | Tecnología |
|---|---|
| Lenguaje y framework | Java 17, Spring Boot 4 sobre Jetty |
| Seguridad | Spring Security, OAuth2 Resource Server, JWT, BCrypt |
| Persistencia | Spring Data JPA, H2 en memoria, Flyway |
| Errores y validación | Jakarta Bean Validation, `ProblemDetail` |
| Pruebas | JUnit 5, Mockito, AssertJ, MockMvc |
| Contenedores | Docker con build multietapa y usuario sin privilegios |

## Probarlo

Con Java 17 instalado, cada servicio se levanta desde su carpeta, sin instalar Maven porque el repositorio incluye el wrapper:

```bash
(cd authorization-server && ./mvnw spring-boot:run)
(cd message-service && ./mvnw spring-boot:run)
```

Con un token en la mano, esta petición devuelve la posición y el mensaje:

```bash
curl -s -X POST localhost:8080/topsecret "${H[@]}" -d '{"satellites":[
  {"name":"kenobi","distance":485.7,"message":["este","","","mensaje",""]},
  {"name":"skywalker","distance":266.08,"message":["","es","","","secreto"]},
  {"name":"sato","distance":600.5,"message":["este","","un","",""]}]}'
```

La respuesta es `{"position":{"x":-99.99,"y":75.48},"message":"este es un mensaje secreto"}`. Las coordenadas no se redondean y por eso se alejan unas centésimas de `(-100, 75.5)`: las distancias del ejemplo tienen solo dos decimales. El README del repositorio explica cómo obtener el token y trae los ejemplos de los tres niveles.

## Lo que haría con más tiempo

Lo registrado en `/topsecret_split` es compartido por todos los usuarios y se pierde al reiniciar, porque vive en H2. En un entorno real lo guardaría en PostgreSQL, con las mismas migraciones de Flyway, y lo separaría por cliente. También firmaría los tokens con una clave asimétrica, para que el `message-service` no tenga que conocer el secreto de firma. Y como el reto pedía publicar la API en la nube, el siguiente paso natural sería un despliegue con la imagen Docker que ya existe.
