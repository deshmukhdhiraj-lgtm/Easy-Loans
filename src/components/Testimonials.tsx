import React from 'react';
import { Star, Quote, Building, Key, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative backdrop graphics */}
      <div className="absolute top-20 right-[-10%] w-[300px] h-[300px] bg-emerald-50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full text-indigo-700 font-sans font-bold text-xs uppercase tracking-wider">
            <Key className="h-3.5 w-3.5" />
            Social Proof
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Happy Homeowners across India
          </h2>
          <p className="font-sans text-slate-600">
            Real families, real numbers. Hear how our clients skipped traditional banking delays and got funded for their dream properties.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between relative"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-slate-200">
                <Quote className="h-8 w-8" />
              </div>

              <div className="space-y-6">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Feedback */}
                <p className="font-sans text-slate-600 text-sm leading-relaxed italic">
                  "{testimonial.feedback}"
                </p>
              </div>

              {/* User details and Loan details */}
              <div className="mt-8 border-t border-slate-200/85 pt-6 space-y-4">
                {/* Homeowner Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                  />
                  <div>
                    <h4 className="font-sans font-bold text-slate-900 text-sm tracking-wide">{testimonial.name}</h4>
                    <p className="font-sans text-[11px] text-slate-500">{testimonial.role}</p>
                  </div>
                </div>

                {/* Loan highlight badge */}
                <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex justify-between items-center text-[11px] font-sans">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Building className="h-3.5 w-3.5" />
                    <span>Loan: <strong className="text-slate-800">{testimonial.loanAmount}</strong></span>
                  </div>
                  <div className="text-slate-400">|</div>
                  <div className="flex items-center gap-1 text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Partnership / Aggregation badging */}
        <div className="mt-16 bg-slate-50 border border-slate-200/60 p-6 rounded-3xl flex flex-wrap justify-around items-center gap-6">
          <div className="text-center font-display font-semibold text-slate-400 text-sm tracking-wide">
            RECOGNIZED FINTECH PARTNER BY MAJOR BANKING STANDARDS
          </div>
          <div className="flex gap-8 items-center text-slate-300 font-sans font-extrabold text-xl tracking-tight uppercase">
            <span>CERSAI</span>
            <span>RERA SAFE</span>
            <span>NPCI LINK</span>
          </div>
        </div>

      </div>
    </section>
  );
}
