const Question = require('../models/Question');

const getQuestions = async (req, res) => {
    try {
        const questions = await Question.find({}).sort({ createdAt: -1 });
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const createQuestion = async (req, res) => {
    try {
        const { text, category, difficulty, options, correctAnswer, explanation } = req.body;
        if (!text || !category || !difficulty || !options || options.length !== 4 || correctAnswer === undefined || !explanation) {
            return res.status(400).json({ message: 'All fields are required, including options, correct answer index, and explanation' });
        }
        const question = await Question.create({ text, category, difficulty, options, correctAnswer, explanation });
        res.status(201).json(question);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const deleteQuestion = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }
        await question.deleteOne();
        res.json({ message: 'Question removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getQuestions, createQuestion, deleteQuestion };
