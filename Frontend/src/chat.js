import { useState, useEffect, useRef } from "react";
import EmojiPicker from "emoji-picker-react";
import socket from "./socket";

export default function Chat({ username, room, leaveRoom }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [users, setUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState(new Set());

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const joinedRef = useRef(false);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Join room and setup listeners
  useEffect(() => {
    if (!joinedRef.current) {
      socket.emit("joinRoom", room, username);
      joinedRef.current = true;
    }

    const handleMessage = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    const handleUsers = (list) => {
      setUsers(list);
    };

    const handleTyping = ({ username: user, isTyping }) => {
      setTypingUsers((prev) => {
        const newSet = new Set(prev);
        if (isTyping) newSet.add(user);
        else newSet.delete(user);
        return newSet;
      });
    };

    socket.on("receive-message", handleMessage);
    socket.on("update-users", handleUsers);
    socket.on("typing", handleTyping);

    return () => {
      socket.off("receive-message", handleMessage);
      socket.off("update-users", handleUsers);
      socket.off("typing", handleTyping);
    };
  }, [room, username]);

  // Send text message
  const sendMessage = () => {
    if (!input.trim()) return;

    const msg = {
      room,
      sender: username,
      text: input,
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, msg]);
    socket.emit("send-message", msg);
    setInput("");
    socket.emit("typing", { room, username, isTyping: false });
  };

  // Handle typing
  const handleTypingInput = (e) => {
    setInput(e.target.value);
    socket.emit("typing", { room, username, isTyping: e.target.value.length > 0 });
  };

  // Send file
  const sendFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type.startsWith("image/")) {
      // Convert image to Base64
      const reader = new FileReader();
      reader.onload = () => {
        const imgData = {
          room,
          sender: username,
          text: "(Image)",
          fileName: file.name,
          fileType: file.type,
          data: reader.result,
          time: new Date().toLocaleTimeString(),
        };
        setMessages((prev) => [...prev, imgData]);
        socket.emit("send-file", imgData);
      };
      reader.readAsDataURL(file);
    } else {
      // Non-image file
      const fileMsg = {
        room,
        sender: username,
        text: `(File) ${file.name}`,
        fileName: file.name,
        fileType: file.type,
        time: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, fileMsg]);
      socket.emit("send-file", fileMsg);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div><strong>{room}</strong></div>
        <div style={{ fontSize: "0.5em", color: "white" }}>
          Members: {users.join(", ")}
        </div>
        <button
          onClick={leaveRoom}
          style={{
            background: "none",
            border: "none",
            fontSize: "1em",
            cursor: "pointer",
            color: "white",
            marginLeft: "500px",
            // marginBottom:"50px"
            transform: "translateY(-30px)"
          }}
          title="Leave Room"
        >
          ⏏️
        </button>
       
      </div>

      <div className="messages-area">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={
              msg.sender === "System"
                ? "system-message"
                : msg.sender === username
                  ? "message-wrapper right"
                  : "message-wrapper left"
            }
          >
            {msg.sender !== "System" && <div className="sender">{msg.sender}</div>}
            <div className="bubble">
              {msg.fileType && msg.fileType.startsWith("image/") ? (
                <img
                  src={msg.data}
                  alt={msg.fileName}
                  style={{ maxWidth: "200px", borderRadius: "8px" }}
                />
              ) : msg.fileName ? (
                <>📎 <strong>{msg.fileName}</strong></>
              ) : (
                msg.text
              )}
            </div>
            <div style={{ fontSize: "0.7em", color: "#888" }}>{msg.time}</div>
          </div>
        ))}
       
      
         
      
      </div>

      <div className="typing-indicator" style={{ fontSize: "0.8em", color: "#555" }}>
        {Array.from(typingUsers)
          .filter((u) => u !== username)
          .join(", ")}
        {typingUsers.size > 0 && " is typing..."}
      </div>

      <div className="input-area">
        {/* Emoji Picker */}
        <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>😄</button>
        {showEmojiPicker && (
          <div style={{ position: "absolute", bottom: "60px" }}>
            <EmojiPicker
              onEmojiClick={(emoji) => {
                setInput((prev) => prev + emoji.emoji);
                setShowEmojiPicker(false);
              }}
            />
          </div>
        )}

        {/* File Button */}
        <button onClick={() => fileInputRef.current.click()}>📎</button>
        <input type="file" ref={fileInputRef} style={{ display: "none" }} onChange={sendFile} />

        {/* Text Input */}
        <input
          type="text"
          placeholder="Type a message…"
          value={input}
          onChange={handleTypingInput}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>

    </div>
  );
}
