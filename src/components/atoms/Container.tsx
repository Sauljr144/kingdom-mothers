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
    <div className={`mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
