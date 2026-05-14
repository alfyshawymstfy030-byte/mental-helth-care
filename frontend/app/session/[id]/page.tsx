"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Maximize2, MoreVertical, Heart, X } from "lucide-react";
import { use } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SessionRoom({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const router = useRouter();
  const { t } = useLanguage();
  
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleEndSession = () => {
    router.push("/dashboard");
  };

  return (
    <div className="h-screen bg-gray-950 flex flex-col overflow-hidden text-white font-sans">
      
      {/* Header */}
      <header className="h-16 bg-gray-900/80 backdrop-blur border-b border-gray-800 flex items-center justify-between px-6 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <Heart className="h-6 w-6 text-emerald-400 fill-current" />
          <div>
            <h1 className="font-bold text-sm tracking-wide">Session #{id}</h1>
            <p className="text-xs text-emerald-400 font-medium">{t('session.encrypted')}</p>
          </div>
        </div>
        
        <div className="bg-gray-800/80 px-4 py-1.5 rounded-full font-mono text-sm shadow-inner border border-gray-700">
          {formatTime(elapsedTime)}
        </div>
        
        <div>
          <button className="text-gray-400 hover:text-white p-2 transition-colors">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex relative overflow-hidden">
        
        {/* Video Area */}
        <div className={`flex-1 p-4 flex flex-col gap-4 transition-all duration-300 ${isChatOpen ? 'me-80' : ''}`}>
          
          {/* Main Video (Therapist) */}
          <div className="flex-1 bg-gray-900 rounded-3xl overflow-hidden relative shadow-2xl border border-gray-800 ring-1 ring-white/10 group">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-32 w-32 rounded-full bg-indigo-900 flex items-center justify-center text-4xl font-bold text-indigo-300">
                SJ
              </div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10"></div>
            
            <div className="absolute bottom-6 start-6 z-20">
              <span className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg text-sm font-medium border border-white/10">
                Dr. Sarah Jenkins
              </span>
            </div>
            
            <div className="absolute top-6 end-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="bg-black/50 backdrop-blur p-2 rounded-lg hover:bg-white/20 transition-colors">
                <Maximize2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Picture in Picture (Self) */}
          <div className="absolute bottom-8 end-8 w-64 aspect-video bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700 ring-1 ring-white/10 z-30">
            {isVideoOn ? (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-500 text-sm">
                {t('session.cameraFeed')}
              </div>
            ) : (
              <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                <VideoOff className="h-8 w-8 text-gray-600" />
              </div>
            )}
            <div className="absolute bottom-2 start-2">
              <span className="bg-black/60 px-2 py-1 rounded text-xs">{t('session.you')}</span>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        <div className={`absolute top-0 end-0 h-full w-80 bg-gray-900 border-s border-gray-800 transform transition-transform duration-300 ease-in-out ${isChatOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
              <h2 className="font-semibold text-sm">{t('session.chat')}</h2>
              <button onClick={() => setIsChatOpen(false)} className="text-gray-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="text-center text-xs text-gray-500 mb-6">{t('session.chatNotice')}</div>
              
              <div className="bg-gray-800 rounded-2xl rounded-tl-sm p-3 max-w-[85%] text-sm text-gray-200">
                Hi! I'm here. Let me know when you're ready to start the video.
              </div>
              <div className="text-xs text-gray-500 ms-1">Dr. Jenkins • 10:02 AM</div>
            </div>

            <div className="p-4 border-t border-gray-800 bg-gray-900">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder={t('session.typeMsg')}
                  className="w-full bg-gray-800 border-0 rounded-full py-3 ps-4 pe-12 text-sm text-white placeholder:text-gray-500 focus:ring-1 focus:ring-emerald-500"
                />
                <button className="absolute end-2 top-1.5 bottom-1.5 bg-emerald-600 hover:bg-emerald-500 rounded-full px-3 text-xs font-bold transition-colors">
                  {t('session.send')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="h-24 bg-gray-900/80 backdrop-blur border-t border-gray-800 flex items-center justify-center gap-4 px-6 shrink-0 z-20">
        
        <button 
          onClick={() => setIsMicOn(!isMicOn)}
          className={`h-14 w-14 rounded-full flex items-center justify-center transition-all shadow-lg ${isMicOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
        >
          {isMicOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
        </button>

        <button 
          onClick={() => setIsVideoOn(!isVideoOn)}
          className={`h-14 w-14 rounded-full flex items-center justify-center transition-all shadow-lg ${isVideoOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
        >
          {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
        </button>

        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`h-14 w-14 rounded-full flex items-center justify-center transition-all shadow-lg ${isChatOpen ? 'bg-emerald-500 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
        >
          <MessageSquare className="h-6 w-6" />
        </button>

        <div className="w-px h-8 bg-gray-700 mx-2"></div>

        <button 
          onClick={handleEndSession}
          className="h-14 px-8 rounded-full bg-red-500 hover:bg-red-600 text-white font-bold tracking-wide flex items-center gap-2 transition-all shadow-lg hover:shadow-red-500/25 active:scale-95"
        >
          <PhoneOff className="h-5 w-5" /> {t('session.endSession')}
        </button>
      </div>
    </div>
  );
}
