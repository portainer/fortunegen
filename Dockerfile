FROM node:24-alpine

WORKDIR /app

COPY package.json ./
COPY server.js fortunes.js ./
COPY public ./public

ENV PORT=3000
EXPOSE 3000

USER node
CMD ["node", "server.js"]
