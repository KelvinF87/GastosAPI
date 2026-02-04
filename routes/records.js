// gestiono las operaciones CRUD de registros (ingresos y gastos)
const express = require('express');
const router = express.Router();
const Record = require('../models/record');
const User = require('../models/user');
const Type = require('../models/type');

// Crear un nuevo registro (ingreso o gasto)
router.post('/', async (req, res) => {
    try {
        const { userId, typeId, amount, description, date, isIncome } = req.body;
        // Basic validation
        if (!userId || !typeId || amount == null || isIncome == null) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const record = new Record({
            user: userId,
            type: typeId,
            amount,
            description,
            date,
            isIncome
        });
        await record.save();
        res.status(201).json(record);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Obtener todos los registros (opcionalmente filtrar por usuario)
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.userId) {
            filter.user = req.query.userId;
        }
        const records = await Record.find(filter)
            .populate('user', 'name email')
            .populate('type', 'name description');
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Obtener un registro específico por id
router.get('/:id', async (req, res) => {
    try {
        const record = await Record.findById(req.params.id)
            .populate('user', 'name email')
            .populate('type', 'name description');
        if (!record) return res.status(404).json({ error: 'Record not found' });
        res.json(record);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Actualizar un registro
router.put('/:id', async (req, res) => {
    try {
        const updated = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true })
            .populate('user', 'name email')
            .populate('type', 'name description');
        if (!updated) return res.status(404).json({ error: 'Record not found' });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Eliminar un registro
router.delete('/:id', async (req, res) => {
    try {
        const record = await Record.findByIdAndDelete(req.params.id);
        if (!record) return res.status(404).json({ error: 'Record not found' });
        res.json({ message: 'Record deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
