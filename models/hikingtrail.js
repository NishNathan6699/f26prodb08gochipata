
const mongoose = require('mongoose');

const hikingTrailSchema = mongoose.Schema({
    name: String,

    location: String,

    difficulty: {
        type: String,
        required: true,
        enum: ['Easy', 'Moderate', 'Hard']
    },

    length: {
        type: Number,
        required: true,
        min: [0, 'Trail length cannot be negative'],
        max: [100, 'Trail length cannot exceed 100']
    }
});

module.exports = mongoose.model('HikingTrail', hikingTrailSchema);
