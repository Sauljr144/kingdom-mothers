"use client";

import { useState } from "react";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { CommentCard } from "@/components/molecules/CommentCard";
import { CommentForm } from "@/components/molecules/CommentForm";
import type { Comment } from "@/types/content";

function createComment(author: string, message: string): Comment {
  return {
    id: crypto.randomUUID(),
    author,
    message,
    date: new Date().toLocaleString("es", { dateStyle: "long", timeStyle: "short" }),
    replies: [],
  };
}

/** Demo only: new comments stay on screen until the page is reloaded. */
export function CommentsSection({ initialComments }: { initialComments: Comment[] }) {
  const [comments, setComments] = useState(initialComments);

  function addReply(commentId: string, author: string, message: string) {
    const reply = createComment(author, message);
    setComments((all) =>
      all.map((comment) =>
        comment.id === commentId
          ? { ...comment, replies: [...comment.replies, reply] }
          : comment,
      ),
    );
  }

  return (
    <Container className="mt-16 lg:mt-20">
      <Heading>Deja Un Comentario</Heading>
      <div className="mt-6">
        <CommentForm
          submitLabel="Enviar Comentario"
          onSubmit={(author, message) =>
            setComments((all) => [createComment(author, message), ...all])
          }
        />
      </div>

      <div className="mt-14 flex items-center gap-6">
        <Heading>Comentarios</Heading>
        <hr className="flex-1 border-ink" />
      </div>
      <div className="mt-8 space-y-8" aria-live="polite">
        {comments.map((comment) => (
          <CommentCard
            key={comment.id}
            comment={comment}
            onReply={(author, message) => addReply(comment.id, author, message)}
          />
        ))}
      </div>
    </Container>
  );
}
