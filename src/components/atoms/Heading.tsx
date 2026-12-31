import type { ReactNode } from "react";

const sizes = {
  display: "text-3xl lg:text-5xl",
  title: "text-2xl lg:text-4xl",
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
      className={`font-heading font-semibold ${sizes[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}
