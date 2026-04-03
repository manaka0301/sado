"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import meiData from "@/data/mei-note.json";

type MeiItem = {
  word: string;
  reading: string;
  meaning: string;
  origin: string;
};

type MonthData = {
  month: number;
  mei: MeiItem[];
};

type Favorite = {
  word: string;
  reading: string;
  meaning: string;
  memo: string;
};

const data = meiData as MonthData[];
const STORAGE_KEY = "mei-favorites";

function loadFavorites(): Favorite[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Favorite[]) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites: Favorite[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export default function MeiNotePage() {
  const currentMonth = new Date().getMonth() + 1;
  const [activeTab, setActiveTab] = useState<"list" | "favorites">("list");
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [editingMemo, setEditingMemo] = useState<Record<string, string>>({});

  useEffect(() => {
    setFavorites(loadFavorites());
  }, []);

  const monthData = data.find((d) => d.month === selectedMonth);

  function isFavorited(word: string): boolean {
    return favorites.some((f) => f.word === word);
  }

  function toggleFavorite(item: MeiItem) {
    let updated: Favorite[];
    if (isFavorited(item.word)) {
      updated = favorites.filter((f) => f.word !== item.word);
      setEditingMemo((prev) => {
        const next = { ...prev };
        delete next[item.word];
        return next;
      });
    } else {
      updated = [
        ...favorites,
        { word: item.word, reading: item.reading, meaning: item.meaning, memo: "" },
      ];
    }
    setFavorites(updated);
    saveFavorites(updated);
  }

  function updateMemo(word: string, memo: string) {
    const updated = favorites.map((f) =>
      f.word === word ? { ...f, memo } : f
    );
    setFavorites(updated);
    saveFavorites(updated);
  }

  function removeFavorite(word: string) {
    const updated = favorites.filter((f) => f.word !== word);
    setFavorites(updated);
    saveFavorites(updated);
  }

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">銘の引き出しノート</h1>
          <span className="w-10" />
        </div>
      </header>

      {/* Tabs */}
      <div className="px-4 pt-4">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-0 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => setActiveTab("list")}
            className={`py-2 text-sm font-medium transition-colors ${
              activeTab === "list"
                ? "bg-matcha text-white"
                : "bg-white text-gray-700 hover:bg-matcha/5"
            }`}
          >
            季節の銘一覧
          </button>
          <button
            onClick={() => setActiveTab("favorites")}
            className={`py-2 text-sm font-medium transition-colors border-l border-gray-300 ${
              activeTab === "favorites"
                ? "bg-matcha text-white border-l-matcha"
                : "bg-white text-gray-700 hover:bg-matcha/5"
            }`}
          >
            お気に入り
            {favorites.length > 0 && (
              <span className="ml-1 text-xs">({favorites.length})</span>
            )}
          </button>
        </div>
      </div>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto space-y-5">
          {activeTab === "list" && (
            <>
              {/* Month selector */}
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                  <button
                    key={month}
                    onClick={() => setSelectedMonth(month)}
                    className={`py-2 rounded-lg border font-medium text-sm transition-colors ${
                      selectedMonth === month
                        ? "bg-matcha text-white border-matcha"
                        : "bg-white text-gray-700 border-gray-300 hover:border-matcha/50"
                    }`}
                  >
                    {month}月
                  </button>
                ))}
              </div>

              {/* Mei cards */}
              {monthData && monthData.mei.length > 0 ? (
                <div className="space-y-3">
                  {monthData.mei.map((item) => {
                    const favorited = isFavorited(item.word);
                    return (
                      <div
                        key={item.word}
                        className="bg-white rounded-xl border border-gray-200 p-4 relative"
                      >
                        <button
                          onClick={() => toggleFavorite(item)}
                          className={`absolute top-3 right-3 text-xl leading-none transition-colors ${
                            favorited ? "text-red-500" : "text-gray-300 hover:text-red-300"
                          }`}
                          aria-label={favorited ? "お気に入りを解除" : "お気に入りに追加"}
                        >
                          ♥
                        </button>
                        <p className="text-xl font-bold text-matcha-dark pr-8">
                          {item.word}
                        </p>
                        <p className="text-xs text-gray-500 mb-2">{item.reading}</p>
                        <p className="text-sm text-gray-700 leading-relaxed mb-1">
                          {item.meaning}
                        </p>
                        {item.origin && (
                          <p className="text-xs text-gray-400 leading-relaxed">
                            出典：{item.origin}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 p-6 text-center text-gray-500 text-sm">
                  {selectedMonth}月の銘データがありません
                </div>
              )}
            </>
          )}

          {activeTab === "favorites" && (
            <>
              {favorites.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500 text-sm">
                  <p className="mb-1">お気に入りはまだありません</p>
                  <p className="text-xs text-gray-400">
                    銘一覧の ♥ ボタンで追加できます
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {favorites.map((fav) => (
                    <div
                      key={fav.word}
                      className="bg-white rounded-xl border border-gray-200 p-4"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <p className="text-xl font-bold text-matcha-dark">
                            {fav.word}
                          </p>
                          <p className="text-xs text-gray-500">{fav.reading}</p>
                        </div>
                        <button
                          onClick={() => removeFavorite(fav.word)}
                          className="text-gray-300 hover:text-red-400 text-xl leading-none transition-colors ml-2 mt-0.5"
                          aria-label="お気に入りを削除"
                        >
                          ♥
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed mb-3">
                        {fav.meaning}
                      </p>
                      <textarea
                        value={
                          editingMemo[fav.word] !== undefined
                            ? editingMemo[fav.word]
                            : fav.memo
                        }
                        onChange={(e) =>
                          setEditingMemo((prev) => ({
                            ...prev,
                            [fav.word]: e.target.value,
                          }))
                        }
                        onBlur={() => {
                          const memo =
                            editingMemo[fav.word] !== undefined
                              ? editingMemo[fav.word]
                              : fav.memo;
                          updateMemo(fav.word, memo);
                          setEditingMemo((prev) => {
                            const next = { ...prev };
                            delete next[fav.word];
                            return next;
                          });
                        }}
                        placeholder="メモを入力..."
                        rows={2}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:border-matcha/50"
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
