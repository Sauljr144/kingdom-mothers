"use client";

import { useId, type FormEvent } from "react";
import { Button } from "@/components/atoms/Button";
import { TextArea, TextInput } from "@/components/atoms/TextInput";

interface CommentFormProps {
  submitLabel: string;
  onSubmit: (author: string, message: string) => void;
}

export function CommentForm({ submitLabel, onSubmit }: CommentFormProps) {
  const id = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const author = String(values.get("name")).trim();
    const message = String(values.get("message")).trim();
    if (!author || !message) return;
    onSubmit(author, message);
    form.reset();
  }

  const labelClasses = "mb-2 block font-heading text-xl font-semibold lg:text-2xl";

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className={labelClasses}>Nombre *</label>
        <TextInput id={`${id}-name`} name="name" autoComplete="name" pattern=".*\S.*" required />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={labelClasses}>Email *</label>
        <TextInput id={`${id}-email`} name="email" type="email" autoComplete="email" required />
      </div>
      <div className="md:col-span-2">
        <label htmlFor={`${id}-message`} className={labelClasses}>Comenta *</label>
        <TextArea id={`${id}-message`} name="message" rows={6} required />
      </div>
      <Button type="submit" variant="secondary" className="md:col-span-2 md:justify-self-center">
        {submitLabel}
      </Button>
    </form>
  );
}
