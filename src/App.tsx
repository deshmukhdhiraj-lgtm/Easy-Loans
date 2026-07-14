/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoanProducts from './components/LoanProducts';
import EmiCalculator from './components/EmiCalculator';
import ApprovedProjects from './components/ApprovedProjects';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ApplyDrawer from './components/ApplyDrawer';

export default function App() {
  const [isApplyDrawerOpen, setIsApplyDrawerOpen] = useState(false);
  const [preSelectedProject, setPreSelectedProject] = useState<string | undefined>(undefined);

  const handleApplyClick = () => {
    setPreSelectedProject(undefined);
    setIsApplyDrawerOpen(true);
  };

  const handleApplyForProject = (projectName: string) => {
    setPreSelectedProject(projectName);
    setIsApplyDrawerOpen(true);
  };

  const handleExploreProjectsClick = () => {
    const targetElement = document.querySelector('#partner-projects');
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
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-emerald-500 selection:text-white" id="root-app">
      {/* Navbar */}
      <Navbar onApplyClick={handleApplyClick} />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onApplyClick={handleApplyClick}
          onExploreProjectsClick={handleExploreProjectsClick}
        />

        {/* Loan Products Flagship Section */}
        <LoanProducts onApplyClick={handleApplyClick} />

        {/* EMI Calculator */}
        <EmiCalculator onApplyClick={handleApplyClick} />

        {/* Approved Real Estate Partner Projects */}
        <ApprovedProjects onApplyForProject={handleApplyForProject} />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Testimonials */}
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-over Loan Application Drawer */}
      <ApplyDrawer
        isOpen={isApplyDrawerOpen}
        onClose={() => setIsApplyDrawerOpen(false)}
        preSelectedProject={preSelectedProject}
      />
    </div>
  );
}

