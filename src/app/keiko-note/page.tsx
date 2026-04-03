"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type TeaType = "薄茶" | "濃茶" | "その他";

interface KeikoNote {
  id: string;
  date: string;
  type: TeaType;
  teacherComment: string;
  reflection: string;
  nextGoal: string;
}

const STORAGE_KEY = "keiko-notes";

function getTodayString(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatMonthGroup(dateStr: string): string {
  const [yyyy, mm] = dateStr.split("-");
  return `${yyyy}年${parseInt(mm, 10)}月`;
}

function formatDateJP(dateStr: string): string {
  const [yyyy, mm, dd] = dateStr.split("-");
  return `${yyyy}年${parseInt(mm, 10)}月${parseInt(dd, 10)}日`;
}

function loadNotes(): KeikoNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as KeikoNote[];
  } catch {
    return [];
  }
}

function saveNotes(notes: KeikoNote[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

const emptyForm = {
  date: getTodayString(),
  type: "薄茶" as TeaType,
  teacherComment: "",
  reflection: "",
  nextGoal: "",
};

export default function KeikoNotePage() {
  const [view, setView] = useState<"list" | "new">("list");
  const [notes, setNotes] = useState<KeikoNote[]>([]);
  const [form, setForm] = useState({ ...emptyForm });

  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newNote: KeikoNote = {
      id: String(Date.now()),
      date: form.date,
      type: form.type,
      teacherComment: form.teacherComment,
      reflection: form.reflection,
      nextGoal: form.nextGoal,
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    saveNotes(updated);
    setForm({ ...emptyForm, date: getTodayString() });
    setView("list");
  }

  function handleDelete(id: string) {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    saveNotes(updated);
  }

  // Group notes by month, sorted newest first
  const sortedNotes = [...notes].sort((a, b) => b.date.localeCompare(a.date));
  const grouped: { month: string; items: KeikoNote[] }[] = [];
  for (const note of sortedNotes) {
    const month = formatMonthGroup(note.date);
    const last = grouped[grouped.length - 1];
    if (last && last.month === month) {
      last.items.push(note);
    } else {
      grouped.push({ month, items: [note] });
    }
  }

  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">稽古記録ノート</h1>
          <span className="w-10" />
        </div>
      </header>

      {/* Tab switcher */}
      <div className="bg-washi border-b border-usuchairo-light/30">
        <div className="max-w-lg mx-auto flex">
          <button
            onClick={() => setView("list")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              view === "list"
                ? "text-matcha-dark border-b-2 border-matcha"
                : "text-gray-500 hover:text-matcha"
            }`}
          >
            一覧
          </button>
          <button
            onClick={() => setView("new")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              view === "new"
                ? "text-matcha-dark border-b-2 border-matcha"
                : "text-gray-500 hover:text-matcha"
            }`}
          >
            新規登録
          </button>
        </div>
      </div>

      {view === "list" ? (
        <section className="flex-1 px-4 py-6 bg-washi">
          <div className="max-w-lg mx-auto space-y-6">
            {/* Total count */}
            <p className="text-sm text-usuchairo text-center">
              これまでの稽古回数：{notes.length}回
            </p>

            {notes.length === 0 ? (
              <div className="text-center py-16 text-gray-400 text-sm">
                <p>まだ記録がありません</p>
                <p className="mt-2">「新規登録」から稽古記録を追加しましょう</p>
              </div>
            ) : (
              grouped.map(({ month, items }) => (
                <div key={month}>
                  <h2 className="text-xs font-semibold text-usuchairo mb-3 tracking-wide">
                    {month}
                  </h2>
                  <div className="space-y-4">
                    {items.map((note) => (
                      <div
                        key={note.id}
                        className="bg-white rounded-2xl shadow-sm border border-usuchairo-light/50 p-5"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <span className="text-sm font-semibold text-matcha-dark">
                              {formatDateJP(note.date)}
                            </span>
                            <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-matcha/10 text-matcha-dark">
                              {note.type}
                            </span>
                          </div>
                          <button
                            onClick={() => handleDelete(note.id)}
                            className="text-xs text-gray-400 hover:text-red-400 transition-colors ml-2 shrink-0"
                            aria-label="削除"
                          >
                            削除
                          </button>
                        </div>

                        {note.teacherComment && (
                          <div className="mb-2">
                            <p className="text-xs font-medium text-usuchairo mb-0.5">
                              先生のコメント
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                              {note.teacherComment}
                            </p>
                          </div>
                        )}

                        {note.reflection && (
                          <div className="mb-2">
                            <p className="text-xs font-medium text-usuchairo mb-0.5">
                              振り返り
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                              {note.reflection}
                            </p>
                          </div>
                        )}

                        {note.nextGoal && (
                          <div>
                            <p className="text-xs font-medium text-usuchairo mb-0.5">
                              次回の目標
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                              {note.nextGoal}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      ) : (
        <section className="flex-1 px-4 py-6 bg-washi">
          <div className="max-w-lg mx-auto">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  稽古日
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                  className="w-full px-4 py-2 rounded-xl border border-usuchairo-light/50 bg-white text-matcha-dark text-sm focus:outline-none focus:ring-2 focus:ring-matcha/40"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  お点前の種類
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value as TeaType })
                  }
                  className="w-full px-4 py-2 rounded-xl border border-usuchairo-light/50 bg-white text-matcha-dark text-sm focus:outline-none focus:ring-2 focus:ring-matcha/40"
                >
                  <option value="薄茶">薄茶</option>
                  <option value="濃茶">濃茶</option>
                  <option value="その他">その他</option>
                </select>
              </div>

              {/* Teacher comment */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  先生のコメント
                </label>
                <textarea
                  value={form.teacherComment}
                  onChange={(e) =>
                    setForm({ ...form, teacherComment: e.target.value })
                  }
                  rows={3}
                  placeholder="先生からいただいたアドバイスを記録しましょう"
                  className="w-full px-4 py-2 rounded-xl border border-usuchairo-light/50 bg-white text-matcha-dark text-sm focus:outline-none focus:ring-2 focus:ring-matcha/40 resize-none placeholder:text-gray-300"
                />
              </div>

              {/* Reflection */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  振り返り
                </label>
                <textarea
                  value={form.reflection}
                  onChange={(e) =>
                    setForm({ ...form, reflection: e.target.value })
                  }
                  rows={3}
                  placeholder="今日の稽古で気づいたことや感じたことを書きましょう"
                  className="w-full px-4 py-2 rounded-xl border border-usuchairo-light/50 bg-white text-matcha-dark text-sm focus:outline-none focus:ring-2 focus:ring-matcha/40 resize-none placeholder:text-gray-300"
                />
              </div>

              {/* Next goal */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  次回の目標
                </label>
                <textarea
                  value={form.nextGoal}
                  onChange={(e) =>
                    setForm({ ...form, nextGoal: e.target.value })
                  }
                  rows={3}
                  placeholder="次の稽古で意識したいことを書きましょう"
                  className="w-full px-4 py-2 rounded-xl border border-usuchairo-light/50 bg-white text-matcha-dark text-sm focus:outline-none focus:ring-2 focus:ring-matcha/40 resize-none placeholder:text-gray-300"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-matcha text-white font-medium hover:bg-matcha-dark transition-colors text-sm"
              >
                記録する
              </button>
            </form>
          </div>
        </section>
      )}
    </main>
  );
}
