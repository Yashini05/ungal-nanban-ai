
FROM node:22-alpine AS frontend-build

WORKDIR /app

ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY

ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

COPY package.json package-lock.json ./
RUN npm install --include=optional

COPY . .

RUN npx vite build --config vite.docker.config.ts

FROM node:22-alpine AS frontend

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0

COPY --from=frontend-build /app/.output ./.output

EXPOSE 10000

CMD ["node", ".output/server/index.mjs"]
