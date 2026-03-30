import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type DurationUnit = 'days' | 'hours';

interface LoanCalculatorProps {
  onSubmit?: (data: { amount: number; type: string; duration: string; interest: number; totalRepayment: number }) => void;
}

export default function LoanCalculator({ onSubmit }: LoanCalculatorProps) {
  const [amount, setAmount] = useState<string>('50,000');
  const [duration, setDuration] = useState<string>('3');
  const [durationUnit, setDurationUnit] = useState<DurationUnit>('days');

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (digits) {
      setAmount(parseInt(digits, 10).toLocaleString('en-US'));
    } else {
      setAmount('');
    }
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    setDuration(digits);
  };

  const principal = parseFloat(amount.replace(/,/g, ''));
  const isAmountEntered = !isNaN(principal) && principal > 0;
  const isUnderLimit = isAmountEntered && principal < 5000;
  const isOverLimit = isAmountEntered && principal > 5000000;
  const isValidAmount = isAmountEntered && !isUnderLimit && !isOverLimit;
  
  let interest = 0;
  if (isValidAmount) {
    let dailyRate = 0;
    if (principal <= 5000) dailyRate = 200;
    else if (principal <= 10000) dailyRate = 400;
    else if (principal <= 15000) dailyRate = 500;
    else if (principal <= 20000) dailyRate = 600;
    else if (principal <= 25000) dailyRate = 650;
    else if (principal <= 30000) dailyRate = 750;
    else if (principal <= 40000) dailyRate = 900;
    else if (principal <= 45000) dailyRate = 950;
    else if (principal <= 50000) dailyRate = 1020;
    else if (principal <= 60000) dailyRate = 1050;
    else if (principal <= 70000) dailyRate = 1100;
    else if (principal <= 80000) dailyRate = 1190;
    else if (principal <= 90000) dailyRate = 1210;
    else if (principal <= 100000) dailyRate = 1300;
    else if (principal <= 120000) dailyRate = 1360;
    else if (principal <= 140000) dailyRate = 1390;
    else if (principal <= 150000) dailyRate = 1500;
    else {
      // For amounts above 150,000 up to 5,000,000, calculate proportionally based on the 150k rate
      // 1500 / 150000 = 0.01 (1% daily rate equivalent for the max tier)
      dailyRate = principal * 0.01; 
    }

    const durationVal = parseInt(duration, 10) || 0;
    if (durationUnit === 'days') {
      interest = dailyRate * durationVal;
    } else {
      const hourlyRate = dailyRate / 24;
      interest = hourlyRate * durationVal;
    }
  }

  const total = isValidAmount ? principal + interest : 0;

  const handleProceed = () => {
    if (onSubmit && isValidAmount) {
      const durationVal = parseInt(duration, 10) || 0;
      let typeStr = 'Custom';
      if (durationUnit === 'days') {
        if (durationVal <= 3) typeStr = 'Short-Term';
        else if (durationVal <= 7) typeStr = 'Medium-Term';
        else typeStr = 'Long-Term';
      } else {
        typeStr = 'Short-Term (Hours)';
      }
      
      const durationStr = `${durationVal} ${durationUnit === 'days' ? (durationVal === 1 ? 'Day' : 'Days') : (durationVal === 1 ? 'Hour' : 'Hours')}`;
      
      onSubmit({
        amount: principal,
        type: typeStr,
        duration: durationStr,
        interest: interest,
        totalRepayment: total
      });
    } else if (!onSubmit) {
      window.open('https://docs.google.com/forms/d/e/1FAIpQLSf6H1Kb8MhgkJFpPghlK2bLcA9e6u-v0c6C8xXI6IOrF5sllg/viewform?usp=header', '_blank');
    }
  };

  return (
    <div className="space-y-6 overflow-hidden">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Loan Amount (₦)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-medium">₦</span>
            <input
              type="text"
              inputMode="numeric"
              value={amount}
              onChange={handleAmountChange}
              placeholder="e.g. 50,000"
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl pl-10 pr-4 py-4 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner text-lg font-medium"
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-zinc-500">
            <span>Min: ₦5,000</span>
            <span>Max: ₦5,000,000</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <label className="block text-sm font-medium text-zinc-400 mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Loan Duration
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              inputMode="numeric"
              value={duration}
              onChange={handleDurationChange}
              placeholder="e.g. 3"
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner font-medium"
            />
            <div className="flex bg-zinc-900/50 border border-white/10 rounded-xl p-1 shrink-0">
              <button
                onClick={() => setDurationUnit('days')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  durationUnit === 'days' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Days
              </button>
              <button
                onClick={() => setDurationUnit('hours')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  durationUnit === 'hours' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Hours
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            <button onClick={() => { setDuration('3'); setDurationUnit('days'); }} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900/50 border border-white/5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors">3 Days</button>
            <button onClick={() => { setDuration('7'); setDurationUnit('days'); }} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900/50 border border-white/5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors">7 Days</button>
            <button onClick={() => { setDuration('14'); setDurationUnit('days'); }} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900/50 border border-white/5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors">14 Days</button>
            <button onClick={() => { setDuration('30'); setDurationUnit('days'); }} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900/50 border border-white/5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors">30 Days</button>
          </div>
        </motion.div>

        <AnimatePresence>
          {(isUnderLimit || isOverLimit) && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center space-x-2 text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>
                {isUnderLimit ? 'Minimum loan amount is ₦5,000.' : 'Maximum loan amount is ₦5,000,000.'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl border border-emerald-500/30 space-y-5 shadow-2xl relative overflow-hidden mt-8"
      >
        {/* Decorative background glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex justify-between items-center p-3 rounded-lg bg-black/30">
            <span className="text-zinc-400 text-sm">
              Duration
            </span>
            <span className="font-semibold text-white">
              {duration || 0} {durationUnit === 'days' ? (duration === '1' ? 'Day' : 'Days') : (duration === '1' ? 'Hour' : 'Hours')}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
            <span className="text-zinc-400 text-sm">Interest</span>
            <span className="font-semibold text-emerald-400">
              ₦{isValidAmount ? interest.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '0'}
            </span>
          </div>
          <div className="flex justify-between items-center p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 mt-2">
            <span className="text-emerald-100 font-medium">Total Repayment</span>
            <span className="text-2xl font-display font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">
              ₦{isValidAmount ? total.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '0'}
            </span>
          </div>
        </div>

        <motion.button 
          onClick={handleProceed}
          disabled={!isValidAmount}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-6 py-4 bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold transition-colors flex items-center justify-center space-x-2 relative z-10"
        >
          <span>Proceed with Application</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  );
}
