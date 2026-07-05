const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const Note = require('../models/Note');

// Get all approved Notes
router.get('/notes', async (req, res) => {
    try {
        const notes = await Note.find({ status: 'approved' }).populate('author', 'username title');
        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Post a Note
router.post('/notes', async (req, res) => {
    try {
        const { title, content, category, authorId, status } = req.body;
        const note = await Note.create({ title, content, category, author: authorId, status });
        res.json(note);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Post a Question
router.post('/questions', async (req, res) => {
    try {
        const { text, category, difficulty, options, correctAnswer, explanation, authorId, status } = req.body;
        const question = await Question.create({ text, category, difficulty, options, correctAnswer, explanation, author: authorId, status });
        res.json(question);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get pending contributions (for admin)
router.get('/pending', async (req, res) => {
    try {
        const pendingNotes = await Note.find({ status: 'pending' }).populate('author', 'username');
        const pendingQuestions = await Question.find({ status: 'pending' }).populate('author', 'username');
        res.json({ notes: pendingNotes, questions: pendingQuestions });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Approve/Reject Note
router.patch('/notes/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const note = await Note.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(note);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Approve/Reject Question
router.patch('/questions/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const question = await Question.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(question);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
