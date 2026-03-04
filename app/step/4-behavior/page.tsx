"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function BehaviorPage() {
  const [checks, setChecks] = useState<Record<string, boolean>>({})

  const toggle = (key: string) =>
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }))

  const checklist = [
    { key: "esc", label: "Esc キーで閉じる" },
    { key: "overlay", label: "背景の暗い部分をクリックで閉じる" },
    { key: "tab", label: "Tab を連打 → フォーカスがダイアログの外に出ない" },
    { key: "shift-tab", label: "Shift+Tab で逆順にフォーカス移動" },
    { key: "scroll", label: "ダイアログ表示中、背景がスクロールしない" },
  ]

  const checkedCount = Object.values(checks).filter(Boolean).length

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">4. 振る舞いの自動化</h1>
        <p className="text-sm text-muted-foreground">
          Step 3 でコードを自由に変えられることがわかりました。
          では、shadcn/ui が最初から用意してくれている「振る舞い」はどれくらいあるでしょうか？
        </p>
      </div>

      {/* Pain: ダイアログの自作は大変 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">ダイアログを自作すると何が必要？</h2>
        <div className="rounded-lg border p-4 text-sm space-y-2">
          <p>
            モーダルダイアログを div で自作する場合、見た目以外に以下を自分で実装する必要がある:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 text-xs">
            <li>Esc キーで閉じる</li>
            <li>背景クリックで閉じる</li>
            <li>フォーカストラップ（Tab でダイアログの外に出ない）</li>
            <li>背景のスクロールロック</li>
            <li>aria-modal、role=&quot;dialog&quot; 等のアクセシビリティ属性</li>
          </ul>
          <p className="text-muted-foreground">
            Step 1 の Select と同じ問題。
            UIコンポーネントを作るたびに、こういった振る舞いを毎回書くのは手間がかかる。
          </p>
        </div>
      </section>

      {/* Response: 実際に体験 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">shadcn/ui のダイアログで試す</h2>
        <p className="text-sm text-muted-foreground">
          下のボタンでダイアログを開いて、上に挙げた操作を1つずつ試してみてください。
        </p>

        <Dialog>
          <DialogTrigger asChild>
            <Button size="lg">ダイアログを開く</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>プロフィール編集</DialogTitle>
              <DialogDescription>
                キーボード操作を試してください
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="b-name">名前</Label>
                <Input id="b-name" placeholder="山田太郎" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="b-email">メール</Label>
                <Input id="b-email" placeholder="taro@example.com" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">キャンセル</Button>
              <Button>保存</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      {/* Outcome: チェックリスト */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          体験チェックリスト（{checkedCount}/{checklist.length}）
        </h2>
        <div className="rounded-lg border divide-y">
          {checklist.map((item) => (
            <label
              key={item.key}
              className="flex items-center gap-3 p-3 cursor-pointer hover:bg-muted/50"
            >
              <input
                type="checkbox"
                checked={!!checks[item.key]}
                onChange={() => toggle(item.key)}
                className="h-4 w-4 rounded"
              />
              <span
                className={
                  checks[item.key]
                    ? "text-sm line-through text-muted-foreground"
                    : "text-sm"
                }
              >
                {item.label}
              </span>
            </label>
          ))}
        </div>

        {checkedCount === checklist.length && (
          <div className="rounded-lg border border-green-200 bg-green-50 dark:bg-green-950/20 dark:border-green-900 p-4">
            <p className="text-sm font-medium">
              全部確認できました！
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              これらは全て Radix UI が提供しています。
              自分で書くコードはゼロ。
            </p>
          </div>
        )}
      </section>

      {/* コードはこれだけ */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">コードはこれだけ</h2>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`<Dialog>
  <DialogTrigger asChild>
    <Button>ダイアログを開く</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>タイトル</DialogTitle>
      <DialogDescription>説明</DialogDescription>
    </DialogHeader>
    {/* 中身は自由 */}
    <DialogFooter>
      <Button>保存</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// Esc閉じ/背景クリック/フォーカストラップ/
// スクロールロック/aria属性 → 全て自動`}
        </pre>
        <p className="text-xs text-muted-foreground">
          Select と同じく、パーツを並べるだけで振る舞いが付いてくる。
        </p>
      </section>

      {/* Radix UI の役割 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">誰が振る舞いを担当しているか</h2>
        <p className="text-sm text-muted-foreground">
          Step 1 で「キーボード操作は Radix UI が提供している」と触れました。
          ここでその仕組みを見てみましょう。
        </p>
        <div className="rounded-md bg-muted p-3 text-xs font-mono space-y-1">
          <p>Radix UI = 振る舞い（キーボード操作、フォーカス管理、aria 属性）</p>
          <p>Tailwind CSS = 見た目（スタイリング）</p>
          <p>shadcn/ui = この2つをまとめたソースコード</p>
        </div>
        <p className="text-sm text-muted-foreground">
          Radix UI は「ヘッドレス UI」と呼ばれるライブラリで、
          見た目は一切持たず、<strong>振る舞いだけ</strong>を提供します。
          shadcn/ui はそれに Tailwind で見た目を付けたもの。
          だから見た目は自由に変えられるのに、振る舞いは最初から完成しています。
        </p>
      </section>
    </div>
  )
}
