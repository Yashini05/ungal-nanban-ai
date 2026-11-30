
FROM node:22-alpine AS frontend-build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --include=optional

COPY . .

RUN npx vite build --config vite.docker.config.ts

FROM node:22-alpine AS frontend

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY --from=frontend-build /app/.output ./.output

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
