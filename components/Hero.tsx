import { ArrowRight, Laptop, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 bg-white overflow-hidden">
      {/* Subtle background glow to keep it from looking "flat" */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-blue-50/50 blur-[120px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* New Agency Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-8">
          <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-[0.2em]">
            Now Partnering with Forward-Thinking Clinics
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] mb-8">
          The New Standard for <br />
          <span className="text-blue-600">Healthcare Growth.</span>
        </h1>

        {/* Subtext - Honest & Direct */}
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10">
          We build high-performance digital systems for doctors who value 
          <span className="text-slate-900 font-medium"> patient trust </span> 
          over aggressive marketing.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="w-full sm:w-auto bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300">
            <Link href="https://wa.me/919270165215?text=Hi, I'm interested in a digital audit for my clinic">
            Discuss Your Practice
            </Link>
          </button>
          <button className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 px-10 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all duration-300">
            Our Methods
          </button>
        </div>

        {/* Value Pillars - Replacing the right-side visual */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-slate-100">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Ethics First</h3>
            <p className="text-slate-500 text-xs mt-2">100% Medical Compliant</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Modern Tech</h3>
            <p className="text-slate-500 text-xs mt-2">Built for 2024 Speed</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
              <Laptop className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Direct Access</h3>
            <p className="text-slate-500 text-xs mt-2">Founder-Led Strategy</p>
          </div>
        </div>
      </div>
    </section>
  );
}