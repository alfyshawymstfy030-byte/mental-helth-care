"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, CreditCard, BookOpen, Globe, Upload, Check, FileText } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function TherapistRegistration() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    specialization: "",
    licenseNumber: "",
    yearsOfExperience: "",
    residence: "Egypt",
    idCardFrontUrl: "",
    idCardBackUrl: "",
    passportUrl: "",
    degreeUrl: "",
    price: "100"
  });
  
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(fieldName);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await axios.post("http://localhost:8000/api/upload/", data);
      setFormData(prev => ({ ...prev, [fieldName]: res.data.url }));
    } catch (err) {
      alert("Upload failed");
    } finally {
      setUploading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.idCardFrontUrl || !formData.idCardBackUrl || !formData.degreeUrl || (formData.residence !== 'Egypt' && !formData.passportUrl)) {
      setError("Please upload all required documents.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        username: formData.username || formData.email.split('@')[0],
        email: formData.email,
        password: formData.password,
        specialization: formData.specialization,
        license: formData.licenseNumber,
        experience: parseInt(formData.yearsOfExperience) || 0,
        price: parseInt(formData.price) || 0,
        bio: `Specialist in ${formData.specialization}`,
        residence: formData.residence,
        idCardFrontUrl: formData.idCardFrontUrl,
        idCardBackUrl: formData.idCardBackUrl,
        passportUrl: formData.passportUrl,
        degreeUrl: formData.degreeUrl,
      };

      await axios.post("http://localhost:8000/api/auth/register/therapist/", payload);
      setSuccess(true);
      setTimeout(() => router.push("/login"), 3000);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center p-6 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 max-w-lg">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 mb-8">
            <Heart className="h-12 w-12 text-emerald-500 fill-current" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4 font-outfit">Application Received</h2>
          <p className="text-slate-500">Redirecting to login...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 font-outfit">Therapist Application</h1>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100">
          <form className="p-10 space-y-8" onSubmit={handleSubmit}>
            {error && <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-sm border border-rose-100">{error}</div>}

            <Section title="Basic Information" icon={<BookOpen className="h-5 w-5" />}>
              <div className="grid grid-cols-2 gap-6">
                <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
                <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
              </div>
              <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
              <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} />
            </Section>

            <Section title="Place of Residence" icon={<MapPin className="h-5 w-5" />}>
              <select name="residence" value={formData.residence} onChange={handleChange} className="block w-full rounded-2xl border-0 py-3.5 px-4 ring-1 ring-slate-200 bg-slate-50 font-medium">
                <option value="Algeria">Algeria (الجزائر)</option>
                <option value="Bahrain">Bahrain (البحرين)</option>
                <option value="Comoros">Comoros (جزر القمر)</option>
                <option value="Djibouti">Djibouti (جيبوتي)</option>
                <option value="Egypt">Egypt (مصر)</option>
                <option value="Iraq">Iraq (العراق)</option>
                <option value="Jordan">Jordan (الأردن)</option>
                <option value="Kuwait">Kuwait (الكويت)</option>
                <option value="Lebanon">Lebanon (لبنان)</option>
                <option value="Libya">Libya (ليبيا)</option>
                <option value="Mauritania">Mauritania (موريتانيا)</option>
                <option value="Morocco">Morocco (المغرب)</option>
                <option value="Oman">Oman (عمان)</option>
                <option value="Palestine">Palestine (فلسطين)</option>
                <option value="Qatar">Qatar (قطر)</option>
                <option value="Saudi Arabia">Saudi Arabia (السعودية)</option>
                <option value="Somalia">Somalia (الصومال)</option>
                <option value="Sudan">Sudan (السودان)</option>
                <option value="Syria">Syria (سوريا)</option>
                <option value="Tunisia">Tunisia (تونس)</option>
                <option value="UAE">UAE (الإمارات)</option>
                <option value="Yemen">Yemen (اليمن)</option>
                <option value="Turkey">Turkey (تركيا)</option>
                <option value="Iran">Iran (إيران)</option>
                <option value="Other">Other</option>
              </select>
            </Section>

            <Section title="Verification Documents" icon={<CreditCard className="h-5 w-5" />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FileUpload label="ID Card Front" fieldName="idCardFrontUrl" value={formData.idCardFrontUrl} onUpload={handleFileUpload} isUploading={uploading === 'idCardFrontUrl'} />
                <FileUpload label="ID Card Back" fieldName="idCardBackUrl" value={formData.idCardBackUrl} onUpload={handleFileUpload} isUploading={uploading === 'idCardBackUrl'} />
              </div>
              
              <AnimatePresence>
                {formData.residence !== "Egypt" && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <FileUpload label="Passport Image" fieldName="passportUrl" value={formData.passportUrl} onUpload={handleFileUpload} isUploading={uploading === 'passportUrl'} />
                  </motion.div>
                )}
              </AnimatePresence>

              <FileUpload label="University Degree" fieldName="degreeUrl" value={formData.degreeUrl} onUpload={handleFileUpload} isUploading={uploading === 'degreeUrl'} />
            </Section>

            <button type="submit" disabled={loading} className="w-full bg-[#0F172A] text-white py-4 rounded-full font-bold hover:bg-slate-800 transition-all disabled:opacity-50 shadow-lg shadow-slate-200">
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function FileUpload({ label, fieldName, value, onUpload, isUploading }: any) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-slate-700 ml-1">{label}</label>
      <div className={`relative border-2 border-dashed rounded-3xl p-6 transition-all ${value ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 hover:border-indigo-300 bg-slate-50'}`}>
        <input type="file" onChange={(e) => onUpload(e, fieldName)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*,.pdf" />
        <div className="flex flex-col items-center justify-center text-center">
          {isUploading ? (
            <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin mb-2" />
          ) : value ? (
            <Check className="h-8 w-8 text-emerald-500 mb-2" />
          ) : (
            <Upload className="h-8 w-8 text-slate-400 mb-2" />
          )}
          <p className={`text-sm font-bold ${value ? 'text-emerald-700' : 'text-slate-500'}`}>
            {isUploading ? "Uploading..." : value ? "File Uploaded" : "Click to upload"}
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: any) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-slate-900 font-bold">
        <div className="p-2 bg-slate-100 rounded-lg">{icon}</div>
        <h3 className="font-outfit text-lg">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="w-full">
      <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">{label}</label>
      <input {...props} required className="block w-full rounded-2xl border-0 py-3.5 px-4 ring-1 ring-slate-200 bg-slate-50 text-slate-900 font-medium" />
    </div>
  );
}

import { RefreshCw } from "lucide-react";
