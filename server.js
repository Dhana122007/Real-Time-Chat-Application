
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("publics"));

io.on("connection", (socket) => {

    console.log("A user connected");

    socket.on("join", (username) => {
        socket.data.username = String(username).trim().slice(0, 20) || "Guest";

        socket.broadcast.emit(
            "system",
            socket.data.username + " joined the chat"
        );

        io.emit("users", io.engine.clientsCount);
    });

    socket.on("chat message", (message) => {
        const text = String(message).trim().slice(0, 500);

        if (!text) return;

        io.emit("chat message", {
            username: socket.data.username || "Guest",
            message: text,
            time: new Date().toLocaleTimeString()
        });
    });

    socket.on("disconnect", () => {
        if (socket.data.username) {
            io.emit("system", socket.data.username + " left the chat");
        }

        io.emit("users", io.engine.clientsCount);
    });
});

server.listen(3000, () => {
    console.log("Chat server running at http://localhost:3000");
});
