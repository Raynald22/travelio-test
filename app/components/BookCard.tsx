"use client";

import StarRating from "./StarRating";

export interface Book {
  googleBookId: string;
  title: string;
  authors: string[];
  thumbnail: string | null;
  rating: number | null;
}

interface BookCardProps {
  book: Book;
  isInWishlist: boolean;
  onToggleWishlist: (book: Book) => void;
  wishlistItemId?: string;
}

export default function BookCard({
  book,
  isInWishlist,
  onToggleWishlist,
}: BookCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-tan-light/50 transition-all hover:shadow-md hover:ring-tan">
      {/* Cover Image */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-cream-dark">
        {book.thumbnail ? (
          <img
            src={book.thumbnail}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-tan-light to-cream-dark">
            <svg
              className="h-12 w-12 text-tan"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>
          </div>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={() => onToggleWishlist(book)}
          className="absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all hover:scale-110 hover:bg-white"
          title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg
            className={`h-5 w-5 transition-colors ${
              isInWishlist ? "text-heart fill-heart" : "text-brown-muted"
            }`}
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            fill={isInWishlist ? "currentColor" : "none"}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      {/* Book Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-serif text-sm font-semibold leading-snug text-brown-text line-clamp-2">
          {book.title}
        </h3>
        <p className="text-xs text-brown-muted line-clamp-1">
          {book.authors.length > 0 ? book.authors.join(", ") : "Unknown author"}
        </p>
        <div className="mt-auto pt-2">
          <StarRating rating={book.rating} />
        </div>
      </div>
    </div>
  );
}
