import React, { useState } from 'react';
import { Building2, MapPin, Shield, CheckCircle, Search, ArrowRight } from 'lucide-react';
import { APPROVED_PROJECTS } from '../data/mockData';

interface ApprovedProjectsProps {
  onApplyForProject: (projectName: string) => void;
}

export default function ApprovedProjects({ onApplyForProject }: ApprovedProjectsProps) {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const cities = ['All', 'Bengaluru', 'Mumbai', 'Gurugram', 'Pune', 'Hyderabad'];

  // Filter logic
  const filteredProjects = APPROVED_PROJECTS.filter((proj) => {
    const matchesCity = selectedCity === 'All' || proj.location.toLowerCase().includes(selectedCity.toLowerCase());
    const matchesSearch = proj.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.developer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <section id="partner-projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12">
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-emerald-800 font-sans font-bold text-xs uppercase tracking-wider">
              <Building2 className="h-3.5 w-3.5" />
              Direct Tie-Ups
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Our Approved Partner Projects
            </h2>
            <p className="font-sans text-slate-600">
              Skip evaluation delays. We have pre-audited and legally approved these premium real estate developments, guaranteeing you lightning-fast loans and exclusive interest rate benefits.
            </p>
          </div>
          
          {/* Real-time pre-approval badge */}
          <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl flex items-center gap-3 shrink-0 max-w-sm mx-auto md:mx-0">
            <div className="bg-emerald-100 p-2 rounded-xl text-emerald-700">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="font-sans font-bold text-slate-950 text-xs">Title & Valuation Pre-Cleared</p>
              <p className="font-sans text-[11px] text-slate-500 mt-0.5">No separate legal check fee requested.</p>
            </div>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-8 bg-slate-50 border border-slate-200/60 p-4 rounded-2xl">
          {/* City Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 custom-scrollbar shrink-0">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`font-sans font-semibold text-xs px-3.5 py-2 rounded-xl transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  selectedCity === city
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-600'
                }`}
              >
                {city}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search by builder or project..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full font-sans text-xs bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/10 placeholder-slate-400 text-slate-800"
            />
          </div>
        </div>

        {/* Dynamic Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-3xl border border-slate-200/60 shadow-xs overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group"
                id={`project-${project.id}`}
              >
                <div>
                  {/* Image and tags */}
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Top tags overlay */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                      {project.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="font-sans font-bold text-[10px] uppercase bg-slate-900/80 backdrop-blur-md text-white px-2.5 py-1 rounded-md tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-600 font-mono tracking-widest uppercase block">
                        {project.developer}
                      </span>
                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="font-sans text-xs leading-normal">{project.location}</span>
                      </div>
                    </div>

                    {/* Pricing and Rera ID */}
                    <div className="bg-slate-50 rounded-2xl p-3.5 flex justify-between items-center text-xs">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase font-sans tracking-wide">Starting from</p>
                        <p className="font-display font-extrabold text-slate-900 text-sm mt-0.5">{project.minPrice}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 uppercase font-sans tracking-wide">RERA ID</p>
                        <p className="font-sans text-[10px] font-semibold text-slate-600 mt-0.5 max-w-[120px] truncate" title={project.reraId}>
                          {project.reraId.split('/')[4] || project.reraId}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="px-6 pb-6 pt-2">
                  <button
                    id={`btn-explore-fin-${project.id}`}
                    onClick={() => onApplyForProject(project.name)}
                    className="w-full font-sans font-bold text-xs border border-slate-200 text-slate-700 py-3 rounded-xl hover:bg-slate-900 hover:text-white hover:border-slate-900 active:scale-98 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Explore Financing
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 rounded-3xl p-16 text-center border border-slate-200/60 max-w-lg mx-auto">
            <Building2 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="font-display font-bold text-lg text-slate-900">No partner projects found</h3>
            <p className="font-sans text-xs text-slate-500 mt-2">
              We are constantly onboarding new approved residential developments. Try adjusting your search query or choosing another city.
            </p>
            <button
              onClick={() => { setSelectedCity('All'); setSearchQuery(''); }}
              className="mt-6 font-sans font-bold text-xs bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
