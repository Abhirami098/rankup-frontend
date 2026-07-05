const User = require('../models/User');
const Admin = require('../models/Admin');

// Basic register boilerplate
const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        
        // Simple check
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Please provide all fields' });
        }

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user (Note: In production, password must be hashed using bcrypt)
        const user = await User.create({
            username,
            email,
            password,
            role: 'user' // Hardcoded to prevent privilege escalation tricks
        });

        res.status(201).json({
            _id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Basic login boilerplate
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        // Simple password check (Note: use bcrypt in production)
        if (user && user.password === password) {
            res.json({
                _id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const registerAdmin = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) return res.status(400).json({ message: 'Please provide all fields' });

        const adminExists = await Admin.findOne({ email });
        if (adminExists) return res.status(400).json({ message: 'Admin already exists' });

        const admin = await Admin.create({ username, email, password });

        res.status(201).json({
            _id: admin.id,
            username: admin.username,
            email: admin.email,
            role: admin.role
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await Admin.findOne({ email });

        // Uses our bcrypt matchPassword from Admin.js
        if (admin && (await admin.matchPassword(password))) {
            res.json({
                _id: admin.id,
                username: admin.username,
                email: admin.email,
                role: admin.role
            });
        } else {
            res.status(401).json({ message: 'Invalid Admin Credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    registerAdmin,
    loginAdmin
};
