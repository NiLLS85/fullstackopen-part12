FROM node:24

WORKDIR /usr/src/app

COPY . .

RUN npm install

# --host hace que el servidor de Vite escuche fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host"]
