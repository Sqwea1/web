const express = require('express');
const router = express.Router();
const store = require('./store');

router.get('/items', (req, res) => {
    res.json(store.getAll());
});

router.get('/items/:id', (req, res) => {
    const item = store.getById(req.params.id);
    if (!item) return res.sendStatus(404);
    res.json(item);
});

router.post('/items', (req, res) => {
    const newItem = store.add(req.body);
    res.status(201).json(newItem);
});

router.put('/items/:id', (req, res) => {
    const updated = store.update(req.params.id, req.body);
    if (!updated) return res.sendStatus(404);
    res.json(updated);
});

router.delete('/items/:id', (req, res) => {
    store.remove(req.params.id);
    res.sendStatus(204);
});

module.exports = router;