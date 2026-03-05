"use client";

import BookCard, { Book } from "./BookCard";

interface BookGridProps {
  books: Book[];
  wishlistIds: Set<string>;
  onToggleWishlist: (book: Book) => void;
  wishlistMap?: Map<string, string>; // googleBookId -> wishlistItem.id
}

export default function BookGrid({
  books,
  wishlistIds,
  onToggleWishlist,
}: BookGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {books.map((book) => (
        <BookCard
          key={book.googleBookId}
          book={book}
          isInWishlist={wishlistIds.has(book.googleBookId)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
}
