FROM node:24

WORKDIR /usr/src/app

COPY . .

RUN npm install

# node --watch reinicia el servidor cuando cambia el código montado con el volumen
CMD ["npm", "run", "dev"]
