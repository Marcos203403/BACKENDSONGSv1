# MusicApp – Backend (API REST)

Backend de la aplicación MusicApp. Expone una API REST con CRUD completo de canciones usando Node.js, Express y SQLite.

## Tecnologías

- Node.js + Express
- SQLite (Knex.js)
- express-validator
- CORS

## Estructura

- `src/app.js` – Configuración de Express y arranque del servidor.
- `src/configuration/database.js` – Configuración de Knex y base de datos `songs.db`.
- `src/route/songs.js` – Rutas `/songs`.
- `src/controller/songs.js` – Lógica de control.
- `src/service/songs.js` – Acceso a datos (consultas a SQLite).
- `postman_collection.json` – Colección Postman con todos los endpoints.

## Modelo de datos (tabla songs)

- `id` (integer, PK, autoincrement)
- `title` (string)
- `artist` (string)
- `album` (string, nullable)
- `duration` (integer)
- `fechaPublicacion` (date)
- `precio` (decimal)
- `disponibleStream` (boolean 0/1)

La tabla se crea automáticamente si no existe al arrancar la aplicación. [image:1][web:61]

## Instalación y ejecución

git clone <URL_DEL_REPO_BACKEND>
cd BACKENDSONGSv1
npm install
node app.js


Servidor disponible en `http://localhost:8080`.

## Endpoints principales

Base URL: `http://localhost:8080`

- `GET /songs` – Listado de canciones.
- `GET /songs/:id` – Detalle de una canción.
- `POST /songs` – Crear canción.
- `PUT /songs/:id` – Modificar canción.
- `DELETE /songs/:id` – Borrar canción. [web:61][web:67]

Las peticiones POST y PUT validan los datos con `express-validator`. Si hay errores se devuelve código 400 con un JSON de errores; si el recurso no existe se devuelve 404.

## Pruebas con Postman

Importar `postman_collection.json` en Postman y ejecutar las peticiones sobre `http://localhost:8080` para probar el CRUD completo de canciones. [web:73]
