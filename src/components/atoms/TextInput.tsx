import type { ComponentProps } from "react";

const fieldClasses =
  "w-full rounded-card border border-line bg-surface px-6 py-4 text-base lg:text-lg";

export function TextInput(props: ComponentProps<"input">) {
  return <input className={fieldClasses} {...props} />;
}

export function TextArea(props: ComponentProps<"textarea">) {
  return <textarea className={`${fieldClasses} resize-y`} {...props} />;
}
