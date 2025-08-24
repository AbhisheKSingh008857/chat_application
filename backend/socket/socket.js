const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

const onlineUsers = new Map(); // Map to track socketId <-> userId

io.on("connection", (socket) => {
  console.log("🔌 A user connected:", socket.id);

  // Listen for user joining with their userId
  socket.on("addUser", (userId) => {
    onlineUsers.set(userId, socket.id);
    io.emit("getOnlineUsers", Array.from(onlineUsers.keys())); // broadcast online user IDs
  });
  socket.on("sendMessage", (messageData) => {
    const receiverSocketId = onlineUsers.get(messageData.receiverId);
    const senderSocketId = socket.id;
    
    
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("receiveMessage", messageData);
    }
     io.to(senderSocketId).emit("receiveMessage", messageData);
     socket.emit("receiveMessage", messageData);
  });

  // On disconnect, remove user
  socket.on("disconnect", () => {
    for (let [userId, sockId] of onlineUsers.entries()) {
      if (sockId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit("getOnlineUsers", Array.from(onlineUsers.keys()));
    console.log("❌ A user disconnected:", socket.id);
  });
});

module.exports = { app, server };

