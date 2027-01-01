FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
ARG SHOP_VERSION=1.0
ENV SHOP_VERSION=$SHOP_VERSION
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
