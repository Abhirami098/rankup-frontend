const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get chat history between two users
router.get('/:userId/:friendId', async (req, res) => {
    try {
        const { userId, friendId } = req.params;
        
        const messages = await Message.find({
            $or: [
                { sender: userId, receiver: friendId },
                { sender: friendId, receiver: userId }
            ]
        }).sort({ createdAt: 1 }); // Oldest to newest
        
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Send a message (also handled by sockets, but this writes to DB if sent via HTTP)
router.post('/', async (req, res) => {
    try {
        const { sender, receiver, content } = req.body;
        
        if (!sender || !receiver || !content) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        
        const newMessage = await Message.create({ sender, receiver, content });
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Mark messages as read
router.put('/read/:userId/:senderId', async (req, res) => {
    try {
        const { userId, senderId } = req.params;
        await Message.updateMany(
            { receiver: userId, sender: senderId, read: false },
            { $set: { read: true } }
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
