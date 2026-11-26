# Full Stack Open, parte 12: contenedores

Ejercicios de la parte 12 (contenedores con Docker y Docker Compose) del curso [Full Stack Open](https://fullstackopen.com/) de la Universidad de Helsinki, que ahora se hace en [MOOC.fi](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers).

El repositorio parte de la plantilla del curso, [fullstack-hy2020/fs-containers](https://github.com/fullstack-hy2020/fs-containers), y mantiene su estructura:

| Carpeta | Contenido |
|---|---|
| `answers` | Respuestas de los ejercicios que no son de código: sesiones de terminal copiadas en `exerciseN.txt` |
| `todo-app` | La aplicación de tareas (backend en Express con MongoDB y Redis, frontend en React) y su configuración de Docker |
| `todo-tests` | Pruebas end-to-end de la aplicación con Playwright |
| `.github` | Workflow de GitHub Actions que levanta la aplicación con Docker Compose y pasa las pruebas |

## Capítulo 2: introducción a los contenedores

- `answers/exercise1.txt`: salida de `curl http://helsinki.fi`. Como la red donde trabajaba bloquea ese dominio, el comando se ejecutó en un runner de GitHub Actions con un workflow temporal en una rama aparte.
- `answers/exercise2.txt`: contenedor de Ubuntu con `docker container run -it ubuntu bash`, creación de `/usr/src/app/index.js` y salida.
- `answers/exercise3.txt`: el mismo contenedor, con Nano instalado y `console.log('Hello World')` escrito en el fichero.
- `answers/exercise4.txt`: Node instalado dentro del contenedor y `node /usr/src/app/index.js` mostrando `Hello World`.

Las sesiones se grabaron con `script` y se limpiaron de códigos de control del terminal para que se lean bien.

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente ejecutó los comandos, escribió la configuración y lo comprobó con Docker y con GitHub Actions.
