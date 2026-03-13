import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, Bot, User, Zap, Droplets, AlertCircle, BarChart3, Mic, MicOff } from 'lucide-react';
import { useVoiceAssistant } from '../contexts/VoiceAssistantContext';
import { useTranslation } from 'react-i18next';

const Assistant = () => {
  const { t, i18n } = useTranslation();
  const { isListening, toggleListening, lastCommand } = useVoiceAssistant();
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      type: 'system', 
      text: t('system_greeting'),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Update initial system message when language changes
  useEffect(() => {
    setMessages(prev => {
        const first = prev[0];
        if (first && first.id === 1) {
            return [{...first, text: t('system_greeting')}, ...prev.slice(1)];
        }
        return prev;
    });
  }, [i18n.language, t]);

  // Handle voice command insertion
  useEffect(() => {
    if (lastCommand) {
      setInput(lastCommand);
    }
  }, [lastCommand]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      type: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Mock system response based on language
    setTimeout(() => {
      const systemReply = {
        id: Date.now() + 1,
        type: 'system',
        text: getMockResponse(input),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, systemReply]);
    }, 1000);
  };

  const getMockResponse = (text) => {
    const query = text.toLowerCase();
    const lc_query = query.trim();
    
    // Check against translated quick commands or common keywords
    if (lc_query.includes('usage') || lc_query.includes('report') || query.includes(t('cmd_usage').toLowerCase())) return t('resp_usage');
    if (lc_query.includes('valve') && lc_query.includes('status') || query.includes(t('cmd_valve_status').toLowerCase())) return t('resp_valve_status');
    if (lc_query.includes('open') && lc_query.includes('3') || query.includes(t('cmd_open_valve').toLowerCase())) return t('resp_open_3');
    if (lc_query.includes('alert') || query.includes(t('cmd_alerts').toLowerCase())) return t('resp_alerts');
    
    return t('resp_default');
  };

  const quickCommands = [
    { text: t('cmd_usage'), icon: BarChart3, key: 'usage' },
    { text: t('cmd_valve_status'), icon: Droplets, key: 'status' },
    { text: t('cmd_open_valve'), icon: Zap, key: 'open' },
    { text: t('cmd_alerts'), icon: AlertCircle, key: 'alerts' },
  ];

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col font-sans">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('assistant')}</h1>
        <p className="text-slate-500 font-medium text-sm">{t('assistant_subtitle')}</p>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-50 rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-4 max-w-[75%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                    msg.type === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-slate-800 border border-slate-100'
                  }`}>
                    {msg.type === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`p-5 rounded-[28px] shadow-sm ${
                    msg.type === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                  }`}>
                    <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                    <span className={`text-[10px] block mt-2 font-bold uppercase tracking-widest opacity-50 ${msg.type === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* New Chat Input Area */}
          <div className="p-8 bg-white border-t border-slate-100">
            <form onSubmit={handleSend} className="max-w-4xl mx-auto flex items-center gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder={t('chat_placeholder')}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600/20 focus:bg-white rounded-[24px] px-8 py-5 text-sm font-bold text-slate-700 placeholder:text-slate-400 transition-all outline-none shadow-inner"
                />
              </div>

              {/* Microphone Button */}
              <button 
                type="button"
                onClick={toggleListening}
                className={`p-5 rounded-full transition-all shadow-lg active:scale-90 ${
                  isListening 
                    ? 'bg-red-500 text-white animate-pulse shadow-red-500/30' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                title={isListening ? "Stop Listening" : "Voice Input"}
              >
                {isListening ? <Mic size={24} /> : <MicOff size={24} />}
              </button>

              {/* Send Button */}
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-full transition-all shadow-xl shadow-blue-500/25 active:scale-95 group"
              >
                <Send size={24} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Suggestions */}
        <div className="hidden lg:block w-72 space-y-6 overflow-y-auto">
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">{t('quick_commands')}</h3>
            <div className="space-y-4">
              {quickCommands.map((cmd, i) => (
                <button
                  key={i}
                  onClick={() => setInput(cmd.text)}
                  className="w-full flex items-center gap-4 p-5 rounded-[24px] bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition-all text-left group border border-transparent hover:border-blue-100"
                >
                  <div className="bg-white p-2.5 rounded-xl border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    <cmd.icon size={18} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-wide">{cmd.text}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-[40px] text-white shadow-xl">
            <div className="bg-blue-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Zap size={28} className="text-blue-400" />
            </div>
            <h3 className="text-sm font-black uppercase tracking-widest mb-3">{t('automation_tip')}</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              {t('automation_desc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
