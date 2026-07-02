import React, { useState, useRef, useEffect } from "react";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

const App = () => {

  // =========================
  // STATES
  // =========================
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState("chat-1");
  const [isLoading, setIsLoading] = useState(false);

  const [chats] = useState([
    {
      id: "chat-1",
      title: "AI Chat",
    },
  ]);

  const [messages, setMessages] = useState({
    "chat-1": [
      {
        id: 1,
        role: "assistant",
        content: "🚀 AI Assistant Ready. Ask anything or upload image/PDF.",
      },
    ],
  });

  const chatEndRef = useRef(null);

  // =========================
  // AUTO SCROLL
  // =========================
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  // =========================
  // SEND MESSAGE
  // =========================
  const handleSendMessage = async (text, files = []) => {

    if (!text?.trim() && files.length === 0) {
      return;
    }

    // =========================
    // USER MESSAGE
    // =========================
    const userMessage = {
      id: Date.now(),
      role: "user",
      content:
        text ||
        (files.length > 0
          ? `📎 Uploaded: ${files[0].name}`
          : ""),
    };

    setMessages((prev) => ({
      ...prev,
      [activeChatId]: [
        ...(prev[activeChatId] || []),
        userMessage,
      ],
    }));

    setIsLoading(true);

    try {

      // =========================
      // FORM DATA
      // =========================
      const formData = new FormData();

      formData.append("message", text || "");

      // IMAGE / PDF
      if (files.length > 0) {
        formData.append("file", files[0].raw);
      }

      // =========================
      // API CALL
      // =========================
      const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      // =========================
      // AI RESPONSE
      // =========================
      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          data.response ||
          "⚠️ No response from AI",
      };

      setMessages((prev) => ({
        ...prev,
        [activeChatId]: [
          ...(prev[activeChatId] || []),
          aiMessage,
        ],
      }));

    } catch (error) {

      console.error(error);

      const errorMessage = {
        id: Date.now() + 2,
        role: "assistant",
        content:
          "❌ Backend not connected or Ollama not running.",
      };

      setMessages((prev) => ({
        ...prev,
        [activeChatId]: [
          ...(prev[activeChatId] || []),
          errorMessage,
        ],
      }));
    }

    setIsLoading(false);
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
      />

      {/* MAIN */}
      <div className="flex flex-col flex-1">

        {/* NAVBAR */}
        <Navbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeChatTitle="🚀 AI Chatbot"
        />

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0d0d0d]">

          {(messages[activeChatId] || []).map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
            />
          ))}

          {/* LOADING */}
          {isLoading && (
            <div className="text-red-400 animate-pulse">
              🤖 AI is thinking...
            </div>
          )}

          <div ref={chatEndRef} />

        </div>

        {/* INPUT */}
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isLoading}
        />

      </div>
    </div>
  );
};

export default App;
