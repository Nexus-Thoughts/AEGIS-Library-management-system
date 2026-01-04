
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { startLibrarianChat } from '../lib/gemini';

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      chatRef.current = startLibrarianChat();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text || '' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the library archives right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-[#EAB2A0] text-[#2D4356] flex items-center justify-center shadow-2xl shadow-[#EAB2A0]/30 hover:scale-110 transition-transform group"
        >
          <MessageSquare className="w-7 h-7 group-hover:rotate-12 transition-transform" />
        </button>
      ) : (
        <GlassCard 
          className="w-[380px] md:w-[450px] h-[600px] max-h-[85vh] flex flex-col overflow-hidden border-[#EAB2A0]/40 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] bg-[#2D4356]/90" 
          hoverable={false}
          accent="peach"
          noPadding={true}
        >
          {/* Header - Fixed */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#435B66]/60 backdrop-blur-2xl shrink-0">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-[#EAB2A0] flex items-center justify-center shadow-lg shadow-[#EAB2A0]/20">
                  <Bot className="w-6 h-6 text-[#2D4356]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#435B66]" />
              </div>
              <div>
                <p className="text-sm font-black text-white tracking-wide">E-Librarian</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#EAB2A0] animate-pulse" />
                  <p className="text-[9px] text-[#EAB2A0] font-black uppercase tracking-[0.1em]">Intelligence Active</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area - Scrollable */}
          <div 
            ref={scrollRef} 
            className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
          >
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center px-8 opacity-40 py-20">
                <Sparkles className="w-12 h-12 text-[#EAB2A0] mb-4 animate-bounce" />
                <h4 className="text-lg font-black text-white mb-2">Neural Interface Online</h4>
                <p className="text-xs text-white/60 leading-relaxed font-medium">
                  I can analyze literary trends, suggest rare artifacts, or guide your learning path. How shall we begin?
                </p>
              </div>
            )}
            
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end pl-12' : 'justify-start pr-12'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`relative px-5 py-4 rounded-[2rem] text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#EAB2A0] text-[#2D4356] font-bold rounded-tr-none shadow-xl shadow-[#EAB2A0]/10' 
                    : 'glass-base border border-white/10 text-white/90 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start animate-in fade-in duration-300">
                <div className="glass-base border border-white/10 px-5 py-4 rounded-[2rem] rounded-tl-none flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EAB2A0] animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EAB2A0] animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EAB2A0] animate-bounce" />
                  </div>
                  <span className="text-[10px] font-black text-[#EAB2A0] uppercase tracking-widest">Thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area - Fixed */}
          <div className="p-5 bg-[#435B66]/60 backdrop-blur-2xl border-t border-white/10 shrink-0">
            <div className="flex gap-3 items-center">
              <div className="flex-1 relative">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Query the archives..."
                  className="w-full bg-white/10 border border-white/10 rounded-2xl pl-5 pr-4 py-3.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#EAB2A0]/50 focus:bg-white/20 transition-all font-medium"
                />
              </div>
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-12 h-12 rounded-2xl bg-[#EAB2A0] text-[#2D4356] flex items-center justify-center disabled:opacity-30 disabled:grayscale transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#EAB2A0]/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-3 text-center text-[8px] text-white/20 font-black uppercase tracking-[0.2em]">
              Powered by A E G I S Neural Core
            </p>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
