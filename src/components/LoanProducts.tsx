import React from 'react';
import { CheckCircle2, ChevronRight, Lock, Home, Sparkles, Building, Briefcase } from 'lucide-react';
import { LOAN_PRODUCTS } from '../data/mockData';

interface LoanProductsProps {
  onApplyClick: () => void;
}

export default function LoanProducts({ onApplyClick }: LoanProductsProps) {
  // We'll separate the flagship product from the "coming soon" ones for a beautiful layout
  const flagship = LOAN_PRODUCTS.find((p) => p.id === 'home-loan');
  const others = LOAN_PRODUCTS.filter((p) => p.id !== 'home-loan');

  return (
    <section id="home-loans" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full text-indigo-700 font-sans font-bold text-xs uppercase tracking-wider">
            <Sparkles className="h-3 w-3" />
            Financing Options
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Our Loan Products
          </h2>
          <p className="font-sans text-slate-600">
            While we plan to deliver a complete suite of financial solutions, our absolute priority and flagship expertise is bringing you India's absolute best Home Loan rates and experience.
          </p>
        </div>

        {/* Flagship vs Others Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Flagship Home Loan Card (Spans 2 columns on desktop) */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden border border-slate-800 hover:shadow-2xl transition-all duration-300">
            {/* Glowing Accent */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-indigo-500/5 rounded-full blur-2xl"></div>

            <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:items-start gap-6 pb-8 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-sans font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg mb-4">
                  Flagship Offering
                </div>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white">
                  {flagship?.title}
                </h3>
                <p className="font-sans text-slate-300 mt-2 text-base max-w-md">
                  {flagship?.description}
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-xs text-emerald-400 font-mono uppercase tracking-wider">Exclusive Special Rate</p>
                <p className="font-display font-bold text-2xl sm:text-3xl text-emerald-400 mt-1">
                  8.40% <span className="text-sm font-sans font-medium text-slate-300">p.a.</span>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Flexible monthly repayment options</p>
              </div>
            </div>

            {/* Features list */}
            <div className="relative z-10 py-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {flagship?.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-emerald-500/10 p-1.5 rounded-lg text-emerald-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-sans text-slate-200 text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="relative z-10 pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-white/10">
              <div className="text-slate-400 text-xs sm:text-sm text-center sm:text-left">
                ⚡ Real-time pre-approval takes less than 25 minutes. No impact on credit score.
              </div>
              <button
                id="loan-flagship-apply"
                onClick={onApplyClick}
                className="w-full sm:w-auto font-sans font-bold bg-emerald-500 text-slate-950 px-6 py-3.5 rounded-xl hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                Apply Instantly
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Secondary Products - Column of 2 Coming Soon cards */}
          <div className="space-y-6">
            
            {others.map((product) => (
              <div
                key={product.id}
                className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-colors duration-200"
              >
                {/* Coming Soon Muted Overlay */}
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-2xl bg-slate-200/60 text-slate-500">
                    {product.id === 'personal-loan' ? (
                      <Briefcase className="h-5 w-5" />
                    ) : (
                      <Building className="h-5 w-5" />
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 bg-slate-200 text-slate-700 font-sans font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                    <Lock className="h-3 w-3 text-slate-500" />
                    Coming Soon
                  </span>
                </div>

                <h4 className="font-display font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {product.title}
                </h4>
                <p className="font-sans text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {product.description}
                </p>

                <div className="border-t border-slate-200/60 mt-4 pt-4 space-y-2">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
                      <span className="font-sans text-[11px] text-slate-500">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            {/* Added educational trust note card */}
            <div className="bg-gradient-to-br from-emerald-50/50 to-indigo-50/50 border border-emerald-100/50 rounded-3xl p-6 shadow-xs flex items-start gap-4">
              <div className="bg-emerald-100/50 p-2 rounded-xl text-emerald-700 shrink-0 mt-1">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <h5 className="font-sans font-bold text-xs text-slate-900">National Trust Endorsed</h5>
                <p className="font-sans text-[11px] text-slate-500 mt-1 leading-normal">
                  Our credit criteria are registered with standard central directories to ensure reliable housing valuations across India.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
