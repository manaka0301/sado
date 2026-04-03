"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import chakaiData from "@/data/chakai.json";
import { loadUserEvents, type ChakaiEvent, PREFECTURES } from "@/lib/chakai-storage";

const SCHOOLS = ["すべて", "表千家", "裏千家", "武者小路千家", "その他"] as const;
const KNOWN_SCHOOLS = ["表千家", "裏千家", "武者小路千家"];

type SortKey = "date_asc" | "price_asc" | "price_desc";
const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "date_asc", label: "開催日が近い順" },
  { key: "price_asc", label: "参加費が安い順" },
  { key: "price_desc", label: "参加費が高い順" },
];

const PRICE_PRESETS = [
  { label: "無料", min: 0, max: 0 },
  { label: "〜2,000円", min: 0, max: 2000 },
  { label: "〜5,000円", min: 0, max: 5000 },
  { label: "〜10,000円", min: 0, max: 10000 },
  { label: "上限なし", min: 0, max: Infinity },
] as const;

function formatPrice(price: number): string {
  return "¥" + price.toLocaleString("ja-JP");
}

type FilterProps = {
  keyword: string; setKeyword: (v: string) => void;
  selectedPrefecture: string; setSelectedPrefecture: (v: string) => void;
  selectedSchool: string; setSelectedSchool: (v: string) => void;
  dateFrom: string; setDateFrom: (v: string) => void;
  dateTo: string; setDateTo: (v: string) => void;
  priceMin: string; setPriceMin: (v: string) => void;
  priceMax: string; setPriceMax: (v: string) => void;
  beginnerOnly: boolean; setBeginnerOnly: (v: boolean) => void;
  sortKey: SortKey; setSortKey: (v: SortKey) => void;
  activeFilterCount: number;
  onReset: () => void;
};

