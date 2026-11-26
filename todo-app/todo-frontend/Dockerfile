# Etapa 1: tests y build de producción
FROM node:24 AS build-stage

WORKDIR /usr/src/app

COPY . .

# La URL del backend se fija en el build (Vite la mete en el código).
# Por defecto /api, la ruta del proxy inverso de Nginx (ejercicio 20).
ARG VITE_BACKEND_URL=/api
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

RUN npm ci

# Si un test falla, el build se para (ejercicio 14)
RUN npm test

RUN npm run build

# Etapa 2: solo los archivos estáticos, servidos con Nginx
FROM nginx:1.29

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
