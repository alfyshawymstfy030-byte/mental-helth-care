"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

const therapists = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    role: "Clinical Psychologist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=256&auto=format&fit=crop",
    rating: 4.9,
    reviews: 128,
    specialties: ["Anxiety", "Depression", "Trauma"],
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    role: "Licensed Therapist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=256&auto=format&fit=crop",
    rating: 4.8,
    reviews: 93,
    specialties: ["Relationships", "Stress", "Career"],
  },
  {
    id: 3,
    name: "Dr. Emily Ramirez",
    role: "Psychiatrist",
    image: "https://images.unsplash.com/photo-1594824436998-d40b243c158b?q=80&w=256&auto=format&fit=crop",
    rating: 5.0,
    reviews: 215,
    specialties: ["Bipolar Disorder", "ADHD", "Anxiety"],
  },
];

export default function FeaturedTherapists() {
  const { t } = useLanguage();

  return (
    <section className="bg-[var(--color-brand-gray)] py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-brand-navy)] sm:text-4xl font-outfit">
            {t('featured.title')}
          </h2>
          <p className="mt-6 text-lg leading-8 text-[var(--color-brand-navy)]/70">
            {t('featured.subtitle')}
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:max-w-none lg:grid-cols-3">
          {therapists.map((therapist, index) => (
            <motion.div
              key={therapist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-64 w-full bg-gray-100">
                <img
                  src={therapist.image}
                  alt={therapist.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit">{therapist.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-semibold text-[var(--color-brand-navy)]">{therapist.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-emerald-600 mb-4">{therapist.role}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {therapist.specialties.map((spec) => (
                      <span key={spec} className="inline-flex items-center rounded-md bg-[var(--color-brand-blue)]/30 px-2 py-1 text-xs font-medium text-[var(--color-brand-navy)]">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Link 
                  href={`/therapists/${therapist.id}`}
                  className="mt-4 w-full rounded-full bg-[var(--color-brand-lavender)]/50 px-4 py-3 text-sm font-semibold text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-lavender)] transition-colors text-center block"
                >
                  {t('featured.viewProfile')}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link 
            href="/therapists"
            className="inline-flex items-center gap-2 text-[var(--color-brand-navy)] font-semibold hover:text-emerald-600 transition-colors text-lg"
          >
            {t('featured.viewAll')} →
          </Link>
        </div>
      </div>
    </section>
  );
}
