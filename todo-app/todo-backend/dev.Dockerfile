FROM node:24

WORKDIR /usr/src/app

COPY . .

# En desarrollo se instalan todas las dependencias, también nodemon
RUN npm install

ENV DEBUG=todo-express-backend:*

# nodemon reinicia el servidor cuando cambia el código montado con el volumen
CMD ["npm", "run", "dev"]
