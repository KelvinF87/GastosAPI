// defino el esquema de tipos (categorías) y exporto el modelo
const mongoose = require('mongoose');

const typeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Type', typeSchema);
