import React from 'react';
import { Smartphone, Percent, Sparkles, MapPin, CheckSquare, ShieldCheck } from 'lucide-react';
import { VALUE_PROPS } from '../data/mockData';

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Smartphone: Smartphone,
  Percent: Percent,
  Sparkles: Sparkles,
  MapPin: MapPin
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Bold Copy & Stats */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-emerald-100/80 border border-emerald-200 px-3 py-1 rounded-full text-emerald-800 font-sans font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="h-3.5 w-3.5" />
                Easy Loans Advantage
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Designed to Put <br className="hidden lg:block"/>
                Homebuyers First
              </h2>
              <p className="font-sans text-slate-600">
                Traditional home finance is clogged with brokers, hidden legal fees, and weeks of anxiety. We reinvented the process to be purely digital, highly transparent, and ridiculously fast.
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-3.5 max-w-md mx-auto lg:mx-0">
              {[
                'Instant pre-approval with zero credit score impact',
                'Transparent trackers with live WhatsApp updates',
                'Pre-vetted legal clearances across major developers',
                'Flexible tenure extension configurations'
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="bg-emerald-100 text-emerald-800 p-1 rounded-full shrink-0 mt-0.5">
                    <CheckSquare className="h-3.5 w-3.5" />
                  </div>
                  <span className="font-sans text-slate-700 text-sm">{text}</span>
                </div>
              ))}
            </div>

            {/* Micro-Review stats */}
            <div className="pt-6 border-t border-slate-200/80 max-w-sm mx-auto lg:mx-0">
              <p className="font-sans text-xs text-slate-500 uppercase tracking-widest font-semibold">
                Fintech Security Guaranteed
              </p>
              <p className="font-sans text-[11px] text-slate-400 mt-1 leading-relaxed">
                Registered under major financial registries, implementing standard 256-bit SSL encryptions to protect sensitive verification documents.
              </p>
            </div>
          </div>

          {/* Right Block: Interactive Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUE_PROPS.map((prop) => {
              const IconComp = IconMap[prop.iconName] || Sparkles;
              return (
                <div
                  key={prop.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 space-y-4 group"
                >
                  <div className="h-12 w-12 rounded-2xl bg-slate-50 text-slate-900 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <IconComp className="h-6 w-6" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {prop.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {prop.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
