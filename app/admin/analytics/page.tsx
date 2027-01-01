import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import AdminAnalyticsClient from "./AdminAnalyticsClient";

export const dynamic = "force-dynamic";

export default function AdminAnalyticsPage() {
  if (!getAdminSession()) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <section className="border-b border-white/10 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-8">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-[#f0822b] uppercase">
              Admin Panel
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white">
              Traffic Analytics
            </h1>
          </div>
          <Link
            href="/admin"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            ← Back to Admin Panel
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AdminAnalyticsClient />
      </div>
    </div>
  );
}
