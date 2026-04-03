import Link from "next/link";

export default function KimonoTop() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="text-sm opacity-80 hover:opacity-100">
            ← 戻る
          </Link>
          <h1 className="text-lg font-bold">着物コーデ</h1>
          <span className="w-10" />
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="grid gap-6 w-full max-w-lg">
          <Link href="/kimono/suggest">
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 border border-usuchairo-light/50">
              <h2 className="text-2xl font-bold text-matcha-dark mb-3">
                コーデ提案
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                日付・天気・用途・気分から最適なコーディネートを自動提案します。
              </p>
              <div className="mt-4 text-right">
                <span className="text-matcha text-sm font-medium">
                  提案を見る →
                </span>
              </div>
            </div>
          </Link>

          <Link href="/kimono/items">
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 border border-usuchairo-light/50">
              <h2 className="text-2xl font-bold text-matcha-dark mb-3">
                アイテム管理
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                手持ちの着物・帯・小物を登録して、提案の元データを管理します。
              </p>
              <div className="mt-4 text-right">
                <span className="text-matcha text-sm font-medium">
                  管理する →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
