"use client";

import { useState } from "react";
import Link from "next/link";
import calendarData from "@/data/seasonal-calendar.json";

type MonthData = {
  month: number;
  kimono: string;
  flowers: string[];
  sweets: string[];
  mei: string[];
  tool_point: string;
};

const data = calendarData as MonthData[];

export default function SeasonalCalendarPage() {
  const currentMonth = new Date().getMonth() + 1;
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);

  const monthData = data.find((d) => d.month === selectedMonth);

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">季節の茶道カレンダー</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto space-y-6">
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

          {/* Month info card */}
          {monthData ? (
            <div className="bg-white rounded-xl shadow-md p-6 space-y-5">
              <h2 className="text-xl font-bold text-matcha-dark text-center">
                {monthData.month}月
              </h2>

              {/* 着物 */}
              <div>
                <p className="text-sm font-bold text-matcha-dark mb-1">着物</p>
                <p className="text-gray-700 text-sm">{monthData.kimono}</p>
              </div>

              {/* 茶花 */}
              <div>
                <p className="text-sm font-bold text-matcha-dark mb-1">茶花</p>
                <p className="text-gray-700 text-sm">
                  {monthData.flowers.join("、")}
                </p>
              </div>

              {/* 和菓子 */}
              <div>
                <p className="text-sm font-bold text-matcha-dark mb-1">和菓子</p>
                <p className="text-gray-700 text-sm">
                  {monthData.sweets.join("、")}
                </p>
              </div>

              {/* 季節の銘 */}
              <div>
                <p className="text-sm font-bold text-matcha-dark mb-2">
                  季節の銘
                </p>
                <div className="flex flex-wrap gap-2">
                  {monthData.mei.map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1 bg-matcha/10 text-matcha-dark text-xs rounded-full border border-matcha/20"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* 道具メモ */}
              <div>
                <p className="text-sm font-bold text-matcha-dark mb-2">
                  道具メモ
                </p>
                <div className="bg-washi rounded-lg px-4 py-3">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {monthData.tool_point}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-6 text-center text-gray-500 text-sm">
              データが見つかりません
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
