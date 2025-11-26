const express = require('express');
const router = require('./route/songs');        
const singerRouter = require('./route/singers'); 

const app = express();
app.use(express.json());

app.use('/', router);       
app.use('/', singerRouter);   

app.listen(8080, () => {
    console.log("Iniciando el backend en el puerto 8080");
});
