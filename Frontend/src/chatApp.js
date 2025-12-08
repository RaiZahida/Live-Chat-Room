import { useState, useEffect } from "react";
import socket from "./socket";

function ChatApp({ username, room }) {
  const timestamp = new Date().toLocaleTimeString();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    socket.emit("join-room", room);
    socket.on("receive-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive-message");
    };
  }, [room]);

  function sendMessage() {
    if (newMessage.trim() === "") return;

    const msgData = {
      room,
      sender: username,
      text: newMessage,
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, msgData]);
    socket.emit("send-message", msgData);
    setNewMessage("");
  }

  return (
    <>
      <div>
        <div id="chat-header">
          <h2>{room}</h2>
        </div>
        <p id="entry">{username} joined the room at {timestamp}</p>
      </div>

      <div className="messages-area">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.sender === username ? "message-wrapper right" : "message-wrapper left"}
          >
            <div className="sender">{msg.sender}</div>
            <div className="bubble">{msg.text}</div>
            <div className="time">{msg.time}</div>
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type your message here..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </>
  );
}

export default ChatApp;
