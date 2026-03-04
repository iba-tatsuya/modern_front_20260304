# shadcn/ui 学習会デモアプリ

shadcn/ui の「何がすごいのか」を体感するためのデモアプリ。

## セットアップ

```bash
cd demo
npm install
npm run dev
```

http://localhost:3000 でブラウザ確認。

## Step 構成

| # | パス | テーマ | 発表のポイント |
|---|------|--------|-------------|
| 1 | `/step/1-why` | なぜUIライブラリ？ | 素の HTML vs shadcn/ui を触り比べ。ダークモード切替で差を実感 |
| 2 | `/step/2-own` | コードが自分のもの | button.tsx を開いて見せる。65行。import パスの違い |
| 3 | `/step/3-behavior` | 振る舞いの自動化 | Dialog を開いて Tab/Esc を体験させる。チェックリスト全制覇を目指す |
| 4 | `/step/4-compose` | 組み合わせて作る | Card + Input + Button でフォームを構築。Composition vs Props |
| 5 | `/step/5-headless` | ヘッドレスUI | TanStack Table + shadcn Table。「振る舞い」と「見た目」の分離 |
| 6 | `/step/6-theme` | テーマの力 | ダーク/ライト切替。CSS変数テーブルで値の変化を見せる |
| 7 | `/step/7-dashboard` | これが作れる | ミニダッシュボード + variant追加 + cn()体験 |

## 発表時の進め方

1. **Step 1** - 聴衆に「素のHTMLとshadcn/uiのSelectを触ってもらう」。ダークモード切替で差を見せる
2. **Step 2** - エディタで `components/ui/button.tsx` を実際に開く。「これが全部」
3. **Step 3** - 聴衆にダイアログのキーボード操作を体験させる。チェックリスト形式で盛り上げる
4. **Step 4** - カードの中身を並べ替える自由さを見せる
5. **Step 5** - テーブルのソート/フィルタを試す
6. **Step 6** - ダーク切替。DevTools で CSS 変数が変わる様子を見せる
7. **Step 7** - ミニダッシュボードで「これが全部パーツの組み合わせ」と締める

## 技術スタック

- Next.js 15 (App Router)
- shadcn/ui (Tailwind CSS v4 + Radix UI)
- TanStack Table
- next-themes
- lucide-react
