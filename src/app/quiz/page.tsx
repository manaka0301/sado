import Link from "next/link";

const difficulties = [
  {
    id: "beginner",
    title: "初級",
    description: "茶道の基本的な知識・道具の名前など",
    questionCount: 20,
  },
  {
    id: "intermediate",
    title: "中級",
    description: "お点前の順序・細かい作法など",
    questionCount: 20,
  },
];

export default function QuizTop() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">マルバツクイズ</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="grid gap-6 w-full max-w-lg">
          <p className="text-center text-gray-600 text-sm">
            難易度を選んでください
          </p>
          {difficulties.map((d) => (
            <Link key={d.id} href={`/quiz/${d.id}`}>
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 border border-usuchairo-light/50">
                <div className="flex items-baseline gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-matcha-dark">
                    {d.title}
                  </h2>
                  <span className="text-xs bg-matcha/10 text-matcha-dark px-2 py-0.5 rounded-full">
                    {d.questionCount}問
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {d.description}
                </p>
                <div className="mt-4 text-right">
                  <span className="text-matcha text-sm font-medium">
                    挑戦する →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
