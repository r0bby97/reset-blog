import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import { createComment, getComments } from "../api/comments";
import { useAuth } from "../contexts/AuthContext";
import CommentForm from "./CommentForm";
import CommentItem from "./CommentItem";

interface CommentsProps {
  articleId: string;
}

// Zeigt alle Kommentare eines Artikels, angemeldet auch das Formular
export default function Comments({ articleId }: CommentsProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: comments,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["comments", articleId],
    queryFn: () => getComments(articleId),
  });

  const createMutation = useMutation({
    mutationFn: createComment,
    // Laedt die Liste neu, damit der neue Kommentar erscheint
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["comments", articleId] }),
  });

  return (
    <section className="mt-12 border-t border-gray-200 pt-8">
      <h2 className="text-2xl font-bold">Kommentare</h2>

      {isPending && <p className="mt-4">Kommentare werden geladen...</p>}

      {isError && (
        <p role="alert" className="mt-4 text-red-700">
          Die Kommentare konnten nicht geladen werden.
        </p>
      )}

      {comments?.length === 0 && (
        <p className="mt-4 text-gray-600">Noch keine Kommentare.</p>
      )}

      <ul className="mt-4 space-y-4">
        {comments?.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </ul>

      {user ? (
        <CommentForm
          label="Dein Kommentar"
          onSave={(text) =>
            createMutation.mutateAsync({
              articleId,
              author: user.username,
              text,
              createdAt: new Date().toISOString(),
            })
          }
        />
      ) : (
        <p className="mt-6">
          {/* from: Nach der Anmeldung geht es bei diesem Artikel weiter */}
          <Link
            to="/login"
            state={{ from: `/articles/${articleId}` }}
            className="text-green-700 underline"
          >
            Melde dich an
          </Link>
          , um einen Kommentar zu schreiben.
        </p>
      )}
    </section>
  );
}
