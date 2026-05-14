"use client";

import { useState, useEffect, useRef } from "react";
import { Send, User, Paperclip, Smile, MoreVertical } from "lucide-react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  _id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
}

export default function Chat({ currentUserId, otherUserId }: { currentUserId: string, otherUserId: string | null }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (otherUserId) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 3000); // Polling every 3s
      return () => clearInterval(interval);
    }
  }, [otherUserId]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMessages = async () => {
    if (!otherUserId) return;
    try {
      const res = await axios.get(`http://localhost:8000/api/messages/${currentUserId}/${otherUserId}/`);
      setMessages(res.data);
    } catch (err) {
      console.error("Chat fetch failed", err);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !otherUserId) return;

    const msgData = {
      senderId: currentUserId,
      receiverId: otherUserId,
      content: newMessage
    };

    try {
      const res = await axios.post("http://localhost:8000/api/messages/", msgData);
      setMessages([...messages, res.data]);
      setNewMessage("");
    } catch (err) {
      alert("Failed to send message");
    }
  };

  if (!otherUserId) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white rounded-[2.5rem] border border-slate-100 p-10 text-center">
        <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <MessageSquare className="h-10 w-10 text-slate-200" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Select a Conversation</h3>
        <p className="text-slate-400 max-w-xs mx-auto">Choose a patient from your requests or sessions to start communicating.</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
      {/* Chat Header */}
      <div className="px-8 py-6 bg-white border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Patient Chat</h3>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Now</span>
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-all">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isMe = msg.senderId === currentUserId;
            return (
              <motion.div 
                key={msg._id}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] px-6 py-4 rounded-[1.5rem] shadow-sm ${isMe ? 'bg-slate-900 text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'}`}>
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <p className={`text-[10px] mt-2 font-bold uppercase tracking-widest ${isMe ? 'text-slate-400' : 'text-slate-300'}`}>
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-6 bg-white border-t border-slate-100">
        <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-2 pl-6 pr-2 border border-slate-100 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
          <input 
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 bg-transparent border-0 focus:ring-0 text-slate-700 font-medium placeholder:text-slate-400"
          />
          <div className="flex items-center gap-1">
            <button type="button" className="p-2.5 text-slate-400 hover:text-slate-600 transition-all">
              <Smile className="h-5 w-5" />
            </button>
            <button type="submit" disabled={!newMessage.trim()} className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-lg shadow-indigo-100">
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

import { MessageSquare } from "lucide-react";
