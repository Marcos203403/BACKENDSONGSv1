const express = require('express');
const router = express.Router();
const {
    getSingers,
    getSinger,
    postSinger,
    putSinger,
    deleteSinger
} = require('../controller/singers');

router.get('/singers', getSingers);
router.get('/singers/:id', getSinger);
router.post('/singers', postSinger);
router.put('/singers/:id', putSinger);
router.delete('/singers/:id', deleteSinger);

module.exports = router;
