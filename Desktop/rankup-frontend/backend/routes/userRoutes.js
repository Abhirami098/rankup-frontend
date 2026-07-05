const express = require('express');
const router = express.Router();
const User = require('../models/User');
const FriendRequest = require('../models/FriendRequest');

// Update user (onboarding, skills)
router.put('/:id', async (req, res) => {
    try {
        const { skillLevel, title, subjectPreference } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        user.skillLevel = skillLevel !== undefined ? skillLevel : user.skillLevel;
        user.title = title || user.title;
        user.subjectPreference = subjectPreference || user.subjectPreference;
        
        await user.save();
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get all users (community)
router.get('/', async (req, res) => {
    try {
        const users = await User.find({}).select('-password').populate('friends', 'username');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Send friend request
router.post('/:id/friend-requests', async (req, res) => {
    try {
        const { receiverId } = req.body;
        const senderId = req.params.id;

        if (senderId === receiverId) return res.status(400).json({ message: "Cannot friend yourself" });

        const existingReq = await FriendRequest.findOne({ sender: senderId, receiver: receiverId });
        if (existingReq) return res.status(400).json({ message: "Request already sent" });

        // Also check if already friends
        const sender = await User.findById(senderId);
        if (sender.friends.includes(receiverId)) return res.status(400).json({ message: "Already friends" });

        const newRequest = await FriendRequest.create({ sender: senderId, receiver: receiverId });
        res.status(201).json(newRequest);
    } catch (error) {
        if (error.code === 11000) return res.status(400).json({ message: "Request already exists" });
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get pending friend requests for user
router.get('/:id/friend-requests/pending', async (req, res) => {
    try {
        const requests = await FriendRequest.find({ receiver: req.params.id, status: 'pending' })
            .populate('sender', 'username title skillLevel');
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Accept friend request
router.put('/:id/friend-requests/:requestId/accept', async (req, res) => {
    try {
        const userId = req.params.id;
        const request = await FriendRequest.findById(req.params.requestId);
        
        if (!request || request.receiver.toString() !== userId) {
            return res.status(404).json({ message: "Request not found" });
        }

        request.status = 'accepted';
        await request.save();

        // Add to both users' friend list
        await User.findByIdAndUpdate(userId, { $addToSet: { friends: request.sender } });
        await User.findByIdAndUpdate(request.sender, { $addToSet: { friends: userId } });

        res.json({ message: "Friend request accepted" });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Reject friend request
router.put('/:id/friend-requests/:requestId/reject', async (req, res) => {
    try {
        const userId = req.params.id;
        const request = await FriendRequest.findById(req.params.requestId);
        
        if (!request || request.receiver.toString() !== userId) {
            return res.status(404).json({ message: "Request not found" });
        }

        request.status = 'rejected';
        await request.save();

        res.json({ message: "Friend request rejected" });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
