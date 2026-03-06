import { NextRequest, NextResponse } from "next/server";

interface GoogleBookVolume {
  id: string;
  volumeInfo: {
    title?: string;
    authors?: string[];
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    averageRating?: number;
  };
}

interface GoogleBooksResponse {
  items?: GoogleBookVolume[];
  totalItems?: number;
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q");

  if (!query || query.trim().length === 0) {
    return NextResponse.json({ books: [] });
  }

  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20${apiKey ? `&key=${apiKey}` : ""}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch from Google Books API" },
        { status: 502 }
      );
    }

    const data: GoogleBooksResponse = await response.json();

    const books = (data.items ?? []).map((item) => ({
      googleBookId: item.id,
      title: item.volumeInfo.title ?? "Untitled",
      authors: item.volumeInfo.authors ?? [],
      thumbnail: item.volumeInfo.imageLinks?.thumbnail ?? null,
      rating: item.volumeInfo.averageRating ?? null,
    }));

    return NextResponse.json({ books });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch from Google Books API" },
      { status: 502 }
    );
  }
}
