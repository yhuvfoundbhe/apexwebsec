"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  variant?: "header" | "footer";
}

export default function BrandLogo({ className, variant = "header" }: BrandLogoProps) {
  const isHeader = variant === "header";

  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3 shrink-0", className)}
      aria-label={`${SITE.name} home`}
    >
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-lg",
          "bg-gradient-to-br from-primary/15 to-primary-dark/10",
          "border border-primary/25 ring-1 ring-primary/10",
          "transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_24px_rgba(0,229,255,0.15)]",
          isHeader ? "h-10 w-10 md:h-11 md:w-11" : "h-11 w-11"
        )}
      >
        <Image
          src="/logo.png"
          alt=""
          width={44}
          height={44}
          className="h-7 w-7 md:h-8 md:w-8 object-contain object-center scale-110"
          priority={isHeader}
          aria-hidden="true"
        />
      </div>
      <div className="hidden sm:block leading-tight">
        <div className={cn("font-bold tracking-tight text-foreground", isHeader ? "text-base md:text-lg" : "text-lg")}>
          Apex<span className="gradient-text">WebSec</span>
        </div>
        <div className="text-[10px] md:text-[11px] text-muted tracking-wide uppercase">
          Enterprise Security
        </div>
      </div>
    </Link>
  );
}
