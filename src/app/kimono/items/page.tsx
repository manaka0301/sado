"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  type KimonoItem,
  type ItemCategory,
  type KimonoType,
  type SeasonType,
  type Material,
  type ColorTone,
  CATEGORY_LABELS,
  KIMONO_TYPE_LABELS,
  SEASON_LABELS,
  MATERIAL_LABELS,
  COLOR_TONE_LABELS,
} from "@/lib/kimono-types";
import { loadItems, addItem, removeItem } from "@/lib/kimono-storage";

export default function ItemsPage() {
  const [items, setItems] = useState<KimonoItem[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [category, setCategory] = useState<ItemCategory>("kimono");
  const [kimonoType, setKimonoType] = useState<KimonoType>("komon");
  const [seasons, setSeasons] = useState<SeasonType[]>(["awase"]);
  const [material, setMaterial] = useState<Material>("silk");
  const [colorTone, setColorTone] = useState<ColorTone>("neutral");
  const [color, setColor] = useState("");

  useEffect(() => {
    setItems(loadItems());
  }, []);

  function handleAdd() {
    if (!name.trim()) return;
    const item: KimonoItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      category,
      kimonoType: category === "kimono" ? kimonoType : undefined,
      season: seasons,
      material,
      colorTone,
      color: color.trim(),
    };
    addItem(item);
    setItems(loadItems());
    resetForm();
  }

  function handleRemove(id: string) {
    removeItem(id);
    setItems(loadItems());
  }

  function resetForm() {
    setName("");
    setCategory("kimono");
    setKimonoType("komon");
    setSeasons(["awase"]);
    setMaterial("silk");
    setColorTone("neutral");
    setColor("");
    setShowForm(false);
  }

  function toggleSeason(s: SeasonType) {
    setSeasons((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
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
          <h1 className="text-lg font-bold">アイテム管理</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="text-sm bg-white/20 px-3 py-1 rounded-full hover:bg-white/30"
          >
            {showForm ? "閉じる" : "＋追加"}
          </button>
        </div>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto">
          {/* Add form */}
          {showForm && (
            <div className="bg-white rounded-xl p-5 shadow-sm border border-usuchairo-light/30 mb-6">
              <h3 className="font-bold text-matcha-dark mb-4">
                アイテム追加
              </h3>

              <label className="block text-sm text-gray-600 mb-1">
                アイテム名
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例：白地に桜柄の小紋"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:border-matcha"
              />

              <label className="block text-sm text-gray-600 mb-1">
                カテゴリ
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:border-matcha"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>

              {category === "kimono" && (
                <>
                  <label className="block text-sm text-gray-600 mb-1">
                    着物の種類
                  </label>
                  <select
                    value={kimonoType}
                    onChange={(e) =>
                      setKimonoType(e.target.value as KimonoType)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:border-matcha"
                  >
                    {Object.entries(KIMONO_TYPE_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </>
              )}

              <label className="block text-sm text-gray-600 mb-1">
                着用シーズン（複数選択可）
              </label>
              <div className="flex gap-2 mb-3">
                {Object.entries(SEASON_LABELS).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => toggleSeason(k as SeasonType)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                      seasons.includes(k as SeasonType)
                        ? "bg-matcha text-white border-matcha"
                        : "bg-white text-gray-600 border-gray-300 hover:border-matcha"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <label className="block text-sm text-gray-600 mb-1">素材</label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value as Material)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:border-matcha"
              >
                {Object.entries(MATERIAL_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>

              <label className="block text-sm text-gray-600 mb-1">
                色のトーン
              </label>
              <select
                value={colorTone}
                onChange={(e) => setColorTone(e.target.value as ColorTone)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:border-matcha"
              >
                {Object.entries(COLOR_TONE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>

              <label className="block text-sm text-gray-600 mb-1">
                色（自由入力）
              </label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="例：薄桜色"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-4 focus:outline-none focus:border-matcha"
              />

              <button
                onClick={handleAdd}
                disabled={!name.trim() || seasons.length === 0}
                className="w-full py-2.5 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                登録する
              </button>
            </div>
          )}

          {/* Item list */}
          {items.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg mb-2">アイテムがありません</p>
              <p className="text-sm">
                「＋追加」からアイテムを登録してください
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-usuchairo-light/30 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-matcha/10 text-matcha-dark px-2 py-0.5 rounded-full">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      {item.kimonoType && (
                        <span className="text-xs text-usuchairo">
                          {KIMONO_TYPE_LABELS[item.kimonoType]}
                        </span>
                      )}
                    </div>
                    <p className="font-medium text-gray-800 text-sm">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.season.map((s) => SEASON_LABELS[s]).join("・")} /{" "}
                      {MATERIAL_LABELS[item.material]}
                      {item.color && ` / ${item.color}`}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-gray-400 hover:text-red-500 text-sm shrink-0 mt-1"
                  >
                    削除
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
