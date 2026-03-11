"use client";

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const src =
    variant === "light"
      ? "/images/logo-white.svg"
      : "/images/logo-full.svg";

  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="Guest Serv - Exceptional Hospitality Solutions"
        width={180}
        height={48}
        priority
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}

export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/logo-icon.svg"
        alt="Guest Serv"
        width={48}
        height={48}
        className="h-10 w-10"
      />
    </Link>
  );
}
