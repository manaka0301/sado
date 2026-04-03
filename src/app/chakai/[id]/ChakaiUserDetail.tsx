"use client";

import { useState, useEffect } from "react";
import { getUserEvent, type ChakaiEvent } from "@/lib/chakai-storage";
import ChakaiDetail from "./ChakaiDetail";
import Link from "next/link";

export default function ChakaiUserDetail({ id }: { id: number }) {
  const [event, setEvent] = useState<ChakaiEvent | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const found = getUserEvent(id);
    if (found) setEvent(found);
    setLoaded(true);
  }, [id]);

  if (!loaded) {
    return <div className="min-h-screen bg-cream" />;
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-cream">
        <header className="bg-matcha text-white">
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link
              href="/chakai"
              className="text-sm hover:opacity-80 transition-opacity"
            >
              ← 一覧へ
            </Link>
            <h1 className="text-lg font-bold">お茶会情報</h1>
            <span className="w-8" />
          </div>
        </header>
        <div className="text-center py-20 text-gray-500">
          お茶会が見つかりません
        </div>
      </div>
    );
  }

  return <ChakaiDetail event={event} />;
}
