const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.get('/', async (req, res) => {
    try {
        const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
        res.json({ services });
    } catch (error) {
        console.error('Get services error:', error);
        res.status(500).json({ message: 'Server error fetching services' });
    }
});

router.post('/', auth, authorize('ADMIN'), async (req, res) => {
    try {
        const { name, description, avgServiceTimeMinutes } = req.body;

        if (!name || !description || !avgServiceTimeMinutes) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        if (avgServiceTimeMinutes < 1) {
            return res.status(400).json({ message: 'Average service time must be at least 1 minute' });
        }

        const service = new Service({
            name,
            description,
            avgServiceTimeMinutes
        });

        await service.save();

        res.status(201).json({
            message: 'Service created successfully',
            service
        });
    } catch (error) {
        console.error('Create service error:', error);
        res.status(500).json({ message: 'Server error creating service' });
    }
});

module.exports = router;
