# Libros

CRUD BACKEND-FRONTEND API .NET 10 por capas + front Angular Material.

"En base al ejercicio desarrollado en clase, usted debe crear los procedimientos necesarios para crear y seleccionar datos mediante Angular. Elija una entidad, cree el código necesario para llenar una tabla e insertar registros."

## Arrancar

**Desarrollo**

    docker compose up -d db              # DB
    # abrir Libros.sln Backend ->  http://localhost:8080/swagger
    cd Frontend
    npm install
    npm start                            # http://localhost:4200


## Las capas (backend)

    Controllers                   HTTP
        |
    Application                   Dtos, Interfaces (IXService, IRepository), Services   
        |
    Domain                        Entities: las clases que representan las tablas
        ^
    Infrastructure                Data (AppDbContext, Configurations EF), Repositories (EF Core / PostgreSQL)

## Las capas (frontend)

    models/               interfaces TypeScript 
    services/             consumo de la API (HttpClient)
    features/<tabla>/     pantallas: listado (tabla Material) + formulario reactivo (dialogo)
    shared/               Material, formularios reactivos y utilidades
    environments/         direccion de la API (environment.ts)
