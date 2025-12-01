import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, User, ChefHat } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Namaste! I'm the Head Confectioner. How can I help you choose some delicious sweets today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await sendMessageToGemini(userMessage.text);
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: "" }]);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = fullResponse;
          return newMessages;
        });
        scrollToBottom();
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Apologies! Something went wrong (connection error). Please try again later.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-bakery-200 overflow-hidden flex flex-col h-[500px] transition-all duration-300 ease-out transform origin-bottom-right">
          {/* Header */}
          <div className="bg-bakery-800 p-4 text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-white/20 p-1.5 rounded-full">
                <ChefHat size={20} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">Baker Luigi</h3>
                <p className="text-xs text-bakery-200">Online • Replies instantly</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-bakery-200 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-bakery-50">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-bakery-600 text-white' : 'bg-accent-DEFAULT text-white'
                }`}>
                  {msg.role === 'user' ? <User size={14} /> : <ChefHat size={14} />}
                </div>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-bakery-600 text-white rounded-br-none' 
                    : 'bg-white text-bakery-900 shadow-sm border border-bakery-100 rounded-bl-none'
                } ${msg.isError ? 'bg-red-50 text-red-600 border-red-200' : ''}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-accent-DEFAULT text-white flex items-center justify-center flex-shrink-0">
                  <ChefHat size={14} />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-bakery-100">
                  <Loader2 size={16} className="animate-spin text-bakery-400" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-bakery-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our sourdough..."
              className="flex-1 bg-bakery-50 border border-bakery-200 text-bakery-900 text-sm rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bakery-400 focus:border-transparent transition-all placeholder:text-bakery-400"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="bg-bakery-800 text-white p-2 rounded-full hover:bg-bakery-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-14 h-14 bg-bakery-800 text-white rounded-full shadow-lg hover:bg-bakery-700 hover:scale-105 transition-all duration-300"
        >
          <MessageCircle size={28} />
          <span className="absolute right-0 top-0 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-light opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-DEFAULT"></span>
          </span>
          <div className="absolute right-16 bg-white text-bakery-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-bakery-100">
            Chat with Luigi!
            <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white transform -translate-y-1/2 rotate-45 border-t border-r border-bakery-100"></div>
          </div>
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
