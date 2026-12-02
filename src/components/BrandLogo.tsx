import React from "react";
import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";
import brandLogo from "../../public/brand-logo.png";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  textClassName?: string;
  showWordmark?: boolean;
}

const SIZES = {
  sm: { box: "h-7 w-7 rounded-[8px] p-[2px]", px: 28, text: "text-[16px]" },
  md: { box: "h-8 w-8 rounded-[10px] p-[2px]", px: 32, text: "text-[18px]" },
  lg: { box: "h-9 w-9 rounded-[10px] p-[3px]", px: 36, text: "text-[20px]" },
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
          src={brandLogo}
          alt="VentureForge logo"
          width={s.px}
          height={s.px}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {showWordmark && (
        <span
          className={clsx(
            "font-lp-mono inline-flex items-baseline leading-none tracking-[-0.035em] select-none transition-all duration-300 group-hover:drop-shadow-[0_0_16px_rgba(255,158,1,0.28)]",
            s.text,
            textClassName
          )}
        >
          <span className="bg-gradient-to-b from-white via-white to-white/75 bg-clip-text font-semibold text-transparent">
            Venture
          </span>
          <span className="bg-gradient-to-r from-[#FF9E01] via-[#FFB43A] to-[#F64414] bg-clip-text font-extrabold text-transparent">
            Forge
          </span>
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
