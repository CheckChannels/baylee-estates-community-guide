import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

export function Input({ label, error, id, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-[#102A43]">
        {label}
        {props.required && <span className="text-[#D66A4A] ml-1">*</span>}
      </label>
      <input
        id={id}
        className={`w-full px-4 py-2.5 rounded-lg border ${
          error ? "border-red-400" : "border-[#E2E8F0]"
        } bg-white text-[#102A43] placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2F5D50] focus:border-transparent text-base ${className}`}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
