FROM node:24

WORKDIR /usr/src/app

COPY --chown=node:node . .

RUN npm ci --omit=dev

USER node

# npm start arranca en modo producción (NODE_ENV=production)
CMD ["npm", "start"]
