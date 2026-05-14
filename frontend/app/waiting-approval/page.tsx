"use client";

import { motion } from "framer-motion";
import { Clock, ShieldCheck, Heart, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function WaitingApproval() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 max-w-xl w-full"
      >
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-50 mb-8">
          <Clock className="h-12 w-12 text-amber-500 animate-pulse" />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 font-outfit mb-4">Application Under Review</h1>
        <p className="text-slate-500 mb-8 leading-relaxed">
          Thank you for applying to join our network of professionals. Our admin team is currently reviewing your medical license and identity documents.
        </p>

        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Verification in Progress</p>
              <p className="text-xs text-slate-400">Typically takes 24-48 business hours.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            <RefreshCw className="h-4 w-4" /> Check Status
          </button>
          <Link 
            href="/login"
            className="flex items-center justify-center gap-2 bg-slate-100 text-slate-600 px-8 py-3.5 rounded-2xl font-bold hover:bg-slate-200 transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Login
          </Link>
        </div>
      </motion.div>

      <div className="mt-12 flex items-center gap-2 text-slate-400 font-medium">
        <Heart className="h-5 w-5 text-rose-300 fill-current" />
        <span>Mental Health Platform Quality Assurance</span>
      </div>
    </div>
  );
}
