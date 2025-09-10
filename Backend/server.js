require('dotenv').config();
const express = require('express');
const http = require('http');
const {
    Server
} = require('socket.io');
const {
    generateResponse
} = require('./src/service/ai.service');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('🟢 User Connected:', socket.id);

    socket.on('ai-message', async (message) => {
        try {
            console.log('📩 User asked:', message);
            const response = await generateResponse(message);
            console.log('🤖 AI responded:', response);
            socket.emit('ai-message-response', response);
        } catch (error) {
            console.error('❌ Gemini Error:', error);
            socket.emit('ai-message-response', 'Sorry, I encountered an error. Please try again.');
        }
    });

    socket.on('disconnect', () => {
        console.log('🔴 User Disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});