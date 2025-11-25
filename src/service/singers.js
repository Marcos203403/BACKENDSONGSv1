const db = require('../configuration/database').db;

const findAllSingers = async () => db('singers').select('*');
const findSinger = async (id) => db('singers').select('*').where({id}).first();

const addSinger = async (name, country, birthdate, genre) =>
    db('singers').insert({ name, country, birthdate, genre });

const modifySinger = async (id, name, country, birthdate, genre) =>
    db('singers').where({id}).update({ name, country, birthdate, genre });

const removeSinger = async (id) => db('singers').where({id}).del();

const singerExistsById = async (id) => !!(await db('singers').where({id}).first());
const singerExistsByName = async (name) => !!(await db('singers').where({name}).first());

module.exports = {
    findAllSingers,
    findSinger,
    addSinger,
    modifySinger,
    removeSinger,
    singerExistsById,
    singerExistsByName
};
