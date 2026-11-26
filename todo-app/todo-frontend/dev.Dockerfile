FROM node:24

WORKDIR /usr/src/app

COPY . .

# En desarrollo se usa npm install, para poder añadir dependencias
RUN npm install

# --host hace que el servidor de Vite escuche fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host"]
