import Link from "next/link";

type CardItem = {
  href: string;
  title: string;
  subtitle: string;
  description: string;
  detail?: string;
  action: string;
};

const CATEGORIES: { heading: string; items: CardItem[] }[] = [
  {
    heading: "学ぶ",
    items: [
      {
        href: "/usucha",
        title: "薄茶",
        subtitle: "うすちゃ",
        description:
          "茶道の基本となるお点前。少量の抹茶を茶筅で泡立てて点てます。",
        detail: "全13ステップ",
        action: "はじめる →",
      },
      {
        href: "/koicha",
        title: "濃茶",
        subtitle: "こいちゃ",
        description:
          "薄茶よりも格式の高いお点前。多めの抹茶をとろりと練り上げます。",
        detail: "全15ステップ",
        action: "はじめる →",
      },
      {
        href: "/glossary",
        title: "茶道用語辞典",
        subtitle: "辞典",
        description:
          "茶道の基本用語を五十音順で検索。60語以上を収録しています。",
        action: "調べる →",
      },
      {
        href: "/flower-book",
        title: "茶花図鑑",
        subtitle: "図鑑",
        description:
          "季節ごとの茶花を検索・閲覧。茶室に飾る花の特徴やポイントを学べます。",
        action: "図鑑を見る →",
      },
      {
        href: "/seasonal-calendar",
        title: "季節カレンダー",
        subtitle: "暦",
        description:
          "月ごとの着物・茶花・和菓子・銘・道具のポイントをまとめて確認。",
        action: "確認する →",
      },
      {
        href: "/chakai",
        title: "お茶会情報",
        subtitle: "茶会",
        description:
          "各地のお茶会情報を検索・閲覧。ブックマークで気になる茶会を保存できます。",
        action: "茶会を探す →",
      },
    ],
  },
  {
    heading: "練習する",
    items: [
      {
        href: "/quiz",
        title: "マルバツクイズ",
        subtitle: "○×",
        description:
          "茶道の知識をマルバツクイズで確認。初級・中級の2つの難易度から選べます。",
        detail: "全40問",
        action: "挑戦する →",
      },
      {
        href: "/conversation",
        title: "茶会会話練習",
        subtitle: "実践",
        description:
          "茶会での亭主・客としての会話を選択肢クイズ形式で実践的に学べます。",
        action: "練習する →",
      },
    ],
  },
  {
    heading: "準備する",
    items: [
      {
        href: "/kimono",
        title: "着物コーデ",
        subtitle: "提案",
        description:
          "天気・用途・気分に合わせて、手持ちの着物から最適なコーディネートを提案。",
        action: "コーデを見る →",
      },
      {
        href: "/checklist",
        title: "チェックリスト",
        subtitle: "準備",
        description:
          "お稽古に必要な持ち物や身だしなみをチェックリストで確認できます。",
        action: "チェックする →",
      },
    ],
  },
  {
    heading: "記録する",
    items: [
      {
        href: "/keiko-note",
        title: "稽古記録ノート",
        subtitle: "記録",
        description:
          "日々のお稽古の記録を残して振り返り。先生のコメントや反省点を記録。",
        action: "記録する →",
      },
      {
        href: "/mei-note",
        title: "銘ノート",
        subtitle: "銘",
        description:
          "月別の季節の銘を一覧で確認。お気に入りの銘をメモ付きで保存できます。",
        action: "銘を見る →",
      },
    ],
  },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="bg-matcha text-white py-4 px-4 text-center">
        <h1 className="text-2xl font-bold tracking-wide">お点前ガイド</h1>
        <p className="mt-1 text-xs opacity-90">
          茶道初心者のためのステップガイド
        </p>
      </header>

      <section className="flex-1 px-4 py-6">
        <div className="max-w-5xl mx-auto space-y-8">
          {CATEGORIES.map((cat) => (
            <div key={cat.heading}>
              <h2 className="text-lg font-bold text-matcha-dark mb-3 pb-1 border-b-2 border-matcha">
                {cat.heading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((item) => (
                  <Link key={item.href} href={item.href} className="block">
                    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 border border-usuchairo-light/50 h-full flex flex-col">
                      <div className="flex items-baseline gap-2 mb-2">
                        <h3 className="text-lg font-bold text-matcha-dark">
                          {item.title}
                        </h3>
                        <span className="text-xs text-usuchairo">
                          {item.subtitle}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 flex-1">
                        {item.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        {item.detail ? (
                          <span className="text-xs text-usuchairo">
                            {item.detail}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="text-matcha text-xs font-medium">
                          {item.action}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-4 text-xs text-usuchairo">
        一期一会
      </footer>
    </main>
  );
}
