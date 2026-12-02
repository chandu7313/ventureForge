import React from "react";
import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  textClassName?: string;
  showWordmark?: boolean;
}

const SIZES = {
  sm: { box: "h-7 w-7 rounded-[8px] p-1", px: 20, text: "text-[15px]" },
  md: { box: "h-8 w-8 rounded-[10px] p-1", px: 24, text: "text-[16px]" },
  lg: { box: "h-9 w-9 rounded-[10px] p-1.5", px: 28, text: "text-lg" },
} as const;

export function BrandLogo({
  href = "/",
  size = "md",
  className,
  textClassName,
  showWordmark = true,
}: BrandLogoProps) {
  const s = SIZES[size];
  const inner = (
    <>
      <span
        className={clsx(
          "relative grid shrink-0 place-items-center overflow-hidden bg-white shadow-[0_0_24px_-6px_rgba(255,158,1,0.45)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105",
          s.box
        )}
      >
        <Image
          src="/brand-logo.png"
          alt="VentureForge AI logo"
          width={s.px}
          height={s.px}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {showWordmark && (
        <span className={clsx("font-lp-display font-extrabold tracking-tight text-white", s.text, textClassName)}>
          VentureForge<span className="text-[#2EE59D]">.ai</span>
        </span>
      )}
    </>
  );

  if (!href) {
    return <span className={clsx("group inline-flex items-center gap-2.5", className)}>{inner}</span>;
  }

  return (
    <Link href={href} className={clsx("group inline-flex items-center gap-2.5", className)}>
      {inner}
    </Link>
  );
}
