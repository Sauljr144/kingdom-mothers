import type { ReactNode } from "react";

const sizes = {
  display: "text-display",
  title: "text-title",
  subtitle: "text-subtitle",
};

interface HeadingProps {
  level?: 1 | 2 | 3;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
}

export function Heading({
  level = 2,
  size = "title",
  className = "",
  children,
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`font-heading font-semibold text-balance ${sizes[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}
