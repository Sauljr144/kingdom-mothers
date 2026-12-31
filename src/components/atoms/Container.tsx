import type { ReactNode } from "react";

/** Centers content and keeps a comfortable margin on every screen size. */
export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`container mx-auto px-3 ${className}`}>
      {children}
    </div>
  );
}
