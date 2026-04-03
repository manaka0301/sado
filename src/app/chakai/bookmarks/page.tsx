"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import chakaiData from "@/data/chakai.json";

type ChakaiEvent = {
  id: number;
  name: string;
  date: string;
  time: string;
  prefecture: string;
  venue: string;
  address: string;
  google_map_url: string;
  school: string;
  price: number;
  capacity: number;
  organizer: string;
  contact_email: string;
  website_url: string;
  description: string;
  dress_code: string;
  belongings: string;
};

const data = chakaiData as ChakaiEvent[];

function formatPrice(price: number): string {
  return "¥" + price.toLocaleString("ja-JP");
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("chakai-bookmarks");
      if (stored) setBookmarks(JSON.parse(stored));
    } catch {
      // ignore
    }
    setMounted(true);
  }, []);

  function toggleBookmark(e: React.MouseEvent, id: number) {
    e.preventDefault();
    e.stopPropagation();
    setBookmarks((prev) => {
      const next = prev.filter((b) => b !== id);
      try {
        localStorage.setItem("chakai-bookmarks", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const bookmarkedEvents = data.filter((event) => bookmarks.includes(event.id));

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-matcha text-white">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/chakai" className="text-sm hover:opacity-80 transition-opacity">
            ← 一覧へ
          </Link>
          <h1 className="text-lg font-bold tracking-wide">ブックマーク</h1>
          <div className="w-12" />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-5">
        {mounted && (
          <>
            {/* Count */}
            <p className="text-sm text-matcha-dark/70">
              {bookmarkedEvents.length}件のブックマーク
            </p>

            {/* Empty state */}
            {bookmarkedEvents.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <p className="text-matcha-dark/50 text-sm">
                  ブックマークした茶会はありません
                </p>
                <Link
                  href="/chakai"
                  className="inline-block text-sm text-matcha hover:underline"
                >
                  お茶会一覧へ
                </Link>
              </div>
            ) : (
              /* Cards grid */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookmarkedEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/chakai/${event.id}`}
                    className="relative block bg-white rounded-xl p-4 border border-usuchairo-light/30 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* Bookmark button — always filled red since all shown are bookmarked */}
                    <button
                      onClick={(e) => toggleBookmark(e, event.id)}
                      className="absolute top-3 right-3 text-lg leading-none"
                      aria-label="ブックマーク解除"
                    >
                      <span className="text-red-500">♥</span>
                    </button>

                    {/* School badge */}
                    <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-matcha/10 text-matcha-dark border border-matcha/20 mb-2">
                      {event.school}
                    </span>

                    {/* Event name */}
                    <h2 className="font-bold text-matcha-dark text-sm leading-snug pr-6 mb-1">
                      {event.name}
                    </h2>

                    {/* Date & time */}
                    <p className="text-xs text-gray-500 mb-1">
                      {event.date} {event.time}
                    </p>

                    {/* Prefecture + venue */}
                    <p className="text-xs text-gray-600 mb-2">
                      {event.prefecture}・{event.venue}
                    </p>

                    {/* Price */}
                    <p className="text-sm font-semibold text-matcha mb-2">
                      {formatPrice(event.price)}
                    </p>

                    {/* Organizer */}
                    <p className="text-xs text-gray-500 mb-2">主催: {event.organizer}</p>

                    {/* Description */}
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
