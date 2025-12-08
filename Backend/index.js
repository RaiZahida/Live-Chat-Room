import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

// Track users in each room
const roomsUsers = {};

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("joinRoom", (roomName, username) => {
    socket.join(roomName);

    if (!roomsUsers[roomName]) roomsUsers[roomName] = new Set();
    roomsUsers[roomName].add(username);

    // Notify the joining user
    socket.emit("receive-message", {
      sender: "System",
      text: `You joined the room: ${roomName}`,
      time: new Date().toLocaleTimeString(),
    });

    // Notify others in the room
    socket.to(roomName).emit("receive-message", {
      sender: "System",
      text: `${username} has joined the chat`,
      time: new Date().toLocaleTimeString(),
    });

    // Update all users in room
    io.to(roomName).emit("update-users", Array.from(roomsUsers[roomName]));
  });

  socket.on("send-message", (data) => {
    socket.to(data.room).emit("receive-message", data);
  });

  socket.on("send-file", (data) => {
    socket.to(data.room).emit("receive-message", data);
  });

  socket.on("typing", ({ room, username, isTyping }) => {
    socket.to(room).emit("typing", { username, isTyping });
  });

  socket.on("disconnecting", () => {
    const rooms = Object.keys(socket.rooms);
    rooms.forEach((roomName) => {
      if (roomsUsers[roomName]) {
        roomsUsers[roomName].delete(socket.username);
        io.to(roomName).emit("update-users", Array.from(roomsUsers[roomName]));
      }
    });
  });
  socket.on("leaveRoom", (roomName, username) => {
    socket.leave(roomName);
    console.log(`${username} left room: ${roomName}`);
    // Notify others
    socket.to(roomName).emit("receive-message", {
      sender: "System",
      text: `${username} left the chat`,
      time: new Date().toLocaleTimeString(),
    });
    // Update users in room
    const clients = Array.from(io.sockets.adapter.rooms.get(roomName) || []);
    const userList = clients.map((id) => io.sockets.sockets.get(id).username).filter(Boolean);
    io.to(roomName).emit("update-users", userList);
  });
  
});

server.listen(5000, () => console.log("Server running on port 5000"));
