Songs Api
==



- CRUD completo
  - GET /songs
  - GET /songs/:id
  - POST /songs
  - PUST /songs/:id
  - DELETE /songs/id
- Utiliza una base de datos SQLite (no incluida en el repositorio) que contiene una tabla `songs` con las columnas: `id`, `title`, `artist`, `album`, `duration`, `fechaPublicacion`, `precio` y `disponiblesStream`
- Control de errores: 404 