import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Users, TrendingUp, Package, Activity, AlertTriangle } from "lucide-react"

const stats = [
  { label: "ユーザー数", value: "2,431", change: "+12%", icon: Users },
  { label: "売上", value: "¥4,820,000", change: "+8.2%", icon: TrendingUp },
  { label: "注文数", value: "342", change: "+3.1%", icon: Package },
  { label: "稼働率", value: "99.8%", change: "+0.1%", icon: Activity },
]

const recentOrders = [
  { id: "ORD-001", customer: "山田太郎", amount: "¥12,500", status: "完了" },
  { id: "ORD-002", customer: "佐藤花子", amount: "¥8,200", status: "処理中" },
  { id: "ORD-003", customer: "田中一郎", amount: "¥34,000", status: "完了" },
  { id: "ORD-004", customer: "鈴木次郎", amount: "¥5,600", status: "キャンセル" },
  { id: "ORD-005", customer: "高橋三郎", amount: "¥19,800", status: "完了" },
]

function statusVariant(status: string) {
  switch (status) {
    case "完了": return "default" as const
    case "処理中": return "secondary" as const
    case "キャンセル": return "destructive" as const
    default: return "outline" as const
  }
}

export default function DashboardPage() {
  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">6. まとめ — これが作れる</h1>
        <p className="text-sm text-muted-foreground">
          アクセシブルな振る舞い（Step 4）、自分で変えられるコード（Step 3）、
          AI にも読みやすい構造（Step 5）
          — これらを組み合わせると、こういう画面が作れます。
        </p>
      </div>

      {/* ミニダッシュボード */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">ミニダッシュボード</h2>

        {/* KPI カード */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
                <CardTitle className="text-sm font-medium">{s.label}</CardTitle>
                <s.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <div className="text-2xl font-bold">{s.value}</div>
                <p className="text-xs text-muted-foreground">
                  前月比 <span className="text-green-600 dark:text-green-400">{s.change}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 注文テーブル */}
        <Card>
          <CardHeader>
            <CardTitle>最近の注文</CardTitle>
            <CardDescription>直近5件の注文を表示</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>注文ID</TableHead>
                  <TableHead>顧客名</TableHead>
                  <TableHead>金額</TableHead>
                  <TableHead>ステータス</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-xs">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.amount}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      {/* 使われたパーツ */}
      <section className="rounded-lg border bg-muted/50 p-5 space-y-3">
        <h2 className="text-lg font-semibold">使ったもの</h2>
        <div className="flex flex-wrap gap-2">
          {["Card", "Table", "Badge", "lucide-react"].map(
            (name) => (
              <Badge key={name} variant="outline">{name}</Badge>
            )
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          全て shadcn/ui のパーツと Tailwind のクラスだけで構築。
          ダッシュボード専用のライブラリは使っていません。
        </p>
      </section>

      {/* トレードオフ */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          正直なトレードオフ
        </h2>
        <p className="text-sm text-muted-foreground">
          shadcn/ui は万能ではありません。採用前に知っておくべきことがあります。
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Card className="border-amber-200 dark:border-amber-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">メンテナンスは自分の責任</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              「コードが自分のもの」ということは、アップデートも自分で行う必要がある。
              npm update 一発では更新できない。
            </CardContent>
          </Card>
          <Card className="border-amber-200 dark:border-amber-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">コンポーネント数は少ない</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              MUI や Ant Design には 60〜80 種類以上のコンポーネントがある。
              shadcn/ui は約 50 種類。DatePicker やカレンダーなどは自前で組み合わせる必要がある。
            </CardContent>
          </Card>
          <Card className="border-amber-200 dark:border-amber-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">React + Tailwind 前提</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Vue や Angular で使いたい場合は公式サポートがない（コミュニティ移植版はある）。
              Tailwind CSS の導入も前提条件になる。
            </CardContent>
          </Card>
          <Card className="border-amber-200 dark:border-amber-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">チーム内の一貫性</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              コードを自由にカスタマイズできるため、ルールがないとチーム内でバラバラになりやすい。
              カスタマイズのガイドラインを決めておく必要がある。
            </CardContent>
          </Card>
        </div>
        <div className="rounded-lg border bg-muted/50 p-4">
          <p className="text-sm font-medium mb-1">コントロールと責任のトレードオフ</p>
          <p className="text-sm text-muted-foreground">
            shadcn/ui は「自由度の高さ」と「自己責任」がセットになっています。
            MUI のように「全部お任せ」したいなら MUI を、
            「自分でコントロールしたい」なら shadcn/ui を選ぶ — どちらが正解かはチーム次第です。
          </p>
        </div>
      </section>
    </div>
  )
}
