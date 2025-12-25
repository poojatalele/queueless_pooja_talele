const express = require('express');
const router = express.Router();
const Token = require('../models/Token');
const Service = require('../models/Service');
const Counter = require('../models/Counter');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};

router.post('/book', auth, async (req, res) => {
    try {
        const { serviceId } = req.body;
        const userId = req.user._id;
        const today = getTodayDate();

        const service = await Service.findById(serviceId);
        if (!service || !service.isActive) {
            return res.status(404).json({ message: 'Service not found or inactive' });
        }

        const existingToken = await Token.findOne({
            userId,
            serviceId,
            date: today,
            status: { $in: ['BOOKED', 'CALLED'] }
        });

        if (existingToken) {
            return res.status(400).json({
                message: 'You already have an active token for this service today'
            });
        }

        const counter = await Counter.findOneAndUpdate(
            { serviceId, date: today },
            { $inc: { count: 1 } },
            { new: true, upsert: true }
        );

        const token = new Token({
            userId,
            serviceId,
            tokenNumber: counter.count,
            date: today,
            status: 'BOOKED'
        });

        await token.save();

        await token.populate('serviceId', 'name description avgServiceTimeMinutes');

        res.status(201).json({
            message: 'Token booked successfully',
            token
        });
    } catch (error) {
        console.error('Book token error:', error);
        res.status(500).json({ message: 'Server error booking token' });
    }
});

router.get('/my-token', auth, async (req, res) => {
    try {
        const userId = req.user._id;
        const today = getTodayDate();

        const token = await Token.findOne({
            userId,
            date: today,
            status: { $in: ['BOOKED', 'CALLED'] }
        }).populate('serviceId', 'name description avgServiceTimeMinutes');

        if (!token) {
            return res.json({ token: null });
        }

        const currentToken = await Token.findOne({
            serviceId: token.serviceId._id,
            date: today,
            status: { $in: ['CALLED', 'COMPLETED'] }
        }).sort({ tokenNumber: -1 });

        const currentTokenNumber = currentToken ? currentToken.tokenNumber : 0;

        const peopleAhead = await Token.countDocuments({
            serviceId: token.serviceId._id,
            date: today,
            status: 'BOOKED',
            tokenNumber: { $lt: token.tokenNumber }
        });

        const estimatedWaitTime = peopleAhead * token.serviceId.avgServiceTimeMinutes;

        res.json({
            token,
            currentTokenNumber,
            peopleAhead,
            estimatedWaitTime
        });
    } catch (error) {
        console.error('Get my token error:', error);
        res.status(500).json({ message: 'Server error fetching token' });
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        const tokenId = req.params.id;
        const userId = req.user._id;

        const token = await Token.findById(tokenId);

        if (!token) {
            return res.status(404).json({ message: 'Token not found' });
        }

        if (token.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Not authorized to cancel this token' });
        }

        if (token.status === 'CANCELLED' || token.status === 'COMPLETED') {
            return res.status(400).json({ message: 'Token cannot be cancelled' });
        }

        token.status = 'CANCELLED';
        await token.save();

        res.json({
            message: 'Token cancelled successfully',
            token
        });
    } catch (error) {
        console.error('Cancel token error:', error);
        res.status(500).json({ message: 'Server error cancelling token' });
    }
});

router.get('/queue/:serviceId', auth, authorize('ADMIN'), async (req, res) => {
    try {
        const { serviceId } = req.params;
        const today = getTodayDate();

        const service = await Service.findById(serviceId);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }

        const tokens = await Token.find({
            serviceId,
            date: today
        })
            .populate('userId', 'name email')
            .sort({ tokenNumber: 1 });

        const currentToken = await Token.findOne({
            serviceId,
            date: today,
            status: { $in: ['CALLED', 'COMPLETED'] }
        }).sort({ tokenNumber: -1 });

        const currentTokenNumber = currentToken ? currentToken.tokenNumber : 0;

        res.json({
            service,
            tokens,
            currentTokenNumber
        });
    } catch (error) {
        console.error('Get queue error:', error);
        res.status(500).json({ message: 'Server error fetching queue' });
    }
});

router.put('/call-next/:serviceId', auth, authorize('ADMIN'), async (req, res) => {
    try {
        const { serviceId } = req.params;
        const today = getTodayDate();

        const nextToken = await Token.findOne({
            serviceId,
            date: today,
            status: 'BOOKED'
        }).sort({ tokenNumber: 1 });

        if (!nextToken) {
            return res.status(404).json({ message: 'No tokens in queue' });
        }

        nextToken.status = 'CALLED';
        await nextToken.save();

        await nextToken.populate('userId', 'name email');

        res.json({
            message: 'Next token called successfully',
            token: nextToken
        });
    } catch (error) {
        console.error('Call next token error:', error);
        res.status(500).json({ message: 'Server error calling next token' });
    }
});

router.put('/skip/:tokenId', auth, authorize('ADMIN'), async (req, res) => {
    try {
        const { tokenId } = req.params;

        const token = await Token.findById(tokenId);

        if (!token) {
            return res.status(404).json({ message: 'Token not found' });
        }

        if (token.status !== 'BOOKED' && token.status !== 'CALLED') {
            return res.status(400).json({ message: 'Token cannot be skipped' });
        }

        token.status = 'SKIPPED';
        await token.save();

        await token.populate('userId', 'name email');

        res.json({
            message: 'Token skipped successfully',
            token
        });
    } catch (error) {
        console.error('Skip token error:', error);
        res.status(500).json({ message: 'Server error skipping token' });
    }
});

module.exports = router;
