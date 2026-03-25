FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install -g nodemon
COPY . .
EXPOSE 8080
CMD ["npm", "run","start"]
