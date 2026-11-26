# Etapa 1: tests y build de producción
FROM node:24 AS build-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

# Si un test falla, no se construye la imagen
RUN npm test

RUN npm run build

# Etapa 2: solo los archivos estáticos, servidos con Nginx
FROM nginx:1.29

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
