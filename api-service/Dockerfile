FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
# uploads dir for multer
RUN mkdir -p /app/uploads
EXPOSE 3001
# Use direct node for faster startup
CMD ["node", "dist/main.js"]
