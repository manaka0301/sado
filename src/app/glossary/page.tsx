"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import glossaryData from "@/data/glossary.json";

type GlossaryEntry = {
  id: number;
  term: string;
  reading: string;
  description: string;
  tags: string[];
};

type RowKey =
  | "全て"
  | "あ"
  | "か"
  | "さ"
  | "た"
  | "な"
  | "は"
  | "ま"
  | "や"
  | "ら"
  | "わ";

const ROWS: RowKey[] = [
  "全て",
  "あ",
  "か",
  "さ",
  "た",
  "な",
  "は",
  "ま",
  "や",
  "ら",
  "わ",
];

const ROW_CHARS: Record<Exclude<RowKey, "全て">, string[]> = {
  あ: ["あ", "い", "う", "え", "お"],
  か: ["か", "き", "く", "け", "こ", "が", "ぎ", "ぐ", "げ", "ご"],
  さ: ["さ", "し", "す", "せ", "そ", "ざ", "じ", "ず", "ぜ", "ぞ"],
  た: ["た", "ち", "つ", "て", "と", "だ", "ぢ", "づ", "で", "ど"],
  な: ["な", "に", "ぬ", "ね", "の"],
  は: [
    "は",
    "ひ",
    "ふ",
    "へ",
    "ほ",
    "ば",
    "び",
    "ぶ",
    "べ",
    "ぼ",
    "ぱ",
    "ぴ",
    "ぷ",
    "ぺ",
    "ぽ",
  ],
  ま: ["ま", "み", "む", "め", "も"],
  や: ["や", "ゆ", "よ"],
  ら: ["ら", "り", "る", "れ", "ろ"],
  わ: ["わ", "を", "ん"],
};

const data = glossaryData as GlossaryEntry[];

export default function GlossaryPage() {
  const [selectedRow, setSelectedRow] = useState<RowKey>("全て");
  const [keyword, setKeyword] = useState("");

  const filtered = useMemo(() => {
    let result = data;

    if (selectedRow !== "全て") {
      const chars = ROW_CHARS[selectedRow];
      result = result.filter((entry) => {
        const first = entry.reading.charAt(0);
        return chars.includes(first);
      });
    }

    if (keyword.trim() !== "") {
      const kw = keyword.trim().toLowerCase();
      result = result.filter(
        (entry) =>
          entry.term.toLowerCase().includes(kw) ||
          entry.reading.toLowerCase().includes(kw) ||
          entry.description.toLowerCase().includes(kw)
      );
    }

    return result;
  }, [selectedRow, keyword]);

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">茶道用語辞典</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Keyword search */}
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="用語・読み・説明で検索..."
            className="w-full px-4 py-2.5 rounded-xl border border-usuchairo-light/50 bg-white text-sm focus:outline-none focus:border-matcha transition-colors"
          />

          {/* 五十音 index */}
          <div className="overflow-x-auto">
            <div className="flex gap-1.5 pb-1 min-w-max">
              {ROWS.map((row) => (
                <button
                  key={row}
                  onClick={() => setSelectedRow(row)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    selectedRow === row
                      ? "bg-matcha text-white"
                      : "bg-white border border-usuchairo-light/50 text-gray-600 hover:border-matcha/50"
                  }`}
                >
                  {row}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <p className="text-xs text-usuchairo">
            {filtered.length}件表示中
          </p>

          {/* Cards */}
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-10">
                該当する用語が見つかりませんでした。
              </p>
            ) : (
              filtered.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-white rounded-xl p-4 border border-usuchairo-light/30"
                >
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-xl font-bold text-matcha-dark">
                      {entry.term}
                    </span>
                    <span className="text-sm text-gray-400">{entry.reading}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    {entry.description}
                  </p>
                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-matcha/10 text-matcha-dark text-xs px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
