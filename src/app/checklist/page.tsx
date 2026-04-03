"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type CustomItem = {
  category: string;
  text: string;
};

type CheckState = Record<string, boolean>;

const DEFAULT_CATEGORIES: { name: string; items: string[] }[] = [
  {
    name: "必需品",
    items: [
      "帛紗（ふくさ）",
      "扇子",
      "懐紙（かいし）",
      "楊枝（黒文字）",
      "足袋（白）",
    ],
  },
  {
    name: "あると良いもの",
    items: ["膝当て", "小袱紗（こぶくさ）", "メモ帳・筆記用具", "お月謝"],
  },
  {
    name: "身だしなみ",
    items: [
      "着物・帯の確認",
      "髪のまとめ（アクセサリーを外す）",
      "香水・強い香りのものを避ける",
      "時計・指輪を外す",
    ],
  },
];

const DEFAULT_TOTAL = DEFAULT_CATEGORIES.reduce(
  (sum, cat) => sum + cat.items.length,
  0
);

export default function ChecklistPage() {
  const [checkState, setCheckState] = useState<CheckState>({});
  const [customItems, setCustomItems] = useState<CustomItem[]>([]);
  const [newItemText, setNewItemText] = useState<Record<string, string>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem("checklist-state");
      if (savedState) setCheckState(JSON.parse(savedState));
      const savedCustom = localStorage.getItem("checklist-custom");
      if (savedCustom) setCustomItems(JSON.parse(savedCustom));
    } catch {
      // ignore parse errors
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("checklist-state", JSON.stringify(checkState));
  }, [checkState, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("checklist-custom", JSON.stringify(customItems));
  }, [customItems, mounted]);

  const allItems: { category: string; text: string }[] = [
    ...DEFAULT_CATEGORIES.flatMap((cat) =>
      cat.items.map((text) => ({ category: cat.name, text }))
    ),
    ...customItems,
  ];

  const totalCount = allItems.length;
  const checkedCount = allItems.filter((item) => checkState[item.text]).length;

  function toggle(text: string) {
    setCheckState((prev) => ({ ...prev, [text]: !prev[text] }));
  }

  function resetAll() {
    setCheckState({});
  }

  function addCustomItem(category: string) {
    const text = (newItemText[category] || "").trim();
    if (!text) return;
    setCustomItems((prev) => [...prev, { category, text }]);
    setNewItemText((prev) => ({ ...prev, [category]: "" }));
  }

  function deleteCustomItem(text: string) {
    setCustomItems((prev) => prev.filter((item) => item.text !== text));
    setCheckState((prev) => {
      const next = { ...prev };
      delete next[text];
      return next;
    });
  }

  const progressPercent =
    totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">お稽古前チェックリスト</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto space-y-6">
          {/* Progress */}
          <div className="bg-white rounded-2xl shadow-sm border border-usuchairo-light/50 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-matcha-dark">
                {checkedCount} / {totalCount} 完了
              </span>
              <span className="text-sm text-usuchairo">{progressPercent}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-matcha rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Categories */}
          {DEFAULT_CATEGORIES.map((cat) => {
            const catCustomItems = customItems.filter(
              (ci) => ci.category === cat.name
            );
            return (
              <div
                key={cat.name}
                className="bg-white rounded-2xl shadow-sm border border-usuchairo-light/50 overflow-hidden"
              >
                <div className="px-4 pt-4 pb-2 border-b border-gray-100">
                  <h2 className="text-matcha-dark font-bold text-sm">
                    {cat.name}
                  </h2>
                </div>

                <ul className="divide-y divide-gray-50">
                  {cat.items.map((itemText) => {
                    const checked = !!checkState[itemText];
                    return (
                      <li key={itemText}>
                        <button
                          onClick={() => toggle(itemText)}
                          className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                            checked
                              ? "bg-matcha/5"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <span
                            className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                              checked
                                ? "bg-matcha border-matcha"
                                : "border-gray-300"
                            }`}
                          >
                            {checked && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </span>
                          <span
                            className={`text-sm ${
                              checked
                                ? "text-matcha-dark line-through opacity-60"
                                : "text-gray-700"
                            }`}
                          >
                            {itemText}
                          </span>
                        </button>
                      </li>
                    );
                  })}

                  {catCustomItems.map((ci) => {
                    const checked = !!checkState[ci.text];
                    return (
                      <li key={ci.text}>
                        <div
                          className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                            checked ? "bg-matcha/5" : ""
                          }`}
                        >
                          <button
                            onClick={() => toggle(ci.text)}
                            className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                              checked
                                ? "bg-matcha border-matcha"
                                : "border-gray-300"
                            }`}
                          >
                            {checked && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </button>
                          <span
                            onClick={() => toggle(ci.text)}
                            className={`flex-1 text-sm cursor-pointer ${
                              checked
                                ? "text-matcha-dark line-through opacity-60"
                                : "text-gray-700"
                            }`}
                          >
                            {ci.text}
                          </span>
                          <button
                            onClick={() => deleteCustomItem(ci.text)}
                            className="shrink-0 text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
                            aria-label="削除"
                          >
                            ×
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Add custom item */}
                <div className="px-4 py-3 border-t border-gray-50 flex gap-2">
                  <input
                    type="text"
                    value={newItemText[cat.name] || ""}
                    onChange={(e) =>
                      setNewItemText((prev) => ({
                        ...prev,
                        [cat.name]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") addCustomItem(cat.name);
                    }}
                    placeholder="項目を追加..."
                    className="flex-1 text-sm px-3 py-1.5 rounded-full border border-gray-200 focus:outline-none focus:border-matcha placeholder-gray-300"
                  />
                  <button
                    onClick={() => addCustomItem(cat.name)}
                    className="shrink-0 text-sm px-3 py-1.5 rounded-full bg-matcha/10 text-matcha-dark hover:bg-matcha/20 transition-colors"
                  >
                    追加
                  </button>
                </div>
              </div>
            );
          })}

          {/* Reset button */}
          <div className="flex justify-center pb-4">
            <button
              onClick={resetAll}
              className="px-6 py-2 rounded-full border border-red-300 text-red-500 text-sm hover:bg-red-50 transition-colors"
            >
              全てリセット
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
