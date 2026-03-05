import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.wishlistItem.findMany({
    orderBy: { addedAt: "desc" },
  });

  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { googleBookId, title, authors, thumbnail, rating } = body;

  if (!googleBookId || !title) {
    return NextResponse.json(
      { error: "googleBookId and title are required" },
      { status: 400 }
    );
  }

  const existing = await prisma.wishlistItem.findUnique({
    where: { googleBookId },
  });

  if (existing) {
    return NextResponse.json(
      { error: "Book already in wishlist" },
      { status: 409 }
    );
  }

  const item = await prisma.wishlistItem.create({
    data: {
      googleBookId,
      title,
      authors: authors ?? [],
      thumbnail: thumbnail ?? null,
      rating: rating ?? null,
    },
  });

  return NextResponse.json({ item }, { status: 201 });
}
