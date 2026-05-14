"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  CreditCard, 
  CheckCircle, 
  XCircle, 
  Shield, 
  RefreshCw,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Eye,
  FileText,
  ExternalLink,
  ChevronRight,
  MapPin,
  Globe
} from "lucide-react";
import axios from "axios";
import { useLanguage } from "@/contexts/LanguageContext";

interface Payment {
  _id: string;
  userId: {
    _id: string;
    username: string;
    email: string;
  };
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
}

interface PendingTherapist {
  id: string;
  user: {
    first_name: string;
    last_name: string;
    email?: string;
  };
  specialization: string;
  license_number: string;
  years_of_experience: number;
  session_price: number;
  bio: string;
  residence: string;
  id_card_front_url: string;
  id_card_back_url: string;
  passport_url?: string;
  degree_url: string;
  is_approved: boolean;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"payments" | "approvals">("approvals");
  const [payments, setPayments] = useState<Payment[]>([]);
  const [pendingTherapists, setPendingTherapists] = useState<PendingTherapist[]>([]);
  const [selectedTherapist, setSelectedTherapist] = useState<PendingTherapist | null>(null);
  const [loading, setLoading] = useState(true);
  const { t, dir } = useLanguage();
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingApprovals: 0,
    activeSessions: 12,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [paymentsRes, therapistsRes] = await Promise.all([
        axios.get("http://localhost:8000/api/auth/admin/payments/"),
        axios.get("http://localhost:8000/api/auth/admin/therapists/pending/")
      ]);
      
      setPayments(paymentsRes.data);
      setPendingTherapists(therapistsRes.data);
      
