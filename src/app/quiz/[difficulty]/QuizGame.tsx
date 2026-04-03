"use client";

import { useState } from "react";
import Link from "next/link";

type Question = {
  id: number;
  question: string;
  answer: boolean;
  explanation: string;
  difficulty: string;
};

export default function QuizGame({
  label,
  questions,
}: {
  label: string;
  questions: Question[];
}) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const total = questions.length;
  const isFinished = current >= total;

  if (isFinished) {
    return (
      <main className="flex-1 flex flex-col">
        <header className="bg-matcha text-white py-4 px-4 text-center">
          <h1 className="text-xl font-bold">クイズ結果</h1>
        </header>

        <section className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="text-center max-w-md">
            <div className="text-5xl mb-6">🍵</div>
            <h2 className="text-2xl font-bold text-matcha-dark mb-2">
              {label}クイズ完了！
            </h2>
            <p className="text-4xl font-bold text-matcha my-6">
              {correctCount} / {total}
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {correctCount === total
                ? "満点です！素晴らしい知識ですね。"
                : correctCount >= total * 0.7
                  ? "よくできました！復習してさらに理解を深めましょう。"
                  : "お点前ガイドで復習してみましょう。"}
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setCurrent(0);
                  setSelected(null);
                  setCorrectCount(0);
                }}
                className="bg-matcha text-white py-3 px-6 rounded-full hover:bg-matcha-dark transition-colors"
              >
                もう一度挑戦
              </button>
              <Link
                href="/quiz"
                className="text-usuchairo hover:text-matcha-dark transition-colors text-sm"
              >
                ← 難易度選択に戻る
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const q = questions[current];
  const isCorrect = selected === q.answer;
  const progress = ((current + 1) / total) * 100;

  function handleAnswer(value: boolean) {
    if (selected !== null) return;
    setSelected(value);
    if (value === q.answer) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleNext() {
    setCurrent((c) => c + 1);
    setSelected(null);
  }

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/quiz" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {label}
            </span>
            <span className="text-lg font-bold">マルバツクイズ</span>
          </div>
          <span className="text-sm opacity-80">
            {current + 1} / {total}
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

      <section className="flex-1 flex flex-col px-4 py-8">
        <div className="max-w-lg mx-auto w-full flex-1 flex flex-col">
          {/* Question */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-usuchairo-light/30 mb-6">
            <p className="text-lg text-gray-800 leading-relaxed font-medium">
              {q.question}
            </p>
          </div>

          {/* Answer buttons */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => handleAnswer(true)}
              disabled={selected !== null}
              className={`py-4 rounded-xl text-xl font-bold transition-all ${
                selected === null
                  ? "bg-white border-2 border-usuchairo-light text-matcha-dark hover:border-matcha hover:bg-matcha/5"
                  : selected === true
                    ? isCorrect
                      ? "bg-matcha text-white border-2 border-matcha"
                      : "bg-red-500 text-white border-2 border-red-500"
                    : q.answer === true
                      ? "bg-matcha/20 border-2 border-matcha text-matcha-dark"
                      : "bg-gray-100 border-2 border-gray-200 text-gray-400"
              }`}
            >
              ○
            </button>
            <button
              onClick={() => handleAnswer(false)}
              disabled={selected !== null}
              className={`py-4 rounded-xl text-xl font-bold transition-all ${
                selected === null
                  ? "bg-white border-2 border-usuchairo-light text-matcha-dark hover:border-matcha hover:bg-matcha/5"
                  : selected === false
                    ? isCorrect
                      ? "bg-matcha text-white border-2 border-matcha"
                      : "bg-red-500 text-white border-2 border-red-500"
                    : q.answer === false
                      ? "bg-matcha/20 border-2 border-matcha text-matcha-dark"
                      : "bg-gray-100 border-2 border-gray-200 text-gray-400"
              }`}
            >
              ×
            </button>
          </div>

          {/* Explanation (shown after answer) */}
          {selected !== null && (
            <div
              className={`rounded-xl p-5 border mb-6 ${
                isCorrect
                  ? "bg-matcha/5 border-matcha/30"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <p
                className={`font-bold text-sm mb-2 ${isCorrect ? "text-matcha-dark" : "text-red-600"}`}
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
              {current === total - 1 ? "結果を見る" : "次の問題へ →"}
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
