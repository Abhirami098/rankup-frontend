const User = require('../models/User');
const Question = require('../models/Question');
const Duel = require('../models/Duel');
const Admin = require('../models/Admin');

const getMetrics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({});
        const totalQuestions = await Question.countDocuments({});
        const activeDuels = await Duel.countDocuments({ status: { $in: ['waiting', 'active'] } });
        res.json({ totalUsers, totalQuestions, activeDuels });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching metrics', error: error.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 }).lean();
        const admins = await Admin.find({}).select('-password').sort({ createdAt: -1 }).lean();
        res.json([...admins, ...users]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        let user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            return res.json({ message: 'User deleted successfully' });
        }
        
        let admin = await Admin.findById(req.params.id);
        if (admin) {
            await admin.deleteOne();
            return res.json({ message: 'Admin deleted successfully' });
        }
        
        res.status(404).json({ message: 'Entity not found' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting', error: error.message });
    }
};

const getDuels = async (req, res) => {
    try {
        const duels = await Duel.find({}).populate('players', 'username').sort({ createdAt: -1 });
        res.json(duels);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching duels', error: error.message });
    }
};

module.exports = { getMetrics, getUsers, deleteUser, getDuels };
