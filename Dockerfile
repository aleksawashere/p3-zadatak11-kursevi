FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
# ZAHTEV 1: instalirati pakete
RUN npm install
COPY . .
# ZAHTEV 1: dokumentovati port aplikacije
EXPOSE 3000
# ZAHTEV 1: pokrenuti razvojni server (npm run dev)
CMD ["npm", "run", "dev"]
