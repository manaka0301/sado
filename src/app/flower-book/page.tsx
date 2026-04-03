"use client";

import { useState } from "react";
import Link from "next/link";
import flowerData from "@/data/flower-book.json";

type Season = "spring" | "summer" | "autumn" | "winter";

type Flower = {
  id: number;
  name: string;
  reading: string;
  season: Season;
  emoji: string;
  description: string;
  point: string;
};

const SEASON_LABELS: Record<Season, string> = {
  spring: "春",
  summer: "夏",
  autumn: "秋",
  winter: "冬",
};

const SEASON_BADGE_CLASSES: Record<Season, string> = {
  spring: "bg-pink-100 text-pink-700",
  summer: "bg-blue-100 text-blue-700",
  autumn: "bg-orange-100 text-orange-700",
  winter: "bg-purple-100 text-purple-700",
};

type FilterSeason = Season | "all";

const FILTER_OPTIONS: { value: FilterSeason; label: string }[] = [
  { value: "all", label: "全て" },
  { value: "spring", label: "春" },
  { value: "summer", label: "夏" },
  { value: "autumn", label: "秋" },
  { value: "winter", label: "冬" },
];

const flowers = flowerData as Flower[];

export default function FlowerBookPage() {
  const [selectedSeason, setSelectedSeason] = useState<FilterSeason>("all");
  const [keyword, setKeyword] = useState("");

  const filtered = flowers.filter((flower) => {
    const matchesSeason =
      selectedSeason === "all" || flower.season === selectedSeason;
    const kw = keyword.trim().toLowerCase();
    const matchesKeyword =
      kw === "" ||
      flower.name.toLowerCase().includes(kw) ||
      flower.reading.toLowerCase().includes(kw) ||
      flower.description.toLowerCase().includes(kw);
    return matchesSeason && matchesKeyword;
  });

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">茶花図鑑</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Search input */}
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="花の名前・読み・説明で検索…"
            className="w-full rounded-xl border border-usuchairo-light/50 px-4 py-2.5 text-sm outline-none focus:border-matcha transition-colors"
          />

          {/* Season filter */}
          <div className="flex gap-2 flex-wrap">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSelectedSeason(opt.value)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedSeason === opt.value
                    ? "bg-matcha text-white"
                    : "bg-white border border-usuchairo-light/50 text-gray-600 hover:border-matcha/50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Count */}
          <p className="text-xs text-usuchairo">
            {filtered.length}件の茶花
          </p>

          {/* Cards */}
          <div className="space-y-4">
            {filtered.map((flower) => (
              <div
                key={flower.id}
                className="bg-white rounded-xl p-5 border border-usuchairo-light/30 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl leading-none">{flower.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-lg font-bold text-matcha-dark">
                        {flower.name}
                      </span>
                      <span className="text-xs text-usuchairo">
                        {flower.reading}
                      </span>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${SEASON_BADGE_CLASSES[flower.season]}`}
                      >
                        {SEASON_LABELS[flower.season]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                      {flower.description}
                    </p>
                    <div className="mt-3 bg-washi rounded-lg p-3 text-xs text-gray-700 leading-relaxed">
                      {flower.point}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <p className="text-center text-sm text-usuchairo py-10">
                該当する茶花が見つかりませんでした。
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
