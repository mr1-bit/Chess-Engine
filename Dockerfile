FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY index.js db_conn.js routes.js ./

EXPOSE 3001

CMD ["npm", "start"]
