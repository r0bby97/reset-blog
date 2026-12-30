import { useAuth } from "../contexts/AuthContext";
import { useBookmarkStore } from "../stores/bookmarkStore";

interface BookmarkButtonProps {
  articleId: string;
}

// Button zum Merken eines Artikels, nur fuer angemeldete Benutzer
export default function BookmarkButton({ articleId }: BookmarkButtonProps) {
  const { user } = useAuth();
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);
  const isBookmarked = useBookmarkStore((state) =>
    user ? state.bookmarks[user.id]?.includes(articleId) : false,
  );

  if (!user) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(user.id, articleId)}
      className="mt-3 block cursor-pointer text-green-700 underline"
    >
      {isBookmarked ? "Aus Merkliste entfernen" : "Merken"}
    </button>
  );
}
