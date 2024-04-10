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

 

 
