import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { ChatProvider } from "./context/ChatContext";

function App() {
  return (
    <ChatProvider>
      <div className="flex h-screen w-full overflow-hidden bg-gray-950">
        <div className="hidden md:block">
          <Sidebar />
        </div>
        <ChatWindow />
      </div>
    </ChatProvider>
  );
}

export default App;
