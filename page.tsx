"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Mic, BookOpen, TrendingUp, Flag } from "lucide-react";

export default function Dashboard() {
  const [bandScore, setBandScore] = useState(6.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setBandScore(prev => Math.min(prev + 0.1, 7.8));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-bold text-[#00a651]">Welcome back, Michael 👋</h1>
            <p className="text-gray-600 mt-2">Current IELTS Band: <span className="font-bold text-4xl text-[#f15a24]">{bandScore.toFixed(1)}</span></p>
          </div>
          <div className="flex items-center gap-4 bg-white shadow rounded-3xl px-8 py-4">
            <Flag className="w-8 h-8" />
            <div>
              <p className="text-sm text-gray-500">Subscription</p>
              <p className="font-semibold text-xl">Pro Member</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3"><TrendingUp size={28} /> Your IELTS Journey</h2>
          <div className="flex items-center gap-12">
            <div className="text-center">
              <div className="w-40 h-40 rounded-full border-8 border-[#00a651] flex items-center justify-center text-7xl font-bold text-[#00a651]">
                {bandScore.toFixed(1)}
              </div>
              <p className="mt-4">Current Band</p>
            </div>
            <div className="flex-1">
              <p className="text-sm mb-3">Target: 7.5 (B2 for degree programs)</p>
              <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-4 bg-gradient-to-r from-[#00a651] to-[#f15a24] w-[80%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/practice" className="bg-white rounded-3xl p-8 hover:shadow-xl transition">
            <BookOpen className="w-12 h-12 text-[#00a651] mb-6" />
            <h3 className="text-2xl font-semibold">Free Daily Tests</h3>
          </Link>
          <Link href="/practice/speaking" className="bg-white rounded-3xl p-8 hover:shadow-xl transition border-2 border-[#00a651]">
            <Mic className="w-12 h-12 text-[#f15a24] mb-6" />
            <h3 className="text-2xl font-semibold">ELSA Speaking Coach</h3>
          </Link>
          <div className="bg-white rounded-3xl p-8 hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold">Affiliate Rewards</h3>
            <a href="https://b2b.britishcouncil.org/ielts-agents-contact-us" target="_blank" className="mt-8 block bg-[#00a651] text-white text-center py-4 rounded-2xl font-semibold">Get Referral Link</a>
          </div>
        </div>
      </div>
    </div>
  );
}
