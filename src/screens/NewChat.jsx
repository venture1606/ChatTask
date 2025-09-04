import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewChat() {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");
  const navigate = useNavigate();

  return (
    <div className="Screen">
      <button onClick={() => navigate("/")}>⬅ Back</button>
      <h2>Start New Chat</h2>

      <input
        type="text"
        placeholder="Enter participant name"
        className="InputText"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={() =>
          setIcebreaker(`👋 Hi ${name || "there"}, hope your day is going well!`)
        }
        className="Button"
      >
        Generate Icebreaker
      </button>

      {icebreaker && <p className="AiOutput">{icebreaker}</p>}
    </div>
  );
}

export default NewChat;
