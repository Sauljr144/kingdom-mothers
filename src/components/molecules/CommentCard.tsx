"use client";

import { useState } from "react";
import type { Comment } from "@/types/content";
import { CommentForm } from "./CommentForm";

interface CommentCardProps {
  comment: Comment;
  /** Leave out to hide the reply button, as on replies themselves. */
  onReply?: (author: string, message: string) => void;
}

export function CommentCard({ comment, onReply }: CommentCardProps) {
  const [isReplying, setIsReplying] = useState(false);

  return (
    <article className="rounded-card border border-line-strong bg-surface p-6 lg:px-16 lg:py-10">
      <h3 className="font-heading text-title font-semibold break-words">{comment.author}</h3>
      <p className="font-heading">{comment.date}</p>
      <p className="mt-5 break-words whitespace-pre-line">{comment.message}</p>

      {onReply && (
        <button
          type="button"
          aria-expanded={isReplying}
          onClick={() => setIsReplying(!isReplying)}
          className="mt-4 min-h-11 font-heading font-semibold underline"
        >
          {isReplying ? "Cancelar" : "Responder"}
        </button>
      )}
      {isReplying && onReply && (
        <div className="mt-4">
          <CommentForm
            submitLabel="Enviar Respuesta"
            onSubmit={(author, message) => {
              onReply(author, message);
              setIsReplying(false);
            }}
          />
        </div>
      )}
      {comment.replies.length > 0 && (
        <div className="mt-6 space-y-4 lg:pl-12">
          {comment.replies.map((reply) => (
            <CommentCard key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </article>
  );
}
