import React from 'react';
import { FiPlus, FiMessageSquare, FiTrash2, FiUser, FiSettings, FiMenu, FiCpu } from 'react-icons/fi';

const Sidebar = ({
  isOpen,
  setIsOpen,
  chats = [],
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
}) => {
  // Group chats by date category
  const groupChats = () => {
    const today = [];
    const yesterday = [];
    const older = [];

    const now = new Date();
    const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const yesterdayDate = todayDate - 24 * 60 * 60 * 1000;

    chats.forEach((chat) => {
      const chatTime = new Date(chat.timestamp || Date.now()).getTime();
      if (chatTime >= todayDate) {
        today.push(chat);
      } else if (chatTime >= yesterdayDate) {
        yesterday.push(chat);
      } else {
        older.push(chat);
      }
    });

    return { today, yesterday, older };
  };

  const { today, yesterday, older } = groupChats();

  const renderChatList = (title, items) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 font-mono">
          {title}
        </h3>
        <div className="space-y-1">
          {items.map((chat) => {
            const isActive = chat.id === activeChatId;
            return (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-red-950/40 to-slate-900 border-l-2 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.05)]'
                    : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 border-l-2 border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3 overflow-hidden w-full">
                  <FiMessageSquare
                    className={`flex-shrink-0 size-4 ${isActive ? 'text-red-500' : 'text-slate-500 group-hover:text-slate-400'}`}
                  />
                  <span className="text-sm font-medium truncate tracking-wide">
                    {chat.title || 'Untitled Conversation'}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteChat(chat.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 hover:text-red-500 text-slate-500 transition-opacity p-1 rounded hover:bg-slate-800"
                  title="Delete Chat"
                >
                  <FiTrash2 className="size-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col w-72 bg-[#0c0c10] border-r border-slate-900/80 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header/Logo */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-900/60">
          <div className="flex items-center space-x-2">
            <div className="relative flex items-center justify-center size-8 rounded-lg bg-gradient-to-br from-red-600 to-red-900 shadow-[0_0_15px_rgba(239,68,68,0.4)]">
              <FiCpu className="size-4 text-white animate-pulse" />
              <div className="absolute inset-0 size-full rounded-lg bg-red-500 opacity-20 blur-sm animate-ping" />
            </div>
            <span className="text-md font-bold tracking-[0.2em] text-white font-mono">
              NEXUS <span className="text-red-500">//</span> CORE
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
          >
            <FiMenu className="size-5" />
          </button>
        </div>

        {/* Action Button: New Chat */}
        <div className="p-4">
          <button
            onClick={() => {
              onNewChat();
              // Auto close on mobile
              if (window.innerWidth < 1024) {
                setIsOpen(false);
              }
            }}
            className="relative w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.25)] hover:shadow-[0_0_20px_rgba(239,68,68,0.5)] overflow-hidden group"
          >
            <FiPlus className="size-4 transition-transform group-hover:rotate-90 duration-300" />
            <span>New Session</span>
            <div className="absolute inset-0 w-full h-full bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>

        {/* Scrollable Chat History List */}
        <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
          {chats.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center px-4">
              <div className="size-10 rounded-full bg-slate-900/50 flex items-center justify-center mb-3 border border-slate-800">
                <FiMessageSquare className="size-5 text-slate-600" />
              </div>
              <p className="text-xs text-slate-500 tracking-wide font-mono">
                NO ACTIVE ARCHIVES
              </p>
            </div>
          ) : (
            <>
              {renderChatList('Today', today)}
              {renderChatList('Yesterday', yesterday)}
              {renderChatList('Older Logs', older)}
            </>
          )}
        </div>

        {/* User profile / Settings section at the bottom */}
        <div className="p-4 border-t border-slate-900/60 bg-[#0a0a0d]">
          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-900">
            <div className="flex items-center space-x-3 overflow-hidden">
              <div className="relative size-9 rounded-full bg-slate-800 flex items-center justify-center border border-red-500/30 overflow-hidden flex-shrink-0">
                <FiUser className="size-4 text-slate-300" />
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-green-500 border-2 border-[#0a0a0d]" />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate font-mono">OPERATOR_01</p>
                <span className="text-[10px] text-red-500 font-mono tracking-widest uppercase">
                  LEVEL_05_AUTH
                </span>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors p-1.5 rounded-md hover:bg-slate-800">
              <FiSettings className="size-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
