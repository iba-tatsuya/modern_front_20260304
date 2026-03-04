import { Badge } from "@/components/ui/badge"

export default function HandsOnPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">2. 使ってみよう</h1>
        <p className="text-sm text-muted-foreground">
          Step 1 で shadcn/ui の便利さを体感しました。
          では実際のプロジェクトにはどうやって導入するのでしょう？
        </p>
      </div>

      {/* Step 1: プロジェクト作成 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">1. Next.js プロジェクトを作る</h2>
        <p className="text-sm text-muted-foreground">
          まず普通に Next.js プロジェクトを作ります。Tailwind CSS は Next.js の初期設定で有効にできます。
        </p>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`npx create-next-app@latest my-app
cd my-app`}
        </pre>
      </section>

      {/* Step 2: shadcn/ui 初期化 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">2. shadcn/ui を初期化する</h2>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`npx shadcn@latest init`}
        </pre>
        <p className="text-sm text-muted-foreground">
          いくつか質問されます（スタイル、色など）。デフォルトのまま Enter でOK。
        </p>
        <div className="rounded-lg border p-4 space-y-2 text-sm">
          <p className="font-medium">何が起きるか:</p>
          <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
            <li><code className="bg-muted px-1 rounded text-xs">components.json</code> — 設定ファイルが生成される</li>
            <li><code className="bg-muted px-1 rounded text-xs">lib/utils.ts</code> — ユーティリティ関数が追加される</li>
            <li>CSS 変数がグローバルスタイルに追加される</li>
          </ul>
          <p className="text-xs text-muted-foreground">
            <code className="bg-muted px-1 rounded">package.json</code> に「shadcn/ui」は追加されません。
            npm パッケージではないからです。
          </p>
        </div>
      </section>

      {/* Step 3: コンポーネント追加 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">3. コンポーネントを追加する</h2>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`npx shadcn@latest add button`}
        </pre>
        <div className="rounded-lg border p-4 space-y-3 text-sm">
          <p className="font-medium">何が起きるか:</p>
          <pre className="rounded border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`my-app/
├── components/
│   └── ui/
│       └── button.tsx  ← ここにソースコードが生成される
├── lib/
│   └── utils.ts
└── ...`}
          </pre>
          <p className="text-muted-foreground">
            node_modules ではなく、<strong>プロジェクト直下</strong>にファイルが作られます。
            このファイルは自分のコードなので、自由に編集できます。
          </p>
        </div>
      </section>

      {/* Step 4: 開発サーバーを起動して確認 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">4. 開発サーバーを起動する</h2>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`npm run dev`}
        </pre>
        <p className="text-sm text-muted-foreground">
          ブラウザで{" "}
          <code className="bg-muted px-1 rounded text-xs">http://localhost:3000</code>{" "}
          を開くと画面が表示されます。コードを保存するたびに自動で反映されます。
        </p>
      </section>

      {/* Step 5: どこに何を書くか */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">5. コードを書いて画面に表示する</h2>
        <p className="text-sm text-muted-foreground">
          Next.js では <code className="bg-muted px-1 rounded text-xs">app/</code> フォルダの中にページを作ります。
        </p>
        <pre className="rounded border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`my-app/
├── app/
│   ├── layout.tsx   ← 全ページ共通のレイアウト
│   └── page.tsx     ← http://localhost:3000 で表示される
├── components/
│   └── ui/
│       └── button.tsx  ← shadcn/ui のコンポーネント
└── ...`}
        </pre>
        <p className="text-sm text-muted-foreground">
          <code className="bg-muted px-1 rounded text-xs">app/page.tsx</code>{" "}
          を編集すればトップページが変わります。ここに先ほど追加した Button を使ってみましょう。
        </p>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`// app/page.tsx
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">はじめての shadcn/ui</h1>
      <Button>クリック</Button>
    </div>
  )
}`}
        </pre>
        <p className="text-sm text-muted-foreground">
          保存すると <code className="bg-muted px-1 rounded text-xs">localhost:3000</code> に即座に反映されます。
        </p>
      </section>

      {/* Step 6: 他のコンポーネントも同じ手順 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">6. 他のコンポーネントも同じ手順</h2>
        <p className="text-sm text-muted-foreground">
          必要なものだけ追加できます。ライブラリ全体を入れる必要はありません。
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "npx shadcn@latest add dialog",
            "npx shadcn@latest add card",
            "npx shadcn@latest add table",
            "npx shadcn@latest add select",
          ].map((cmd) => (
            <Badge key={cmd} variant="outline" className="font-mono text-xs">
              {cmd}
            </Badge>
          ))}
        </div>
      </section>

      {/* まとめ */}
      <section className="rounded-lg border bg-muted/50 p-5 space-y-3">
        <h2 className="text-lg font-semibold">ポイント</h2>
        <div className="grid gap-3 sm:grid-cols-3 text-sm text-muted-foreground">
          <div className="rounded border bg-background p-3">
            <p className="font-medium text-foreground mb-1">npm install しない</p>
            <p>shadcn/ui は npm パッケージではない。コードを自分のプロジェクトにコピーする仕組み</p>
          </div>
          <div className="rounded border bg-background p-3">
            <p className="font-medium text-foreground mb-1">必要なものだけ</p>
            <p>ライブラリ全体を入れるのではなく、使いたいコンポーネントだけ追加</p>
          </div>
          <div className="rounded border bg-background p-3">
            <p className="font-medium text-foreground mb-1">Windows でOK</p>
            <p>Node.js が入っていれば PowerShell でそのまま動く。WSL 不要</p>
          </div>
        </div>
      </section>
    </div>
  )
}
