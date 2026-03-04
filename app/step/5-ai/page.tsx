import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function WhyNowPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">5. なぜ今 shadcn/ui なのか</h1>
        <p className="text-sm text-muted-foreground">
          Step 1〜4 で shadcn/ui の設計思想を体感しました。
          でも「良い設計」なら他にもある。なぜ shadcn/ui が 2023年に爆発的に支持されたのでしょう？
        </p>
      </div>

      {/* Part 1: MUI に勝てた理由 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge className="text-xs">Part 1</Badge>
          <h2 className="text-lg font-semibold">MUI に対して勝てた理由</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          2023年、3つの変化が同時に起きました。
        </p>

        <div className="space-y-3">
          {/* 要因1 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">MUI のスタイリング方式が React の進化と合わなくなった</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                MUI は内部で「JavaScript でスタイルを動的に生成する」仕組み（Emotion）を使っています。
                ページを表示するたびにブラウザ上で CSS を作り直すので、描画が遅くなるという問題がありました。
              </p>
              <p>
                さらに 2023年、React の新しい仕組み（Server Components）が登場。
                サーバー側で HTML を生成するため、ブラウザで JavaScript が動かない
                — つまり <strong>MUI のスタイリング方式が原理的に動作しなくなりました。</strong>
              </p>
              <div className="grid gap-2 sm:grid-cols-2 text-xs">
                <div className="rounded border p-2">
                  <p className="font-medium mb-1">MUI（Emotion）</p>
                  <p>ページ表示のたびに JS で CSS を生成</p>
                  <p>→ 描画が遅い</p>
                  <p>→ Server Components で動作しない</p>
                </div>
                <div className="rounded border p-2">
                  <p className="font-medium mb-1">shadcn/ui（Tailwind）</p>
                  <p>ビルド時に CSS が生成済み</p>
                  <p>→ ブラウザでの実行コスト ゼロ</p>
                  <p>→ Server Components と完全互換</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 要因2 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Tailwind が普及したのに UI 部品がなかった</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              2023年、Tailwind CSS は十分に普及しました。
              しかし Tailwind ベースの本格的な UI コンポーネント群がまだなかった。
              shadcn/ui はその空白を埋めた最初のプロジェクトでした。
            </CardContent>
          </Card>

          {/* 要因3 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">MUI への不満の蓄積</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="list-disc pl-4 space-y-1">
                <li>v4 → v5 で苦労して Emotion に移行させられたのに、その Emotion が時代遅れに</li>
                <li>Material Design に縛られ「MUI っぽい」見た目から逃れられない</li>
                <li>テーマの createTheme が複雑で、直感的にカスタマイズできない</li>
                <li>バンドルサイズが大きい</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <p className="text-xs text-muted-foreground">
          結果: 2023年末、shadcn/ui は JavaScript Rising Stars 総合1位を獲得（Bun を抑えて）。
          AI が話題になる前の出来事です。
        </p>
      </section>

      {/* Part 2: AI ブームに乗れた要因 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge className="text-xs">Part 2</Badge>
          <h2 className="text-lg font-semibold">そして AI ブームに乗れた</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          shadcn/ui は AI のために作られたわけではありません。
          しかし「コードが自分のもの」という設計が、結果的に AI にとっても最適でした。
        </p>

        {/* MUI vs shadcn/ui コード比較 */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm font-medium">AI が MUI のコードを書くと</p>
            <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`<Button
  sx={{
    bgcolor: 'success.main',
    '&:hover': {
      bgcolor: 'success.dark',
    },
    color: 'success.contrastText',
  }}
>
  保存
</Button>

// sx の型定義や theme の構造は
// node_modules の奥にある
// → AI がハルシネーションしやすい`}
            </pre>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">AI が shadcn/ui のコードを書くと</p>
            <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`<Button className="bg-green-600
  hover:bg-green-700 text-white">
  保存
</Button>

// Tailwind クラス → CSS と 1対1対応
// button.tsx は手元にある
// → AI が正確に読み書きできる`}
            </pre>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">AI にとって読みやすい</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              plain TS + Tailwind クラスという一貫した構造。
              ライブラリ固有の複雑な API を推測する必要がない。
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">AI が生成した後も直せる</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              AI が生成したコードに問題があっても、
              コンポーネントのソース自体がプロジェクト内にあるから修正できる。
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Outcome: AI ツールが標準採用した事実 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">結果: AI ツールが標準採用した</h2>
        <div className="rounded-lg border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-3">時期</th>
                <th className="text-left p-3">出来事</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3 font-mono text-xs">2023年3月</td>
                <td className="p-3">shadcn/ui 正式リリース</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-mono text-xs">2023年夏</td>
                <td className="p-3">作者が Vercel に入社</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-mono text-xs">2023年9月</td>
                <td className="p-3">
                  Vercel が <strong>v0</strong> をリリース。shadcn/ui をデフォルト UI に採用
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-mono text-xs">2024年後半</td>
                <td className="p-3">
                  <strong>Bolt</strong>、<strong>Lovable</strong> が相次いでリリース。いずれも shadcn/ui を標準採用
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="rounded-lg border bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground">
            <strong>AI は shadcn/ui の人気の「原因」ではなく「加速装置」です。</strong>
            <br />
            既に構造的な理由で勝っていたところに、AI ツールが標準採用したことで圧倒的な地位を築きました。
            そして今、AI が生成するプロジェクトが増えるほど shadcn/ui のコードが学習データに増え、
            AI がさらに上手に書けるようになるという正のフィードバックループが回っています。
          </p>
        </div>
      </section>
    </div>
  )
}
