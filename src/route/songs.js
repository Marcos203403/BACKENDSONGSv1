const express = require('express');
const router = express.Router();


const db = require('../configuration/database').db;

// Ruta temporal para ver las columnas de songs
router.get('/debug/songs-schema', async (req, res) => {
  try {
    const info = await db.raw('PRAGMA table_info(songs)');
    res.json(info);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'schema error' });
  }
});

const { 
    getSongs, 
    getSong, 
    postSong, 
    putSong, 
    deleteSong 
} = require('../controller/songs');

router.get('/songs', getSongs);
router.get('/songs/:id', getSong);
router.post('/songs', postSong);
router.put('/songs/:id', putSong);
router.delete('/songs/:id', deleteSong);

module.exports = router;