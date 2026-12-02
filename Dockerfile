FROM node:24-alpine

WORKDIR /app
RUN corepack enable && corepack prepare pnpm@12.6.0 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
ARG BACKEND_URL=http://backend:5000
ARG API_BASE_URL=http://backend:5000/api/v1
ENV BACKEND_URL=${BACKEND_URL}
ENV API_BASE_URL=${API_BASE_URL}
RUN pnpm build

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
EXPOSE 3000

CMD ["pnpm", "exec", "next", "start", "-p", "3000", "-H", "0.0.0.0"]
