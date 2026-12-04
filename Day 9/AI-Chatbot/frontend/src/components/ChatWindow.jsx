import { Bot } from "lucide-react";
import { useChat } from "../context/ChatContext";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const { messages, loading, error } = useChat();

  return (
    <main className="flex h-screen min-w-0 flex-1 flex-col bg-gray-950 text-white">
      <header className="border-b border-gray-800 p-5">
        <h1 className="text-xl font-semibold">AI Assistant</h1>
        <p className="text-sm text-gray-400">Powered by Google Gemini</p>
      </header>

      <section className="flex-1 overflow-y-auto p-5">
        <div className="mx-auto max-w-3xl">
          {messages.length === 0 && (
            <div className="mt-32 text-center">
              <Bot size={45} className="mx-auto mb-4 text-emerald-500" />
              <h2 className="mb-3 text-3xl font-bold">How can I help you today?</h2>
              <p className="text-gray-400">Ask me anything and get an AI response.</p>
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {loading && (
            <div className="mb-5 animate-pulse text-emerald-400">Gemini is thinking...</div>
          )}

          {error && (
            <div className="mb-5 rounded-xl bg-red-950 p-3 text-red-300">{error}</div>
          )}
        </div>
      </section>

      <footer className="border-t border-gray-800 p-4">
        <div className="mx-auto max-w-3xl">
          <ChatInput />
          <p className="mt-3 text-center text-xs text-gray-500">
            AI can make mistakes. Verify important information.
          </p>
        </div>
      </footer>
    </main>
  );
}
