import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export default function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#0F1626] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.35)] ${
        className ?? ""
      }`}
      {...props}
    />
  );
}
