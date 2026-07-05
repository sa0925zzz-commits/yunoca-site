# YUNOCA デモサイト

女性専用よもぎ蒸しサロン「YUNOCA」のデモ用ホームページです。
GitHub Pagesでの無料公開を前提に、静的HTML/CSS/JavaScriptのみで構成しています。

## ファイル構成

```
index.html              … ページ本体
assets/css/style.css    … デザイン（色・フォント・レイアウト・アニメーション）
assets/js/main.js       … スクロールアニメーション等の挙動
assets/images/          … 仮画像（SVG）。本公開前に実際の写真へ差し替えてください
```

## 1. ローカルで確認する方法

`index.html` を直接ブラウザで開くだけでも表示されますが、
ブラウザの仕様上、フォントや一部の挙動が正しく確認できない場合があるため、
簡易サーバーを立てて確認するのがおすすめです。

### Pythonがインストールされている場合（Windows / Mac 共通）

1. ターミナル（Windowsは コマンドプロンプト または PowerShell）を開く
2. このフォルダ（yunoca-site）に移動する
   ```
   cd path/to/yunoca-site
   ```
3. 簡易サーバーを起動する
   ```
   python -m http.server 8000
   ```
   ※ `python` が見つからない場合は `python3` を試してください。
4. ブラウザで以下を開く
   ```
   http://localhost:8000
   ```
5. 確認が終わったら、ターミナルで `Ctrl + C` を押して停止します。

### VS Codeを使っている場合

拡張機能「Live Server」をインストールし、`index.html` を右クリック →
「Open with Live Server」を選ぶだけでも確認できます。

## 2. GitHub Pagesで公開する手順

1. GitHubにログインし、新しいリポジトリを作成する
   （例：`yunoca-site`。公開/非公開はどちらでも可）
2. このフォルダの中身（index.html と assets フォルダ一式）を
   リポジトリのルート（一番上の階層）にアップロードする
   - GitHubの画面から「Add file」→「Upload files」でドラッグ&ドロップでもOK
   - Gitコマンドを使う場合は以下の手順です
     ```
     git init
     git add .
     git commit -m "first commit"
     git branch -M main
     git remote add origin https://github.com/【ユーザー名】/yunoca-site.git
     git push -u origin main
     ```
3. リポジトリの「Settings」タブを開く
4. 左メニューの「Pages」を選択する
5. 「Build and deployment」の「Source」で「Deploy from a branch」を選択
6. 「Branch」を `main`、フォルダを `/ (root)` に設定して「Save」
7. 数分待つと、下記のようなURLが発行されます
   ```
   https://【ユーザー名】.github.io/yunoca-site/
   ```
8. このURLをそのまま親御さんに共有すれば、完成イメージを確認してもらえます。

## 3. 今後、本公開に進む場合の差し替えポイント

コード内にも `▼差し替え用` というコメントを入れているので、
検索（Ctrl+F / Cmd+F）すると差し替え箇所がすぐに見つかります。

- `assets/images/` 内の仮画像（SVG）→ 実際の店内・メニュー写真に差し替え
- LINE予約ボタンのリンク（`href="#line"` や `https://line.me/R/ti/p/@example`）→ 正式なLINE公式アカウントURLに変更
- 料金表の金額（すべて仮の金額です）→ 正式な料金に変更
- アクセスセクションの住所・営業時間 → 正式な情報に変更
- アクセスセクションのGoogleマップ → 埋め込みコードに差し替え（コード内にコメントで手順を記載）
- 独自ドメインを取得する場合は、GitHub Pagesの「Settings > Pages > Custom domain」から設定できます

## 4. 使用しているフォントについて

Google Fonts（無料・商用利用可）を使用しています。
- 見出し：Shippori Mincho（しっぽり明朝）
- 本文：Zen Kaku Gothic New

インターネット接続がある環境であれば、GitHub Pages公開後も自動的に読み込まれます。
