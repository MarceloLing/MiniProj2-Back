
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const expertsSchema = new Schema({
    nome: String,
    especialidade: String,
    email: String,
    telefone: String,
    website: String,
    biografia: String,
    active: {
        type: Boolean,
        default: true
    }
});

module.exports = global.mongoConnection.model("experts", expertsSchema);


    