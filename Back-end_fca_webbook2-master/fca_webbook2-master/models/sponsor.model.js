
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const sponsorSchema = new Schema({
    nome: String,
    tipo: String,
    email: String,
    telefone: String,
    website: String,
    active: {
        type: Boolean,
        default: true
    }
});

module.exports = global.mongoConnection.model("sponsors", sponsorSchema);
