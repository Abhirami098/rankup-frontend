const { Server } = require('socket.io');

const userSockets = new Map(); // userId -> socketId

const setupSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket) => {
        console.log(`Socket connected: ${socket.id}`);

        socket.on('register_user', (userId) => {
            if (userId) {
                userSockets.set(userId, socket.id);
                console.log(`User ${userId} registered to socket ${socket.id}`);
            }
        });

        // Friend Requests
        socket.on('send_friend_request', (data) => {
            const { receiverId, senderId, senderName, senderTitle } = data;
            const receiverSocket = userSockets.get(receiverId);
            
            if (receiverSocket) {
                // Instantly notify the receiver if they are online
                io.to(receiverSocket).emit('receive_friend_request', {
                    senderId,
                    senderName,
                    senderTitle,
                    timestamp: new Date()
                });
            }
        });

        socket.on('accept_friend_request', (data) => {
            const { senderId, receiverId, receiverName } = data;
            const senderSocket = userSockets.get(senderId);
            
            if (senderSocket) {
                io.to(senderSocket).emit('friend_request_accepted', {
                    friendId: receiverId,
                    friendName: receiverName,
                    timestamp: new Date()
                });
            }
        });

        // Chat Messaging
        socket.on('send_message', (data) => {
            const { receiverId, senderId, senderName, content, timestamp } = data;
            const receiverSocket = userSockets.get(receiverId);
            
            if (receiverSocket) {
                // Send DM directly to the receiver's socket
                io.to(receiverSocket).emit('receive_message', {
                    senderId,
                    senderName,
                    content,
                    timestamp: timestamp || new Date()
                });
            }
        });

        socket.on('disconnect', () => {
            console.log(`Socket disconnected: ${socket.id}`);
            // Remove from userSockets map
            for (const [userId, sId] of userSockets.entries()) {
                if (sId === socket.id) {
                    userSockets.delete(userId);
                    break;
                }
            }
        });
    });

    return io;
};

// Expose a helper to get socket ID if needed elsewhere in the backend
const getSocketIdForUser = (userId) => userSockets.get(userId);

module.exports = { setupSocket, getSocketIdForUser, userSockets };
