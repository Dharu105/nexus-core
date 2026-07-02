import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiImage, FiFileText, FiMic, FiMicOff, FiX, FiLoader } from 'react-icons/fi';

const ChatInput = ({ onSendMessage, disabled }) => {
  const [text, setText] = useState('');
  const [files, setFiles] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recTimer, setRecTimer] = useState(0);

  const imageInputRef = useRef(null);
  const pdfInputRef = useRef(null);
  const textareaRef = useRef(null);
  const timerRef = useRef(null);

  // Auto-resize textarea to fit text
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [text]);

  // Voice recording timer simulation
  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecTimer((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
      setRecTimer(0);
    }

    return () => clearInterval(timerRef.current);
  }, [isRecording]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Image upload triggers
  const triggerImageUpload = () => {
    imageInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      const newFile = {
        id: Math.random().toString(36).substring(7),
        type: 'image',
        name: selected.name,
        size: (selected.size / 1024).toFixed(1) + ' KB',
        url: URL.createObjectURL(selected),
        raw: selected,
      };
      setFiles((prev) => [...prev, newFile]);
    }
    // Reset file target so the same file can be uploaded again
    e.target.value = '';
  };

  // PDF upload triggers
  const triggerPdfUpload = () => {
    pdfInputRef.current?.click();
  };

  const handlePdfChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      const newFile = {
        id: Math.random().toString(36).substring(7),
        type: 'pdf',
        name: selected.name,
        size: (selected.size / 1024).toFixed(1) + ' KB',
        raw: selected,
      };
      setFiles((prev) => [...prev, newFile]);
    }
    // Reset
    e.target.value = '';
  };

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  // Voice typing simulator
  const toggleVoiceRecording = () => {
    if (isRecording) {
      // Stopping recording - transcribe a mock query
      setIsRecording(false);
      const mockQueries = [
        "Explain the neural network's decision boundaries.",
        "How can we integrate the Nexus API in production?",
        "Refactor this function to be asynchronous and error-proof.",
        "Describe the visual components present in this diagram.",
      ];
      const randomQuery = mockQueries[Math.floor(Math.random() * mockQueries.length)];
      setText((prev) => (prev ? prev + ' ' + randomQuery : randomQuery));
    } else {
      // Starting recording
      setIsRecording(true);
    }
  };

  const handleSend = () => {
    if (disabled || isRecording) return;
    if (!text.trim() && files.length === 0) return;

    onSendMessage(text, files);
    setText('');
    setFiles([]);
    // Reset input textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="p-4 bg-[#0a0a0d] border-t border-slate-900/80">
      <div className="max-w-4xl mx-auto">
        {/* Hidden inputs */}
        <input
          type="file"
          ref={imageInputRef}
          onChange={handleImageChange}
          accept="image/*"
          className="hidden"
        />
        <input
          type="file"
          ref={pdfInputRef}
          onChange={handlePdfChange}
          accept="application/pdf"
          className="hidden"
        />

        {/* Attachment preview bar */}
        {files.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3 px-1">
            {files.map((file) => (
              <div
                key={file.id}
                className="group relative flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300"
              >
                {file.type === 'image' ? (
                  <FiImage className="text-red-500 flex-shrink-0" />
                ) : (
                  <FiFileText className="text-red-500 flex-shrink-0" />
                )}
                <span className="truncate max-w-[140px] font-mono">{file.name}</span>
                <span className="text-[10px] text-slate-500 font-mono">({file.size})</span>
                <button
                  onClick={() => removeFile(file.id)}
                  className="p-0.5 rounded-full hover:bg-slate-800 hover:text-red-500 text-slate-500 transition-colors"
                >
                  <FiX className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Text Input area */}
        <div className="relative flex items-end w-full rounded-2xl bg-slate-950 border border-slate-900 hover:border-red-950 focus-within:border-red-500/50 transition-all p-2 pr-3">
          {/* File attachment triggers */}
          <div className="flex items-center space-x-1.5 self-center pb-0.5 pl-1.5">
            {/* Image attachment */}
            <button
              onClick={triggerImageUpload}
              disabled={disabled || isRecording}
              className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-900 transition-all disabled:opacity-40 disabled:hover:bg-transparent"
              title="Attach Image"
            >
              <FiImage className="size-4.5" />
            </button>
            {/* PDF attachment */}
            <button
              onClick={triggerPdfUpload}
              disabled={disabled || isRecording}
              className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-900 transition-all disabled:opacity-40 disabled:hover:bg-transparent"
              title="Attach PDF Document"
            >
              <FiFileText className="size-4.5" />
            </button>
          </div>

          {/* Voice active state vs text inputs */}
          {isRecording ? (
            <div className="flex-1 flex items-center justify-between h-[42px] px-4 mx-2 rounded-xl bg-red-950/20 border border-red-500/20">
              <div className="flex items-center space-x-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-xs font-mono text-red-500 font-semibold tracking-wider">
                  VOICE INPUT RECORDING
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {formatTimer(recTimer)}
                </span>
              </div>
              {/* Wave animations */}
              <div className="flex items-center space-x-0.5 h-4">
                <div className="w-[2px] h-full bg-red-500 wave-bar" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-[2px] h-full bg-red-500 wave-bar" style={{ animationDelay: '0.3s' }}></div>
                <div className="w-[2px] h-full bg-red-500 wave-bar" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-[2px] h-full bg-red-500 wave-bar" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-[2px] h-full bg-red-500 wave-bar" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          ) : (
            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={handleTextChange}
              onKeyDown={handleKeyDown}
              disabled={disabled}
              placeholder={disabled ? "Neural connection active..." : "Query Nexus Engine... (Shift+Enter for new line)"}
              className="flex-1 max-h-40 min-h-[42px] py-2.5 px-3 bg-transparent border-0 text-slate-100 text-sm font-sans tracking-wide focus:ring-0 focus:outline-none resize-none placeholder-slate-600 disabled:opacity-50 select-text"
            />
          )}

          {/* Action triggers: Voice & Send */}
          <div className="flex items-center space-x-1.5 self-center pb-0.5">
            {/* Voice Dictation */}
            <button
              onClick={toggleVoiceRecording}
              disabled={disabled}
              className={`p-2.5 rounded-xl transition-all border ${
                isRecording
                  ? 'bg-red-600 hover:bg-red-500 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                  : 'bg-slate-900 text-slate-500 hover:text-white border-slate-900 hover:border-slate-800'
              } disabled:opacity-40`}
              title={isRecording ? "Stop voice analysis and transcribe" : "Start voice analysis"}
            >
              {isRecording ? <FiMicOff className="size-4" /> : <FiMic className="size-4" />}
            </button>

            {/* Send */}
            <button
              onClick={handleSend}
              disabled={disabled || isRecording || (!text.trim() && files.length === 0)}
              className={`p-2.5 rounded-xl border font-semibold transition-all ${
                (text.trim() || files.length > 0) && !disabled && !isRecording
                  ? 'bg-white hover:bg-slate-100 text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.1)] cursor-pointer'
                  : 'bg-slate-950 text-slate-700 border-slate-900 cursor-not-allowed'
              }`}
              title="Transmit command"
            >
              {disabled ? (
                <FiLoader className="size-4 animate-spin text-red-500" />
              ) : (
                <FiSend className="size-4" />
              )}
            </button>
          </div>
        </div>

        {/* Footer info/metadata */}
        <div className="flex items-center justify-between mt-2 px-2 text-[10px] font-mono text-slate-600">
          <span>AI outputs can be incorrect. Verify critical info.</span>
          <span className="hidden sm:inline">NEXUS_v2 // COMPILER_ONLINE</span>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
