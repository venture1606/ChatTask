import React from "react";
import { useNavigate } from "react-router-dom";
import chats from "../data/chats.json";

function ChatList() {
  const navigate = useNavigate();

  return (
    <div className="Screen">
      <h2>Chats</h2>
      <ul className="ChatList">
        {chats.map((chat) => (
          <li key={chat.id} className="ChatListItem" onClick={() => navigate(`/chat/${chat.id}`)}>
            <strong>{chat.name}</strong>
            <p>{chat.lastMessage}</p>
            <span>{chat.time}</span>
          </li>
        ))}
      </ul>
      <button onClick={() => navigate("/new-chat")}>➕ New Chat</button>
    </div>
  );
}

export default ChatList;
