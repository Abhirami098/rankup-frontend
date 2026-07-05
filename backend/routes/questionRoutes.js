const express = require('express');
const router = express.Router();
const { getQuestions, createQuestion, deleteQuestion } = require('../controllers/questionController');

router.route('/').get(getQuestions).post(createQuestion);
router.route('/:id').delete(deleteQuestion);

module.exports = router;
