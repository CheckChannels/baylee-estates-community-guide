import React from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  id: string;
  placeholder?: string;
}

export function Select({
  label,
  options,
  error,
  id,
  placeholder,
  className = "",
  ...props
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-[#102A43]">
        {label}
        {props.required && <span className="text-[#D66A4A] ml-1">*</span>}
      </label>
      <select
        id={id}
        className={`w-full px-4 py-2.5 rounded-lg border ${
          error ? "border-red-400" : "border-[#E2E8F0]"
        } bg-white text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2F5D50] focus:border-transparent text-base ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
