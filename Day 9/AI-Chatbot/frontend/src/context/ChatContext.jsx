import { createContext, useContext, useState } from "react";
import { sendMessage } from "../services/chatService";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const chat = async (text) => {
    if (!text.trim() || loading) return;

    setError("");
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text.trim(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setLoading(true);

    try {
      const reply = await sendMessage(text.trim());
      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: reply,
        },
      ]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to AI. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setMessages([]);
    setError("");
  };

  return (
    <ChatContext.Provider value={{ messages, loading, error, chat, newChat, setError }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
