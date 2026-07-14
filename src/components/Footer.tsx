import React, { useState } from 'react';
import { Home, Mail, Phone, MapPin, Send, CheckCircle2, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="contact" className="bg-slate-900 text-white pt-20 pb-8 relative overflow-hidden border-t border-slate-800">
      {/* Visual glowing accent */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-slate-800">
          
          {/* Brand Col (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-2 group" id="footer-logo">
              <div className="bg-emerald-600 text-white p-2 rounded-xl group-hover:bg-emerald-500 transition-colors">
                <Home className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Easy<span className="text-emerald-400">Loans</span>
              </span>
            </a>
            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              India's premier digital home loan provider. Empowering Indian homebuyers with transparent interest rates, real-time developer approvals, and seamless online sanction letters.
            </p>
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                <MapPin className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>Level 4, Prestige Trade Tower, Palace Road, Bengaluru - 560001</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                <Phone className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>1800-419-5626 (Toll Free)</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                <Mail className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>support@easyloans.co.in</span>
              </div>
            </div>
          </div>

          {/* Quick Links Col (3 columns) */}
          <div className="lg:col-span-3 space-y-6 lg:pl-8">
            <h4 className="font-display font-bold text-base tracking-wide text-white uppercase">
              Home Finance
            </h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#home-loans" onClick={(e) => handleLinkClick(e, '#home-loans')} className="hover:text-emerald-400 transition-colors">
                  Elite Home Loans
                </a>
              </li>
              <li>
                <a href="#partner-projects" onClick={(e) => handleLinkClick(e, '#partner-projects')} className="hover:text-emerald-400 transition-colors">
                  Partner Projects
                </a>
              </li>
              <li>
                <a href="#calculator" onClick={(e) => handleLinkClick(e, '#calculator')} className="hover:text-emerald-400 transition-colors">
                  EMI Calculator
                </a>
              </li>
              <li>
                <a href="#why-us" onClick={(e) => handleLinkClick(e, '#why-us')} className="hover:text-emerald-400 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleLinkClick(e, '#testimonials')} className="hover:text-emerald-400 transition-colors">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Guidelines / RERA note (2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-display font-bold text-base tracking-wide text-white uppercase">
              Legal & Safety
            </h4>
            <ul className="space-y-3 font-sans text-[11px] sm:text-xs text-slate-400 leading-normal">
              <li>
                Subject to central CERSAI disclosures & credit approvals.
              </li>
              <li>
                In-principle offer is non-binding until physical evaluation.
              </li>
              <li>
                RERA IDs provided directly by partner builders.
              </li>
              <li>
                Easy Loans (Fintech Ltd) is a registered financial broker.
              </li>
            </ul>
          </div>

          {/* Newsletter (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-display font-bold text-base tracking-wide text-white uppercase">
              Subscribe to Newsletter
            </h4>
            <p className="font-sans text-xs text-slate-400 leading-normal">
              Stay updated with premium interest rate announcements and newly pre-approved housing developments in your city.
            </p>

            {subscribed ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <div className="text-xs">
                  <p className="font-sans font-bold">Successfully Subscribed!</p>
                  <p className="font-sans text-[10px] text-slate-300 mt-0.5">We will keep you updated on premium housing rates.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your personal email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full font-sans text-xs bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/10"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 top-1.5 bg-emerald-600 hover:bg-emerald-500 text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="font-sans text-center sm:text-left leading-relaxed">
            &copy; {new Date().getFullYear()} Easy Loans. All rights reserved. <br className="sm:hidden"/> Registered Broker with central housing directories.
          </div>
          <div className="flex items-center gap-1.5 font-sans">
            Crafted with <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" /> for Indian Homebuyers
          </div>
        </div>

      </div>
    </footer>
  );
}
