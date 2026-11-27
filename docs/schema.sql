-- Modelo de ejemplo: gestión de biblioteca

CREATE TABLE autores (
    id      SERIAL PRIMARY KEY,
    nombre  VARCHAR(100) NOT NULL,
    pais    VARCHAR(60)
);

CREATE TABLE categorias (
    id      SERIAL PRIMARY KEY,
    nombre  VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE libros (
    id            SERIAL PRIMARY KEY,
    titulo        VARCHAR(150) NOT NULL,
    isbn          VARCHAR(20) UNIQUE,
    anio          INT,
    disponible    BOOLEAN NOT NULL DEFAULT TRUE,
    autor_id      INT NOT NULL REFERENCES autores(id),
    categoria_id  INT NOT NULL REFERENCES categorias(id)
);
