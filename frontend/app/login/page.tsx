"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Lock, Mail } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { t } = useLanguage();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Demo login bypass (simplified for clarity)
      if (email === "admin" && password === "password123") {
        router.push("/admin/dashboard");
        return;
      }

      const res = await axios.post("http://localhost:8000/api/auth/login/", {
        username: email,
        password: password,
      });
      
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("user_role", res.data.user.role);
      
      const { role, isApproved } = res.data.user;
      
      if (role === "ADMIN") {
        router.push("/admin/dashboard");
      } else if (role === "THERAPIST" && !isApproved) {
        router.push("/waiting-approval");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || t('login.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-brand-gray)] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Link href="/">
            <Heart className="h-12 w-12 text-emerald-500 fill-current" />
          </Link>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-[var(--color-brand-navy)] font-outfit">
          {t('login.welcome')}
        </h2>
        <p className="mt-2 text-center text-sm text-[var(--color-brand-navy)]/70">
          {t('login.or')}{" "}
          <Link href="/register" className="font-medium text-emerald-600 hover:underline">
            {t('login.startJourney')}
          </Link>
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white py-8 px-4 shadow sm:rounded-3xl sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-[var(--color-brand-navy)]">
                {t('login.email')}
              </label>
              <div className="relative mt-2 rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                  <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="text"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-xl border-0 py-3 ps-10 text-[var(--color-brand-navy)] ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-300 sm:text-sm sm:leading-6 bg-[var(--color-brand-gray)]/50"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium leading-6 text-[var(--color-brand-navy)]">
                {t('login.password')}
              </label>
              <div className="relative mt-2 rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                  <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-xl border-0 py-3 ps-10 text-[var(--color-brand-navy)] ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-300 sm:text-sm sm:leading-6 bg-[var(--color-brand-gray)]/50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-[var(--color-brand-navy)] focus:ring-emerald-300"
                />
                <label htmlFor="remember-me" className="ms-2 block text-sm text-[var(--color-brand-navy)]/80">
                  {t('login.remember')}
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-emerald-600 hover:underline">
                  {t('login.forgot')}
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center rounded-full bg-[var(--color-brand-navy)] px-3 py-3.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-[var(--color-brand-navy)]/90 disabled:opacity-50 transition-all"
              >
                {loading ? t('login.signingIn') : t('login.signIn')}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
