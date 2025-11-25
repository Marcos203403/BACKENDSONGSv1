const express = require('express');
const router = express.Router();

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