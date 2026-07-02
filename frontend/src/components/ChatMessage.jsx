import React, { useState } from 'react';
import { FiCopy, FiCheck, FiThumbsUp, FiThumbsDown, FiVolume2, FiFileText, FiImage, FiCpu, FiUser } from 'react-icons/fi';

const ChatMessage = ({ message }) => {
  const { role, content, timestamp, attachments = [] } = message;
  const isUser = role === 'user';
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'like' or 'dislike'
  const [speaking, setSpeaking] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech synthesis not supported in this browser.');
    }
  };

  // Helper function to format content and extract basic code blocks or bold text
  const renderFormattedContent = (text) => {
    if (!text) return null;

    // Detect code blocks: ```code```
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.slice(3, -3).trim().split('\n');
        const language = lines[0] && !lines[0].includes(' ') ? lines[0] : 'code';
        const codeContent = language === 'code' ? lines.join('\n') : lines.slice(1).join('\n');

        return (
          <div key={index} className="my-3 rounded-lg overflow-hidden border border-slate-900 shadow-2xl font-mono text-xs w-full max-w-full">
            <div className="bg-[#0b0b0f] px-4 py-1.5 flex items-center justify-between border-b border-slate-900 text-slate-500 text-[10px]">
              <span>{language.toUpperCase()}</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(codeContent);
                  alert('Code copied to clipboard');
                }}
                className="hover:text-white transition-colors"
              >
                Copy
              </button>
            </div>
            <pre className="bg-[#050508]/90 p-4 text-red-100 overflow-x-auto select-text custom-scrollbar">
              <code>{codeContent}</code>
            </pre>
          </div>
        );
      }

      // Inline code and bold text processing
      const subParts = part.split(/(`[^`\n]+`|\*\*[^*]+\*\*)/g);
      return (
        <span key={index} className="whitespace-pre-wrap leading-relaxed">
          {subParts.map((subPart, subIndex) => {
            if (subPart.startsWith('`') && subPart.endsWith('`')) {
              return (
                <code key={subIndex} className="px-1.5 py-0.5 rounded bg-slate-950 text-red-400 font-mono text-xs border border-slate-900">
                  {subPart.slice(1, -1)}
                </code>
              );
            }
            if (subPart.startsWith('**') && subPart.endsWith('**')) {
              return (
                <strong key={subIndex} className="font-bold text-white">
                  {subPart.slice(2, -2)}
                </strong>
              );
            }
            return subPart;
          })}
        </span>
      );
    });
  };

  const formattedTime = new Date(timestamp || Date.now()).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex w-full mb-6 animate-fade-in ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex items-start max-w-[85%] sm:max-w-[75%] space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`size-8 rounded-lg flex items-center justify-center flex-shrink-0 border transition-all ${
          isUser
            ? 'bg-slate-950 border-slate-800 shadow-[0_0_10px_rgba(255,255,255,0.02)]'
            : 'bg-gradient-to-b from-[#1b0a0e] to-[#0c0c10] border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.1)]'
        }`}>
          {isUser ? (
            <FiUser className="size-4 text-slate-300" />
          ) : (
            <FiCpu className="size-4 text-red-500 animate-pulse" />
          )}
        </div>

        {/* Message Bubble Container */}
        <div className="flex flex-col">
          {/* Metadata */}
          <div className={`flex items-center space-x-2 mb-1.5 text-[10px] font-mono text-slate-500 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <span className={isUser ? 'text-slate-400 font-medium' : 'text-red-500 font-semibold'}>
              {isUser ? 'OPERATOR' : 'NEXUS AI'}
            </span>
            <span>•</span>
            <span>{formattedTime}</span>
          </div>

          {/* Actual Bubble */}
          <div className={`relative px-4 py-3 rounded-2xl shadow-xl transition-all duration-300 ${
            isUser
              ? 'bg-[#14141c] border border-slate-800 text-white rounded-tr-none'
              : 'glass-panel border-l-4 border-l-red-500 text-slate-200 rounded-tl-none'
          }`}>
            {/* Attachments rendering */}
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {attachments.map((file, idx) => {
                  const isImg = file.type === 'image';
                  return (
                    <div
                      key={idx}
                      className="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950/70 border border-slate-900 max-w-[260px] overflow-hidden"
                    >
                      {isImg ? (
                        <>
                          <div className="relative size-12 rounded bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden cursor-zoom-in">
                            {file.url ? (
                              <img src={file.url} alt={file.name} className="object-cover w-full h-full" />
                            ) : (
                              <FiImage className="size-5 text-red-500" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-mono text-slate-300 truncate">{file.name}</p>
                            <span className="text-[9px] font-mono text-slate-500">{file.size}</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="size-10 rounded bg-red-950/30 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                            <FiFileText className="size-5 text-red-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-mono text-slate-300 truncate">{file.name}</p>
                            <span className="text-[9px] font-mono text-slate-500">PDF Document</span>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Content text */}
            <div className="text-sm font-sans tracking-wide break-words select-text">
              {renderFormattedContent(content)}
            </div>
          </div>

          {/* Action Row */}
          {!isUser && (
            <div className="flex items-center space-x-2 mt-2 px-1 text-slate-500">
              {/* Copy */}
              <button
                onClick={handleCopy}
                className="hover:text-white p-1 rounded hover:bg-slate-900 transition-colors"
                title="Copy contents"
              >
                {copied ? <FiCheck className="size-3.5 text-emerald-500" /> : <FiCopy className="size-3.5" />}
              </button>

              {/* Speak */}
              <button
                onClick={handleSpeak}
                className={`hover:text-white p-1 rounded hover:bg-slate-900 transition-colors ${speaking ? 'text-red-500' : ''}`}
                title={speaking ? 'Stop Speech' : 'Listen'}
              >
                <FiVolume2 className={`size-3.5 ${speaking ? 'animate-bounce' : ''}`} />
              </button>

              <div className="h-3 w-px bg-slate-800/80 mx-1" />

              {/* Thumbs Up */}
              <button
                onClick={() => setFeedback(feedback === 'like' ? null : 'like')}
                className={`hover:text-white p-1 rounded hover:bg-slate-900 transition-colors ${feedback === 'like' ? 'text-red-500' : ''}`}
                title="Thumbs Up"
              >
                <FiThumbsUp className="size-3.5" />
              </button>

              {/* Thumbs Down */}
              <button
                onClick={() => setFeedback(feedback === 'dislike' ? null : 'dislike')}
                className={`hover:text-white p-1 rounded hover:bg-slate-900 transition-colors ${feedback === 'dislike' ? 'text-red-500' : ''}`}
                title="Thumbs Down"
              >
                <FiThumbsDown className="size-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
