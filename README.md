# Noname 

## Kratak opis 
Noname je veb aplikacija za tradicionalno i agilno upravljanje softverskim projektima. 

## Potrebni paketi i programi 

* .NET 8 

* node `v20.11.1` 

* Angular CLI `17.2.2` 

* MySQL poslednja verzija u trenutku pisanja 


## Uputstvo za build-ovanje 

Komande je potrebno izvršiti u folderu projekta. 


### Instalacija 

1. Instaliranje [git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git)-a 

2. Preuzimanje projekta. Može se izvršiti preko komande linije na sledeći način:   

    `git clone http://gitlab.pmf.kg.ac.rs/si2024/sixpulse.git ` 

3. Instaliranje [nodejs](https://nodejs.org/dist/v20.11.1/node-v20.11.1-x64.msi)-a 

4. Instaliranje Angular-a:   

    `npm install -g @angular/cli` 

5. Instaliranje paketa za frontend:   

    ```bash
    cd frontend 
    cd project-UI 
    npm install  
    ``` 

6. Instaliranje [Docker](https://www.docker.com/products/docker-desktop/)-a   

Sadržaj `docker-compose.yml` fajla:
```ruby
version: '3'
volumes:
  data:
services:
  db:
    container_name: projectDB
    image: mysql
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: projectDB
      MYSQL_USER: admin
      MYSQL_PASSWORD: admin
    volumes:
      - data:/var/lib/mysql
    ports:
      - "3306:3306"
```
Potrebno je izvršiti komandu `docker compose up` u okviru foldera gde se nalazi `docker-compose.yml` fajl. 
 

### Pokretanje 

Nakon instalacije svih potrebnih programa i paketa projekat se može pokrenuti. 


#### Pokretnje frontend-a 
 ``` bash
cd frontend 
cd project-UI 
ng serve --open 
 ``` 

#### Pokretanje backend-a 

Pre pokretanja backend-a potrebno je da baza bude dostupna. 

``` bash
cd backend 
cd project_api 
cd project_api 
dotnet run 
``` 

Pri prvom pokretanju potrebno je izvršiti migraciju baze. 

``` bash
cd backend 
cd project_api 
cd project_api 
dotnet ef database update 
dotnet run seeddata 
``` 

## Upustvo za deploy frontenda-a na pmf server

### Povezivanje na server preko terminala

Password koji se trenutno koristi je 123456, komanda za povezivanje je:

`ssh six_pulse@softeng.pmf.kg.ac.rs`

### Prenos fajlova

U primeru se koristi scp, ali se upload može uraditi i na druge načine. Komanda za upload u folder našeg tima:

`scp nazivFajla.ekstenzija six_pulse@softeng.pmf.kg.ac.rs:/home/six_pulse/`

### Docker

#### Kreiranje docker image za frontend

Docker image za bazu se kreira uz pomoć Dockerfile
```
FROM node:latest as build

WORKDIR /app

COPY package*.json ./

RUN npm ci

RUN npm install -g @angular/cli

COPY . .

RUN npm run build --configuration=production

FROM nginx:latest

COPY ./nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist/project-ui/browser /usr/share/nginx/html/

EXPOSE 80
```
Docker image za frontend se kreira komandom :
`docker build -t sixpulse-frontend-i .`

#### Kreiranje docker containera za frontend

Docker container za frontend se kreira komandom:

`docker run -d -p 10193:80 --name sixpulse-frontend-c sixpulse-frontend-i`

#### Docker network

frontend container treba da komunicira sa containerom koji sadrži bazu i backend, da se to obezbedi potrebno je izvršiti par komandi:

1. kreiranje docker network-a

`docker network create sixpulse`

1. povezivanje (u komandi ispod sixpulse je naziv docker network-a, a sixpulse-backend-c je naziv backend container-a)

`docker network connect sixpulse sixpulse-frontend-c`

1. potrebno je pronaći gateway docker network-a komandom

`docker inspect sixpulse`

#### Test
`http://softeng.pmf.kg.ac.rs:10193`

#### Debug
pristup logovima containera

`docker logs sixpulse-backend-c`

 
## Upustvo za deploy backend-a i baze na pmf server

### Povezivanje na server preko terminala
Password koji se trenutno koristi je 123456, komanda za povezivanje je:

`ssh six_pulse@softeng.pmf.kg.ac.rs`

### Prenos fajlova

U primeru se koristi scp, ali se upload može uraditi i na druge načine.
Komanda za upload u folder našeg tima:

`scp nazivFajla.ekstenzija six_pulse@softeng.pmf.kg.ac.rs:/home/six_pulse/`

### Docker

#### Docker image za bazu
Docker image za bazu se kreira uz pomoć Dockerfile
```
FROM mysql

ENV MYSQL_DATABASE projectDB
ENV MYSQL_USER admin
ENV MYSQL_PASSWORD admin
ENV MYSQL_ROOT_PASSWORD root

EXPOSE 3306
```

U folderu gde se nalazi Dockerfile za bazu može se kreirati docker image komandom:

`docker build -t sixpulse-db-i .`

Docker container se kreira komandom:

`docker run -d -p 10192:3306 --name sixpulse-db-c sixpulse-db-i`

U ovom slučaju port 10192 je mapiran na port 3306 (baza)


#### Kreiranje docker image za backend
Docker image za backend se kreira pomoću Dockerfile fajla koji treba da se nalazi u folderu dotnet projekta.

Dockerfile:

```
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build-env
WORKDIR /app
COPY . ./
RUN dotnet publish -c Release -o out

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build-env /app/out .
EXPOSE 8080
ENTRYPOINT ["dotnet", "project_api.dll"]

```

docker image se kreira komandom:

`docker build -t sixpulse-backend-i .`

#### Kreiranje docker container-a za backend

Kada se docker image za backend uspešno kreira, može se napraviti docker container komandom

`docker run -d -p 10191:8080 --name sixpulse-backend-c sixpulse-backend-i`

U ovom slučaju port 10191 se mapira na port 8080 (backend api port).


#### Docker network

Backend container treba da komunicira sa containerom koji sadrži bazu, da se to obezbedi potrebno je izvršiti par komandi:

1. Kreiranje docker network-a

`docker network create sixpulse`

2. Povezivanje  (u komandi ispod sixpulse je naziv docker network-a, a sixpulse-backend-c je naziv backend container-a)

`docker network connect sixpulse sixpulse-backend-c`

`docker network connect sixpulse sixpulse-db-c`

3. Potrebno je pronaći gateway docker network-a komandom

`docker inspect sixpulse`

### Migracije i seeddata
Migracija se moze izvršiti tako što se appsettings.json izmeni sa podacima za bazu na serveru

`"projectDB": "Server=softeng.pmf.kg.ac.rs;Database=projectDB;User=admin;Password=admin;port=10192;allowPublicKeyRetrieval=true"`

komandom `update-database`  u nuGet console 

Seeding komandom `dotnet run seeddata`  


#### Provera
Ako je sve uspešno onda je moguće testirati neki od endpoint-a na putanji
`http://softeng.pmf.kg.ac.rs:10191/api/.......`


#### debug
pristup logovima containera

`docker logs sixpulse-backend-c`

# Kredencijali

### Project manager
* username: _jane.smith_
* password: _password2_

### Basic user
* username: _mike.johnson_
* password: _password3_

### Administrator
* username: _john.doe_
* password: _password1_

