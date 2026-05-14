"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, Phone, Camera, Save, ArrowLeft, Check } from "lucide-react";
import axios from "axios";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    profilePictureUrl: ""
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Decode token to get user ID (simulated here)
    const payload = JSON.parse(atob(token.split('.')[1]));
    setUser(payload);
    
    // In a real app, fetch latest profile from API
    setFormData({
      firstName: payload.firstName || "",
      lastName: payload.lastName || "",
      phoneNumber: payload.phoneNumber || "",
      profilePictureUrl: payload.profilePictureUrl || ""
    });
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await axios.post("http://localhost:8000/api/upload/", data);
      setFormData(prev => ({ ...prev, profilePictureUrl: res.data.url }));
    } catch (err) {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("access_token");
      const payload = JSON.parse(atob(token.split('.')[1]));
      await axios.put(`http://localhost:8000/api/auth/profile/${payload.userId}/`, formData);
      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      alert("Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 mb-8 font-bold hover:text-slate-800 transition-all">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="h-32 bg-indigo-600"></div>
          <div className="px-10 pb-10">
            <div className="relative -mt-16 mb-8 flex justify-center">
              <div className="relative">
                <div className="h-32 w-32 rounded-[2rem] bg-white p-2 shadow-xl">
                  <div className="h-full w-full rounded-[1.5rem] bg-slate-100 overflow-hidden flex items-center justify-center">
                    {formData.profilePictureUrl ? (
                      <img src={formData.profilePictureUrl} alt="Profile" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-12 w-12 text-slate-300" />
                    )}
                  </div>
                </div>
                <label className="absolute bottom-0 right-0 p-2 bg-emerald-500 text-white rounded-xl shadow-lg cursor-pointer hover:bg-emerald-600 transition-all">
                  <Camera className="h-5 w-5" />
                  <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                </label>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
                <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
              </div>
              
              <Input label="Phone Number" name="phoneNumber" type="tel" value={formData.phoneNumber} onChange={handleChange} icon={<Phone className="h-4 w-4" />} />

              {message && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl flex items-center gap-2 text-sm font-bold border border-emerald-100">
                  <Check className="h-4 w-4" /> {message}
                </motion.div>
              )}

              <button type="submit" disabled={saving || uploading} className="w-full bg-[#0F172A] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50">
                {saving ? "Saving..." : <><Save className="h-5 w-5" /> Save Profile</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, icon, ...props }: any) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-bold text-slate-700 ml-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        <input {...props} className={`w-full rounded-2xl border-0 py-3.5 ${icon ? 'pl-11' : 'px-4'} bg-slate-50 ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 font-medium`} />
      </div>
    </div>
  );
}
