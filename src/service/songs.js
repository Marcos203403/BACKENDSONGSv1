const db = require('../configuration/database').db;

const findAllSongs = async () => {
    return await db('songs').select('*');
};

const findSong = async (id) => {
    return await db('songs').select('*').where({id: id}).first();
};

const addSong = async (title, artist, album, duration, fechaPublicacion, precio, disponibleStream) => {
    return await db('songs').insert({
        title: title,
        artist: artist,
        album: album,
        duration: duration,
        fechaPublicacion: fechaPublicacion,
        precio: precio,
        disponibleStream: disponibleStream
    });
};

const modifySong = async (id, title, artist, album, duration, fechaPublicacion, precio, disponibleStream) => {
    await db('songs').where({id: id}).update({
        title: title,
        artist: artist,
        album: album,
        duration: duration,
        fechaPublicacion: fechaPublicacion,
        precio: precio,
        disponibleStream: disponibleStream
    });
};

const removeSong = async (id) => {
    await db('songs').where({id: id}).del();
};

const songExistsById = async (id) => {
    const song = await db('songs').select('*').where({id: id}).first();
    return song != null;
};

const songExistsByTitle = async (title) => {
    const song = await db('songs').select('*').where({title: title}).first();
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