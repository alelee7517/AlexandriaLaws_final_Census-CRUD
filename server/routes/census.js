const express = require('express');
const router = express.Router();
const Census = require('../models/census');

// Get all Census records
router.get('/', async (req, res) => {
    try {
        const records = await Census.find();
        res.json(records);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a Census record
router.post('/', async (req, res) => {
    const census = new Census(req.body);

    try {
        const newRecord = await census.save();
        res.status(201).json(newRecord);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update a Census record
router.put('/:id', async (req, res) => {
    try {
        const updatedRecord = await Census.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({ message: 'Census record not found' });
        }

        res.json(updatedRecord);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a Census record
router.delete('/:id', async (req, res) => {
    try {
        const deletedRecord = await Census.findByIdAndDelete(req.params.id);

        if (!deletedRecord) {
            return res.status(404).json({ message: 'Census record not found' });
        }

        res.json({ message: 'Census record deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;