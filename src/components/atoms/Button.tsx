import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-primary hover:bg-primary-hover",
  accent: "bg-accent hover:bg-accent-hover",
  secondary: "bg-secondary hover:bg-secondary-hover",
};

interface ButtonStyle {
  variant?: keyof typeof variants;
}

function buttonClasses(variant: keyof typeof variants, className = "") {
  return `inline-flex min-h-12 items-center justify-center rounded-card px-8 py-3 text-center text-lg font-semibold transition-colors lg:text-2xl ${variants[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & ButtonStyle) {
  return <button className={buttonClasses(variant, className)} {...props} />;
}

/** Looks like a button, but takes the visitor to another page. */
export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & ButtonStyle) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
