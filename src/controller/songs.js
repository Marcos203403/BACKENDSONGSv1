const {
  findAllSongs,
  findSong,
  songExistsById,
  songExistsByTitle,
  addSong,
  modifySong,
  removeSong
} = require('../service/songs');

// GET /songs
const getSongs = async (req, res) => {
  const songs = await findAllSongs();
  res.status(200).json(songs);
};

// GET /songs/:id
const getSong = async (req, res) => {
  const id = req.params.id;
  if (!await songExistsById(id)) {
    return res.status(404).json({
      code: 404,
      title: 'not-found',
      message: 'the song does not exist'
    });
  }
  const song = await findSong(id);
  res.status(200).json(song);
};

// POST /songs
const postSong = async (req, res) => {
  try {
    const title = req.body.titulo;            // viene del front en español
    const artist = req.body.artista;
    const album = req.body.album || null;
    const duration = req.body.duracion;
    const fechaPublicacion = req.body.fechaLanzamiento;
    const precio = req.body.precio;
    const disponibleStream = req.body.disponible;
    const audiencia = req.body.audiencia;

    const newSong = await addSong(
      title,
      artist,
      album,
      duration,
      fechaPublicacion,
      precio,
      disponibleStream,
      audiencia
    );

    console.log('newSong insert result:', newSong);
    return res.status(201).json({ ok: true });
  } catch (error) {
    console.error('Error en postSong:', error);
    return res.status(500).json({
      code: 500,
      title: 'server-error',
      message: 'internal error in postSong'
    });
  }
};

// PUT /songs/:id
const putSong = async (req, res) => {
  const id = req.params.id;
  if (!await songExistsById(id)) {
    return res.status(404).json({
      code: 404,
      title: 'not-found',
      message: 'the song does not exist'
    });
  }

  const title = req.body.title;
  const artist = req.body.artista;
  const album = req.body.album;
  const duration = req.body.duracion;
  const fechaPublicacion = req.body.fechaLanzamiento;
  const precio = req.body.precio;
  const disponibleStream = req.body.disponible;
  const audiencia = req.body.audiencia;

  await modifySong(
    id,
    title,
    artist,
    album,
    duration,
    fechaPublicacion,
    precio,
    disponibleStream,
    audiencia
  );

  res.status(204).end();
};

// DELETE /songs/:id
const deleteSong = async (req, res) => {
  const id = req.params.id;

  if (!await songExistsById(id)) {
    return res.status(404).json({
      code: 404,
      title: 'not-found',
      message: 'the song does not exist'
    });
  }

  await removeSong(id);
  res.status(204).end();
};

module.exports = {
  getSongs,
  getSong,
  postSong,
  putSong,
  deleteSong
};
