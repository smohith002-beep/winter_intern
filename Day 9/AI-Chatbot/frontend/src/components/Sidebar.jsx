import { MessageSquare, Plus, Bot } from "lucide-react";
import { useChat } from "../context/ChatContext";

export default function Sidebar() {
  const { newChat } = useChat();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-gray-900 p-4 text-white">
      <h2 className="mb-8 flex items-center gap-2 text-xl font-bold">
        <Bot className="text-emerald-400" />
        My ChatGPT
      </h2>
      <button
        onClick={newChat}
        className="flex items-center gap-2 rounded-xl border border-gray-700 p-3 hover:bg-gray-800"
      >
        <Plus size={20} />
        New Chat
      </button>
      <p className="mb-3 mt-8 text-xs text-gray-500">YOUR CHAT</p>
      <div className="flex items-center gap-2 p-2 text-gray-300">
        <MessageSquare size={17} />
        Current Conversation
      </div>
      <div className="mt-auto text-xs text-gray-500">AI Chatbot Project</div>
    </aside>
  );
}
