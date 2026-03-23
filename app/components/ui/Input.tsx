import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-xl border border-white/10 bg-[#0F1626] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37D3C1]/60 ${
        className ?? ""
      }`}
      {...props}
    />
  );
}
