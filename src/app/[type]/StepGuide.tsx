"use client";

import { useState } from "react";
import Link from "next/link";

type Step = {
  id: number;
  title: string;
  description: string;
  point: string;
};

export default function StepGuide({
  title,
  steps,
}: {
  title: string;
  steps: Step[];
}) {
  const [current, setCurrent] = useState(0);
  const total = steps.length;
  const isComplete = current >= total;

  const progress = isComplete ? 100 : ((current + 1) / total) * 100;

  if (isComplete) {
    return (
      <main className="flex-1 flex flex-col">
        <header className="bg-matcha text-white py-4 px-4 text-center">
          <h1 className="text-xl font-bold">{title}のお点前</h1>
        </header>

        <section className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="text-center max-w-md">
            <div className="text-5xl mb-6">🍵</div>
            <h2 className="text-2xl font-bold text-matcha-dark mb-4">
              お点前完了
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {title}のお点前、全{total}
              ステップを確認しました。繰り返し練習して、美しい所作を身につけましょう。
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setCurrent(0)}
                className="bg-matcha text-white py-3 px-6 rounded-full hover:bg-matcha-dark transition-colors"
              >
                もう一度最初から
              </button>
              <Link
                href="/"
                className="text-usuchairo hover:text-matcha-dark transition-colors text-sm"
              >
                ← トップに戻る
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const step = steps[current];

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">{title}のお点前</h1>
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
          {/* Step number badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-matcha text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">
              {step.id}
            </span>
            <h2 className="text-xl font-bold text-matcha-dark">{step.title}</h2>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-usuchairo-light/30 mb-4">
            <p className="text-gray-700 leading-relaxed">{step.description}</p>
          </div>

          {/* Point */}
          <div className="bg-washi rounded-xl p-5 border border-usuchairo-light/50">
            <div className="flex items-start gap-2">
              <span className="text-matcha font-bold text-sm shrink-0 mt-0.5">
                💡 ポイント
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              {step.point}
            </p>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Navigation buttons */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={() => setCurrent((p) => p - 1)}
              disabled={current === 0}
              className="flex-1 py-3 px-4 rounded-full border border-usuchairo-light text-matcha-dark font-medium transition-colors enabled:hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← 戻る
            </button>
            <button
              onClick={() => setCurrent((p) => p + 1)}
              className="flex-1 py-3 px-4 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors"
            >
              {current === total - 1 ? "完了 ✓" : "次へ →"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
