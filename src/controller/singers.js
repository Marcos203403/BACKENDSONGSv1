const {
    findAllSingers,
    findSinger,
    addSinger,
    modifySinger,
    removeSinger,
    singerExistsById,
    singerExistsByName
} = require('../service/singers');

const getSingers = async (req, res) => {
    const singers = await findAllSingers();
    res.status(200).json(singers);
};

const getSinger = async (req, res) => {
    const id = req.params.id;
    if (!await singerExistsById(id)) {
        return res.status(404).json({ code: 404, title: 'not-found', message: 'the singer does not exist' });
    }
    const singer = await findSinger(id);
    res.status(200).json(singer);
};

const postSinger = async (req, res) => {
    const name = req.body.name;
    if (await singerExistsByName(name)) {
        return res.status(409).json({ code: 409, title: 'conflict', message: 'a singer with that name already exists' });
    }
    const { country, birthdate, genre } = req.body;
    const newSinger = await addSinger(name, country, birthdate, genre);
    res.status(201).json(newSinger);
};

const putSinger = async (req, res) => {
    const id = req.params.id;
    if (!await singerExistsById(id)) {
        return res.status(404).json({ code: 404, title: 'not-found', message: 'the singer does not exist' });
    }
    const { name, country, birthdate, genre } = req.body;
    await modifySinger(id, name, country, birthdate, genre);
    res.status(204).end();
};

const deleteSinger = async (req, res) => {
    const id = req.params.id;
    if (!await singerExistsById(id)) {
        return res.status(404).json({ code: 404, title: 'not-found', message: 'the singer does not exist' });
    }
    await removeSinger(id);
    res.status(204).end();
};

module.exports = {
    getSingers,
    getSinger,
    postSinger,
    putSinger,
    deleteSinger
};
