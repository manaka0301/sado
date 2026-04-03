"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import conversationData from "@/data/conversation.json";

type Question = {
  id: number;
  scene: string;
  role: string;
  difficulty: string;
  situation: string;
  partner_line: string;
  choices: string[];
  correct_index: number;
  explanation: string;
};

const ROLE_LABELS: Record<string, string> = { guest: "客", host: "亭主" };
const SCENE_LABELS: Record<string, string> = {
  usucha: "薄茶",
  koicha: "濃茶",
};
const DIFF_LABELS: Record<string, string> = {
  beginner: "初級",
  intermediate: "中級",
};

function PracticeContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "guest";
  const scene = searchParams.get("scene") || "usucha";
  const difficulty = searchParams.get("difficulty") || "beginner";

  const questions = (conversationData as Question[]).filter(
    (q) =>
      q.role === role && q.scene === scene && q.difficulty === difficulty
  );

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState<
    { question: Question; selectedIndex: number }[]
  >([]);
  const [showResult, setShowResult] = useState(false);

  const total = questions.length;
  const isPartner = role === "guest" ? "亭主" : "客";
  const isMe = role === "guest" ? "客（あなた）" : "亭主（あなた）";

  // Result animation state
  const [showMark, setShowMark] = useState(false);

  useEffect(() => {
    if (selected !== null) {
      setShowMark(true);
      const timer = setTimeout(() => setShowMark(false), 800);
      return () => clearTimeout(timer);
    }
  }, [selected]);

  if (questions.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <p className="text-gray-500">該当する問題が見つかりません</p>
        <Link href="/conversation" className="text-matcha mt-4">
          ← 条件を変える
        </Link>
      </main>
    );
  }

  // Result screen
  if (showResult) {
    return (
      <main className="flex-1 flex flex-col">
        <header className="bg-matcha text-white py-4 px-4 text-center">
          <h1 className="text-xl font-bold">練習結果</h1>
        </header>

        <section className="flex-1 px-4 py-8">
          <div className="max-w-lg mx-auto">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🍵</div>
              <p className="text-4xl font-bold text-matcha mb-2">
                {correctCount} / {total}
              </p>
              <p className="text-gray-600">
                {correctCount === total
                  ? "満点です！完璧な受け答えです。"
                  : correctCount >= total * 0.7
                    ? "よくできました！もう少しで完璧です。"
                    : "復習して茶席の会話を身につけましょう。"}
              </p>
            </div>

            {/* Mistakes review */}
            {mistakes.length > 0 && (
              <div className="mb-8">
                <h3 className="font-bold text-matcha-dark mb-3 text-sm">
                  間違えた問題の復習
                </h3>
                <div className="space-y-3">
                  {mistakes.map((m, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl p-4 border border-red-200"
                    >
                      <p className="text-sm text-gray-600 mb-2">
                        {m.question.situation}
                      </p>
                      <p className="text-xs text-red-500 mb-1">
                        あなたの回答：{m.question.choices[m.selectedIndex]}
                      </p>
                      <p className="text-sm text-matcha-dark font-medium">
                        正解：
                        {m.question.choices[m.question.correct_index]}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {m.question.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setCurrent(0);
                  setSelected(null);
                  setCorrectCount(0);
                  setMistakes([]);
                  setShowResult(false);
                }}
                className="w-full py-3 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors"
              >
                もう一度
              </button>
              <Link
                href="/conversation"
                className="text-center text-usuchairo hover:text-matcha-dark transition-colors text-sm py-2"
              >
                ← 条件を変えて練習
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const q = questions[current];
  const isCorrect = selected === q.correct_index;
  const progress = ((current + 1) / total) * 100;

  function handleSelect(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === q.correct_index) {
      setCorrectCount((c) => c + 1);
    } else {
      setMistakes((prev) => [...prev, { question: q, selectedIndex: index }]);
    }
  }

  function handleNext() {
    if (current + 1 >= total) {
      setShowResult(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link
            href="/conversation"
            className="text-sm opacity-80 hover:opacity-100"
          >
            ← 戻る
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {DIFF_LABELS[difficulty]}
            </span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {ROLE_LABELS[role]}
            </span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {SCENE_LABELS[scene]}
            </span>
          </div>
          <span className="text-sm opacity-80">
            {current + 1}/{total}
          </span>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1.5 bg-matcha-light/30">
        <div
          className="h-full bg-matcha transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <section className="flex-1 px-4 py-6 relative">
        {/* ⭕️❌ animation overlay */}
        {showMark && selected !== null && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <span
              className={`text-8xl font-bold animate-bounce ${isCorrect ? "text-matcha" : "text-red-500"}`}
            >
              {isCorrect ? "⭕️" : "❌"}
            </span>
          </div>
        )}

        <div className="max-w-lg mx-auto flex flex-col h-full">
          {/* Situation */}
          <div className="bg-washi rounded-xl p-4 border border-usuchairo-light/50 mb-5">
            <p className="text-sm text-gray-700 leading-relaxed">
              {q.situation}
            </p>
          </div>

          {/* Partner's line (speech bubble) */}
          {q.partner_line && (
            <div className="flex gap-3 mb-5">
              <div
                className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                  role === "guest"
                    ? "bg-usuchairo-light text-usuchairo"
                    : "bg-matcha-light/40 text-matcha-dark"
                }`}
              >
                {isPartner}
              </div>
              <div
                className={`relative rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] ${
                  role === "guest"
                    ? "bg-usuchairo-light/40"
                    : "bg-matcha-light/20"
                }`}
              >
                <p className="text-sm text-gray-800 leading-relaxed">
                  「{q.partner_line}」
                </p>
              </div>
            </div>
          )}

          {/* Your choices label */}
          <div className="flex justify-end mb-2">
            <span className="text-xs text-gray-500">{isMe}</span>
          </div>

          {/* Choices */}
          <div className="space-y-2 mb-5">
            {q.choices.map((choice, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition-all ${
                  selected === null
                    ? "bg-white border-gray-200 hover:border-matcha hover:bg-matcha/5"
                    : i === q.correct_index
                      ? "bg-matcha/10 border-matcha text-matcha-dark font-medium"
                      : selected === i
                        ? "bg-red-50 border-red-400 text-red-700"
                        : "bg-gray-50 border-gray-200 text-gray-400"
                }`}
              >
                「{choice}」
              </button>
            ))}
          </div>

          {/* Explanation */}
          {selected !== null && (
            <div
              className={`rounded-xl p-4 border mb-5 ${
                isCorrect
                  ? "bg-matcha/5 border-matcha/30"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <p
                className={`font-bold text-sm mb-1 ${isCorrect ? "text-matcha-dark" : "text-red-600"}`}
              >
                {isCorrect ? "正解！" : "不正解..."}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {q.explanation}
              </p>
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Next button */}
          {selected !== null && (
            <button
              onClick={handleNext}
              className="w-full py-3 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors"
            >
              {current + 1 >= total ? "結果を見る" : "次へ →"}
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-400">読み込み中...</p>
        </main>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}
