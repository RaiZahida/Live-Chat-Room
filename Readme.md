# 💬 Real-Time Chat Application

A full-stack real-time chat application built with React, Node.js, Express, and Socket.IO. This application enables users to join chat rooms, send messages, share files, and communicate in real-time.

---

## ✨ Features

- **Room-based Chatting**: Create or join chat rooms to chat with multiple users
- **Real-time Messaging**: Instant message delivery using WebSocket connections
- **File Sharing**: Share images and other files with room members
- **Emoji Support**: Built-in emoji picker for expressing yourself
- **Typing Indicators**: See when other users are typing
- **User Presence**: View list of users currently in the room
- **Join/Leave Notifications**: System messages when users join or leave
- **Responsive Design**: Clean and intuitive user interface

---

## 🏗️ Project Structure

```
chatApp/
├── Backend/
│   ├── index.js          # Express server with Socket.IO
│   ├── package.json      # Backend dependencies
│   └── package-lock.json
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js        # Main React component with room joining
│   │   ├── chat.js       # Chat room component
│   │   ├── socket.js     # Socket.IO client configuration
│   │   ├── App.css       # Main styles
│   │   └── index.js      # React entry point
│   ├── package.json      # Frontend dependencies
│   └── package-lock.json
└── Readme.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   cd /home/rai-zahida/Desktop/chatApp
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd Backend
   npm install
   cd ..
   ```

3. **Install Frontend Dependencies**:
   ```bash
   cd Frontend
   npm install
   cd ..
   ```

---

## 🏃 Running the Application

### Start the Backend Server

```bash
cd Backend
npm start
```

The server will start on **port 5000**.

### Start the Frontend Application

```bash
cd Frontend
npm start
```

The React app will open at **http://localhost:3000**.

---

## 📖 How to Use

1. **Join a Room**:
   - Enter your name in the "Enter your name" field
   - Enter a room name (create new or join existing)
   - Click "Join Room" to enter

2. **Send Messages**:
   - Type your message in the input field
   - Press Enter or click "Send" to send

3. **Share Files**:
   - Click the 📎 button to attach files
   - Images will be displayed directly in the chat
   - Other files show as download links

4. **Add Emojis**:
   - Click the 😄 button to open the emoji picker
   - Select any emoji to add it to your message

5. **Leave Room**:
   - Click the ⏏️ button to leave the current room

---

## 🖼️ Screenshots

### Joining a Room
![join Room](./Frontend/src/images/join.png)



---

### Chat Interface
![Chat Screen](./Frontend/src/images/live-chat.png)



---

## 🛠️ Technologies Used

### Backend
- **Express.js**: Web framework for Node.js
- **Socket.IO**: Real-time bidirectional event-based communication
- **CORS**: Cross-origin resource sharing middleware

### Frontend
- **React.js**: UI library for building user interfaces
- **Socket.IO Client**: Client library for Socket.IO
- **Emoji Picker React**: Emoji picker component
- **CSS3**: Styling

---

## 📡 API & Events

### Socket Events (Client → Server)

| Event | Payload | Description |
|-------|---------|-------------|
| `joinRoom` | `roomName, username` | Join a specific room |
| `send-message` | `{room, sender, text, time}` | Send a text message |
| `send-file` | `{room, sender, text, fileName, fileType, data, time}` | Send a file |
| `typing` | `{room, username, isTyping}` | Notify typing status |

### Socket Events (Server → Client)

| Event | Payload | Description |
|-------|---------|-------------|
| `receive-message` | `{sender, text, time, fileData?}` | Receive a message |
| `update-users` | `Array<string>` | Update user list in room |
| `typing` | `{username, isTyping}` | Receive typing status |

---

## 🔧 Configuration

- **Backend Port**: 5000 (configured in `Backend/index.js`)
- **Frontend Port**: 3000 (default React port)
- **Socket URL**: `http://localhost:5000` (configured in `Frontend/src/socket.js`)

---

## 📝 License

This project is open source and available under the [ISC License](Backend/package.json).

---

## 👤 Author

*Zahida Parveen*

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Enjoy chatting! 💬**

