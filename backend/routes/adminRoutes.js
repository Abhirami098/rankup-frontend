const express = require('express');
const router = express.Router();
const { getMetrics, getUsers, deleteUser, getDuels } = require('../controllers/adminController');

router.route('/metrics').get(getMetrics);
router.route('/users').get(getUsers);
router.route('/users/:id').delete(deleteUser);
router.route('/duels').get(getDuels);

module.exports = router;
