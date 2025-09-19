FROM node:20-alpine AS builder

WORKDIR /backend

# Install ffmpeg
RUN apk add --no-cache ffmpeg

COPY package*.json ./

RUN npm install

COPY . .


CMD ["npm", "run", "start"]
