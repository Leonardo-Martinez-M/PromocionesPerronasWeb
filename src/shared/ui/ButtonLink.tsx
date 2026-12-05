import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./ArrowIcon";

type ButtonVariant = "fire" | "outline" | "light" | "ink";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  fire: "bg-fire text-black hover:bg-white active:bg-sale active:text-white",
  outline: "border border-white/35 text-white hover:border-white hover:bg-white/5",
  light: "bg-white text-black hover:bg-fire",
  ink: "bg-black text-white hover:bg-coal-light",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  withArrow?: boolean;
  external?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "fire",
  withArrow = false,
  external = false,
  className = "",
}: ButtonLinkProps) {
  const classes = `group inline-flex items-center gap-2.5 rounded-[10px] px-[26px] py-[17px] text-base font-bold transition-colors duration-200 ${VARIANT_CLASSES[variant]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
