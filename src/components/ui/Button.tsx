import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "coral";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const variants = {
  primary: "bg-[#2F5D50] text-white hover:bg-[#264d42] focus:ring-[#2F5D50]",
  secondary: "bg-[#102A43] text-white hover:bg-[#0d2236] focus:ring-[#102A43]",
  outline:
    "border-2 border-[#2F5D50] text-[#2F5D50] hover:bg-[#E8F3EF] focus:ring-[#2F5D50] bg-transparent",
  ghost: "text-[#2F5D50] hover:bg-[#E8F3EF] focus:ring-[#2F5D50] bg-transparent",
  coral: "bg-[#D66A4A] text-white hover:bg-[#c05c3d] focus:ring-[#D66A4A]",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  fullWidth = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
