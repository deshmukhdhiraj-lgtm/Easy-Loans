import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight, Percent, Calendar, DollarSign, RefreshCw } from 'lucide-react';

interface EmiCalculatorProps {
  onApplyClick: () => void;
}

export default function EmiCalculator({ onApplyClick }: EmiCalculatorProps) {
  // States
  const [loanAmount, setLoanAmount] = useState<number>(7500000); // 75 Lakhs default
  const [interestRate, setInterestRate] = useState<number>(8.40); // 8.4% default
  const [tenure, setTenure] = useState<number>(20); // 20 years default

  // Outputs
  const [monthlyEmi, setMonthlyEmi] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);

  // EMI Calculation Formula
  useEffect(() => {
    const P = loanAmount;
    const r = interestRate / 12 / 100; // monthly interest rate
    const n = tenure * 12; // tenure in months

    if (r === 0) {
      setMonthlyEmi(P / n);
      setTotalPayment(P);
      setTotalInterest(0);
      return;
    }

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const interestPayable = totalPayable - P;

    setMonthlyEmi(Math.round(emi));
    setTotalPayment(Math.round(totalPayable));
    setTotalInterest(Math.round(interestPayable));
  }, [loanAmount, interestRate, tenure]);

  // Helpers
  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleAmountChange = (val: number) => {
    // Range 5 Lakhs to 10 Crores
    setLoanAmount(val);
  };

  // Predefined quick select values
  const quickAmountSelects = [
    { label: '30L', value: 3000000 },
    { label: '50L', value: 5000000 },
    { label: '75L', value: 7500000 },
    { label: '1.2Cr', value: 12000000 },
    { label: '2.5Cr', value: 25000000 }
  ];

  const quickTenureSelects = [5, 10, 15, 20, 25, 30];

  // SVG Pie/Donut Chart Calculation
  const principalPercentage = (loanAmount / totalPayment) * 100 || 0;
  const interestPercentage = (totalInterest / totalPayment) * 100 || 0;

  // Donut chart path calculations
  // Circumference of radius 50 is 2 * PI * 50 = 314.16
  const r = 50;
  const circ = 2 * Math.PI * r;
  const principalDash = (principalPercentage / 100) * circ;
  const interestDash = (interestPercentage / 100) * circ;

  return (
    <section id="calculator" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-emerald-100/40 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100/80 border border-emerald-200 px-3 py-1 rounded-full text-emerald-800 font-sans font-bold text-xs uppercase tracking-wider">
            <Calculator className="h-3 w-3" />
            Instant EMI Estimator
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Home Loan EMI Calculator
          </h2>
          <p className="font-sans text-slate-600">
            Slide and adjust your loan credentials in real time. Our interactive tool helps you visualize your monthly cashflows instantly, making planning your dream property simple.
          </p>
        </div>

        {/* Calculator Body */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Controls Panel (7 columns) */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-8 border-b lg:border-b-0 lg:border-r border-slate-100">
            
            {/* Control 1: Loan Amount */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-sans font-semibold text-slate-800 text-sm tracking-wide uppercase">
                  Loan Amount
                </label>
                <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-xl">
                  <span className="font-sans font-medium text-slate-500 text-xs">₹</span>
                  <input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => handleAmountChange(Number(e.target.value))}
                    className="font-display font-bold text-slate-900 text-sm focus:outline-none w-28 text-right bg-transparent border-0 p-0"
                    min={500000}
                    max={100000000}
                  />
                </div>
              </div>
              
              {/* Slider */}
              <div className="relative pt-2">
                <input
                  type="range"
                  min="500000"
                  max="50000000"
                  step="100000"
                  value={loanAmount}
                  onChange={(e) => handleAmountChange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-sans pt-1">
                  <span>₹5 Lakhs</span>
                  <span>₹2.5 Crores</span>
                  <span>₹5 Crores</span>
                </div>
              </div>

              {/* Quick Select Buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                {quickAmountSelects.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => handleAmountChange(chip.value)}
                    className={`font-sans font-semibold text-xs px-3.5 py-1.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                      loanAmount === chip.value
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Interest Rate */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-sans font-semibold text-slate-800 text-sm tracking-wide uppercase">
                  Interest Rate <span className="text-emerald-600 font-sans text-xs lowercase italic">(starting 8.40%)</span>
                </label>
                <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl">
                  <input
                    type="number"
                    step="0.05"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="font-display font-bold text-slate-900 text-sm focus:outline-none w-14 text-right bg-transparent"
                    min={5}
                    max={20}
                  />
                  <span className="font-sans font-semibold text-slate-500 text-xs">%</span>
                </div>
              </div>

              {/* Slider */}
              <div className="relative pt-2">
                <input
                  type="range"
                  min="7.5"
                  max="15.0"
                  step="0.05"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-sans pt-1">
                  <span>7.5% p.a.</span>
                  <span>11.25% p.a.</span>
                  <span>15.0% p.a.</span>
                </div>
              </div>

              {/* Special highlight for lowest rates */}
              {interestRate < 8.5 && (
                <div className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl text-emerald-800 font-sans">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                  Congrats! You have selected our special Elite pre-approved rate zone.
                </div>
              )}
            </div>

            {/* Control 3: Tenure */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-sans font-semibold text-slate-800 text-sm tracking-wide uppercase">
                  Loan Tenure
                </label>
                <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-xl">
                  <input
                    type="number"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="font-display font-bold text-slate-900 text-sm focus:outline-none w-10 text-right bg-transparent"
                    min={1}
                    max={30}
                  />
                  <span className="font-sans font-medium text-slate-500 text-xs">Yrs</span>
                </div>
              </div>

              {/* Slider */}
              <div className="relative pt-2">
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-sans pt-1">
                  <span>1 Year</span>
                  <span>15 Years</span>
                  <span>30 Years</span>
                </div>
              </div>

              {/* Quick Select Buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                {quickTenureSelects.map((val) => (
                  <button
                    key={val}
                    onClick={() => setTenure(val)}
                    className={`font-sans font-semibold text-xs px-3.5 py-1.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                      tenure === val
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {val} Years
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Summary & Visual Chart (5 columns) */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl"></div>

            <div className="space-y-8 relative z-10">
              
              {/* Dynamic EMI readout */}
              <div className="space-y-1">
                <span className="text-slate-400 text-xs sm:text-sm font-sans uppercase tracking-wider">Estimated Monthly EMI</span>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-emerald-400 tracking-tight">
                  {formatCurrency(monthlyEmi)}
                </div>
                <p className="text-[11px] text-slate-400 italic">calculated for immediate auto-debit approval</p>
              </div>

              {/* Breakdown numbers */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <span className="text-slate-400 text-[11px] uppercase block tracking-wider font-sans">Principal Amount</span>
                  <span className="font-display font-bold text-base sm:text-lg text-white mt-0.5 block">{formatCurrency(loanAmount)}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] uppercase block tracking-wider font-sans">Total Interest Payable</span>
                  <span className="font-display font-bold text-base sm:text-lg text-emerald-400 mt-0.5 block">{formatCurrency(totalInterest)}</span>
                </div>
              </div>

              {/* Custom SVG Donut Chart */}
              <div className="flex items-center gap-6 bg-white/5 border border-white/10 p-4 rounded-2xl">
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={r}
                      fill="transparent"
                      stroke="#1e293b"
                      strokeWidth="12"
                    />
                    {/* Principal circle */}
                    <circle
                      cx="60"
                      cy="60"
                      r={r}
                      fill="transparent"
                      stroke="#059669" // Emerald 600
                      strokeWidth="12"
                      strokeDasharray={circ}
                      strokeDashoffset={circ - principalDash}
                      strokeLinecap="round"
                    />
                    {/* Interest circle (positioned correctly with offset) */}
                    <circle
                      cx="60"
                      cy="60"
                      r={r}
                      fill="transparent"
                      stroke="#10b981" // Emerald 500
                      strokeWidth="12"
                      strokeDasharray={circ}
                      strokeDashoffset={circ - interestDash}
                      transform={`rotate(${(principalPercentage / 100) * 360} 60 60)`}
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* Absolute Center read out */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[9px] text-slate-400 font-sans uppercase">Tenure</span>
                    <span className="font-display font-bold text-sm text-white mt-0.5">{tenure} Y</span>
                  </div>
                </div>

                {/* Legend details */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-emerald-600 block"></span>
                    <span className="text-slate-300 font-sans">Principal ({Math.round(principalPercentage)}%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-emerald-500 block"></span>
                    <span className="text-slate-300 font-sans">Interest ({Math.round(interestPercentage)}%)</span>
                  </div>
                </div>
              </div>

              {/* Total Payable Block */}
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex justify-between items-center">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-sans tracking-wide">Total Repayment Amount</span>
                  <p className="font-display font-bold text-base text-white mt-0.5">{formatCurrency(totalPayment)}</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-[10px] uppercase font-sans tracking-wide">Total Months</span>
                  <p className="font-display font-bold text-base text-white mt-0.5">{tenure * 12}</p>
                </div>
              </div>

            </div>

            {/* Quick Action CTA */}
            <div className="pt-8 relative z-10">
              <button
                id="calc-apply-cta"
                onClick={onApplyClick}
                className="w-full font-sans font-bold bg-emerald-600 text-white py-4 rounded-xl hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-600/20 active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Apply with these Credentials
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