      const revenue = paymentsRes.data.reduce((acc: number, p: Payment) => acc + (p.status === 'COMPLETED' ? p.amount : 0), 0);
      setStats({
        totalRevenue: revenue,
        pendingApprovals: therapistsRes.data.length,
        activeSessions: 12
      });
    } catch (err) {
      console.error("Error fetching admin data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (id: string) => {
    try {
      await axios.post(`http://localhost:8000/api/auth/admin/therapists/${id}/approve/`);
      setPendingTherapists(prev => prev.filter(t => t.id !== id));
      setStats(prev => ({ ...prev, pendingApprovals: prev.pendingApprovals - 1 }));
      setSelectedTherapist(null);
    } catch (err) {
      alert("Approval failed");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await axios.post(`http://localhost:8000/api/auth/admin/therapists/${id}/reject/`);
      setPendingTherapists(prev => prev.filter(t => t.id !== id));
      setStats(prev => ({ ...prev, pendingApprovals: prev.pendingApprovals - 1 }));
      setSelectedTherapist(null);
    } catch (err) {
      alert("Rejection failed");
    }
  };

  return (
    <div className={`min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 pt-24`} dir={dir}>
      <div className="max-w-7xl mx-auto">
        {/* Header (Same as before) */}
        <div className={`flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4`}>
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A] font-outfit">{t('admin.title')}</h1>
            <p className="text-slate-500 mt-1">{t('admin.subtitle')}</p>
          </div>
          <button onClick={fetchData} className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            {t('admin.refresh')}
          </button>
        </div>

        {/* Stats Grid (Same as before) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title={t('admin.revenue')} value={`$${stats.totalRevenue}`} icon={<CreditCard className="h-6 w-6 text-emerald-600" />} color="bg-emerald-50" />
          <StatCard title={t('admin.pending')} value={stats.pendingApprovals.toString()} icon={<Shield className="h-6 w-6 text-amber-600" />} color="bg-amber-50" />
          <StatCard title={t('admin.sessions')} value={stats.activeSessions.toString()} icon={<Clock className="h-6 w-6 text-indigo-600" />} color="bg-indigo-50" />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-200 mb-8 inline-flex">
          <button onClick={() => setActiveTab("approvals")} className={`px-6 py-2.5 rounded-xl font-semibold ${activeTab === "approvals" ? "bg-[#0F172A] text-white" : "text-slate-500"}`}>{t('admin.applications')}</button>
          <button onClick={() => setActiveTab("payments")} className={`px-6 py-2.5 rounded-xl font-semibold ${activeTab === "payments" ? "bg-[#0F172A] text-white" : "text-slate-500"}`}>{t('admin.paymentLogs')}</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* List Area */}
          <div className={`${selectedTherapist ? 'lg:col-span-2' : 'lg:col-span-3'} bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300`}>
            {activeTab === "approvals" ? (
              <div className="p-6">
                <h2 className="text-xl font-bold mb-6">{t('admin.applications')}</h2>
                {pendingTherapists.length === 0 ? (
                  <div className="py-20 text-center text-slate-400">{t('admin.noPending')}</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b text-slate-500 text-sm">
                          <th className="pb-4">{t('admin.therapist')}</th>
                          <th className="pb-4">Residence</th>
                          <th className="pb-4 text-right">{t('admin.actions')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pendingTherapists.map((t_item) => (
                          <tr key={t_item.id} onClick={() => setSelectedTherapist(t_item)} className={`border-b border-slate-50 cursor-pointer transition-colors ${selectedTherapist?.id === t_item.id ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}>
                            <td className="py-4">
                              <div className="font-bold">Dr. {t_item.user.first_name}</div>
                              <div className="text-xs text-slate-400">{t_item.user.email}</div>
                            </td>
                            <td className="py-4">
                              <div className="flex items-center gap-1.5 text-sm text-slate-600 font-medium">
                                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                {t_item.residence}
                              </div>
                            </td>
                            <td className="py-4 text-right">
                              <ChevronRight className="h-5 w-5 text-slate-300 inline" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : (
              /* Payments Table (Same as before) */
              <div className="p-6">
                <h2 className="text-xl font-bold mb-6">{t('admin.paymentLogs')}</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b text-slate-500 text-sm">
                        <th className="pb-4">ID</th>
                        <th className="pb-4">Patient</th>
                        <th className="pb-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((p) => (
                        <tr key={p._id} className="border-b border-slate-50">
                          <td className="py-4 text-xs font-mono text-slate-400">#{p._id.slice(-6)}</td>
                          <td className="py-4 font-bold">{p.userId.username}</td>
                          <td className="py-4 text-right font-bold">${p.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Detail Side Panel */}
          <AnimatePresence>
            {selectedTherapist && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="lg:col-span-1 bg-white rounded-3xl shadow-lg border border-indigo-100 p-6 h-fit sticky top-24">
                <div className="flex justify-between items-start mb-6">
                  <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {selectedTherapist.user.first_name[0]}
                  </div>
                  <button onClick={() => setSelectedTherapist(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-1">Dr. {selectedTherapist.user.first_name} {selectedTherapist.user.last_name}</h3>
                <p className="text-indigo-600 font-semibold mb-6">{selectedTherapist.specialization}</p>

                <div className="space-y-6">
                  <DetailItem label="Residence" value={selectedTherapist.residence} icon={<MapPin className="h-4 w-4" />} />
                  <DetailItem label="Experience" value={`${selectedTherapist.years_of_experience} years`} />
                  
                  <div className="border-t border-slate-100 pt-6">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Identity Verification</p>
                    <div className="grid grid-cols-1 gap-3">
                      <DocLink label="ID Card (Front)" url={selectedTherapist.id_card_front_url} />
                      <DocLink label="ID Card (Back)" url={selectedTherapist.id_card_back_url} />
                      {selectedTherapist.passport_url && (
                        <DocLink label="Passport" url={selectedTherapist.passport_url} isHighlight />
                      )}
                      <DocLink label="University Degree" url={selectedTherapist.degree_url} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6">
                    <button onClick={() => handleReject(selectedTherapist.id)} className="py-3 bg-rose-50 text-rose-600 rounded-2xl font-bold border border-rose-100 hover:bg-rose-600 hover:text-white transition-all">Reject</button>
                    <button onClick={() => handleApprove(selectedTherapist.id)} className="py-3 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all">Approve</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value, icon }: { label: string, value: any, icon?: any }) {
  return (
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <div className="flex items-center gap-2 text-slate-800 font-medium">
        {icon && <span className="text-slate-400">{icon}</span>}
        {value || 'N/A'}
      </div>
    </div>
  );
}

function DocLink({ label, url, isHighlight }: { label: string, url: string, isHighlight?: boolean }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${isHighlight ? 'bg-indigo-600 border-indigo-700 text-white shadow-md' : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100'}`}>
      <div className="flex items-center gap-3">
        <FileText className={`h-4 w-4 ${isHighlight ? 'text-white' : 'text-slate-400'}`} />
        <span className="text-sm font-bold">{label}</span>
      </div>
      <ExternalLink className={`h-3.5 w-3.5 ${isHighlight ? 'text-white/70' : 'text-slate-300'}`} />
    </a>
  );
}

function StatCard({ title, value, icon, color }: { title: string, value: string, icon: any, color: string }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className={`p-4 rounded-2xl ${color}`}>{icon}</div>
      <div>
        <h3 className="text-slate-500 font-medium text-sm">{title}</h3>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
      </div>
    </div>
  );
}
