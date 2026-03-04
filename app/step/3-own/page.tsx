"use client"

import { Button } from "@/components/ui/button"

export default function OwnPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">3. コードが自分のもの</h1>
        <p className="text-sm text-muted-foreground">
          Step 2 で <code className="bg-muted px-1 rounded text-xs">npx shadcn add button</code> すると
          プロジェクト内にファイルが生成されると見ました。つまりこのコードは自分のもの。
          では、ボタンの色を変えたくなったらどうしますか？
        </p>
      </div>

      {/* Pain: npmパッケージの壁 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          もしこれが普通の npm パッケージだったら
        </h2>
        <div className="rounded-lg border p-4 text-sm space-y-3">
          <p>
            MUI や Chakra UI などの従来のUIライブラリは{" "}
            <code className="bg-muted px-1 rounded text-xs">node_modules</code>{" "}
            の中にある。
          </p>
          <pre className="bg-muted rounded p-3 text-xs overflow-x-auto">
{`import { Button } from "@mui/material"
//                      ^^^^^^^^^^^^^^^^
//                      node_modules の中`}
          </pre>
          <p>
            「緑色の成功ボタンが欲しい」と思っても、ライブラリが用意していなければ
            自分で CSS を上書きするか、ライブラリに Issue を出して対応を待つしかない。
          </p>
        </div>
      </section>

      {/* Response: shadcn/ui のアプローチ */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">shadcn/ui のアプローチ</h2>
        <div className="rounded-lg border border-green-200 dark:border-green-900 p-4 text-sm space-y-3">
          <p>
            shadcn/ui は「コードをローカルに持つ」ことを、<strong>実用的に編集できる形</strong>で実現している。
          </p>
          <pre className="bg-muted rounded p-3 text-xs overflow-x-auto">
{`import { Button } from "@/components/ui/button"
//                      ^^^^^^^^^^^^^^^^^^^^^^^^
//                      自分のプロジェクト内のファイル`}
          </pre>
          <div className="rounded-md bg-muted p-3 text-xs space-y-2">
            <div className="flex gap-2">
              <span className="shrink-0 font-medium">1.</span>
              <p className="text-muted-foreground">
                <strong className="text-foreground">npm の管理外</strong> —{" "}
                <code className="bg-background px-1 rounded">npm install</code>{" "}
                で上書きされない。git で管理される。
              </p>
            </div>
            <div className="flex gap-2">
              <span className="shrink-0 font-medium">2.</span>
              <p className="text-muted-foreground">
                <strong className="text-foreground">1コンポーネント1ファイル</strong> —{" "}
                Button は65行。編集箇所が明確で、変更の影響範囲が小さい。
              </p>
            </div>
            <div className="flex gap-2">
              <span className="shrink-0 font-medium">3.</span>
              <p className="text-muted-foreground">
                <strong className="text-foreground">編集前提の設計</strong> —{" "}
                variant の追加など、よくあるカスタマイズがしやすい構造になっている。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome: 実際にやってみた */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          実際に緑色のボタンを追加してみた
        </h2>
        <p className="text-sm text-muted-foreground">
          このデモを作るとき、{" "}
          <code className="bg-muted px-1 rounded text-xs">components/ui/button.tsx</code>{" "}
          を開いて「成功」用の緑色ボタンを1行追加しました。
        </p>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`// components/ui/button.tsx のボタン種類の定義部分
variant: {
  default: "bg-primary ...",       // ← 最初からある
  destructive: "bg-destructive ...",
  outline: "border bg-background ...",
  secondary: "bg-secondary ...",
  ghost: "hover:bg-accent ...",
  link: "text-primary ...",
+ success: "bg-green-600 text-white ...",  // ← これを追加した
}`}
        </pre>
        <p className="text-sm text-muted-foreground">
          ページ側では、追加した variant 名を指定するだけで使えます:
        </p>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`// app/page.tsx（ページ側）
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="flex gap-3">
      <Button>default</Button>
      <Button variant="destructive">destructive</Button>
      <Button variant="success">success（追加した variant）</Button>
    </div>
  )
}`}
        </pre>
        <p className="text-sm text-muted-foreground">
          実際の表示:
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <Button>default</Button>
          <Button variant="destructive">destructive</Button>
          <Button variant="outline">outline</Button>
          <Button variant="success">success (追加)</Button>
        </div>
        <p className="text-xs text-muted-foreground">
          npm パッケージだと、ライブラリの API を経由するか CSS で上書きする必要がある。
          shadcn/ui ならファイルを開いて1行追加するだけ。
        </p>
      </section>

      {/* ソースコードの全体像 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          Button コンポーネントの全体像
        </h2>
        <p className="text-sm text-muted-foreground">
          実際のファイルは65行。
          エディタで{" "}
          <code className="bg-muted px-1 rounded text-xs">components/ui/button.tsx</code>{" "}
          を開くと実物を確認できます。構造はシンプルです:
        </p>
        <pre className="rounded-lg border bg-muted p-4 text-xs leading-relaxed overflow-x-auto">
{`import { cva } from "class-variance-authority"  // ← variant管理
import { cn } from "@/lib/utils"                 // ← クラス結合

// variant と size の組み合わせを定義
const buttonVariants = cva("ベースのクラス...", {
  variants: {
    variant: {
      default: "bg-primary ...",
      destructive: "bg-destructive ...",
      success: "bg-green-600 ...",       // ← 追加した
    },
    size: {
      default: "h-9 px-4 py-2",
      sm: "h-8 px-3",
      lg: "h-10 px-6",
    },
  },
})

// コンポーネント本体
function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}`}
        </pre>
      </section>

      {/* 技術の補足 */}
      <section className="rounded-lg border bg-muted/50 p-5 space-y-3">
        <h2 className="text-lg font-semibold">ソースコードに出てくる技術</h2>
        <p className="text-xs text-muted-foreground">
          今すぐ覚える必要はありません。「こういう役割のものがある」程度で大丈夫です。
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border bg-background p-4 space-y-1">
            <h3 className="text-sm font-medium">CVA (Class Variance Authority)</h3>
            <p className="text-xs text-muted-foreground">
              variant と size の組み合わせから適切な Tailwind クラスを返すツール。
              上のコードで{" "}
              <code className="bg-muted px-1 rounded">buttonVariants({"{ variant, size }"})</code>{" "}
              している部分。
            </p>
          </div>
          <div className="rounded-lg border bg-background p-4 space-y-1">
            <h3 className="text-sm font-medium">cn()</h3>
            <p className="text-xs text-muted-foreground">
              Tailwind クラスを結合するとき、
              <code className="bg-muted px-1 rounded">px-4</code> と{" "}
              <code className="bg-muted px-1 rounded">px-6</code>{" "}
              のような競合を正しく解決する。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
