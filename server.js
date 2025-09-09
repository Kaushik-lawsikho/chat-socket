const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  // Broadcast when a user connects (lightweight presence)
  socket.broadcast.emit('system:info', {
    type: 'join',
    id: socket.id,
    time: new Date().toISOString(),
    text: 'A new user joined the chat'
  });

  socket.on('chat:message', (payload) => {
    const name = (typeof payload?.name === 'string' ? payload.name : '').trim().slice(0, 40) || 'Guest';
    const text = (typeof payload?.text === 'string' ? payload.text : '').trim().slice(0, 1000);
    if (!text) return; // ignore empty messages

    const message = {
      id: socket.id,
      name,
      text,
      time: new Date().toISOString()
    };

    io.emit('chat:message', message);
  });

  socket.on('disconnect', () => {
    socket.broadcast.emit('system:info', {
      type: 'leave',
      id: socket.id,
      time: new Date().toISOString(),
      text: 'A user left the chat'
    });
  });
});

server.listen(PORT, () => {
  console.log(`Realtime chat POC running on http://localhost:${PORT}`);
});


