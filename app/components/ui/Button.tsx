import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export default function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37D3C1]/60";
  const variants = {
    primary:
      "bg-[#B7FF3C] text-[#0B0F1A] shadow-[0_12px_30px_rgba(183,255,60,0.25)] hover:bg-[#A3F02E]",
    secondary:
      "bg-[#0F1B2D] text-white border border-white/10 hover:border-[#37D3C1]/60",
    ghost: "text-slate-300 hover:text-white hover:bg-white/5",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className ?? ""}`}
      {...props}
    />
  );
}
