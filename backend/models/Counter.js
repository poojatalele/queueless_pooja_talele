const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    date: {
        type: String, 
        required: true
    },
    count: {
        type: Number,
        default: 0
    }
});

counterSchema.index({ serviceId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Counter', counterSchema);
