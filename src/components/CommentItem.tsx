import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { updateComment } from "../api/comments";
import { useAuth } from "../contexts/AuthContext";
import type { Comment } from "../types";
import CommentForm from "./CommentForm";

interface CommentItemProps {
  comment: Comment;
}

export default function CommentItem({ comment }: CommentItemProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const isOwnComment = comment.author === user?.username;

  const updateMutation = useMutation({
    mutationFn: (text: string) => updateComment(comment.id, text),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["comments", comment.articleId],
      });
      setIsEditing(false);
    },
  });

  return (
    <li className="rounded-lg border border-gray-200 p-4">
      <p className="font-semibold">{comment.author}</p>
      <time dateTime={comment.createdAt} className="text-sm text-gray-600">
        {new Date(comment.createdAt).toLocaleDateString("de-DE")}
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
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="mt-2 cursor-pointer text-green-700 underline"
        >
          Bearbeiten
        </button>
      )}
    </li>
  );
}
