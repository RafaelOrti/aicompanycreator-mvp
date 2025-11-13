FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4800

CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--port", "4800", "--disable-host-check"]



