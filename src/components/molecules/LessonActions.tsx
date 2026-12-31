"use client";

import { useState } from "react";
import { FaFileDownload, FaShareAlt } from "react-icons/fa";
import type { Lesson } from "@/types/content";

const actionClasses =
  "inline-flex min-h-11 items-center gap-2 rounded-card px-3 text-lg font-semibold hover:bg-secondary lg:text-2xl";

function lessonAsText({ title, purpose, keyPassage, keyPoints }: Lesson) {
  return [
    title,
    `PROPÓSITO DEL ESTUDIO\n${purpose}`,
    `VERSÍCULO/CITA FUNDAMENTAL\n${keyPassage.join("\n\n")}`,
    `RESCATANDO PUNTOS\n${keyPoints.map((point, i) => `${i + 1}. ${point}`).join("\n")}`,
  ].join("\n\n");
}

export function LessonActions({ lesson }: { lesson: Lesson }) {
  const [message, setMessage] = useState("");

  function downloadLesson() {
    const file = new Blob([lessonAsText(lesson)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${lesson.slug}.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Lección descargada");
  }

  async function shareLesson() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: lesson.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage("Enlace copiado");
      }
    } catch (error) {
      // Closing the phone's share menu is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("No se pudo compartir. Copia el enlace del navegador.");
    }
  }

  return (
    <div className="shrink-0">
      <div className="-ml-3 flex gap-2 lg:ml-0">
        <button type="button" onClick={downloadLesson} className={actionClasses}>
          <FaFileDownload aria-hidden /> Descargar
        </button>
        <button type="button" onClick={shareLesson} className={actionClasses}>
          <FaShareAlt aria-hidden /> Compartir
        </button>
      </div>
      <p role="status" className="min-h-6 text-sm lg:text-right">
        {message}
      </p>
    </div>
  );
}
