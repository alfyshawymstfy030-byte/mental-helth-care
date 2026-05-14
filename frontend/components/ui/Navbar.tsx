"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Menu, X, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check auth
    setIsLoggedIn(!!localStorage.getItem("access_token"));
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en');

  // Hide navbar on login/register pages and session room
  if (pathname.includes("/login") || pathname.includes("/register") || pathname.includes("/session/")) {
    return null;
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-emerald-500 fill-current" />
              <span className="text-2xl font-bold text-[var(--color-brand-navy)] font-outfit">Mental Health</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-[var(--color-brand-navy)]/80 hover:text-[var(--color-brand-navy)] font-medium transition-colors">{t('nav.home')}</Link>
            <Link href="/therapists" className="text-[var(--color-brand-navy)]/80 hover:text-[var(--color-brand-navy)] font-medium transition-colors">{t('nav.findTherapist')}</Link>
            <Link href="/how-it-works" className="text-[var(--color-brand-navy)]/80 hover:text-[var(--color-brand-navy)] font-medium transition-colors">{t('nav.howItWorks')}</Link>
            
            {/* Language Toggle */}
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-navy)]/70 hover:text-[var(--color-brand-navy)] bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-all"
            >
              <Globe className="h-4 w-4" />
              {language === 'en' ? 'العربية' : 'English'}
            </button>

            {isLoggedIn ? (
              <Link href="/dashboard" className="bg-[var(--color-brand-navy)] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[var(--color-brand-navy)]/90 transition-all hover:scale-105 active:scale-95 shadow-sm">
                {t('nav.dashboard')}
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" className="text-[var(--color-brand-navy)] font-semibold hover:text-[var(--color-brand-navy)]/80 transition-colors">
                  {t('nav.login')}
                </Link>
                <Link href="/register" className="bg-[var(--color-brand-navy)] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[var(--color-brand-navy)]/90 transition-all hover:scale-105 active:scale-95 shadow-sm">
                  {t('nav.getStarted')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleLanguage} className="text-sm font-semibold bg-gray-100 px-2.5 py-1.5 rounded-full">
              <Globe className="h-4 w-4" />
            </button>
            <button onClick={toggleMenu} className="text-[var(--color-brand-navy)] hover:text-gray-600 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 w-full">
          <div className="px-4 pt-2 pb-6 space-y-4 shadow-xl">
            <Link href="/" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-[var(--color-brand-navy)] hover:bg-gray-50 rounded-md">{t('nav.home')}</Link>
            <Link href="/therapists" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-[var(--color-brand-navy)] hover:bg-gray-50 rounded-md">{t('nav.findTherapist')}</Link>
            <Link href="/how-it-works" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-[var(--color-brand-navy)] hover:bg-gray-50 rounded-md">{t('nav.howItWorks')}</Link>
            
            {isLoggedIn ? (
              <Link href="/dashboard" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium bg-[var(--color-brand-navy)] text-white text-center rounded-xl mt-4">{t('nav.dashboard')}</Link>
            ) : (
              <div className="pt-4 flex flex-col gap-3">
                <Link href="/login" onClick={toggleMenu} className="block w-full text-center px-4 py-3 text-base font-medium border border-gray-200 text-[var(--color-brand-navy)] rounded-xl">{t('nav.login')}</Link>
                <Link href="/register" onClick={toggleMenu} className="block w-full text-center px-4 py-3 text-base font-medium bg-[var(--color-brand-navy)] text-white rounded-xl">{t('nav.getStarted')}</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
