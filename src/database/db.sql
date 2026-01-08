CREATE DATABASE register;

\c register

CREATE TABLE users(
    id  SERIAL PRIMARY KEY,
    username VARCHAR(20) NOT NULL UNIQUE,
    email text NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
)
