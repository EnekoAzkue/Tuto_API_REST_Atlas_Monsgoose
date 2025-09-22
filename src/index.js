//index.js
const express = require('express');
const bodyParser = require('body-parser')
const mongoose = require('mongoose');
const mongodbroute = 'mongodb+srv://enekoazkue:enekoazkuepasswd@cluster0.nvj0e3d.mongodb.net/E4P1?retryWrites=true&w=majority';

// *** ADD ***
const workoutRoutes = require('./routes/workoutRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

//Use bodyparser
app.use(bodyParser.json());

// *** ADD ***
app.use('/api/workouts', workoutRoutes);

async function start( ) {
    try
    {
        await mongoose.connect(mongodbroute);
        app.listen(PORT, () => {
            console.log(`API is listening on port ${PORT}`);
        });
        console.log('conexion conm Mongo exitosa');
    }
    catch (error)
    {
        console.error(`Error error al conectar a la base de datos: ${error.message}`);
    }
}

start();

