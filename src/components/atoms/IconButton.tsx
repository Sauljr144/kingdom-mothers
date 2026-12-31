import type { ComponentProps, ReactNode } from "react";

interface IconButtonProps extends ComponentProps<"button"> {
  /** Spoken by screen readers, since the button only shows an icon. */
  label: string;
  children: ReactNode;
}

export function IconButton({
  label,
  className = "",
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-secondary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
