import React from 'react';
import { useState } from 'react';
import OpenAPI from './OpenAPI.jsx';
import './chatbot.css';

function Chatbot() {

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    
    const sendMessage = async () => {

        const userMsg = { role: "user", content: input };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");

        const output = await OpenAPI(input, setLoading);
        const reply = output?.error || output?.choices?.[0]?.message?.content || "No Error, Still No response received, weird";
        setMessages((prev) => [...prev, { role: "assistant", content: reply },]);
    };

    return (
        <>
            <div className="bubble" onClick={() => setIsOpen(!isOpen)}>💬</div>

            {isOpen && (
                <div className="box">
                    <div className="header">OpenAI Chatbot</div>

                    <div className="messages">
                        {messages.map((msg, i) => (
                            <div key={i} className={msg.role}>
                                {msg.content}
                            </div>
                        ))}
                        {loading && <div className="assistant">Typing...</div>}
                    </div>

                    <div className="input">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message..."
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        />
                        <button onClick={sendMessage} disabled={loading}>
                            {loading ? "..." : "Send"}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
export default Chatbot