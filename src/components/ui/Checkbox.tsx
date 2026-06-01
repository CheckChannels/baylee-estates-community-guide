import React from "react";

interface CheckboxProps {
  id: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  className?: string;
}

export function Checkbox({ id, label, checked, onChange, error, className = "" }: CheckboxProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#E2E8F0] text-[#2F5D50] focus:ring-[#2F5D50] cursor-pointer flex-shrink-0"
        />
        <label htmlFor={id} className="text-sm text-[#102A43] cursor-pointer leading-snug">
          {label}
        </label>
      </div>
      {error && (
        <p className="text-sm text-red-600 ml-7" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
