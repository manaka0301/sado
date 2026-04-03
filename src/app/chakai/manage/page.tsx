"use client";

import { loadUserEvents, deleteUserEvent, type ChakaiEvent } from "@/lib/chakai-storage";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ManagePage() {
  const [events, setEvents] = useState<ChakaiEvent[]>([]);

  useEffect(() => {
    const loaded = loadUserEvents();
    setEvents(loaded.slice().sort((a, b) => b.id - a.id));
  }, []);

  function handleDelete(event: ChakaiEvent) {
    if (!window.confirm(`「${event.name}」を削除しますか？`)) return;
    deleteUserEvent(event.id);
    setEvents((prev) => prev.filter((e) => e.id !== event.id));
  }

  return (
    <div className="min-h-screen bg-washi">
      {/* Header */}
      <header className="bg-matcha text-white px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <Link href="/chakai" className="text-white/80 hover:text-white text-sm">
            ← 一覧へ
          </Link>
          <h1 className="text-lg font-bold flex-1">お茶会管理</h1>
          <Link
            href="/chakai/register"
            className="bg-white text-matcha text-sm font-medium px-4 py-1.5 rounded-full hover:bg-white/90 transition-colors"
          >
            新規登録
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-sm text-gray-500 mb-4">登録済み：{events.length}件</p>

        {events.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="mb-4">登録したお茶会はまだありません</p>
            <Link
              href="/chakai/register"
              className="inline-block bg-matcha text-white text-sm px-6 py-2 rounded-full hover:bg-matcha-dark transition-colors"
            >
              お茶会を登録する
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl p-4 border border-usuchairo-light/30 shadow-sm"
              >
                {/* School badge */}
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-bold text-matcha-dark leading-snug">{event.name}</h2>
                  {event.school && (
                    <span className="shrink-0 bg-matcha/10 text-matcha-dark text-xs px-2 py-0.5 rounded-full">
                      {event.school}
                    </span>
                  )}
                </div>

                {/* Date / time */}
                <p className="text-sm text-gray-600">
                  {event.date}
                  {event.time ? `　${event.time}` : ""}
                </p>

                {/* Prefecture + venue */}
                {(event.prefecture || event.venue) && (
                  <p className="text-sm text-gray-600">
                    {[event.prefecture, event.venue].filter(Boolean).join("　")}
                  </p>
                )}

                {/* Price */}
                {event.price != null && (
                  <p className="text-sm font-medium mt-1">
                    {event.price === 0 ? "無料" : `¥${event.price.toLocaleString()}`}
                  </p>
                )}

                {/* Organizer */}
                {event.organizer && (
                  <p className="text-sm text-gray-600">{event.organizer}</p>
                )}

                {/* Action buttons */}
                <div className="flex gap-2 mt-3">
                  <Link
                    href={`/chakai/register?edit=${event.id}`}
                    className="border border-matcha text-matcha px-4 py-1.5 rounded-full text-sm hover:bg-matcha/5 transition-colors"
                  >
                    編集
                  </Link>
                  <button
                    onClick={() => handleDelete(event)}
                    className="border border-red-300 text-red-500 px-4 py-1.5 rounded-full text-sm hover:bg-red-50 transition-colors"
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
