import React from 'react';
import { Smartphone, Percent, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onApplyClick: () => void;
  onExploreProjectsClick: () => void;
}

export default function Hero({ onApplyClick, onExploreProjectsClick }: HeroProps) {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-radial from-slate-50 via-slate-100 to-slate-200/50 overflow-hidden">
      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-400/20 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-400/10 blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Text and Actions */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 px-4 py-2 rounded-full shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-emerald-800 font-sans font-semibold text-xs uppercase tracking-wider">
                India's Best Home Loan Provider
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight">
              Your Dream Home Deserves <br />
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                India's Best Financing.
              </span>
            </h1>

            {/* Description */}
            <p className="font-sans text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Experience a 100% paperless, fully digital home loan journey. Instant digital sanction letters, direct developer integration, and personalized guidance from certified credit experts.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                id="hero-apply-now"
                onClick={onApplyClick}
                className="font-sans font-bold bg-emerald-600 text-white px-8 py-4 rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 hover:shadow-xl hover:shadow-emerald-600/30 active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                Apply for Home Loan
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                id="hero-explore"
                onClick={onExploreProjectsClick}
                className="font-sans font-semibold border-2 border-slate-300 text-slate-800 px-8 py-4 rounded-xl hover:bg-slate-100/80 active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                Explore Partner Projects
              </button>
            </div>

            {/* Mini Trust Features */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg mx-auto lg:mx-0 border-t border-slate-200/80">
              <div>
                <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900">8.40%</div>
                <div className="font-sans text-xs sm:text-sm text-slate-500 mt-1">Rates starting at p.a.</div>
              </div>
              <div className="border-x border-slate-200 px-4">
                <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900">25 Min</div>
                <div className="font-sans text-xs sm:text-sm text-slate-500 mt-1">Digital Sanction</div>
              </div>
              <div className="pl-4">
                <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900">Zero</div>
                <div className="font-sans text-xs sm:text-sm text-slate-500 mt-1">Prepayment Fee</div>
              </div>
            </div>
          </div>

          {/* Hero Visual Card Deck (Bento Style) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Premium Card Mockup */}
              <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
                
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <span className="font-display font-bold text-lg tracking-wider text-emerald-400">EASY LOANS</span>
                    <p className="text-[10px] text-slate-400 font-mono tracking-widest mt-1">PREMIUM FINTECH SANCTION CARD</p>
                  </div>
                  <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-md">
                    <ShieldCheck className="h-6 w-6 text-emerald-400" />
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-slate-400 font-sans tracking-wide uppercase">In-Principle Approved Limit</p>
                    <p className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-1">
                      ₹1,50,00,000
                    </p>
                  </div>

                  <div className="flex justify-between items-end border-t border-white/10 pt-6">
                    <div>
                      <p className="text-[9px] text-slate-400 font-sans tracking-wide uppercase">Interest Rate</p>
                      <p className="font-display font-bold text-lg text-emerald-400">8.40% p.a.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-slate-400 font-sans tracking-wide uppercase">Processing Fee</p>
                      <p className="font-display font-bold text-lg text-white">0.25% Max</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Trust Indicator 1 */}
              <div className="absolute -left-6 bottom-12 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3 border border-slate-100 z-20 animate-bounce duration-1000 hidden sm:flex">
                <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center">
                  <Smartphone className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-slate-900 text-xs">100% Paperless</h4>
                  <p className="font-sans text-[10px] text-slate-500 mt-0.5">e-KYC & Digital Signatures</p>
                </div>
              </div>

              {/* Floating Trust Indicator 2 */}
              <div className="absolute -right-6 top-8 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3 border border-slate-100 z-20 hidden sm:flex">
                <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center">
                  <Percent className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-slate-900 text-xs">Dynamic EMI</h4>
                  <p className="font-sans text-[10px] text-slate-500 mt-0.5">Starting ₹762 per Lakh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
