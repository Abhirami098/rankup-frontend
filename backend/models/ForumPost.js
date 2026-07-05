const mongoose = require('mongoose');

const forumPostSchema = new mongoose.Schema({
    queryText: { type: String, required: true },
    askedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    responseText: { type: String },
    answeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['open', 'answered'], default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('ForumPost', forumPostSchema);
