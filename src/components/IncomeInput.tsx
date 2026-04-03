"use client";

import { useState, useEffect, useCallback } from "react";

interface IncomeInputProps {
  income: number;
  onIncomeChange: (income: number) => void;
}

export default function IncomeInput({ income, onIncomeChange }: IncomeInputProps) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    setInputValue(income > 0 ? income.toLocaleString() : "");
  }, [income]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/[^0-9]/g, "");
      setInputValue(raw ? Number(raw).toLocaleString() : "");
      const num = Number(raw);
      if (num > 0) {
        onIncomeChange(num);
      }
    },
    [onIncomeChange]
  );

  return (
    <div className="text-center">
      <label
        htmlFor="income"
        className="block text-text-muted text-sm uppercase tracking-[0.2em] mb-3 font-medium"
      >
        Annual Gross Income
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
          placeholder="180,000"
          className="w-[280px] md:w-[360px] bg-surface border border-border rounded-xl pl-12 pr-5 py-4 text-3xl md:text-4xl font-display text-text text-center focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-text-dim/40"
        />
      </div>

    </div>
  );
}
