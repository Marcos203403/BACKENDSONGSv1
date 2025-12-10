const db = require('../configuration/database').db;

// Obtener todas las canciones
const findAllSongs = async () => {
  return await db('songs').select('*');
};

// Obtener una canción por id
const findSong = async (id) => {
  return await db('songs')
    .select('*')
    .where({ id: id })
    .first();
};

// Crear una nueva canción
const addSong = async (title, artist, album, duration, fechaPublicacion, precio, disponibleStream, audiencia) => {
  return await db('songs').insert({
    title: title,
    artist: artist,
    album: album,
    duration: duration,
    fechaPublicacion: fechaPublicacion,
    precio: precio,
    disponibleStream: disponibleStream,
    audiencia: audiencia
  });
};

// Modificar una canción
const modifySong = async (id, title, artist, album, duration, fechaPublicacion, precio, disponibleStream, audiencia) => {
  await db('songs')
    .where({ id: id })
    .update({
      title: title,
      artist: artist,
      album: album,
      duration: duration,
      fechaPublicacion: fechaPublicacion,
      precio: precio,
      disponibleStream: disponibleStream,
      audiencia: audiencia
    });
};

// Borrar una canción
const removeSong = async (id) => {
  await db('songs')
    .where({ id: id })
    .del();
};

// Comprobar si existe por id
const songExistsById = async (id) => {
  const song = await db('songs')
    .select('*')
    .where({ id: id })
    .first();
  return song != null;
};

// Comprobar si existe por título
const songExistsByTitle = async (title) => {
  const song = await db('songs')
    .select('*')
    .where({ title: title })
    .first();
  return song != undefined;
};

module.exports = {
  findAllSongs,
  findSong,
  addSong,
  modifySong,
  removeSong,
  songExistsById,
  songExistsByTitle
};
