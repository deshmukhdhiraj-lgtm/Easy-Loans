import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ShieldCheck, HelpCircle, Loader2, Award, ClipboardCheck } from 'lucide-react';
import { APPROVED_PROJECTS } from '../data/mockData';

interface ApplyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedProject?: string;
}

export default function ApplyDrawer({ isOpen, onClose, preSelectedProject }: ApplyDrawerProps) {
  // Form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState<number>(120000); // 1.2 Lakhs default
  const [loanAmount, setLoanAmount] = useState<number>(5000000); // 50 Lakhs default
  const [selectedProject, setSelectedProject] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [eligibleAmount, setEligibleAmount] = useState(0);

  // Sync pre-selected project
  useEffect(() => {
    if (preSelectedProject) {
      setSelectedProject(preSelectedProject);
    } else {
      setSelectedProject('');
    }
  }, [preSelectedProject, isOpen]);

  // Handle slide-over locking
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) return;

    setIsSubmitting(true);

    // Simulate elite verification flow
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Simple Indian eligibility metric: Max loan is roughly 60x of monthly income
      const maxEligible = Math.min(monthlyIncome * 65, 50000000); // Cap at 5 Crores
      setEligibleAmount(maxEligible);
      
      // Generate unique Indian loan tracking reference
      const randomRef = 'EZLN-' + Math.floor(100000 + Math.random() * 900000) + '-' + city.substring(0, 3).toUpperCase();
      setReferenceId(randomRef);
    }, 2000);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setMonthlyIncome(120000);
    setLoanAmount(5000000);
    setSelectedProject('');
    setCity('Bengaluru');
    setTermsAccepted(false);
    setIsSubmitted(false);
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 z-10">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="font-display font-bold text-lg text-slate-900">
              Apply for Home Loan
            </h3>
            <p className="font-sans text-xs text-slate-500 mt-0.5">
              Get an instant digital pre-approval letter
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            aria-label="Close form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
          
          {isSubmitting && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <Loader2 className="h-10 w-10 text-emerald-600 animate-spin" />
              <div className="space-y-1">
                <h4 className="font-sans font-bold text-slate-900 text-sm">Evaluating Eligibility...</h4>
                <p className="font-sans text-xs text-slate-500 max-w-xs">
                  We are matching your data securely with Indian developer databases and RERA registries.
                </p>
              </div>
            </div>
          )}

          {isSubmitted && !isSubmitting && (
            <div className="space-y-6 py-4 animate-in fade-in zoom-in-95 duration-200">
              
              {/* Success Badge */}
              <div className="text-center space-y-3">
                <div className="h-14 w-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                  <ClipboardCheck className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-xl text-slate-900">In-Principle Approved!</h4>
                  <p className="font-sans text-xs text-slate-500">Your application reference has been recorded.</p>
                </div>
              </div>

              {/* Approval credentials readout */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl"></div>
                
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-sans uppercase tracking-wider block">Estimated Eligible Limit</span>
                  <p className="font-display font-extrabold text-2xl text-emerald-400">{formatCurrency(eligibleAmount)}</p>
                  <p className="text-[9px] text-slate-400 italic">Subject to property title checks & valuation</p>
                </div>

                <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wide">Applicant</span>
                    <span className="font-sans font-semibold mt-0.5 block truncate">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wide">Tracking Ref</span>
                    <span className="font-mono font-bold text-emerald-400 mt-0.5 block">{referenceId}</span>
                  </div>
                </div>
              </div>

              {/* Flow highlights */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 space-y-3 text-xs text-emerald-800">
                <h5 className="font-sans font-bold flex items-center gap-1.5">
                  <Award className="h-4 w-4 shrink-0" />
                  What happens next?
                </h5>
                <ol className="list-decimal list-inside space-y-1.5 font-sans leading-normal pl-1">
                  <li>Our certified loan advisor will call you within 15 minutes.</li>
                  <li>We will schedule a doorstep document pickup or e-sign.</li>
                  <li>In-person legal valuation will be completed at no cost.</li>
                </ol>
              </div>

              {/* Action buttons */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={onClose}
                  className="w-full font-sans font-bold text-xs bg-slate-900 text-white py-3.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Done, Return to Site
                </button>
                <button
                  onClick={handleReset}
                  className="w-full font-sans font-semibold text-xs text-slate-500 hover:text-slate-800 text-center block transition-colors py-2 cursor-pointer"
                >
                  Apply for another loan
                </button>
              </div>

            </div>
          )}

          {!isSubmitting && !isSubmitted && (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Dynamic notification for pre-selected project */}
              {selectedProject && (
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3.5 flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-sans font-bold text-emerald-800 text-xs">Partner Project Selected</p>
                    <p className="font-sans text-[11px] text-slate-600 mt-0.5">
                      You are applying for financing on: <strong>{selectedProject}</strong>. Special rates apply.
                    </p>
                  </div>
                </div>
              )}

              {/* Input: Full Name */}
              <div className="space-y-1.5">
                <label className="font-sans font-semibold text-xs text-slate-700 uppercase tracking-wide block">
                  Full Name (as in PAN Card)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priyesh Kumar Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full font-sans text-xs bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/10 text-slate-800"
                />
              </div>

              {/* Row: Phone & Email */}
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1.5">
                  <label className="font-sans font-semibold text-xs text-slate-700 uppercase tracking-wide block">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center font-sans font-bold text-slate-400 text-xs border-r border-slate-200/80 pr-2 my-2">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      pattern="[6-9][0-9]{9}"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="w-full font-sans text-xs bg-slate-50 border border-slate-200 rounded-xl pl-16 pr-4 py-3 focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/10 text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans font-semibold text-xs text-slate-700 uppercase tracking-wide block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. priyesh@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full font-sans text-xs bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/10 text-slate-800"
                  />
                </div>
              </div>

              {/* Row: City & Project */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-sans font-semibold text-xs text-slate-700 uppercase tracking-wide block">
                    Preferred City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full font-sans text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 focus:outline-none focus:bg-white focus:border-emerald-500 text-slate-800"
                  >
                    <option>Bengaluru</option>
                    <option>Mumbai</option>
                    <option>Gurugram</option>
                    <option>Pune</option>
                    <option>Hyderabad</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans font-semibold text-xs text-slate-700 uppercase tracking-wide block">
                    Housing Project
                  </label>
                  <select
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    className="w-full font-sans text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 focus:outline-none focus:bg-white focus:border-emerald-500 text-slate-800"
                  >
                    <option value="">-- Optional Pre-Approved --</option>
                    {APPROVED_PROJECTS.map((proj) => (
                      <option key={proj.id} value={proj.name}>
                        {proj.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sliders: Monthly Income */}
              <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-200/50">
                <div className="flex justify-between items-center">
                  <label className="font-sans font-semibold text-[11px] text-slate-600 uppercase tracking-wide block">
                    Net Monthly Income
                  </label>
                  <span className="font-display font-bold text-slate-900 text-xs">
                    {formatCurrency(monthlyIncome)}
                  </span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="500000"
                  step="5000"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>

              {/* Sliders: Required Loan Amount */}
              <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-200/50">
                <div className="flex justify-between items-center">
                  <label className="font-sans font-semibold text-[11px] text-slate-600 uppercase tracking-wide block">
                    Required Loan Amount
                  </label>
                  <span className="font-display font-bold text-slate-900 text-xs">
                    {formatCurrency(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="30000000"
                  step="100000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2.5 pt-2">
                <input
                  type="checkbox"
                  required
                  id="terms"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4 cursor-pointer"
                />
                <label htmlFor="terms" className="font-sans text-[11px] text-slate-500 leading-normal cursor-pointer">
                  I authorize Easy Loans to retrieve my credit profile from CIBIL and share eligibility statistics under RERA mandates. I agree to receive instant updates over WhatsApp.
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="submit"
                  disabled={!termsAccepted}
                  className={`w-full font-sans font-bold text-xs py-3.5 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                    termsAccepted
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/10'
                      : 'bg-slate-100 text-slate-400 border border-slate-200 shadow-none cursor-not-allowed'
                  }`}
                >
                  <ShieldCheck className="h-4.5 w-4.5" />
                  Request Pre-Approval Letter
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Footer Support Panel */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
            <HelpCircle className="h-4.5 w-4.5" />
          </div>
          <div>
            <p className="font-sans font-bold text-xs text-slate-800">Need expert guidance?</p>
            <p className="font-sans text-[10px] text-slate-500">Call our home finance hotline 1800-419-5626</p>
          </div>
        </div>

      </div>
    </div>
  );
}
