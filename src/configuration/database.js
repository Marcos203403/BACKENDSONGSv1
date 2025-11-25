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
        });
    }
});