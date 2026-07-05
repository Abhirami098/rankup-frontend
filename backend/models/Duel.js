const mongoose = require('mongoose');

const duelSchema = new mongoose.Schema({
    roomId: { type: String, required: true, unique: true },
    players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    status: { type: String, enum: ['waiting', 'active', 'completed'], default: 'waiting' },
    subject: { type: String, default: 'General' },
    winner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
}, { timestamps: true });

module.exports = mongoose.model('Duel', duelSchema);
