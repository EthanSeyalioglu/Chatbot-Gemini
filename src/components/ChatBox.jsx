import {useState} from "react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

async function GeminiResponder(prompt) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return response.text;
}

const ChatBox = () => {
    const [message, setMessage] = useState("");
    const [pastMessages, setPastMessages] = useState([]);
    const [responseLoading, setResponseLoading] = useState(false);

    const handleMessage = (e) => {
        setMessage(e.target.value);
    }

    const handleSendMessage = async () => {
        if (message) {
            const userMessage = {text: message, sender: "user"};
            setPastMessages(prev => [...prev, userMessage]);
            setMessage("");

            try{
                setResponseLoading(true);
                const botText = await GeminiResponder(userMessage.text);
                setResponseLoading(false);
                const botResponse = {text: botText, sender: "bot"};
                setPastMessages(prev => [...prev, botResponse]);
            } catch (error) {
                console.error("Gemini API error:", error);
            }
        }
    }

    return (
        <div className="main-box">
            <div className="box-contents">
                <div className="message-box">
                    {pastMessages.map((msg, i) => (
                        <div className="chat-container" key={i}>
                            <p className={msg.sender === "user" ? "message-bubble-user" : "message-bubble-bot"}>{msg.text}</p>
                        </div>
                    ))}
                    {responseLoading &&
                        <div className="chat-container">
                            <p className="loading">awaiting response...</p>
                        </div>}
                </div>
                <div className="bottom-bar">
                    <input className="input-bubble" type="text" placeholder=" Type a message" value={message}
                           onChange={handleMessage}/>
                    <button className="send-button" onClick={handleSendMessage}>Send</button>
                </div>
            </div>
        </div>
    );
}

export default ChatBox;