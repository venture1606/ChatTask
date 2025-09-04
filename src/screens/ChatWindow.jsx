import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const dummyMessages = [
  { from: "Alice", text: "Hey, how are you?" },
  { from: "Me", text: "Doing good, thanks! You?" },
  { from: "Alice", text: "All good here 😊" }
];

function ChatWindow() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [aiOutput, setAiOutput] = useState("");

  return (
    <div className="Screen">
      <button onClick={() => navigate("/")}>⬅ Back</button>
      <h2>Chat with {chatId}</h2>

      <div className="Messages">
        {dummyMessages.map((msg, i) => (
          <div key={i} className={`Msg ${msg.from === "Me" ? "Me" : ""}`}>
            <strong>{msg.from}: </strong> {msg.text}
          </div>
        ))}
      </div>

      <div className="AiTools">
        <button
          onClick={() =>
            setAiOutput("📝 Thread Summary: This is a friendly casual conversation.")
          }
        >
          Summarize Thread
        </button>
        <button
          onClick={() =>
            setAiOutput(
              "💡 Smart Reply: 'Glad to hear that! Any weekend plans?'"
            )
          }
        >
          Smart Reply Suggestion
        </button>
      </div>

      {aiOutput && <div className="AiOutput">{aiOutput}</div>}
    </div>
  );
}

export default ChatWindow;
