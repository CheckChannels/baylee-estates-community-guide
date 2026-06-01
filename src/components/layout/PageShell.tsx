import React from "react";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main className={`min-h-screen bg-[#FAF7F1] ${className}`}>
      {children}
    </main>
  );
}
