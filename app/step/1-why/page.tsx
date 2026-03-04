"use client"

import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

const departments = ["開発部", "デザイン部", "営業部", "人事部"]

function DivSelect() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")

  return (
    <div className="relative">
      <div
        className="flex h-9 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span className={value ? "text-gray-900" : "text-gray-400"}>
          {value || "選択してください"}
        </span>
        <span className="text-gray-400">▼</span>
      </div>
      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-gray-200 bg-white shadow-lg">
          {departments.map((d) => (
            <div
              key={d}
              className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setValue(d)
                setOpen(false)
              }}
            >
              {d}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function WhyPage() {
  const [shadcnValue, setShadcnValue] = useState("")

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">1. なぜUIライブラリ？</h1>
        <p className="text-sm text-muted-foreground">
          Webの現場ではデザイン上の理由で素の{" "}
          <code className="bg-muted px-1 rounded text-xs">&lt;select&gt;</code>{" "}
          を使わず、<code className="bg-muted px-1 rounded text-xs">&lt;div&gt;</code>{" "}
          でドロップダウンを自作することが多い。<br />
          その「自作ドロップダウン」と shadcn/ui を触り比べてみてください。
        </p>
      </div>

      {/* 触り比べ: Select */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">触り比べ: ドロップダウン</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {/* div自作 */}
          <div className="rounded-lg border p-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <h3 className="font-medium">&lt;div&gt; で自作</h3>
            </div>
            <label className="block text-sm font-medium mb-1">部署</label>
            <DivSelect />
            <div className="space-y-1 pt-2">
              <p className="text-xs font-medium">操作してみてください:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>Tab → フォーカスできる？</li>
                <li>↑↓ → 選択肢を移動できる？</li>
                <li>Esc → 閉じる？</li>
              </ul>
              <p className="text-xs text-muted-foreground pt-1">
                これらは自分で書けば実装できる。
                ただし全てのUIコンポーネントで毎回書くのは手間。
              </p>
            </div>
          </div>

          {/* shadcn/ui */}
          <div className="rounded-lg border p-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <h3 className="font-medium">shadcn/ui（Radix UI）</h3>
            </div>
            <div className="space-y-1">
              <Label>部署</Label>
              <Select value={shadcnValue} onValueChange={setShadcnValue}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="選択してください" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1 pt-2">
              <p className="text-xs font-medium">同じ操作を試してください:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>Tab → フォーカスできる</li>
                <li>↑↓ → 選択肢を移動できる</li>
                <li>Esc → 閉じる</li>
              </ul>
              <p className="text-xs text-muted-foreground pt-1">
                これらは Radix UI が自動で実装済み。
                自分で書くコードはゼロ。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* コード比較 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">それぞれのソースコード</h2>
        <p className="text-sm text-muted-foreground">
          上のデモは実際にこのコードで動いています。（スタイル用のclassNameは省略）
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-sm font-medium">&lt;div&gt; で自作</h3>
            <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`function DivSelect() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")

  return (
    <div>
      <div onClick={() => setOpen(!open)}>
        {value || "選択してください"} ▼
      </div>
      {open && departments.map((d) => (
        <div
          key={d}
          onClick={() => {
            setValue(d)
            setOpen(false)
          }}
        >
          {d}
        </div>
      ))}
    </div>
  )
}
// Tab/↑↓/Esc/aria/ダークモード → 未対応`}
            </pre>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium">shadcn/ui</h3>
            <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`<Select
  value={value}
  onValueChange={setValue}
>
  <SelectTrigger>
    <SelectValue
      placeholder="選択してください"
    />
  </SelectTrigger>
  <SelectContent>
    {departments.map((d) => (
      <SelectItem key={d} value={d}>
        {d}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

// Tab/↑↓/Esc/aria/ダークモード → 全て込み`}
            </pre>
          </div>
        </div>
      </section>

      {/* shadcn/ui の使い方 */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">shadcn/ui の使い方</h2>
        <p className="text-sm text-muted-foreground">
          shadcn/ui では1つのUIパーツが複数の小さなコンポーネントに分かれている。
          それぞれに役割がある。
        </p>
        <div className="rounded-lg border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-2">コンポーネント</th>
                <th className="text-left p-2">役割</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-2 font-mono text-xs">&lt;Select&gt;</td>
                <td className="p-2 text-xs">全体を囲む。値の管理（value, onValueChange）を担当</td>
              </tr>
              <tr className="border-t">
                <td className="p-2 font-mono text-xs">&lt;SelectTrigger&gt;</td>
                <td className="p-2 text-xs">クリックで開閉するボタン部分。見た目はここで決まる</td>
              </tr>
              <tr className="border-t">
                <td className="p-2 font-mono text-xs">&lt;SelectValue&gt;</td>
                <td className="p-2 text-xs">選択中の値を表示する。placeholder も指定できる</td>
              </tr>
              <tr className="border-t">
                <td className="p-2 font-mono text-xs">&lt;SelectContent&gt;</td>
                <td className="p-2 text-xs">ドロップダウンのリスト部分。開閉アニメーション付き</td>
              </tr>
              <tr className="border-t">
                <td className="p-2 font-mono text-xs">&lt;SelectItem&gt;</td>
                <td className="p-2 text-xs">各選択肢。value を持ち、キーボード操作に対応</td>
              </tr>
            </tbody>
          </table>
        </div>
        <pre className="rounded-lg border bg-muted p-3 text-xs overflow-x-auto leading-relaxed">
{`// この5つを import して使う
import {
  Select,          // 全体
  SelectTrigger,   // 開閉ボタン
  SelectValue,     // 表示中の値
  SelectContent,   // ドロップダウン
  SelectItem,      // 各選択肢
} from "@/components/ui/select"
//       ^^^^^^^^^^^^^^^^^^^^^^^^
//       自分のプロジェクト内のファイル（node_modulesではない）`}
        </pre>
        <p className="text-xs text-muted-foreground">
          div自作だと全部を1つの関数で書く。shadcn/ui は役割ごとにパーツが分かれていて、
          組み合わせ方を変えるだけでカスタマイズできる。
        </p>

        <p className="text-xs text-muted-foreground">
          さっき試したキーボード操作（Tab/↑↓/Esc）は、内部で使われている{" "}
          <strong>Radix UI</strong> というライブラリが提供しています。
          この仕組みは Step 4 で詳しく見ます。
        </p>
      </section>

      {/* なぜ素の<select>を使わないのか */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          「素の &lt;select&gt; でいいのでは？」
        </h2>
        <div className="rounded-lg border p-4 text-sm space-y-2">
          <p>
            素の <code className="bg-muted px-1 rounded text-xs">&lt;select&gt;</code> は
            キーボード操作もa11yも最初から対応している。
            しかし<strong>見た目をほぼカスタマイズできない</strong>。
          </p>
          <p>
            → デザイン上の要求で <code className="bg-muted px-1 rounded text-xs">&lt;div&gt;</code> で
            自作すると、キーボード操作やa11yは自分で全部実装する必要がある。
            （左側のデモはそれをサボった例）
          </p>
          <p>
            → Radix UI を使えば、カスタムデザインのまま
            キーボード操作・a11yが最初から付いてくる。自分で書く必要がない。
          </p>
        </div>
      </section>

      {/* まとめ */}
      <section className="rounded-lg border bg-muted/50 p-5 space-y-3">
        <h2 className="text-lg font-semibold">ここで気づいてほしいこと</h2>
        <ol className="text-sm space-y-2 list-decimal list-inside">
          <li>
            <strong>カスタムUIのa11yコスト</strong> —
            div自作だとキーボード操作・aria属性を自分で全部書く必要がある。
            Radix UI はそれを最初から提供している。
          </li>
          <li>
            <strong>ダークモード</strong> —
            右下のボタンで切り替えてみてください。
            div自作は真っ白のまま。shadcn/ui側は自動で切り替わる。
          </li>
          <li>
            <strong>見た目の統一</strong> —
            div自作は自分でCSSを書く必要がある。
            shadcn/uiはどの環境でも統一されたデザインが付いている。
          </li>
        </ol>
      </section>
    </div>
  )
}
