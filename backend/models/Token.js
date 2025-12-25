const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    tokenNumber: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['BOOKED', 'CALLED', 'SKIPPED', 'CANCELLED', 'COMPLETED'],
        default: 'BOOKED'
    },
    date: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

tokenSchema.index({ serviceId: 1, date: 1, status: 1 });
tokenSchema.index({ userId: 1, serviceId: 1, date: 1 });

module.exports = mongoose.model('Token', tokenSchema);
