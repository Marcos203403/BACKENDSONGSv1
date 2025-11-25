const { 
    findAllSongs, 
    findSong, 
    songExistsById, 
    songExistsByTitle, 
    addSong, 
    modifySong, 
    removeSong 
} = require('../service/songs');

const getSongs = async (req, res) => {
    const songs = await findAllSongs();
    res.status(200).json(songs);
};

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

const postSong = async (req, res) => {
    const title = req.body.title;
    if (await songExistsByTitle(title)) {
        return res.status(409).json({
            code: 409,
            title: 'conflict',
            message: 'a song already exists with that title'
        });
    }
    const artist = req.body.artist;
    const album = req.body.album;
    const duration = req.body.duration;
    const fechaPublicacion = req.body.fechaPublicacion;
    const precio = req.body.precio;
    const disponibleStream = req.body.disponibleStream;

    const newSong = await addSong(title, artist, album, duration, fechaPublicacion, precio, disponibleStream);
    res.status(201).json(newSong);
};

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
    const artist = req.body.artist;
    const album = req.body.album;
    const duration = req.body.duration;
    const fechaPublicacion = req.body.fechaPublicacion;
    const precio = req.body.precio;
    const disponibleStream = req.body.disponibleStream;

    await modifySong(id, title, artist, album, duration, fechaPublicacion, precio, disponibleStream);
    res.status(204).end();
};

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