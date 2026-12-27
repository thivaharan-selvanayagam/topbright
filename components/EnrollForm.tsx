"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import settings from "@/data/settings.json";
import { useLanguage } from "@/components/LanguageProvider";

const ALL_GRADES = [
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "Grade 13",
];

const BATCH_OPTIONS = [
  "2027 Junior Intake (Grades 6–9)",
  "2027 O/L Intake",
  "2027 A/L Intake",
  "2026 Current Revision Batch",
  "One-to-One Individual Coaching",
];

export default function EnrollForm() {
  const searchParams = useSearchParams();
  const { isTamil } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    grade: "Grade 10",
    batch: "2027 O/L Intake",
    medium: "Tamil Medium",
    mode: "Online",
    place: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const qGrade = searchParams.get("grade");
    const qBatch = searchParams.get("batch");
    const qMode = searchParams.get("mode");
    const qMedium = searchParams.get("medium");

    setFormData((prev) => ({
      ...prev,
      grade: qGrade && ALL_GRADES.includes(qGrade) ? qGrade : prev.grade,
      batch: qBatch || prev.batch,
      mode: qMode || prev.mode,
      medium: qMedium || prev.medium,
    }));
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit enrollment application.");
      }
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try WhatsApp instead.");
    } finally {
      setLoading(false);
    }
  }

  const whatsappDirectUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    `Hi Lavanya Teacher, I just submitted an enrollment application.\nName: ${formData.name}\nBatch: ${formData.batch}\nGrade: ${formData.grade}\nMedium: ${formData.medium}\nMode: ${formData.mode}\nPlace: ${formData.place || "Not specified"}\nPhone: ${formData.phone}`
  )}`;

  if (success) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-2xl font-bold">
          ✓
        </div>
        <div>
          <h3 className="font-display text-2xl font-extrabold text-white">
            Enrollment Application Received!
          </h3>
          <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
            Thank you, <strong className="text-white">{formData.name}</strong>. Your application for{" "}
            <span className="text-[#f0822b] font-bold">{formData.batch}</span> ({formData.grade}) has been sent to Lavanya Teacher.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#25D366] px-6 py-3 text-xs font-extrabold text-slate-950 shadow-lg hover:bg-[#1fb959] transition"
          >
            Confirm Faster on WhatsApp →
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(false);
              setFormData((prev) => ({ ...prev, name: "", phone: "", place: "" }));
            }}
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
          >
            Enroll Another Student
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs font-semibold text-rose-300">
          ⚠️ {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
          {isTamil ? "வகுப்பு / தொகுதியைத் தேர்ந்தெடுக்கவும்" : "Select Intake / Batch"}
        </label>
        <select
          value={formData.batch}
          onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
          className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
        >
          {BATCH_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
          {isTamil ? "மாணவரின் முழுப் பெயர் *" : "Student Full Name *"}
        </label>
        <input
          required
          type="text"
          placeholder={isTamil ? "உதா: நிதுஷா குமார்" : "e.g. Nithusha Kumar"}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            {isTamil ? "தரம் (6 – 13) *" : "Grade (6 – 13) *"}
          </label>
          <select
            value={formData.grade}
            onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
          >
            {ALL_GRADES.map((g) => (
              <option key={g} value={g}>
                {isTamil ? g.replace("Grade", "தரம்") : g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            {isTamil ? "கற்பித்தல் மொழி *" : "Language Medium *"}
          </label>
          <select
            value={formData.medium}
            onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
          >
            <option value="Tamil Medium">{isTamil ? "தமிழ் மொழி (Tamil Medium)" : "Tamil Medium"}</option>
            <option value="English Medium">{isTamil ? "ஆங்கில மொழி (English Medium)" : "English Medium"}</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            {isTamil ? "விரும்பிய வகுப்பு முறை *" : "Preferred Class Mode *"}
          </label>
          <select
            value={formData.mode}
            onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
          >
            <option value="Online">{isTamil ? "ஆன்லைன் நேரலை வகுப்பு (Online)" : "Online Live Class"}</option>
            <option value="Physical">{isTamil ? "நேரடி வகுப்பு – மட்டக்களப்பு (Physical)" : "Physical (Batticaloa Center)"}</option>
            <option value="One-to-One">{isTamil ? "தனிப்பட்ட வகுப்பு (One-to-One)" : "One-to-One Individual"}</option>
            <option value="Group">{isTamil ? "சிறு குழு வகுப்பு (Group)" : "Small Group Batch"}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            {isTamil ? "ஊர் / மாவட்டம் *" : "Town / District *"}
          </label>
          <input
            required
            type="text"
            placeholder={isTamil ? "உதா: கல்லடி, மட்டக்களப்பு" : "e.g. Kallady, Batticaloa"}
            value={formData.place}
            onChange={(e) => setFormData({ ...formData, place: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
          {isTamil ? "WhatsApp தொலைபேசி இலக்கம் *" : "WhatsApp Contact Number *"}
        </label>
        <input
          required
          type="tel"
          placeholder="e.g. 077 123 4567"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto sm:flex-none rounded-xl bg-[#8a00c2] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#8a00c2]/30 hover:bg-[#7200a3] transition-all hover:scale-[1.01] disabled:opacity-50 text-center"
        >
          {loading
            ? isTamil
              ? "சமர்ப்பிக்கப்படுகிறது..."
              : "Submitting Application..."
            : isTamil
            ? "விண்ணப்பத்தை சமர்ப்பிக்கவும் →"
            : "Submit Enrollment Application →"}
        </button>

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto text-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition"
        >
          {isTamil ? "அல்லது WhatsApp மூலம் விண்ணப்பிக்கவும்" : "Or Apply via WhatsApp"}
        </a>
      </div>
    </form>
  );
}
