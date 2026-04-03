"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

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

const BOOKMARKS_KEY = "chakai-bookmarks";

function getBookmarks(): number[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    return raw ? (JSON.parse(raw) as number[]) : [];
  } catch {
    return [];
  }
}

function setBookmarks(ids: number[]) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(ids));
}

export default function ChakaiDetail({ event }: { event: ChakaiEvent }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    setBookmarked(getBookmarks().includes(event.id));
  }, [event.id]);

  function toggleBookmark() {
    const current = getBookmarks();
    const next = current.includes(event.id)
      ? current.filter((id) => id !== event.id)
      : [...current, event.id];
    setBookmarks(next);
    setBookmarked(next.includes(event.id));
  }

  const formattedPrice = `¥${event.price.toLocaleString("ja-JP")}`;

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <header className="bg-matcha text-white px-4 py-3 flex items-center justify-between">
        <Link
          href="/chakai"
          className="flex items-center gap-1 text-sm opacity-90 hover:opacity-100 transition-opacity"
        >
          ← 一覧へ
        </Link>
        <button
          onClick={toggleBookmark}
          aria-label={bookmarked ? "ブックマークを解除" : "ブックマークに追加"}
          className="text-2xl leading-none transition-colors"
        >
          {bookmarked ? (
            <span className="text-red-400">♥</span>
          ) : (
            <span className="text-white opacity-80 hover:opacity-100">♡</span>
          )}
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full space-y-4">
        {/* Event name */}
        <section className="bg-white rounded-xl shadow-sm border border-usuchairo-light/50 p-5">
          <h1 className="text-2xl font-bold text-matcha-dark leading-snug">
            {event.name}
          </h1>
        </section>

        {/* Info grid */}
        <section className="bg-white rounded-xl shadow-sm border border-usuchairo-light/50 p-5 space-y-3">
          {/* 日時 */}
          <div className="flex gap-3">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              日時
            </span>
            <span className="text-sm text-gray-700">
              {event.date}　{event.time}
            </span>
          </div>

          {/* 場所 */}
          <div className="flex gap-3">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              場所
            </span>
            <div className="text-sm text-gray-700">
              <div className="font-medium">{event.venue}</div>
              <div className="text-xs text-gray-500">{event.address}</div>
              <a
                href={event.google_map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-matcha underline mt-0.5 inline-block"
              >
                地図を見る
              </a>
            </div>
          </div>

          {/* 流派 */}
          <div className="flex gap-3 items-center">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              流派
            </span>
            <span className="text-xs font-medium bg-matcha text-white rounded-full px-3 py-0.5">
              {event.school}
            </span>
          </div>

          {/* 定員 */}
          <div className="flex gap-3 items-center">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              定員
            </span>
            <span className="text-sm text-gray-700">{event.capacity}名</span>
          </div>

          {/* 参加費 */}
          <div className="flex gap-3 items-center">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              参加費
            </span>
            <span className="text-sm font-semibold text-matcha-dark">
              {formattedPrice}
            </span>
          </div>
        </section>

        {/* Description */}
        <section className="bg-white rounded-xl shadow-sm border border-usuchairo-light/50 p-5">
          <h2 className="text-sm font-bold text-matcha-dark mb-2">イベント詳細</h2>
          <div className="bg-washi rounded-lg p-3">
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {event.description}
            </p>
          </div>
        </section>

        {/* 持ち物・服装 */}
        <section className="bg-white rounded-xl shadow-sm border border-usuchairo-light/50 p-5 space-y-3">
          <h2 className="text-sm font-bold text-matcha-dark">持ち物・服装</h2>

          <div className="flex gap-3">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              服装
            </span>
            <span className="text-sm text-gray-700">{event.dress_code}</span>
          </div>

          <div className="flex gap-3">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              持ち物
            </span>
            <span className="text-sm text-gray-700">{event.belongings}</span>
          </div>
        </section>

        {/* 主催者情報 */}
        <section className="bg-white rounded-xl shadow-sm border border-usuchairo-light/50 p-5 space-y-3">
          <h2 className="text-sm font-bold text-matcha-dark">主催者情報</h2>

          <div className="flex gap-3 items-center">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              主催
            </span>
            <span className="text-sm text-gray-700">{event.organizer}</span>
          </div>

          <div className="flex gap-3 items-center">
            <span className="text-xs font-bold text-matcha bg-matcha/10 rounded px-2 py-0.5 self-start whitespace-nowrap">
              メール
            </span>
            <a
              href={`mailto:${event.contact_email}`}
              className="text-sm text-matcha underline"
            >
              {event.contact_email}
            </a>
          </div>
        </section>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pb-6">
          <a
            href={event.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-matcha text-white rounded-full py-3 text-sm font-bold hover:opacity-90 transition-opacity"
          >
            公式HPへ
          </a>
          <a
            href={`mailto:${event.contact_email}`}
            className="flex-1 text-center border border-matcha text-matcha rounded-full py-3 text-sm font-bold hover:bg-matcha/5 transition-colors"
          >
            メールで問い合わせ
          </a>
        </div>
      </div>
    </main>
  );
}
