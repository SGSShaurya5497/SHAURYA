import React from "react";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  padding = "md",
  hover = false,
}) => {
  const paddings: Record<string, string> = {
    none: "",
    sm:   "p-4",
    md:   "p-6",
    lg:   "p-8",
  };

  return (
    <div
      className={`
        bg-white rounded-2xl shadow-md border border-slate-100
        ${paddings[padding]}
        ${hover ? "hover:shadow-lg transition-shadow duration-200 cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