function TopFilterPanel(props: FilterProps) {
  const {
    keyword, setKeyword,
    selectedPrefecture, setSelectedPrefecture,
    selectedSchool, setSelectedSchool,
    dateFrom, setDateFrom,
    dateTo, setDateTo,
    priceMin, setPriceMin,
    priceMax, setPriceMax,
    beginnerOnly, setBeginnerOnly,
    sortKey, setSortKey,
    activeFilterCount,
    onReset,
  } = props;

  function applyPreset(min: number, max: number) {
    setPriceMin(String(min));
    setPriceMax(max === Infinity ? "" : String(max));
  }

  return (
    <div className="space-y-4">
      {/* Row 1: keyword + prefecture + school */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_160px_auto] gap-3 items-end">
        <div>
          <label className="text-xs font-medium text-matcha-dark block mb-1">キーワード</label>
          <input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="茶会名・会場・主催者・説明..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-matcha"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-matcha-dark block mb-1">都道府県</label>
          <select
            value={selectedPrefecture}
            onChange={(e) => setSelectedPrefecture(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-matcha"
          >
            <option value="すべて">すべて</option>
            {PREFECTURES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-matcha-dark block mb-1">流派</label>
          <div className="flex flex-wrap gap-1.5">
            {SCHOOLS.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSchool(s)}
                className={`text-xs px-2.5 py-1.5 rounded-full border transition-colors ${
                  selectedSchool === s
                    ? "bg-matcha text-white border-matcha"
                    : "bg-white text-matcha-dark border-gray-300 hover:border-matcha"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: date + price + beginner + sort */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_auto_auto_160px] gap-3 items-end">
        {/* Date range */}
        <div>
          <label className="text-xs font-medium text-matcha-dark block mb-1">開催日</label>
          <div className="flex items-center gap-1.5">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="flex-1 min-w-0 rounded-lg border border-gray-300 px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-matcha"
            />
            <span className="text-xs text-gray-400">〜</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="flex-1 min-w-0 rounded-lg border border-gray-300 px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-matcha"
            />
          </div>
        </div>

        {/* Price range */}
        <div>
          <label className="text-xs font-medium text-matcha-dark block mb-1">参加費</label>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min="0"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              placeholder="下限"
              className="w-20 rounded-lg border border-gray-300 px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-matcha"
            />
            <span className="text-xs text-gray-400">〜</span>
            <input
              type="number"
              min="0"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              placeholder="上限"
              className="w-20 rounded-lg border border-gray-300 px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-matcha"
            />
            <div className="flex gap-1 ml-1">
              {PRICE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => applyPreset(p.min, p.max)}
                  className="text-[10px] px-1.5 py-1 rounded-full border border-gray-300 bg-white text-gray-500 hover:border-matcha hover:text-matcha-dark transition-colors whitespace-nowrap"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Beginner friendly */}
        <div className="flex items-end pb-0.5">
          <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={beginnerOnly}
              onChange={(e) => setBeginnerOnly(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-matcha accent-matcha"
            />
            <span className="text-sm text-matcha-dark">初心者歓迎のみ</span>
          </label>
        </div>

        {/* Sort */}
        <div>
          <label className="text-xs font-medium text-matcha-dark block mb-1">並び替え</label>
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-matcha"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Reset */}
      {activeFilterCount > 0 && (
        <div className="flex justify-end">
          <button
            onClick={onReset}
            className="text-xs text-red-500 border border-red-300 rounded-full px-4 py-1.5 hover:bg-red-50 transition-colors"
          >
            条件をリセット
          </button>
        </div>
      )}
    </div>
  );
}

export default function ChakaiPage() {
  const [keyword, setKeyword] = useState("");
  const [selectedPrefecture, setSelectedPrefecture] = useState("すべて");
  const [selectedSchool, setSelectedSchool] = useState("すべて");
  const [dateFrom, setDateFrom] = useState(() => new Date().toISOString().slice(0, 10));
  const [dateTo, setDateTo] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [beginnerOnly, setBeginnerOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("date_asc");
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [allEvents, setAllEvents] = useState<ChakaiEvent[]>(chakaiData as ChakaiEvent[]);
  const [filterOpen, setFilterOpen] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("chakai-bookmarks");
      if (stored) setBookmarks(JSON.parse(stored));
    } catch { /* ignore */ }
    const userEvents = loadUserEvents();
    setAllEvents([...(chakaiData as ChakaiEvent[]), ...userEvents]);
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (keyword.trim()) count++;
    if (selectedPrefecture !== "すべて") count++;
    if (selectedSchool !== "すべて") count++;
    if (dateFrom) count++;
    if (dateTo) count++;
    if (priceMin) count++;
    if (priceMax) count++;
    if (beginnerOnly) count++;
    return count;
  }, [keyword, selectedPrefecture, selectedSchool, dateFrom, dateTo, priceMin, priceMax, beginnerOnly]);

  function resetFilters() {
    setKeyword("");
    setSelectedPrefecture("すべて");
    setSelectedSchool("すべて");
    setDateFrom("");
    setDateTo("");
    setPriceMin("");
    setPriceMax("");
    setBeginnerOnly(false);
    setSortKey("date_asc");
  }

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const pMin = priceMin ? Number(priceMin) : -Infinity;
    const pMax = priceMax ? Number(priceMax) : Infinity;

    const result = allEvents.filter((event) => {
      if (dateFrom && event.date < dateFrom) return false;
      if (dateTo && event.date > dateTo) return false;
      if (selectedSchool !== "すべて") {
        if (selectedSchool === "その他") {
          if (KNOWN_SCHOOLS.includes(event.school)) return false;
        } else {
          if (event.school !== selectedSchool) return false;
        }
      }
      if (selectedPrefecture !== "すべて" && event.prefecture !== selectedPrefecture) return false;
      if (event.price < pMin) return false;
      if (event.price > pMax) return false;
      if (beginnerOnly && !event.beginner_friendly) return false;
      if (kw) {
        const haystack = (
          event.name + event.venue + event.organizer + event.description
        ).toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      switch (sortKey) {
        case "date_asc":
          return a.date.localeCompare(b.date);
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        default:
          return 0;
      }
    });

    return result;
  }, [keyword, selectedPrefecture, selectedSchool, dateFrom, dateTo, priceMin, priceMax, beginnerOnly, sortKey, allEvents]);

  function toggleBookmark(e: React.MouseEvent, id: number) {
    e.preventDefault();
    e.stopPropagation();
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id];
      try { localStorage.setItem("chakai-bookmarks", JSON.stringify(next)); } catch { /* */ }
      return next;
    });
  }

  const filterProps: FilterProps = {
    keyword, setKeyword,
    selectedPrefecture, setSelectedPrefecture,
    selectedSchool, setSelectedSchool,
    dateFrom, setDateFrom,
    dateTo, setDateTo,
    priceMin, setPriceMin,
    priceMax, setPriceMax,
    beginnerOnly, setBeginnerOnly,
    sortKey, setSortKey,
    activeFilterCount,
    onReset: resetFilters,
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-matcha text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-sm hover:opacity-80 transition-opacity">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold tracking-wide">お茶会情報</h1>
          <div className="flex items-center gap-3">
            <Link href="/chakai/manage" className="text-xs bg-white/20 px-2 py-1 rounded-full hover:bg-white/30 transition-colors">
              管理
            </Link>
            <Link href="/chakai/register" className="text-xs bg-white/20 px-2 py-1 rounded-full hover:bg-white/30 transition-colors">
              登録
            </Link>
            <Link href="/chakai/bookmarks" className="text-xl hover:opacity-80 transition-opacity" aria-label="ブックマーク一覧">
              ♥
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Filter toggle + panel */}
        <div className="mb-6">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 bg-matcha text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-matcha-dark transition-colors"
          >
            <span>{filterOpen ? "▲ 検索条件を閉じる" : "▼ 検索条件を開く"}</span>
            {!filterOpen && activeFilterCount > 0 && (
              <span className="bg-white text-matcha text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {filterOpen && (
            <div className="mt-3 bg-white rounded-xl border border-usuchairo-light/30 p-4 md:p-5 shadow-sm">
              <TopFilterPanel {...filterProps} />
            </div>
          )}
        </div>

        {/* Count */}
        <p className="text-sm text-matcha-dark/70 mb-4">
          {filtered.length}件のお茶会が見つかりました
        </p>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-matcha-dark/50 text-sm mb-4">
              条件に合うお茶会が見つかりませんでした
            </p>
            <button
              onClick={resetFilters}
              className="text-sm text-matcha border border-matcha px-4 py-2 rounded-full hover:bg-matcha/5 transition-colors"
            >
              条件をリセット
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((event) => {
              const isBookmarked = bookmarks.includes(event.id);
              return (
                <Link
                  key={event.id}
                  href={`/chakai/${event.id}`}
                  className="relative block bg-white rounded-xl p-4 border border-usuchairo-light/30 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Bookmark */}
                  <button
                    onClick={(e) => toggleBookmark(e, event.id)}
                    className="absolute top-3 right-3 text-lg leading-none"
                    aria-label={isBookmarked ? "ブックマーク解除" : "ブックマーク"}
                  >
                    <span className={isBookmarked ? "text-red-500" : "text-gray-300"}>♥</span>
                  </button>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-matcha/10 text-matcha-dark border border-matcha/20">
                      {event.school}
                    </span>
                    {event.beginner_friendly && (
                      <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200">
                        初心者歓迎
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <h2 className="font-bold text-matcha-dark text-sm leading-snug pr-6 mb-1">
                    {event.name}
                  </h2>

                  {/* Date */}
                  <p className="text-xs text-gray-500 mb-1">
                    {event.date} {event.time}
                  </p>

                  {/* Location */}
                  <p className="text-xs text-gray-600 mb-2">
                    {event.prefecture}・{event.venue}
                  </p>

                  {/* Price */}
                  <p className="text-sm font-semibold text-matcha mb-2">
                    {event.price === 0 ? "無料" : formatPrice(event.price)}
                  </p>

                  {/* Organizer */}
                  <p className="text-xs text-gray-500 mb-2">主催: {event.organizer}</p>

                  {/* Description */}
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {event.description}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
