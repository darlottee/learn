# ZHI 中 — сайт + сервер аккаунтов в одном контейнере.
# docker build -t zhi . && docker run -p 8080:8080 -v zhi-data:/data zhi
FROM node:20-alpine
WORKDIR /app
COPY . .
ENV PORT=8080 ZHI_DATA=/data
VOLUME /data
EXPOSE 8080
USER node
CMD ["node", "server/server.js"]
