"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Star, Filter, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useLanguage } from "@/contexts/LanguageContext";

interface Therapist {
  id: string;
  user: {
    first_name: string;
    last_name: string;
  };
  specialization: string;
  years_of_experience: number;
  session_price: string;
  bio: string;
  residence: string;
}

export default function TherapistDirectory() {
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [userResidence, setUserResidence] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const savedResidence = localStorage.getItem("user_residence");
    setUserResidence(savedResidence);

    const fetchTherapists = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/auth/therapists/");
        setTherapists(res.data);
      } catch (err) {
        console.error("Failed to fetch therapists", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTherapists();
  }, []);

  const sortedTherapists = [...therapists].sort((a, b) => {
    if (userResidence) {
      if (a.residence === userResidence && b.residence !== userResidence) return -1;
      if (b.residence === userResidence && a.residence !== userResidence) return 1;
    }
    return 0;
  });

  const filtered = sortedTherapists.filter(t_item => 
    t_item.specialization.toLowerCase().includes(search.toLowerCase()) ||
    t_item.user.first_name.toLowerCase().includes(search.toLowerCase()) ||
    t_item.residence.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 font-outfit mb-4">
            {t('therapists.title')}
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            {userResidence ? `Showing therapists recommended for your location (${userResidence})` : t('therapists.subtitle')}
          </p>

          <div className="max-w-3xl mx-auto relative mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder={t('therapists.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-3xl border-0 ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-300 bg-white shadow-sm text-lg"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20 animate-pulse">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((therapist, index) => {
              const isRecommended = therapist.residence === userResidence;
              return (
                <motion.div
                  key={therapist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-white rounded-[2rem] p-6 shadow-sm border transition-all ${isRecommended ? 'border-emerald-200 ring-2 ring-emerald-50' : 'border-slate-100'}`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-xl font-bold text-indigo-600">
                      {therapist.user.first_name[0]}
                    </div>
                    {isRecommended && (
                      <div className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                        <Sparkles className="h-3 w-3" /> Recommended
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900">Dr. {therapist.user.first_name}</h3>
                  <p className="text-emerald-600 text-sm font-bold mb-4 uppercase tracking-tight">{therapist.specialization}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1.5 rounded-xl font-bold flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {therapist.residence}
                    </span>
                    <span className="bg-indigo-50 text-indigo-600 text-xs px-3 py-1.5 rounded-xl font-bold">
                      {therapist.years_of_experience} yrs exp
                    </span>
                  </div>
                  
                  <p className="text-slate-500 text-sm mb-8 line-clamp-2 italic">"{therapist.bio}"</p>
                  
                  <div className="flex gap-3">
                    <button className="flex-1 bg-[#0F172A] text-white py-3 rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all">
                      {t('therapists.book')}
                    </button>
                    <Link href={`/therapists/${therapist.id}`} className="flex-1 bg-slate-100 text-slate-700 text-center py-3 rounded-2xl text-sm font-bold hover:bg-slate-200 transition-all">
                      {t('therapists.viewProfile')}
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
