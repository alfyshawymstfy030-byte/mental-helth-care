"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, User, Stethoscope, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function RegisterSelectionPage() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--color-brand-gray)] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-block">
          <Heart className="h-12 w-12 text-emerald-500 fill-current mx-auto" />
        </Link>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-[var(--color-brand-navy)] font-outfit">
          {t('register.join')}
        </h2>
        <p className="mt-2 text-sm text-[var(--color-brand-navy)]/70">
          {t('register.howRegister')}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-10 sm:mx-auto sm:w-full sm:max-w-xl"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Patient Card */}
          <Link href="/register/patient" className="group block">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center group-hover:-translate-y-1">
              <div className="h-16 w-16 rounded-2xl bg-[var(--color-brand-blue)]/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="h-8 w-8 text-[var(--color-brand-navy)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit mb-2">{t('register.patient')}</h3>
              <p className="text-sm text-[var(--color-brand-navy)]/70 mb-6 flex-grow">
                {t('register.patientDesc')}
              </p>
              <div className="flex items-center text-sm font-semibold text-emerald-600 group-hover:text-emerald-500">
                {t('register.continue')} <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'me-2 rotate-180' : 'ms-2'}`} />
              </div>
            </div>
          </Link>

          {/* Therapist Card */}
          <Link href="/register/therapist" className="group block">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center group-hover:-translate-y-1">
              <div className="h-16 w-16 rounded-2xl bg-[var(--color-brand-lavender)]/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Stethoscope className="h-8 w-8 text-[var(--color-brand-navy)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit mb-2">{t('register.therapist')}</h3>
              <p className="text-sm text-[var(--color-brand-navy)]/70 mb-6 flex-grow">
                {t('register.therapistDesc')}
              </p>
              <div className="flex items-center text-sm font-semibold text-emerald-600 group-hover:text-emerald-500">
                {t('register.apply')} <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'me-2 rotate-180' : 'ms-2'}`} />
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-[var(--color-brand-navy)]/70">
            {t('register.haveAccount')}{" "}
            <Link href="/login" className="font-medium text-emerald-600 hover:underline">
              {t('register.loginHere')}
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
