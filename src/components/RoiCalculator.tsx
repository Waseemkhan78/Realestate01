'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, DollarSign, Percent, Send, TrendingUp } from 'lucide-react';

interface RoiCalculatorProps {
  onSendCalculation: (summaryText: string, estimatedDealValue: number) => void;
}

export function RoiCalculator({ onSendCalculation }: RoiCalculatorProps) {
  const [mode, setMode] = useState<'mortgage' | 'investor'>('investor');

  const [propertyPrice, setPropertyPrice] = useState(14800000);
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [interestRate, setInterestRate] = useState(6.15);
  const [loanTermYears, setLoanTermYears] = useState<15 | 20 | 30>(30);
  const [monthlyTaxHoa, setMonthlyTaxHoa] = useState(6200);

  const [monthlyRent, setMonthlyRent] = useState(88000);
  const [occupancyRate, setOccupancyRate] = useState(95);
  const [operatingExpensePct, setOperatingExpensePct] = useState(22);
  const [annualAppreciation, setAnnualAppreciation] = useState(5.5);

  const mortgageMetrics = useMemo(() => {
    const downPayment = propertyPrice * (downPaymentPct / 100);
    const loanAmount = Math.max(propertyPrice - downPayment, 0);
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTermYears * 12;

    const principalAndInterest =
      monthlyRate === 0
        ? loanAmount / totalPayments
        : (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalPayments));

    const totalMonthly = principalAndInterest + monthlyTaxHoa;
    const piPct = totalMonthly > 0 ? (principalAndInterest / totalMonthly) * 100 : 100;

    return {
      downPayment,
      loanAmount,
      principalAndInterest,
      totalMonthly,
      piPct,
    };
  }, [propertyPrice, downPaymentPct, interestRate, loanTermYears, monthlyTaxHoa]);

  const investorMetrics = useMemo(() => {
    const grossAnnualRent = monthlyRent * 12 * (occupancyRate / 100);
    const operatingExpenses = grossAnnualRent * (operatingExpensePct / 100);
    const noi = grossAnnualRent - operatingExpenses;
    const capRate = propertyPrice > 0 ? (noi / propertyPrice) * 100 : 0;

    const equityInvested = propertyPrice * (downPaymentPct / 100);
    const annualDebtService = mortgageMetrics.principalAndInterest * 12;
    const annualCashFlow = noi - annualDebtService;
    const cashOnCash = equityInvested > 0 ? (annualCashFlow / equityInvested) * 100 : 0;

    const projectedValue5Yr = propertyPrice * Math.pow(1 + annualAppreciation / 100, 5);
    const projectedEquityGain5Yr =
      projectedValue5Yr - propertyPrice + Math.max(annualCashFlow * 5, 0);

    return {
      noi,
      capRate,
      cashOnCash,
      annualCashFlow,
      projectedEquityGain5Yr,
    };
  }, [
    monthlyRent,
    occupancyRate,
    operatingExpensePct,
    propertyPrice,
    downPaymentPct,
    mortgageMetrics.principalAndInterest,
    annualAppreciation,
  ]);

  const handleAttachToInquiry = () => {
    const summary =
      mode === 'mortgage'
        ? `Mortgage Estimate: $${propertyPrice.toLocaleString()} Asset | ${downPaymentPct}% Down ($${Math.round(
            mortgageMetrics.downPayment
          ).toLocaleString()}) | ${interestRate}% APR (${loanTermYears}yr) | Est. Monthly: $${Math.round(
            mortgageMetrics.totalMonthly
          ).toLocaleString()}/mo`
        : `Investor ROI Model: $${propertyPrice.toLocaleString()} Asset | NOI: $${Math.round(
            investorMetrics.noi
          ).toLocaleString()}/yr | Cap Rate: ${investorMetrics.capRate.toFixed(
            2
          )}% | Cash-on-Cash: ${investorMetrics.cashOnCash.toFixed(
            2
          )}% | 5-Yr Projected Gain: $${Math.round(
            investorMetrics.projectedEquityGain5Yr
          ).toLocaleString()}`;

    onSendCalculation(summary, propertyPrice);
  };

  return (
    <section id="roi-calculator" className="border-y border-white/10 bg-[#080d1a] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              QUANTITATIVE UNDERWRITING
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Buyer Mortgage & Investor ROI Simulator
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-slate-950 p-1">
            <button
              type="button"
              onClick={() => setMode('investor')}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                mode === 'investor'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Investor Cash-Flow & ROI</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('mortgage')}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                mode === 'mortgage'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>Homebuyer Mortgage</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 rounded-3xl border border-white/10 bg-[#0f172a]/80 p-6 lg:col-span-7">
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Acquisition / Property Price</span>
                <span className="font-mono font-bold text-white">
                  ${propertyPrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={2000000}
                max={50000000}
                step={250000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="mt-2 w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">
                  Down Payment / Equity Allocation
                </span>
                <span className="font-mono font-bold text-amber-300">
                  {downPaymentPct}% (${Math.round((propertyPrice * downPaymentPct) / 100).toLocaleString()})
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="mt-2 w-full accent-amber-400"
              />
            </div>

            {mode === 'mortgage' ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Interest Rate (APR)</span>
                      <span className="font-mono font-bold text-white">
                        {interestRate.toFixed(2)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={3.5}
                      max={9.5}
                      step={0.05}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="mt-2 w-full accent-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300">Loan Amortization Term</label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {([15, 20, 30] as const).map((yr) => (
                        <button
                          key={yr}
                          type="button"
                          onClick={() => setLoanTermYears(yr)}
                          className={`rounded-lg py-1.5 font-mono text-xs font-semibold ${
                            loanTermYears === yr
                              ? 'bg-indigo-600 text-white'
                              : 'border border-white/10 bg-slate-900 text-slate-300'
                          }`}
                        >
                          {yr} Yrs
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Monthly Property Tax, Insurance & HOA</span>
                    <span className="font-mono font-bold text-white">
                      ${monthlyTaxHoa.toLocaleString()} / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={25000}
                    step={250}
                    value={monthlyTaxHoa}
                    onChange={(e) => setMonthlyTaxHoa(Number(e.target.value))}
                    className="mt-2 w-full accent-indigo-500"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Projected Monthly Rent</span>
                      <span className="font-mono font-bold text-emerald-400">
                        ${monthlyRent.toLocaleString()} / mo
                      </span>
                    </div>
                    <input
                      type="range"
                      min={15000}
                      max={350000}
                      step={2500}
                      value={monthlyRent}
                      onChange={(e) => setMonthlyRent(Number(e.target.value))}
                      className="mt-2 w-full accent-emerald-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Occupancy Rate</span>
                      <span className="font-mono font-bold text-white">{occupancyRate}%</span>
                    </div>
                    <input
                      type="range"
                      min={70}
                      max={100}
                      step={1}
                      value={occupancyRate}
                      onChange={(e) => setOccupancyRate(Number(e.target.value))}
                      className="mt-2 w-full accent-emerald-400"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Operating Expenses (OpEx)</span>
                      <span className="font-mono font-bold text-white">{operatingExpensePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={45}
                      step={1}
                      value={operatingExpensePct}
                      onChange={(e) => setOperatingExpensePct(Number(e.target.value))}
                      className="mt-2 w-full accent-indigo-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Annual Appreciation</span>
                      <span className="font-mono font-bold text-amber-300">
                        {annualAppreciation.toFixed(1)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={12}
                      step={0.5}
                      value={annualAppreciation}
                      onChange={(e) => setAnnualAppreciation(Number(e.target.value))}
                      className="mt-2 w-full accent-amber-400"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 via-[#0f172a] to-indigo-950/50 p-6 lg:col-span-5">
            {mode === 'mortgage' ? (
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
                  ESTIMATED MONTHLY CARRY
                </p>
                <p className="mt-2 font-mono text-4xl font-extrabold text-white">
                  ${Math.round(mortgageMetrics.totalMonthly).toLocaleString()}
                  <span className="text-sm font-normal text-slate-400"> / mo</span>
                </p>

                <div className="mt-5">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Principal & Interest ({Math.round(mortgageMetrics.piPct)}%)</span>
                    <span>Tax & HOA ({Math.round(100 - mortgageMetrics.piPct)}%)</span>
                  </div>
                  <div className="mt-1.5 flex h-3 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      style={{ width: `${mortgageMetrics.piPct}%` }}
                      className="bg-amber-400 transition-all duration-300"
                    />
                    <div
                      style={{ width: `${100 - mortgageMetrics.piPct}%` }}
                      className="bg-indigo-500 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Principal & Interest</span>
                    <span className="font-mono font-semibold text-white">
                      ${Math.round(mortgageMetrics.principalAndInterest).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Loan Principal</span>
                    <span className="font-mono font-semibold text-slate-200">
                      ${Math.round(mortgageMetrics.loanAmount).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Initial Equity Down</span>
                    <span className="font-mono font-semibold text-amber-300">
                      ${Math.round(mortgageMetrics.downPayment).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  NET OPERATING INCOME (NOI)
                </p>
                <p className="mt-2 font-mono text-4xl font-extrabold text-white">
                  ${Math.round(investorMetrics.noi).toLocaleString()}
                  <span className="text-sm font-normal text-slate-400"> / yr</span>
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
                    <p className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Percent className="h-3 w-3 text-emerald-400" />
                      <span>Unlevered Cap Rate</span>
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-emerald-400">
                      {investorMetrics.capRate.toFixed(2)}%
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
                    <p className="flex items-center gap-1 text-[11px] text-slate-400">
                      <DollarSign className="h-3 w-3 text-amber-400" />
                      <span>Cash-on-Cash</span>
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-amber-300">
                      {investorMetrics.cashOnCash.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-3.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-300">5-Year Projected Equity + Cash Gain</span>
                    <span className="font-mono font-bold text-indigo-300">
                      +${Math.round(investorMetrics.projectedEquityGain5Yr).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleAttachToInquiry}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-3.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send My Calculation & Request Prospectus</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
