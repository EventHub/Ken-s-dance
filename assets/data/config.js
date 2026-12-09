/* ==========================================================
   config.js — スクールの基本情報・サイト設定（ここを書き換えれば全ページに反映）
   ========================================================== */

window.SITE = {
  name: "Ken's Dance School",
  nameKana: "ケンズダンススクール",

  zip: "〒060-0062",
  address: "北海道札幌市中央区南2条西4丁目 乙井ビル4F",
  access: "札幌市営地下鉄 大通駅 徒歩1〜3分圏内",
  tel: "011-596-0491",
  fax: "011-596-0492",
  hours: "11:00〜20:00", // 要確認：既存サイトの「受付時間目安」
  closed: "日曜日",

  // LINE（問い合わせの主な窓口）
  line: "https://lin.ee/D2iLQFJ",

  // SNS・外部リンク（URLは後日いただき次第ここに入力。空欄のものは表示されません）
  sns: {
    facebook: "",
    ameba: "",
    photoGallery: ""
  },

  /* 問い合わせ方式の切り替え
     "line-tel"    : LINE と 電話（現在）
     "google-form" : Googleフォーム を主ボタンにし、LINE・電話も併記
     google-form にする場合は、下の googleFormUrl にフォームのURLを入れてください。 */
  contactMode: "line-tel",
  googleFormUrl: "",

  // 地図（住所から埋め込み地図を作ります）
  mapQuery: "北海道札幌市中央区南2条西4丁目 乙井ビル"
};

/* 全ページ共通のナビゲーション */
window.NAV = [
  { href: "lesson.html",   ja: "レッスン",     en: "Lesson" },
  { href: "price.html",    ja: "料金・時間割", en: "Price" },
  { href: "staff.html",    ja: "スタッフ",     en: "Staff" },
  { href: "gallery.html",  ja: "ギャラリー",   en: "Gallery" },
  { href: "news.html",     ja: "お知らせ",     en: "News" },
  { href: "access.html",   ja: "アクセス",     en: "Access" }
];
