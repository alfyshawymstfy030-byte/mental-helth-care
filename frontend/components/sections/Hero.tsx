"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t, language } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[var(--color-brand-blue)]/20 pt-24 pb-32 sm:pt-32 sm:pb-40">
      {/* Background Shapes */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[var(--color-brand-mint)]/40 blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 right-0 h-[30rem] w-[30rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-[var(--color-brand-lavender)]/50 blur-3xl"
        />
      </div>

      <div className="container mx-auto relative z-10 px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 flex justify-center"
          >
            <span className="inline-flex items-center rounded-full bg-[var(--color-brand-white)] px-4 py-1.5 text-sm font-medium text-[var(--color-brand-navy)] shadow-sm">
              <Heart className={`h-4 w-4 text-[var(--color-brand-mint)] fill-current ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
              {t('hero.badge')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl font-bold tracking-tight text-[var(--color-brand-navy)] sm:text-7xl font-outfit leading-tight"
          >
            {t('hero.title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 text-lg leading-8 text-[var(--color-brand-navy)]/80"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <Link
              href="/therapists"
              className="rounded-full bg-[var(--color-brand-navy)] px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-[var(--color-brand-navy)]/90 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              {t('hero.findTherapist')}
              <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
            <Link
              href="/register"
              className="text-base font-semibold leading-6 text-[var(--color-brand-navy)] hover:text-[var(--color-brand-navy)]/80 transition-colors flex items-center gap-2"
            >
              {t('hero.startJourney')} <span aria-hidden="true" className={language === 'ar' ? 'rotate-180 inline-block' : ''}>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
