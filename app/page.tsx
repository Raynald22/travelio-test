"use client";

import { useState, useEffect, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import BookGrid from "./components/BookGrid";
import EmptyState from "./components/EmptyState";
import Toast from "./components/Toast";
import { Book } from "./components/BookCard";

interface WishlistItem {
  id: string;
  googleBookId: string;
}

interface ToastState {
  message: string;
  type: "success" | "error";
}

export default function HomePage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [wishlistMap, setWishlistMap] = useState<Map<string, string>>(new Map());
  const [toast, setToast] = useState<ToastState | null>(null);

  const fetchWishlist = useCallback(async () => {
    const res = await fetch("/api/wishlist");
    const data = await res.json();
    const ids = new Set<string>(data.items.map((item: WishlistItem) => item.googleBookId));
    const map = new Map<string, string>(
      data.items.map((item: WishlistItem) => [item.googleBookId, item.id])
    );
    setWishlistIds(ids);
    setWishlistMap(map);
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);

    const res = await fetch(`/api/books?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setBooks(data.books ?? []);
    setIsLoading(false);
  };

  const handleToggleWishlist = async (book: Book) => {
    if (wishlistIds.has(book.googleBookId)) {
      const itemId = wishlistMap.get(book.googleBookId);
      if (!itemId) return;

      const res = await fetch(`/api/wishlist/${itemId}`, { method: "DELETE" });
      if (res.ok) {
        setWishlistIds((prev) => {
          const next = new Set(prev);
          next.delete(book.googleBookId);
          return next;
        });
        setWishlistMap((prev) => {
          const next = new Map(prev);
          next.delete(book.googleBookId);
          return next;
        });
        setToast({ message: "Removed from wishlist", type: "success" });
      }
    } else {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      });

      if (res.ok) {
        const data = await res.json();
        setWishlistIds((prev) => new Set(prev).add(book.googleBookId));
        setWishlistMap((prev) => new Map(prev).set(book.googleBookId, data.item.id));
        setToast({ message: "Added to wishlist!", type: "success" });
      } else if (res.status === 409) {
        setToast({ message: "Already in wishlist", type: "error" });
      }
    }
  };

  return (
    <div>
      <div className="mb-10 text-center">
        <h1 className="font-serif text-4xl font-bold text-brown-text sm:text-5xl">
          Discover Your Next Read
        </h1>
        <p className="mt-3 text-brown-muted">
          Search millions of books and save your favorites
        </p>
      </div>

      <div className="mb-10">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl">
              <div className="skeleton aspect-[2/3] w-full" />
              <div className="space-y-2 p-4">
                <div className="skeleton h-4 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : books.length > 0 ? (
        <BookGrid
          books={books}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          wishlistMap={wishlistMap}
        />
      ) : hasSearched ? (
        <EmptyState
          title="No books found"
          description="Try a different search term"
        />
      ) : (
        <EmptyState
          title="Start searching for your next read"
          description="Type a title, author, or keyword above to discover books"
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
