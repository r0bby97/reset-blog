import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { deleteComment, updateComment } from "../api/comments";
import { useAuth } from "../contexts/AuthContext";
import type { Comment } from "../types";
import { formatDate } from "../utils/formatDate";
import CommentForm from "./CommentForm";

interface CommentItemProps {
  comment: Comment;
}

// Zeigt einen einzelnen Kommentar und wechselt beim Bearbeiten zum Formular
export default function CommentItem({ comment }: CommentItemProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  // Nur eigene Kommentare lassen sich bearbeiten und loeschen
  const isOwnComment = comment.author === user?.username;

  const updateMutation = useMutation({
    mutationFn: (text: string) => updateComment(comment.id, text),
    onSuccess: async () => {
      // Erst neu laden, dann schliessen, sonst erscheint kurz der alte Text
      await queryClient.invalidateQueries({
        queryKey: ["comments", comment.articleId],
      });
      setIsEditing(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteComment(comment.id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["comments", comment.articleId],
      }),
  });

  // Fragt vor dem Loeschen nach, weil es sich nicht rueckgaengig machen laesst
  function handleDelete() {
    if (window.confirm("Möchtest du diesen Kommentar wirklich löschen?")) {
      deleteMutation.mutate();
    }
  }

  return (
    <li className="rounded-lg border border-gray-200 bg-card p-4">
      <p className="font-semibold">{comment.author}</p>
      <time dateTime={comment.createdAt} className="text-sm text-gray-600">
        {formatDate(comment.createdAt)}
      </time>

      {isOwnComment && isEditing ? (
        <CommentForm
          label="Kommentar bearbeiten"
          initialText={comment.text}
          onSave={updateMutation.mutateAsync}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <p className="mt-2 wrap-anywhere whitespace-pre-line">{comment.text}</p>
      )}

      {isOwnComment && !isEditing && (
        <div className="mt-2 flex gap-4">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            disabled={deleteMutation.isPending}
            className="cursor-pointer text-green-700 underline"
          >
            Bearbeiten
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="cursor-pointer text-red-700 underline"
          >
            Löschen
          </button>
        </div>
      )}

      {deleteMutation.isError && (
        <p role="alert" className="mt-2 text-red-700">
          {deleteMutation.error.message}
        </p>
      )}
    </li>
  );
}
