import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BookmarkState {
  // Zu jeder Benutzer-ID gehoert eine Liste mit Artikel-IDs
  bookmarks: Record<string, string[]>;
  toggleBookmark: (userId: string, articleId: string) => void;
}

// Speichert die Merklisten. persist legt sie zusaetzlich im localStorage ab,
// damit sie nach dem Neuladen erhalten bleiben
export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set) => ({
      bookmarks: {},

      // Merkt einen Artikel oder entfernt ihn wieder
      toggleBookmark: (userId, articleId) =>
        set((state) => {
          const oldIds = state.bookmarks[userId] ?? [];
          const newIds = oldIds.includes(articleId)
            ? oldIds.filter((id) => id !== articleId)
            : [...oldIds, articleId];

          return { bookmarks: { ...state.bookmarks, [userId]: newIds } };
        }),
    }),
    { name: "bookmarks" },
  ),
);
