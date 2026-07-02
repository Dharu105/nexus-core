import React, { useState } from 'react';
import { FiMenu, FiTrash2, FiCpu, FiActivity, FiChevronDown } from 'react-icons/fi';

const Navbar = ({
  sidebarOpen,
  setSidebarOpen,
  activeChatTitle,
  onClearHistory,
  currentModel,
  onModelChange,
}) => {
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  const models = [
    { id: 'nexus-v2', name: 'NEXUS Quantum v2', tag: 'Core', desc: 'Optimized logic & creativity' },
    { id: 'kronos-red', name: 'KRONOS Crimson', tag: 'Expert', desc: 'Heavy logic & code generation' },
    { id: 'neural-flow', name: 'NEURAL Flow (Fast)', tag: 'Speed', desc: 'Ultra-low latency responses' },
  ];

  const selectedModel = models.find((m) => m.id === currentModel) || models[0];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 bg-[#0c0c10]/80 backdrop-blur-md border-b border-slate-900/60">
      {/* Left side: Toggle button & Chat title */}
      <div className="flex items-center space-x-3 overflow-hidden">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white transition-all focus:outline-none border border-transparent hover:border-slate-800"
          title="Toggle Sidebar"
        >
          <FiMenu className="size-5" />
        </button>

        <div className="h-6 w-px bg-slate-800/80 hidden md:block" />

        <div className="hidden md:flex flex-col text-left overflow-hidden">
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">
            AI AGENT ONLINE
          </span>
          <h1 className="text-sm font-semibold text-red-500 truncate max-w-[240px] font-mono tracking-widest drop-shadow-[0_0_10px_rgba(255,0,0,0.6)]">
            NEXUS // CORE
          </h1>
        </div>
      </div>

      {/* Middle: Model Engine Selector */}
      <div className="relative">
        <button
          onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-950/60 border border-slate-900 hover:border-red-500/30 text-xs font-mono text-slate-300 hover:text-white transition-all"
        >
          <FiCpu className="text-red-500 size-3.5" />
          <span className="max-w-[120px] sm:max-w-none truncate">{selectedModel.name}</span>
          <FiChevronDown className={`size-3 transition-transform duration-200 ${modelDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {modelDropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setModelDropdownOpen(false)}
            />
            <div className="absolute right-0 mt-2 w-72 rounded-lg bg-[#0e0e14] border border-slate-900 shadow-2xl z-50 p-2 overflow-hidden animate-pulse-glow">
              <div className="px-3 py-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest border-b border-slate-900 mb-1">
                Select Engine
              </div>
              <div className="space-y-1">
                {models.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      onModelChange(model.id);
                      setModelDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-md transition-all flex flex-col ${currentModel === model.id
                        ? 'bg-red-950/30 border-l-2 border-red-500 text-white'
                        : 'hover:bg-slate-900/60 text-slate-400 hover:text-slate-200 border-l-2 border-transparent'
                      }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-semibold font-mono">{model.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider ${currentModel === model.id
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-slate-800 text-slate-400'
                        }`}>
                        {model.tag}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 mt-0.5">{model.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Right side: System health / latency and Reset session button */}
      <div className="flex items-center space-x-4">
        {/* Latency/Status */}
        <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-400 font-mono">
          <FiActivity className="text-red-500 size-3.5 animate-pulse" />
          <span className="text-[10px] text-slate-500 uppercase">LATENCY:</span>
          <span className="text-white">24ms</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>

        <div className="h-6 w-px bg-slate-800/80 hidden sm:block" />

        {/* Clear/Reset button */}
        <button
          onClick={onClearHistory}
          className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border border-slate-900 hover:border-red-950 hover:bg-red-950/20 text-slate-400 hover:text-red-500 text-xs font-mono transition-all"
          title="Clear Current Terminal History"
        >
          <FiTrash2 className="size-3.5" />
          <span className="hidden lg:inline">PURGE CACHE</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
