// defino el esquema de registros (ingresos y gastos) y exporto el modelo
const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: mongoose.Schema.Types.ObjectId, ref: 'Type', required: true },
    amount: { type: Number, required: true },
    description: { type: String },
    date: { type: Date, default: Date.now },
    isIncome: { type: Boolean, required: true } // true para ingreso, false para gasto
}, { timestamps: true });

module.exports = mongoose.model('Record', recordSchema);
