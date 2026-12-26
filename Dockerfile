FROM node:22-alpine
WORKDIR /app
COPY . .
RUN mkdir -p data uploads && chown -R node:node data uploads
USER node
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
VOLUME ["/app/data", "/app/uploads"]
CMD ["npm", "start"]
