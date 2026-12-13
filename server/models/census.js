const mongoose = require('mongoose');

const CensusSchema = new mongoose.Schema({
    householdSize: {
        type: Number,
        required: true
    },
    street: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    zipCode: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    censusTaker: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Census', CensusSchema);