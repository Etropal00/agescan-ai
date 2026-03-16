FROM node:20-slim

WORKDIR /app

COPY package.json ./
RUN npm install --production

COPY index.html styles.css app.js server.js ./

EXPOSE 8000

ENV PORT=8000
CMD ["node", "server.js"]
