"use client";

import { useState, useEffect, useCallback } from "react";
import BookGrid from "../components/BookGrid";
import EmptyState from "../components/EmptyState";
import Toast from "../components/Toast";
import { Book } from "../components/BookCard";

interface WishlistItem extends Book {
  id: string;
  addedAt: string;
}

interface ToastState {
  message: string;
  type: "success" | "error";
}

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<ToastState | null>(null);

  const fetchWishlist = useCallback(async () => {
    const res = await fetch("/api/wishlist");
    const data = await res.json();
    setItems(data.items ?? []);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const wishlistIds = new Set(items.map((item) => item.googleBookId));

  const handleRemove = async (book: Book) => {
    const item = items.find((i) => i.googleBookId === book.googleBookId);
    if (!item) return;

    const res = await fetch(`/api/wishlist/${item.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      setToast({ message: "Removed from wishlist", type: "success" });
    }
  };

  return (
    <div>
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold text-brown-text">
          My Wishlist
        </h1>
        <p className="mt-1 text-brown-muted">
          {items.length} {items.length === 1 ? "book" : "books"} saved
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl">
              <div className="skeleton aspect-[2/3] w-full" />
              <div className="space-y-2 p-4">
                <div className="skeleton h-4 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length > 0 ? (
        <BookGrid
          books={items}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleRemove}
        />
      ) : (
        <EmptyState
          title="Your wishlist is empty"
          description="Start discovering books and save your favorites here"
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
