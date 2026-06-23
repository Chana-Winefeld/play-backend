FROM node:18-alpine

RUN apk add --no-cache openssl

WORKDIR /app

ENV NODE_TLS_REJECT_UNAUTHORIZED=0

COPY package*.json ./
RUN npm install

COPY prisma ./prisma/
RUN ./node_modules/.bin/prisma generate

COPY src ./src/

CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && node src/main.js"]