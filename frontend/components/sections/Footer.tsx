"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 lg:px-8 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Heart className="h-6 w-6 text-emerald-500 fill-current" />
              <span className="text-xl font-bold text-[var(--color-brand-navy)] font-outfit">Mental Health</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              {t('footer.description')}
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-[var(--color-brand-navy)] mb-4 font-outfit">{t('footer.platform')}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="/how-it-works" className="hover:text-emerald-500 transition-colors">{t('nav.howItWorks')}</Link></li>
              <li><Link href="/therapists" className="hover:text-emerald-500 transition-colors">{t('nav.findTherapist')}</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.pricing')}</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.faq')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-[var(--color-brand-navy)] mb-4 font-outfit">{t('footer.company')}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.about')}</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.careers')}</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.contact')}</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.blog')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-[var(--color-brand-navy)] mb-4 font-outfit">{t('footer.legal')}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.privacy')}</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">{t('footer.terms')}</Link></li>
              <li><Link href="#" className="text-red-500 font-medium hover:text-red-600 transition-colors">{t('footer.emergency')}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Mental Health Platform. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
