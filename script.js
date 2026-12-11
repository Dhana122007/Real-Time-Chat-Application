
const socket = io();

const joinForm = document.getElementById("joinForm");
const usernameInput = document.getElementById("username");

const joinPanel = document.getElementById("joinPanel");
const chatPanel = document.getElementById("chatPanel");

const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

const messages = document.getElementById("messages");
const userCount = document.getElementById("userCount");

// Join the chat
joinForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();

    if (!username) return;

    socket.emit("join", username);

    joinPanel.hidden = true;
    chatPanel.hidden = false;

    messageInput.focus();
});

// Send a message
messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (!message) return;

    socket.emit("chat message", message);

    messageInput.value = "";
});

// Display received messages
socket.on("chat message", function(data) {
    const li = document.createElement("li");

    const name = document.createElement("strong");
    name.textContent = data.username + ": ";

    const text = document.createElement("span");
    text.textContent = data.message;

    const time = document.createElement("small");
    time.textContent = data.time;

    li.append(name, text, time);
    messages.appendChild(li);

    messages.scrollTop = messages.scrollHeight;
});

// Display join and leave notifications
socket.on("system", function(message) {
    const li = document.createElement("li");

    li.className = "system";
    li.textContent = message;

    messages.appendChild(li);
    messages.scrollTop = messages.scrollHeight;
});

// Update online users
socket.on("users", function(count) {
    userCount.textContent = count;
});
