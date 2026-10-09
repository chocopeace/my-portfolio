import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-1",
    secondary:
      "border border-slate-500 text-slate-200 hover:border-blue-400 hover:text-blue-400 hover:-translate-y-1",
    outline:
    "border border-slate-600 text-slate-200 hover:border-blue-500 hover:text-blue-400",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  );
}