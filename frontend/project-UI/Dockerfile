FROM node:latest as build

WORKDIR /app

COPY package*.json ./

RUN npm ci

RUN npm install -g @angular/cli

COPY . .

RUN npm run build --configuration=production

FROM nginx:latest

COPY --from=build /app/dist/project-ui/browser /usr/share/nginx/html/

COPY ./nginx.conf /etc/nginx/conf.d/default.conf


EXPOSE 80
