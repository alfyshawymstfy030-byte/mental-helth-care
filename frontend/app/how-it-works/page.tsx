"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { UserPlus, Search, Calendar, Video, CheckCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HowItWorksPage() {
  const { t, language } = useLanguage();

  const steps = [
    {
      icon: <UserPlus className="h-8 w-8 text-emerald-600" />,
      title: t('how.step1.title'),
      description: t('how.step1.desc'),
      color: "bg-emerald-50 border-emerald-100"
    },
    {
      icon: <Search className="h-8 w-8 text-blue-600" />,
      title: t('how.step2.title'),
      description: t('how.step2.desc'),
      color: "bg-blue-50 border-blue-100"
    },
    {
      icon: <Calendar className="h-8 w-8 text-indigo-600" />,
      title: t('how.step3.title'),
      description: t('how.step3.desc'),
      color: "bg-indigo-50 border-indigo-100"
    },
    {
      icon: <Video className="h-8 w-8 text-rose-500" />,
      title: t('how.step4.title'),
      description: t('how.step4.desc'),
      color: "bg-rose-50 border-rose-100"
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-brand-gray)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-[var(--color-brand-navy)] font-outfit mb-6"
          >
            {t('howPage.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-[var(--color-brand-navy)]/70 max-w-2xl mx-auto"
          >
            {t('howPage.subtitle')}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 1) }}
              className={`bg-white rounded-3xl p-8 border ${step.color} shadow-sm hover:shadow-lg transition-all relative overflow-hidden`}
            >
              <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit mb-3">{step.title}</h3>
              <p className="text-[var(--color-brand-navy)]/70 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-[var(--color-brand-navy)] rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/5 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-[var(--color-brand-mint)]/10 blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">{t('howPage.cta')}</h2>
            <p className="text-lg text-white/80 mb-10">
              {t('howPage.ctaDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="bg-[var(--color-brand-mint)] text-emerald-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2">
                {t('howPage.getStarted')} <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
              </Link>
              <Link href="/therapists" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center">
                {t('howPage.browse')}
              </Link>
            </div>
            
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/60 font-medium">
              <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4" /> {t('howPage.noCommit')}</span>
              <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4" /> {t('howPage.hipaa')}</span>
              <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4" /> {t('howPage.vetted')}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
