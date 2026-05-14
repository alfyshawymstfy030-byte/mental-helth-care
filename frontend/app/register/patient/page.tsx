"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, User, Mail, Lock, Phone, MapPin } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function PatientRegistration() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "",
    goals: "",
    residence: "Egypt",
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        username: formData.username || formData.email.split('@')[0],
        email: formData.email,
        password: formData.password,
        phone_number: formData.phone,
        age: parseInt(formData.age) || null,
        gender: formData.gender,
        goals: formData.goals,
        residence: formData.residence,
      };

      await axios.post("http://localhost:8000/api/auth/register/patient/", payload);
      
      const res = await axios.post("http://localhost:8000/api/auth/login/", {
        username: payload.username,
        password: formData.password,
      });
      
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("user_residence", formData.residence);
      router.push("/dashboard");

    } catch (err: any) {
      setError(err.response?.data?.detail || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/">
            <Heart className="h-10 w-10 text-emerald-500 mx-auto mb-4" />
          </Link>
          <h2 className="text-3xl font-bold text-slate-900 font-outfit">Join as a Patient</h2>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="bg-rose-50 text-rose-600 p-4 rounded-xl text-sm">{error}</div>}

            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
              <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
            </div>

            <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
            <Input label="Username" name="username" value={formData.username} onChange={handleChange} />
            <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1 ml-1">Country</label>
                <select name="residence" value={formData.residence} onChange={handleChange} className="w-full rounded-xl border-0 py-2.5 px-4 bg-slate-50 ring-1 ring-slate-200">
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
              </div>
              <Input label="Age" name="age" type="number" value={formData.age} onChange={handleChange} />
            </div>

            <textarea
              name="goals"
              rows={3}
              value={formData.goals}
              onChange={handleChange}
              placeholder="Therapy goals..."
              className="w-full rounded-xl border-0 py-2.5 px-4 bg-slate-50 ring-1 ring-slate-200 text-sm"
            />

            <button type="submit" disabled={loading} className="w-full bg-[#0F172A] text-white py-4 rounded-full font-bold hover:bg-slate-800 transition-all disabled:opacity-50">
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-700 mb-1 ml-1">{label}</label>
      <input {...props} required className="w-full rounded-xl border-0 py-2.5 px-4 bg-slate-50 ring-1 ring-slate-200 text-sm" />
    </div>
  );
}
