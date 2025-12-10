const knex = require('knex');

const db = knex({
    client: 'sqlite3',
    connection: {
        filename: 'songs.db'
    },
    useNullAsDefault: true
});

module.exports.db = db;

// Script opcional de inicialización:
db.schema.hasTable('songs').then(exists => {
    if (!exists) {
        return db.schema.createTable('songs', table => {
            table.increments('id').primary();
            table.string('title');
            table.string('artist');
            table.string('album');
            table.integer('duration');
            table.date('fechaPublicacion');
            table.decimal('precio', 10, 2);
            table.boolean('disponibleStream');
            table.integer('audiencia').defaultTo(0);

        });
    }
});

db.schema.hasTable('singers').then(exists => {
    if (!exists) {
        return db.schema.createTable('singers', table => {
            table.increments('id').primary();
            table.string('name');
            table.string('country');
            table.date('birthdate');
            table.string('genre');
            table.string('audiencia');
        });
    }
});
