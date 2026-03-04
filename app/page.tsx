import Link from "next/link"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

const steps = [
  {
    id: "1-why",
    title: "なぜUIライブラリ？",
    description: "素のHTMLとshadcn/uiを触り比べて、UIライブラリの存在意義を体感する",
  },
  {
    id: "2-handson",
    title: "使ってみよう",
    description: "init → add button → import。3コマンドで導入完了。Windows環境でそのまま動く",
  },
  {
    id: "3-own",
    title: "コードが自分のもの",
    description: "button.tsxを開いて中身を見る。node_modulesではなく自分のコード",
  },
  {
    id: "4-behavior",
    title: "振る舞いの自動化",
    description: "Dialogを開いてTab・Esc・オーバーレイクリックを試す。全部Radix UIが自動でやっている",
  },
  {
    id: "5-ai",
    title: "なぜ今shadcn/uiか",
    description: "MUIに対して勝てた構造的理由と、AIブームに乗れた要因",
  },
  {
    id: "6-dashboard",
    title: "まとめ",
    description: "ミニダッシュボードで全パーツを体感。そしてトレードオフの正直な話",
  },
]

export default function Home() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">shadcn/ui デモ</h1>
      <p className="text-muted-foreground mb-8">
        「shadcn/uiの何がすごいのか」を体感するデモです。<br />
        Step 1 から順番に進めてください。
      </p>

      <div className="grid gap-4">
        {steps.map((step, i) => (
          <Link key={step.id} href={`/step/${step.id}`}>
            <Card className="hover:border-primary transition-colors">
              <CardHeader className="py-4">
                <CardTitle className="text-base">
                  {i + 1}. {step.title}
                </CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
