"use client";

import { useState, useEffect, useCallback } from "react";

interface IncomeInputProps {
  income: number;
  onIncomeChange: (income: number) => void;
}

export default function IncomeInput({ income, onIncomeChange }: IncomeInputProps) {
  const [isMonthly, setIsMonthly] = useState(false);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const displayValue = isMonthly ? Math.round(income / 12) : income;
    setInputValue(displayValue > 0 ? displayValue.toLocaleString() : "");
  }, [isMonthly, income]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/[^0-9]/g, "");
      setInputValue(raw ? Number(raw).toLocaleString() : "");
      const num = Number(raw);
      if (num > 0) {
        onIncomeChange(isMonthly ? num * 12 : num);
      }
    },
    [isMonthly, onIncomeChange]
  );

  const toggleMode = useCallback(() => {
    setIsMonthly((prev) => !prev);
  }, []);

  return (
    <div className="text-center">
      <label
        htmlFor="income"
        className="block text-text-muted text-sm uppercase tracking-[0.2em] mb-3 font-medium"
      >
        {isMonthly ? "Monthly Gross Income" : "Annual Gross Income"}
      </label>
      <div className="relative inline-flex items-center">
        <span className="absolute left-5 text-3xl md:text-4xl text-text-dim font-display">
          $
        </span>
        <input
          id="income"
          type="text"
          inputMode="numeric"
          value={inputValue}
          onChange={handleChange}
          placeholder={isMonthly ? "10,000" : "120,000"}
          className="w-[280px] md:w-[360px] bg-surface border border-border rounded-xl pl-12 pr-5 py-4 text-3xl md:text-4xl font-display text-text text-center focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-text-dim/40"
        />
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          onClick={toggleMode}
          className="text-sm text-text-muted hover:text-accent transition-colors cursor-pointer"
        >
          Switch to {isMonthly ? "annual" : "monthly"}
        </button>
      </div>
    </div>
  );
}
