// gestiono las operaciones CRUD de tipos (categorías)
const express = require('express');
const router = express.Router();
const Type = require('../models/type');

// Crear un nuevo tipo
router.post('/', async (req, res) => {
    try {
        const type = new Type(req.body);
        await type.save();
        res.status(201).json(type);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Obtener todos los tipos
router.get('/', async (req, res) => {
    try {
        const types = await Type.find();
        res.json(types);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Obtener un tipo por id
router.get('/:id', async (req, res) => {
    try {
        const type = await Type.findById(req.params.id);
        if (!type) return res.status(404).json({ error: 'Type not found' });
        res.json(type);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Actualizar un tipo
router.put('/:id', async (req, res) => {
    try {
        const type = await Type.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!type) return res.status(404).json({ error: 'Type not found' });
        res.json(type);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Eliminar un tipo
router.delete('/:id', async (req, res) => {
    try {
        const type = await Type.findByIdAndDelete(req.params.id);
        if (!type) return res.status(404).json({ error: 'Type not found' });
        res.json({ message: 'Type deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
