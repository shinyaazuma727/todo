# ToDo管理アプリ

シンプルでおしゃれなToDo管理アプリ（Next.js製）。

## 機能

- タスクの追加・完了チェック・削除
- 優先度（高・中・低）の設定
- 締め切り日の設定
- カテゴリ分け（仕事・プライベート・その他）
- カテゴリ・優先度によるフィルタリング
- 完了率をリング状のグラフで表示
- 追加・完了時のアニメーション
- グリーン系のおしゃれなデザイン
- データはブラウザのlocalStorageに保存（バックエンド不要）

## セットアップ

```bash
npm install
npm run dev
```

`http://localhost:3000` で起動します。

## Vercelへのデプロイ

1. このフォルダをGitリポジトリにする（未初期化の場合）
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. GitHubなどにリポジトリを作成しpush
3. [Vercel](https://vercel.com) にログインし「Add New Project」からリポジトリをインポート
4. フレームワークは自動的に Next.js として検出されるため、設定変更は不要
5. 「Deploy」をクリックすれば完了

または Vercel CLI を使う場合:

```bash
npm i -g vercel
vercel
```
