const express = require('express');
const router = express.Router();
const ForumPost = require('../models/ForumPost');

// Get all forum posts
router.get('/', async (req, res) => {
    try {
        const posts = await ForumPost.find()
            .populate('askedBy', 'username title skillLevel')
            .populate('answeredBy', 'username title skillLevel')
            .sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Post a new question
router.post('/', async (req, res) => {
    try {
        const { queryText, authorId } = req.body;
        const post = await ForumPost.create({ queryText, askedBy: authorId });
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Answer a question
router.patch('/:id/answer', async (req, res) => {
    try {
        const { responseText, answererId } = req.body;
        const post = await ForumPost.findByIdAndUpdate(
            req.params.id, 
            { responseText, answeredBy: answererId, status: 'answered' }, 
            { new: true }
        ).populate('answeredBy', 'username title skillLevel');
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
