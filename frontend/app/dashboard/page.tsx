"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Activity, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Sparkles,
  ArrowRight,
  MessageSquare,
  Clock,
  Search,
  MapPin,
  Heart,
  Settings
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Chat from "@/components/Chat";

export default function Dashboard() {
  const [role, setRole] = useState<string | null>(null);
  const [username, setUsername] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"home" | "cases" | "chat">("home");
  const [patientRequests, setPatientRequests] = useState<any[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const router = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setRole(payload.role);
      setUsername(payload.username);
      setUserId(payload.userId);
      setLoading(false);

      if (payload.role === "THERAPIST") {
        fetchPatientRequests();
      }
    } catch (e) {
      router.push("/login");
    }
  }, [router]);

  const fetchPatientRequests = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/patient-requests/open/");
      setPatientRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch requests", err);
    }
  };

  const handleInterest = async (requestId: string) => {
    try {
      await axios.post(`http://localhost:8000/api/patient-requests/${requestId}/interest/`, { therapistId: userId });
      alert("Interest registered! The patient will be notified.");
    } catch (err) {
      alert("Failed to register interest.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Tabs */}
        <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-slate-100 mb-10 inline-flex">
          <TabButton active={activeTab === "home"} onClick={() => setActiveTab("home")} label="Overview" icon={<Activity className="h-4 w-4" />} />
          {role === "THERAPIST" && (
            <TabButton active={activeTab === "cases"} onClick={() => setActiveTab("cases")} label="Find Cases" icon={<Search className="h-4 w-4" />} />
          )}
          <TabButton active={activeTab === "chat"} onClick={() => setActiveTab("chat")} label="Messages" icon={<MessageSquare className="h-4 w-4" />} />
          <TabButton active={false} onClick={() => router.push("/profile")} label="Profile" icon={<Settings className="h-4 w-4" />} />
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div key="home" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <WelcomeHeader username={username} role={role} router={router} />
              <MainDashboardContent role={role} router={router} />
            </motion.div>
          )}

          {activeTab === "cases" && role === "THERAPIST" && (
            <motion.div key="cases" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-3xl font-bold text-slate-900 mb-8 font-outfit">Open Patient Requests</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {patientRequests.map(req => (
                  <div key={req._id} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{req.title}</h3>
                        <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                          <MapPin className="h-3 w-3" /> {req.patientId.residence}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${req.severity === 'HIGH' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'}`}>
                        {req.severity} Priority
                      </span>
                    </div>
                    <p className="text-slate-500 mb-6 text-sm line-clamp-3 italic">"{req.description}"</p>
                    <div className="flex gap-4">
                      <button onClick={() => handleInterest(req._id)} className="flex-1 bg-indigo-600 text-white py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all">Accept Case</button>
                      <button onClick={() => { setSelectedPatientId(req.patientId._id); setActiveTab("chat"); }} className="p-3 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all">
                        <MessageSquare className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "chat" && (
            <motion.div key="chat" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="h-[600px]">
              <Chat currentUserId={userId} otherUserId={selectedPatientId} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

function TabButton({ active, onClick, label, icon }: any) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${active ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
      {icon} {label}
    </button>
  );
}

function WelcomeHeader({ username, role, router }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 mb-10 flex flex-col md:flex-row items-center justify-between gap-6"
    >
      <div className="flex items-center gap-6">
        <div className="h-20 w-20 rounded-3xl bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-100">
          {username[0]?.toUpperCase()}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="h-5 w-5 text-amber-400 fill-current" />
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">Welcome Back</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 font-outfit">Hello, {username}!</h1>
          <p className="text-slate-500 mt-1">
            {role === "THERAPIST" ? "View your patients and discovery new cases." : "Start your journey to mental wellness today."}
          </p>
        </div>
      </div>
      <button onClick={() => { localStorage.clear(); router.push("/"); }} className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold hover:bg-red-50 hover:text-red-600 transition-all">Logout</button>
    </motion.div>
  );
}

function MainDashboardContent({ role, router }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600"><Calendar className="h-6 w-6" /></div>
              <h2 className="text-xl font-bold text-slate-900">Recent Sessions</h2>
            </div>
          </div>
          <div className="text-center py-16 bg-slate-50/50 rounded-[1.5rem] border border-dashed border-slate-200">
            <p className="text-slate-400 font-medium">No sessions scheduled for today.</p>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-100">
          <h3 className="text-xl font-bold mb-4 font-outfit">Quality Care</h3>
          <p className="text-indigo-100 text-sm mb-6 leading-relaxed">Our platform ensures all therapists are verified for your safety.</p>
          <button className="w-full bg-white text-indigo-600 py-3 rounded-2xl font-bold hover:bg-indigo-50 transition-all">Support Center</button>
        </div>
      </div>
    </div>
  );
}
