"use client";

import { motion } from "framer-motion";
import { UserPlus, Calendar, Video, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      name: t('how.step1.title'),
      description: t('how.step1.desc'),
      icon: UserPlus,
    },
    {
      name: t('how.step2.title'),
      description: t('how.step2.desc'),
      icon: HeartHandshake,
    },
    {
      name: t('how.step3.title'),
      description: t('how.step3.desc'),
      icon: Calendar,
    },
    {
      name: t('how.step4.title'),
      description: t('how.step4.desc'),
      icon: Video,
    },
  ];

  return (
    <section className="bg-[var(--color-brand-white)] py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-brand-navy)] sm:text-4xl font-outfit">
            {t('how.title')}
          </h2>
          <p className="mt-6 text-lg leading-8 text-[var(--color-brand-navy)]/70">
            {t('how.subtitle')}
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-brand-blue)] shadow-sm">
                  <step.icon className="h-8 w-8 text-[var(--color-brand-navy)]" aria-hidden="true" />
                </div>
                <dt className="text-xl font-semibold leading-7 text-[var(--color-brand-navy)] font-outfit">
                  {step.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-[var(--color-brand-navy)]/70">
                  <p className="flex-auto">{step.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
