"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Role = "guest" | "host";
type Scene = "usucha" | "koicha";
type Difficulty = "beginner" | "intermediate";

const ROLE_OPTIONS: { value: Role; label: string; desc: string }[] = [
  { value: "guest", label: "客", desc: "お茶をいただく側" },
  { value: "host", label: "亭主", desc: "お茶を点てる側" },
];

const SCENE_OPTIONS: { value: Scene; label: string; desc: string }[] = [
  { value: "usucha", label: "薄茶の茶会", desc: "基本のお点前" },
  { value: "koicha", label: "濃茶の茶会", desc: "格式高いお点前" },
];

const DIFFICULTY_OPTIONS: {
  value: Difficulty;
  label: string;
  desc: string;
}[] = [
  { value: "beginner", label: "初級", desc: "挨拶・基本の受け答え" },
  { value: "intermediate", label: "中級", desc: "道具の問答・細かい作法" },
];

export default function ConversationTop() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("guest");
  const [scene, setScene] = useState<Scene>("usucha");
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");

  function handleStart() {
    const params = new URLSearchParams({ role, scene, difficulty });
    router.push(`/conversation/practice?${params.toString()}`);
  }

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">茶会会話練習</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 px-4 py-8">
        <div className="max-w-lg mx-auto space-y-6">
          {/* Role */}
          <div>
            <label className="block text-sm text-gray-600 mb-2 font-medium">
              ロール選択
            </label>
            <div className="grid grid-cols-2 gap-3">
              {ROLE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRole(opt.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    role === opt.value
                      ? "border-matcha bg-matcha/5"
                      : "border-gray-200 bg-white hover:border-matcha/50"
                  }`}
                >
                  <span
                    className={`text-lg font-bold block ${role === opt.value ? "text-matcha-dark" : "text-gray-700"}`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-xs text-gray-500">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Scene */}
          <div>
            <label className="block text-sm text-gray-600 mb-2 font-medium">
              シーン選択
            </label>
            <div className="grid grid-cols-2 gap-3">
              {SCENE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setScene(opt.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    scene === opt.value
                      ? "border-matcha bg-matcha/5"
                      : "border-gray-200 bg-white hover:border-matcha/50"
                  }`}
                >
                  <span
                    className={`text-lg font-bold block ${scene === opt.value ? "text-matcha-dark" : "text-gray-700"}`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-xs text-gray-500">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm text-gray-600 mb-2 font-medium">
              難易度選択
            </label>
            <div className="grid grid-cols-2 gap-3">
              {DIFFICULTY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setDifficulty(opt.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    difficulty === opt.value
                      ? "border-matcha bg-matcha/5"
                      : "border-gray-200 bg-white hover:border-matcha/50"
                  }`}
                >
                  <span
                    className={`text-lg font-bold block ${difficulty === opt.value ? "text-matcha-dark" : "text-gray-700"}`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-xs text-gray-500">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Start button */}
          <button
            onClick={handleStart}
            className="w-full py-3 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors text-lg"
          >
            練習スタート
          </button>
        </div>
      </section>
    </main>
  );
}
