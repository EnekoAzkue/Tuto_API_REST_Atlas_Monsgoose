//Cargamos el modulo de mongoose
const e = require('express');
const mongoose = require('mongoose');

//Usamos los esquemas
const { Schema } = mongoose;

//Creamos el objeto del esquema y sus atributos
const workoutSchema = new Schema({
    name: String,
    mode: String,
    equipment: [String],
});

//Exportamos el modelo para usarlo en otros ficheros
module.exports = mongoose.model('Workout', workoutSchema);