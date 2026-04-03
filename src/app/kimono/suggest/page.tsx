"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  type Purpose,
  type Mood,
  type Weather,
  type Suggestion,
  PURPOSE_LABELS,
  MOOD_LABELS,
  WEATHER_LABELS,
  CATEGORY_LABELS,
  SEASON_LABELS,
} from "@/lib/kimono-types";
import { loadItems } from "@/lib/kimono-storage";
import { suggest, fetchWeather, getSeason } from "@/lib/kimono-suggest";

export default function SuggestPage() {
  const [purpose, setPurpose] = useState<Purpose>("lesson");
  const [mood, setMood] = useState<Mood>("any");
  const [weather, setWeather] = useState<Weather>("sunny");
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [results, setResults] = useState<Suggestion[] | null>(null);
  const [noItems, setNoItems] = useState(false);

  const now = new Date();
  const month = now.getMonth() + 1;
  const season = getSeason(month);

  useEffect(() => {
    // Try to get weather from geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const w = await fetchWeather(pos.coords.latitude, pos.coords.longitude);
          setWeather(w);
          setWeatherLoading(false);
        },
        () => {
          // Default to Tokyo
          fetchWeather(35.6762, 139.6503).then((w) => {
            setWeather(w);
            setWeatherLoading(false);
          });
        }
      );
    } else {
      fetchWeather(35.6762, 139.6503).then((w) => {
        setWeather(w);
        setWeatherLoading(false);
      });
    }
  }, []);

  function handleSuggest() {
    const items = loadItems();
    if (items.length === 0) {
      setNoItems(true);
      setResults(null);
      return;
    }
    setNoItems(false);
    const r = suggest(items, month, weather, purpose, mood);
    setResults(r);
  }

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link
            href="/kimono"
            className="text-sm opacity-80 hover:opacity-100"
          >
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">コーデ提案</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto">
          {/* Season info */}
          <div className="bg-washi rounded-xl p-4 border border-usuchairo-light/50 mb-6 text-center">
            <p className="text-sm text-gray-600">
              {month}月 ・{" "}
              <span className="font-bold text-matcha-dark">
                {SEASON_LABELS[season]}
              </span>
              の季節 ・ 天気：
              <span className="font-bold text-matcha-dark">
                {weatherLoading ? "取得中..." : WEATHER_LABELS[weather]}
              </span>
            </p>
          </div>

          {/* Weather override */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">
              天気（手動変更も可）
            </label>
            <div className="flex gap-2">
              {(Object.entries(WEATHER_LABELS) as [Weather, string][]).map(
                ([k, v]) => (
                  <button
                    key={k}
                    onClick={() => setWeather(k)}
                    className={`flex-1 py-2 rounded-lg text-sm border transition-colors ${
                      weather === k
                        ? "bg-matcha text-white border-matcha"
                        : "bg-white text-gray-600 border-gray-300 hover:border-matcha"
                    }`}
                  >
                    {v}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Purpose */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">用途</label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.entries(PURPOSE_LABELS) as [Purpose, string][]).map(
                ([k, v]) => (
                  <button
                    key={k}
                    onClick={() => setPurpose(k)}
                    className={`py-2 rounded-lg text-sm border transition-colors ${
                      purpose === k
                        ? "bg-matcha text-white border-matcha"
                        : "bg-white text-gray-600 border-gray-300 hover:border-matcha"
                    }`}
                  >
                    {v}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Mood */}
          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">気分</label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.entries(MOOD_LABELS) as [Mood, string][]).map(
                ([k, v]) => (
                  <button
                    key={k}
                    onClick={() => setMood(k)}
                    className={`py-2 rounded-lg text-sm border transition-colors ${
                      mood === k
                        ? "bg-matcha text-white border-matcha"
                        : "bg-white text-gray-600 border-gray-300 hover:border-matcha"
                    }`}
                  >
                    {v}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Suggest button */}
          <button
            onClick={handleSuggest}
            className="w-full py-3 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors mb-6"
          >
            提案する
          </button>

          {/* No items warning */}
          {noItems && (
            <div className="bg-washi rounded-xl p-5 border border-usuchairo-light/50 text-center">
              <p className="text-gray-600 mb-3">
                アイテムが登録されていません
              </p>
              <Link
                href="/kimono/items"
                className="text-matcha font-medium text-sm hover:text-matcha-dark"
              >
                アイテムを登録する →
              </Link>
            </div>
          )}

          {/* Results */}
          {results && results.length > 0 && (
            <div className="space-y-6">
              {results.map((s, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-5 shadow-sm border border-usuchairo-light/30"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-matcha text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                      {i + 1}
                    </span>
                    <h3 className="font-bold text-matcha-dark">
                      提案パターン {i + 1}
                    </h3>
                    {s.isPartial && (
                      <span className="text-xs bg-usuchairo-light/50 text-usuchairo px-2 py-0.5 rounded-full">
                        近い条件
                      </span>
                    )}
                  </div>

                  {/* Items */}
                  <div className="space-y-2 mb-4">
                    {(
                      [
                        ["kimono", s.kimono],
                        ["obi", s.obi],
                        ["obiage", s.obiage],
                        ["obijime", s.obijime],
                      ] as const
                    ).map(([cat, item]) => (
                      <div
                        key={cat}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span className="text-xs bg-matcha/10 text-matcha-dark px-2 py-0.5 rounded-full w-16 text-center shrink-0">
                          {CATEGORY_LABELS[cat]}
                        </span>
                        {item ? (
                          <span className="text-gray-800">
                            {item.name}
                            {item.color && (
                              <span className="text-gray-500">
                                {" "}
                                ({item.color})
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="text-gray-400">
                            該当アイテムなし
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Reasons */}
                  <div className="bg-washi rounded-lg p-4 mb-3">
                    <p className="text-xs font-bold text-matcha-dark mb-1">
                      選んだ理由
                    </p>
                    {s.reasons.map((r, j) => (
                      <p key={j} className="text-xs text-gray-600 leading-relaxed">
                        {r}
                      </p>
                    ))}
                  </div>

                  {/* Advice */}
                  <div className="text-xs text-usuchairo flex items-start gap-1.5">
                    <span className="shrink-0">💡</span>
                    <span>{s.advice}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
