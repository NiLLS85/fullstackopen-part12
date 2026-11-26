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

- `answers/exercise1.txt`: salida de `curl http://helsinki.fi`. Como la red donde trabajaba bloquea ese dominio, el comando se ejecutó en un runner de GitHub Actions con un workflow temporal en la rama `ejercicio-1-curl`.
- `answers/exercise2.txt`: contenedor de Ubuntu con `docker container run -it ubuntu bash`, creación de `/usr/src/app/index.js` y salida.
- `answers/exercise3.txt`: el mismo contenedor, con Nano instalado y `console.log('Hello World')` escrito en el fichero.
- `answers/exercise4.txt`: Node instalado dentro del contenedor y `node /usr/src/app/index.js` mostrando `Hello World`.

Las sesiones se grabaron con `script` y se limpiaron de códigos de control del terminal para que se lean bien.

## Capítulo 3: construir y configurar entornos

Todo en `todo-app/todo-backend`:

- Ejercicio 5: `Dockerfile` (imagen `node:24`, `npm ci --omit=dev`, usuario `node`) y `.dockerignore`. `docker build -t todo-backend .` y `docker run -p 3000:3000 todo-backend`: el contador de visitas sube en `http://localhost:3000`.
- Ejercicio 6: `docker-compose.yml` que construye y arranca la misma imagen.
- Ejercicio 7: `docker-compose.dev.yml` con MongoDB (puerto 3456 y `mongo-init.js` montado) y las rutas `GET /todos/:id` y `PUT /todos/:id` hechas (y `DELETE` corregido con `deleteOne()`, porque `delete()` ya no existe en Mongoose).
- Ejercicio 8: `answers/exercise8.txt`, tarea nueva añadida con `mongosh` y comprobada desde la API.
- Ejercicio 9: Redis en `docker-compose.dev.yml` (puerto 3457); el backend se arranca con `REDIS_URL=redis://localhost:3457`.
- Ejercicio 10: contador de tareas creadas en Redis y `GET /statistics` con `{ "added_todos": N }`.
- Ejercicio 11: `answers/exercise11.txt`, sesión con `redis-cli` (`KEYS *`, `GET`, `SET added_todos 9001`, `DEL`).
- Ejercicio 12: Redis con `--appendonly yes` y el volumen `./redis_data:/data`. Sin el volumen el contador volvía a 0 tras `down` y `up`; con él se mantiene.

Para arrancar el backend en desarrollo:

```bash
docker compose -f docker-compose.dev.yml up -d
REDIS_URL=redis://localhost:3457 MONGO_URL=mongodb://the_username:the_password@localhost:3456/the_database npm run dev
```

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente ejecutó los comandos, escribió la configuración y lo comprobó con Docker y con GitHub Actions.
