/* ==========================================================
   components.js — 全ページ共通のヘッダー・フッター・固定CTAバーを生成し、
   config.js の情報（住所・電話など）をページ内に反映します。
   ナビの項目を変えたいときは assets/data/config.js の NAV を編集してください。
   ========================================================== */
(function () {
  "use strict";

  var DATA = window.SITE_DATA || {};
  var S = DATA.site || {};
  var NAV = DATA.nav || [];

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function telHref() {
    return "tel:" + String(S.tel || "").replace(/[^0-9+]/g, "");
  }

  function currentPage() {
    var path = location.pathname.split("/").pop();
    return path || "index.html";
  }

  /* ---------- 問い合わせボタン（config.js の contactMode で切り替え） ---------- */
  function btn(cls, href, label, external) {
    var ext = external ? ' target="_blank" rel="noopener"' : "";
    return '<a class="btn ' + cls + '" href="' + esc(href) + '"' + ext + ">" + esc(label) + "</a>";
  }

  function contactButtons(short) {
    var lineLabel = short ? "LINEで相談" : "LINEで無料体験・見学を相談";
    var telLabel = short ? "電話する" : "電話：" + S.tel;
    var formUrl = S.googleFormUrl;

    if (S.contactMode === "google-form" && formUrl) {
      var formLabel = short ? "フォームで相談" : "フォームで無料体験・見学を相談";
      return (
        btn("", formUrl, formLabel, true) +
        btn("btn--ghost", S.line, short ? "LINE" : "LINEで相談", true) +
        (short ? "" : btn("btn--ghost", telHref(), telLabel, false))
      );
    }
    return btn("", S.line, lineLabel, true) + btn("btn--ghost", telHref(), telLabel, false);
  }

  /* ---------- ヘッダー ---------- */
  function buildHeader() {
    var page = currentPage();
    var items = NAV.map(function (n) {
      var cur = n.href === page ? ' aria-current="page"' : "";
      return '<li><a href="' + esc(n.href) + '"' + cur + ">" + esc(n.ja) + "<small>" + esc(n.en) + "</small></a></li>";
    }).join("");

    var drawerItems = NAV.map(function (n) {
      return '<li><a href="' + esc(n.href) + '"><span>' + esc(n.ja) + "</span><small>" + esc(n.en) + "</small></a></li>";
    }).join("");

    return (
      '<header class="site-header">' +
      '<div class="site-header__inner">' +
      '<a class="site-logo" href="index.html" aria-label="' + esc(S.name) + ' トップページへ">' +
      '<img src="assets/img/logo/logo-trim.png" alt="' + esc(S.name) + '" width="177" height="195">' +
      '<span class="site-logo__text">' + esc(S.name) + "</span></a>" +
      '<nav class="global-nav" aria-label="メインメニュー"><ul class="global-nav__list">' + items + "</ul>" +
      '<a class="btn btn--sm btn--noarrow" href="contact.html">無料体験・見学</a></nav>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="drawer" aria-label="メニューを開く">' +
      "<span></span><span></span><span></span></button>" +
      "</div></header>" +
      '<div class="drawer" id="drawer"><ul class="drawer__list">' + drawerItems + "</ul>" +
      '<div class="drawer__cta">' + contactButtons(false) + "</div></div>"
    );
  }

  /* ---------- フッター ---------- */
  function buildFooter() {
    var sns = [];
    if (S.line) sns.push('<a href="' + esc(S.line) + '" target="_blank" rel="noopener">公式LINE</a>');
    if (S.sns && S.sns.facebook) sns.push('<a href="' + esc(S.sns.facebook) + '" target="_blank" rel="noopener">Facebook</a>');
    if (S.sns && S.sns.ameba) sns.push('<a href="' + esc(S.sns.ameba) + '" target="_blank" rel="noopener">Ameba Ownd</a>');
    if (S.sns && S.sns.photoGallery) sns.push('<a href="' + esc(S.sns.photoGallery) + '" target="_blank" rel="noopener">フォトギャラリー</a>');

    var nav = ['<a href="index.html">トップ</a>']
      .concat(
        NAV.map(function (n) {
          return '<a href="' + esc(n.href) + '">' + esc(n.ja) + "</a>";
        })
      )
      .concat(['<a href="contact.html">無料体験・見学・お問い合わせ</a>'])
      .join("");

    return (
      '<footer class="site-footer"><div class="container">' +
      '<div class="site-footer__grid"><div>' +
      '<p class="site-footer__brand">' + esc(S.name) + "<small>" + esc(S.nameKana) + "</small></p>" +
      '<address class="site-footer__info" style="font-style:normal">' +
      esc(S.zip) + " " + esc(S.address) + "<br>" +
      esc(S.access) + "<br>" +
      'TEL <a href="' + telHref() + '">' + esc(S.tel) + "</a> ／ FAX " + esc(S.fax) + "<br>" +
      "受付 " + esc(S.hours) + "（定休日：" + esc(S.closed) + "）" +
      "</address>" +
      '<div class="site-footer__sns">' + sns.join("") + "</div></div>" +
      '<nav class="site-footer__nav" aria-label="フッターメニュー">' + nav + "</nav></div>" +
      '<p class="site-footer__copy">&copy; ' + new Date().getFullYear() + " " + esc(S.name) + ". All rights reserved.</p>" +
      "</div></footer>"
    );
  }

  /* ---------- スマホ固定CTAバー ---------- */
  function buildFixedCta() {
    return contactButtons(true).replace(/btn--ghost/g, "btn--ghost btn--noarrow").replace(/class="btn /, 'class="btn btn--noarrow ');
  }

  /* ---------- 差し込み ---------- */
  function mount(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function bindSiteData() {
    // <span data-site="address"></span> のように書くと config.js の値が入ります
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");
      if (S[key] != null) el.textContent = S[key];
    });
    document.querySelectorAll("[data-tel-link]").forEach(function (el) {
      el.setAttribute("href", telHref());
    });
    document.querySelectorAll("[data-line-link]").forEach(function (el) {
      el.setAttribute("href", S.line);
    });
    // 外部リンク（config.js の sns に入力があるときだけ表示）
    document.querySelectorAll("[data-sns-link]").forEach(function (el) {
      var u = S.sns && S.sns[el.getAttribute("data-sns-link")];
      if (u) {
        el.setAttribute("href", u);
        el.hidden = false;
      }
    });
    document.querySelectorAll("[data-contact-cta]").forEach(function (el) {
      el.innerHTML = contactButtons(false);
    });
    document.querySelectorAll("[data-map]").forEach(function (el) {
      var q = encodeURIComponent(S.mapQuery || S.address || "");
      el.innerHTML =
        '<iframe class="map-frame" title="' + esc(S.name) + 'の地図" loading="lazy" ' +
        'referrerpolicy="no-referrer-when-downgrade" ' +
        'src="https://www.google.com/maps?q=' + q + '&amp;output=embed&amp;hl=ja"></iframe>';
    });
  }

  function init() {
    mount("site-header", buildHeader());
    mount("site-footer", buildFooter());
    var fixed = document.getElementById("fixed-cta");
    if (fixed) {
      fixed.className = "fixed-cta";
      fixed.innerHTML = buildFixedCta();
    }
    bindSiteData();

    // ロゴ画像が見つからないときは文字ロゴに切り替え
    var logo = document.querySelector(".site-logo img");
    if (logo) {
      logo.addEventListener("error", function () {
        logo.style.display = "none";
        var t = document.querySelector(".site-logo__text");
        if (t) t.style.display = "block";
      });
    }

    document.dispatchEvent(new CustomEvent("components:ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
