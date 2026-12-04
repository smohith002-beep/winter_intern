import { useState } from "react";
import { Send } from "lucide-react";
import { useChat } from "../context/ChatContext";

export default function ChatInput() {
  const [input, setInput] = useState("");
  const { chat, loading } = useChat();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim() || loading) return;

    const text = input;
    setInput("");
    await chat(text);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 rounded-2xl border border-gray-700 bg-gray-800 p-3"
    >
      <textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleSubmit(event);
          }
        }}
        placeholder="Ask anything..."
        maxLength={4000}
        rows={1}
        disabled={loading}
        className="flex-1 resize-none bg-transparent p-2 text-white outline-none"
      />
      <button
        type="submit"
        disabled={!input.trim() || loading}
        className="rounded-xl bg-emerald-600 p-3 text-white hover:bg-emerald-700 disabled:opacity-40"
      >
        <Send size={20} />
      </button>
    </form>
  );
}
