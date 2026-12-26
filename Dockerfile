FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
# ZAHTEV 1: instalirati pakete

COPY . .
# ZAHTEV 1: dokumentovati port aplikacije

# ZAHTEV 1: pokrenuti razvojni server (npm run dev)
