import { Bot, User } from "lucide-react";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-fit rounded-full bg-emerald-600 p-2">
          <Bot size={20} color="white" />
        </div>
      )}
      <div className={`max-w-[80%] rounded-2xl p-4 break-words whitespace-pre-wrap ${
        isUser ? "bg-emerald-600 text-white" : "bg-gray-800 text-gray-100"
      }`}>
        {message.content}
      </div>
      {isUser && (
        <div className="h-fit rounded-full bg-blue-600 p-2">
          <User size={20} color="white" />
        </div>
      )}
    </div>
  );
}
