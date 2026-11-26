# Full Stack Open, parte 12: contenedores

Ejercicios de la parte 12 (contenedores con Docker y Docker Compose) del curso [Full Stack Open](https://fullstackopen.com/) de la Universidad de Helsinki, que ahora se hace en [MOOC.fi](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers).

El repositorio parte de la plantilla del curso, [fullstack-hy2020/fs-containers](https://github.com/fullstack-hy2020/fs-containers), y mantiene su estructura:

| Carpeta | Contenido |
|---|---|
| `answers` | Respuestas de los ejercicios que no son de código: sesiones de terminal copiadas en `exerciseN.txt` |
| `todo-app` | La aplicación de tareas (backend en Express con MongoDB y Redis, frontend en React) y su configuración de Docker |
| `todo-tests` | Pruebas end-to-end de la aplicación con Playwright |
| `my-app` | Mi propia aplicación (la agenda telefónica del curso) en contenedores, ejercicios 22 y 23 |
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

Para arrancar el backend en desarrollo sin contenedor (como en este capítulo):

```bash
docker compose -f docker-compose.dev.yml up -d mongo redis
REDIS_URL=redis://localhost:3457 MONGO_URL=mongodb://the_username:the_password@localhost:3456/the_database npm run dev
```

## Capítulo 4: orquestación de contenedores

Frontend (`todo-app/todo-frontend`):

- Ejercicio 13: `Dockerfile` en dos etapas. La primera construye la app con Node y la segunda sirve la carpeta `dist` con Nginx. La URL del backend se fija en el build con `VITE_BACKEND_URL` (por defecto `/api`; para el ejercicio 13 se construyó con `--build-arg VITE_BACKEND_URL=http://localhost:3000`, con el backend fuera de Docker).
- Ejercicio 14: componente `Todo` sacado de `List.jsx`, con tests en `Todo.test.jsx` (Vitest y Testing Library). El `Dockerfile` ejecuta `npm test` antes del build, así que si un test falla no se crea la imagen.
- Ejercicio 15: `dev.Dockerfile` y `docker-compose.dev.yml` con el código montado como volumen: al guardar un cambio se ve al recargar en `http://localhost:5173`.

Backend (`todo-app/todo-backend`):

- Ejercicio 16: `dev.Dockerfile` con nodemon y el servicio `server` en `docker-compose.dev.yml`, con el código montado como volumen. Se conecta a MongoDB y Redis por el nombre del servicio (`mongo` y `redis`).

Toda la aplicación (`todo-app`):

- Ejercicios 17 a 19: `docker-compose.dev.yml` y `nginx.dev.conf`. Nginx es el único servicio con puerto publicado (8080): `/` va al servidor de Vite y `/api/` al backend. El frontend llama a `/api`, así que todo pasa por Nginx y `http://localhost:3000/todos` ya no responde. Vite necesita `allowedHosts: ['app', 'localhost']`, porque dentro de la red de Docker se llama `app`.
- Ejercicio 20: `docker-compose.yml` y `nginx.conf` de producción, con las imágenes `todo-front` y `todo-backend`, MongoDB y Redis con volúmenes propios. La app se abre en `http://localhost:8080`.
- Ejercicio 21: el workflow `.github/workflows/e2e-tests.yml` se ejecuta en cada push a `main`: construye las imágenes, levanta la app con Docker Compose y pasa las pruebas de `todo-tests` con Playwright.

```bash
cd todo-app
docker compose -f docker-compose.dev.yml up    # desarrollo
docker compose up                              # producción
```

## Mi aplicación en contenedores (ejercicios 22 y 23)

La carpeta [`my-app`](my-app) tiene la agenda telefónica que hice en las partes 2 y 3 del curso (backend en Express con MongoDB y frontend en React con Vite), preparada para Docker:

- `docker-compose.dev.yml` y `nginx.dev.conf`: desarrollo, con el código montado como volumen, recarga en caliente en el frontend y `node --watch` en el backend (ejercicio 22).
- `docker-compose.yml` y `nginx.conf`: producción, con el frontend construido y servido con Nginx y el backend en modo producción (ejercicio 23). El build del frontend pasa sus tests.

En los dos casos se usa un MongoDB local en contenedor, así que no hace falta ninguna cadena de conexión. La app se abre en `http://localhost:8080`.

Repositorio original de la aplicación, con su pipeline de CI/CD de la parte 11: https://github.com/NiLLS85/fullstackopen-part11-phonebook

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente ejecutó los comandos, escribió la configuración y lo comprobó con Docker y con GitHub Actions.
