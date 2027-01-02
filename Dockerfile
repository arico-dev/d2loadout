FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8787 D2_CACHE_DIR=/data
VOLUME ["/data"]

COPY package.json ./
COPY index.html app.html faq.html privacidad.html terminos.html styles.css server.mjs favicon.ico robots.txt ./
COPY js ./js
COPY en ./en
COPY scripts ./scripts
COPY assets ./assets
COPY api ./api
COPY supabase ./supabase
RUN mkdir -p dist && chown -R node:node dist

USER node
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1:8787/healthz || exit 1
CMD ["node", "server.mjs"]
