import { useState, useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);
  const [interactions, setInteractions] = useState(0);

  const hasAlerted = useRef(false);

  const increase = () => {
    setCount(prev => prev + 1);
    setInteractions(prev => prev + 1);
  };

  const decrease = () => {
    setCount(prev => prev - 1);
    setInteractions(prev => prev - 1);
  };

  const addMessage = () => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, text]);
    setText("");
    setInteractions(prev => prev + 1);
  };

  useEffect(() => {
    if (interactions === 5 && !hasAlerted.current) {
      alert("You reached 5 interactions!");
      hasAlerted.current = true;
    }
  }, [interactions]);

  return (
    <div className="page">

      {/* TOP TITLE */}
      <h1 className="title">React Counter App</h1>

      {/* MAIN BOX */}
      <div className="box">

        {/* Interaction Output */}
        <h3>Counter: {interactions}</h3>

        {/* Counter */}
        <h2 className="count">{count}</h2>

        {/* Buttons */}
        <div className="buttons">
          <button onClick={increase}>Increase</button>
          <button onClick={decrease}>Decrease</button>
          <button onClick={() => {
            setCount(0);
            setInteractions(0);
            hasAlerted.current = false;
          }}>
            Reset
          </button>
        </div>

        <hr />

        {/* Typing bar */}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
        />

        <button onClick={addMessage}>Send</button>

        {/* Live typing */}
        {text && <p className="typing">Typing: {text}</p>}

        {/* Messages output */}
        <div className="messages">
          {messages.map((msg, i) => (
            <p key={i}>{msg}</p>
          ))}

          {interactions === 5 && (
            <p className="goal"> You achieved your goal!</p>
          )}
        </div>

      </div>
    </div>
  );
}