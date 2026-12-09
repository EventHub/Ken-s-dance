# Ken's Dance School 公式サイト（デモ）

札幌・大通の社交ダンススクール「Ken's Dance School」の公式サイトのデモです。
HTML / CSS / JavaScript のみ（ビルド不要）で、GitHub Pages にそのまま公開できます。

> デモ公開中は **検索エンジンに載らない設定**（各HTMLの `noindex` と `robots.txt`）です。
> 本公開のときは、各HTMLの `<meta name="robots" ...>` の行と `robots.txt` を削除してください。

## フォルダ構成

```
Ken_s_dance/
├── index.html                  トップページ
├── lesson.html / price.html / staff.html / gallery.html
│   news.html / access.html / contact.html / colors.html   下層ページ
├── robots.txt                  検索除外（デモ用）
├── _backup_20261209/           編集前のバックアップ（公開対象外・.gitignore済み）
└── assets/
    ├── css/    base（色・フォント）/ layout / components / pages
    ├── js/
    │   ├── site-data.js        ★ 内容データはここだけ編集（JS定数）
    │   ├── components.js       ヘッダー・フッター・固定ボタンを生成
    │   ├── render.js           site-data.js をHTMLに描画
    │   └── main.js             メニュー開閉・動き
    ├── data/                   旧データ（現在は未使用。確認後に削除予定）
    └── img/    logo / hero / lesson / colors / gallery / staff / schedule（時間割の元画像）
```

## 内容を更新する（すべて `assets/js/site-data.js`）

| やりたいこと | 編集する場所 |
|---|---|
| 住所・電話・LINE・定休日・SNS | `site` |
| 3つの強み | `strengths` |
| レッスンの内容・料金・予約の要否 | `lessons`（グループ分けは `lessonGroups`） |
| 入会金・設備 | `fees` |
| 料金の注意書き（税込・税別など） | `pricing` |
| サークル時間割 | `schedule`（判読が難しかった箇所は `tbc: true`＝「要確認」表示） |
| ボディーカラーリング【〜colors〜】 | `colors`（`sections` に項目を足すと本文に表示、`url` でボタン表示） |
| お知らせ | `news`（新しいものを上に） |
| スタッフ | `staff` |

`index.html` をダブルクリックで開けば、そのまま確認できます（サーバー不要）。

### 問い合わせ方法を Googleフォームに切り替える

`site-data.js` の `site` を次のように変更します。HTMLの修正は不要です。

```js
contactMode: "google-form",
googleFormUrl: "https://forms.gle/xxxxxxxx",
```

### 写真を入れる

点線のグレー枠（`<div class="ph" ...>`）が写真の置き場所で、枠の中に必要な写真の内容とサイズが書いてあります。
トップのヒーロー3枚は `assets/img/hero/hero1〜3.jpg`（`index.html` の `.hero__slide`）です。
写真を `assets/img/` の該当フォルダに入れ、枠を次のように置き換えてください。

```html
<img class="photo" src="assets/img/hero/hero1.jpg" alt="ペアで踊る様子" width="2000" height="1200">
```

目安は、1枚300KB前後（幅2000px程度のJPEG）です。
レッスンの写真は `site-data.js` の `lessons` に `photo`（パス）と `photoAlt`（説明文）を書くと、灰色枠が写真に変わります。
ボディーカラーリングの写真は `colors.photo` です。
「レッスン案内」など見出しの背景写真は、`.page-hero__bg` の style（`background-image`）で差し替えます（レッスン案内は `assets/img/hero/lesson-hero.jpg`）。

## GitHub Pages で公開する

1. GitHubでリポジトリ（`Ken_s_dance`）を作成し、このフォルダの中身をアップロードします（`_backup_*` は除外されます）。
2. **Settings → Pages** で、Branch を `main`、フォルダを `/ (root)` にして保存します。
3. 数分後に `https://ユーザー名.github.io/Ken_s_dance/` で公開されます。

※ 無料プランでは、公開リポジトリの場合URLを知っていれば誰でも閲覧できます。

## 確認中の項目（要確認）

- 料金の税込・税別の表記
- 貸しロッカー・レンタルシューズの料金
- ビギナープラン（プライベートレッスン）の内容・料金
- 時間割の「要確認」マークの3か所（火曜 ラテン／肋骨、水曜 Ken'sステップの時間、土曜 踊ろう会）
- 「踊ろう会（7名限定）」と「ダンスタイム（6名限定）」が同じ内容か
- 受付時間 11:00〜20:00、SNSのURL、英字表記（Kentaro Takahashi）、駅からの道順
- お知らせはダミー記事
- 写真がまだ灰色枠のところ：スタッフ（高橋さん）、プライベート／ウォームUP／フリーダンス／ダンスタイムの各レッスン、ギャラリー（パーティー・イベント・笑顔・スタッフ）、アクセス（ビル外観）

## フォントについて

キャッチコピーを含め、手書き風・装飾フォントは使っていません。日本語は Noto Sans JP（ゴシック）と Shippori Mincho（見出しの明朝）、英字ラベルのみ Cormorant Garamond（標準的なセリフ体）です。`assets/css/base.css` の `--f-*` で一括変更できます。
