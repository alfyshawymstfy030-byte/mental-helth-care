"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Video, Calendar, Clock, CheckCircle } from "lucide-react";
import { use } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Therapist {
  id: number;
  user: { first_name: string; last_name: string; };
  specialization: string;
  years_of_experience: number;
  session_price: string;
  bio: string;
}

export default function TherapistProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const router = useRouter();
  const { t } = useLanguage();
  
  const [therapist, setTherapist] = useState<Therapist | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("Video");
  const [bookingStep, setBookingStep] = useState<"SELECT" | "PAYMENT" | "CONFIRMED">("SELECT");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const mockTherapist = {
      id: parseInt(id as string),
      user: { first_name: "Sarah", last_name: "Jenkins" },
      specialization: "Clinical Psychologist",
      years_of_experience: 10,
      session_price: "120.00",
      bio: "Dr. Jenkins is a licensed clinical psychologist with over 10 years of experience helping individuals navigate anxiety, depression, and trauma. Her approach is rooted in Cognitive Behavioral Therapy (CBT) combined with mindfulness techniques."
    };
    setTherapist(mockTherapist);
    setLoading(false);
  }, [id]);

  const handleBookSession = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setBookingStep("CONFIRMED");
    }, 2000);
  };

  if (loading || !therapist) return <div className="min-h-screen flex justify-center items-center bg-[var(--color-brand-gray)]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-brand-navy)]"></div></div>;

  return (
    <div className="min-h-screen bg-[var(--color-brand-gray)] py-12 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="max-w-6xl mx-auto">
        
        {bookingStep === "CONFIRMED" ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl p-12 text-center shadow-lg border border-gray-100 max-w-2xl mx-auto mt-12">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 mb-6">
              <CheckCircle className="h-12 w-12 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-[var(--color-brand-navy)] font-outfit mb-4">{t('profile.confirmed')}</h2>
            <p className="text-lg text-gray-600 mb-8">
              {t('profile.confirmedDesc')} <strong>{selectedDate}</strong> — <strong>{selectedTime}</strong> ({selectedType})
            </p>
            <button onClick={() => router.push("/dashboard")} className="bg-[var(--color-brand-navy)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-brand-navy)]/90 transition-colors">
              {t('profile.goToDashboard')}
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Info */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="h-32 w-32 rounded-full bg-[var(--color-brand-lavender)] flex items-center justify-center text-4xl font-bold text-indigo-500 shadow-inner flex-shrink-0">
                    {therapist.user.first_name[0]}{therapist.user.last_name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-[var(--color-brand-navy)] font-outfit">Dr. {therapist.user.first_name} {therapist.user.last_name}</h1>
                      <span className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-md text-yellow-600 text-sm font-semibold">
                        <Star className="h-4 w-4 fill-current" /> 4.9
                      </span>
                    </div>
                    <p className="text-emerald-600 font-semibold text-lg mb-4">{therapist.specialization}</p>
                    <div className="flex flex-wrap gap-3 text-sm">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg font-medium">{therapist.years_of_experience} {t('profile.experience')}</span>
                      <span className="bg-[var(--color-brand-blue)]/30 text-[var(--color-brand-navy)] px-3 py-1.5 rounded-lg font-medium">${therapist.session_price} {t('profile.perSession')}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h3 className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit mb-4">{t('profile.about')}</h3>
                  <p className="text-gray-600 leading-relaxed">{therapist.bio}</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit mb-6">{t('profile.reviews')}</h3>
                <div className="space-y-6">
                  <div className="border-b border-gray-50 pb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex text-yellow-400"><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/></div>
                      <span className="text-sm text-gray-500 font-medium">2 weeks ago</span>
                    </div>
                    <p className="text-gray-600 italic">"Dr. Jenkins creates such a safe and welcoming space. I felt heard and understood from the very first session."</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Booking Widget */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 sticky top-24">
                <h3 className="text-2xl font-bold text-[var(--color-brand-navy)] font-outfit mb-6">{t('profile.bookSession')}</h3>
                
                {bookingStep === "SELECT" && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Video className="h-4 w-4"/> {t('profile.sessionType')}</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Video', 'Voice', 'Chat'].map(type => (
                          <button key={type} onClick={() => setSelectedType(type)}
                            className={`py-2 rounded-xl text-sm font-medium transition-all ${selectedType === type ? 'bg-[var(--color-brand-navy)] text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Calendar className="h-4 w-4"/> {t('profile.selectDate')}</label>
                      <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-300 focus:border-transparent text-gray-700" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Clock className="h-4 w-4"/> {t('profile.selectTime')}</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'].map(time => (
                          <button key={time} onClick={() => setSelectedTime(time)}
                            className={`py-2 rounded-xl text-xs font-medium transition-all ${selectedTime === time ? 'bg-[var(--color-brand-mint)] text-emerald-800 border-emerald-300 border shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button disabled={!selectedDate || !selectedTime} onClick={() => setBookingStep("PAYMENT")}
                      className="w-full bg-[var(--color-brand-navy)] text-white py-4 rounded-full font-bold text-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-brand-navy)]/90 transition-all active:scale-95 shadow-md">
                      {t('profile.continuePay')}
                    </button>
                  </div>
                )}

                {bookingStep === "PAYMENT" && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <h4 className="font-semibold text-[var(--color-brand-navy)] mb-2">{t('profile.orderSummary')}</h4>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>{selectedType} {t('profile.sessionDuration')}</span>
                        <span>${therapist.session_price}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600 mb-3 pb-3 border-b border-gray-200">
                        <span>{t('profile.platformFee')}</span>
                        <span>$5.00</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg text-[var(--color-brand-navy)]">
                        <span>{t('profile.total')}</span>
                        <span>${(parseFloat(therapist.session_price) + 5).toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-4">
                      <div className="h-10 bg-gray-100 rounded-lg animate-pulse mb-3 flex items-center px-3 text-sm text-gray-400">Card Number</div>
                      <div className="flex gap-3">
                        <div className="flex-1 h-10 bg-gray-100 rounded-lg animate-pulse"></div>
                        <div className="w-1/3 h-10 bg-gray-100 rounded-lg animate-pulse"></div>
                      </div>
                    </div>
                    <button onClick={handleBookSession} disabled={isProcessing}
                      className="w-full bg-emerald-500 text-white py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all disabled:opacity-70 shadow-md">
                      {isProcessing ? (
                        <><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> {t('profile.processing')}</>
                      ) : (
                        `${t('profile.pay')} $${(parseFloat(therapist.session_price) + 5).toFixed(2)}`
                      )}
                    </button>
                    <button onClick={() => setBookingStep("SELECT")} className="w-full text-sm text-gray-500 hover:text-gray-800 text-center font-medium">
                      {t('profile.backDetails')}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
