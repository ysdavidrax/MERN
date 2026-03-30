import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function Chat() {

    const location = useLocation();
    const advocateType = location.state?.type || "general";

    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);

    const sendMessage = async () => {
        if (!message) return;

        setChat(prev => [...prev, { sender: "user", text: message }]);
        try {

            const res = await axios.post("http://localhost:8000/api/chat", {
                message,
                advocateType,
            });
            console.log(message);
            setMessage("");
            setChat(prev => [...prev, { sender: "bot", text: res.data.reply }]);

        } catch (error) {

            setChat(prev => [
                ...prev,
                { sender: "bot", text: "Server error. Please try again later." }
            ]);

            console.error(error);
        }

        setMessage("");
    };
    return (
        <div className="flex h-screen">

            {/* Sidebar */}
            <div className="w-1/4 bg-white border-r p-4">
                <h2 className="text-xl font-bold mb-4">Advocates</h2>

                <div className="cursor-pointer p-2 hover:bg-gray-100">
                    Criminal Lawyer ⚖️
                </div>

                <div className="cursor-pointer p-2 hover:bg-gray-100">
                    Civil Lawyer 📜
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">

                {/* Header */}
                <div className="p-4 border-b">
                    <h2 className="text-xl font-semibold">
                        Chat with {advocateType} Lawyer
                    </h2>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4">
                    {chat.map((msg, index) => (
                        <div
                            key={index}
                            className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                                }`}
                        >
                            <div
                                className={`p-3 rounded-lg max-w-xs ${msg.sender === "user"
                                    ? "bg-indigo-500 text-white"
                                    : "bg-gray-200"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t flex">
                    <input
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="flex-1 border p-2 rounded"
                        placeholder="Type message..."
                    />

                    <button
                        onClick={sendMessage}
                        className="ml-2 bg-indigo-500 text-white px-4 rounded"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}