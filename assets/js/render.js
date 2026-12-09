/* ==========================================================
   render.js — site-data.js のデータをHTMLに描画します。
   使い方：描画したい場所に data-render="..." を付けた要素を置くだけです。
     strengths       3つの強み
     lessons         レッスン一覧（トップ用カード、目的別）
     lesson-rows     レッスン詳細（レッスンページ用）
     circle-menus    サークルのクラス一覧
     pricing         料金表（入会金・設備つき）
     schedule        サークル時間割
     news            お知らせ（data-limit="3" で件数指定）
     colors          ボディーカラーリングのページ本文
     colors-teaser   ボディーカラーリングの案内枠（トップ用）
   ========================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA || {};

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function toArray(v) {
    return Array.isArray(v) ? v : v ? [v] : [];
  }

  function notice(text) {
    return '<p class="notice">' + esc(text) + "</p>";
  }

  function badge(text) {
    var open = text === "予約不要";
    return '<span class="badge' + (open ? " badge--open" : "") + '">' + esc(text) + "</span>";
  }

  function priceLines(price) {
    return toArray(price).map(esc).join("<br>");
  }

  function lessonsInGroup(id, onlyTop) {
    return (D.lessons || []).filter(function (l) {
      return l.group === id && (!onlyTop || l.showOnTop !== false);
    });
  }

  /* ---------- 3つの強み ---------- */
  function renderStrengths(el) {
    el.innerHTML = (D.strengths || [])
      .map(function (s) {
        return '<div class="feature"><h3 class="feature__title">' + esc(s.title) + '</h3><p class="feature__text">' + esc(s.text) + "</p></div>";
      })
      .join("");
  }

  /* ---------- レッスン一覧（トップ用カード） ---------- */
  function lessonCard(l) {
    return (
      '<article class="card reveal"><div class="card__body">' +
      '<span class="card__tag">' + esc(l.en) + "</span>" +
      '<h4 class="card__title">' + esc(l.name) + "</h4>" +
      '<p class="card__text">' + esc(l.short || l.summary) + "</p>" +
      '<dl class="meta">' +
      '<div><dt>時間</dt><dd>' + esc(l.duration) + "</dd></div>" +
      '<div><dt>料金</dt><dd>' + priceLines(l.price) + "</dd></div></dl>" +
      '<p class="card__badges">' + badge(l.reservation) + "</p>" +
      "</div></article>"
    );
  }

  function renderLessons(el) {
    el.innerHTML = (D.lessonGroups || [])
      .map(function (g) {
        var items = lessonsInGroup(g.id, true);
        if (!items.length) return "";
        return (
          '<div class="lesson-group"><div class="lesson-group__head reveal">' +
          '<h3 class="lesson-group__title">' + esc(g.title) + "</h3>" +
          (g.lead ? '<p class="lesson-group__lead">' + esc(g.lead) + "</p>" : "") +
          '</div><div class="lesson-grid">' + items.map(lessonCard).join("") + "</div></div>"
        );
      })
      .join("");
  }

  /* ---------- レッスン詳細（レッスンページ用） ---------- */
  function lessonRow(l) {
    var notes = toArray(l.notes)
      .map(function (n) {
        return '<p class="lesson-row__note">※ ' + esc(n) + "</p>";
      })
      .join("");
    return (
      '<article class="lesson-row reveal"><div class="lesson-row__media">' +
      (l.photo
        ? '<img class="photo" style="--ratio:4/3;object-position:' + esc(l.photoPos || "50% 50%") + '" src="' + esc(l.photo) +
          '" alt="' + esc(l.photoAlt || l.name) + '" loading="lazy">'
        : '<div class="ph" style="--ratio:4/3" data-label="' + esc(l.photoLabel || "").replace(/&amp;#10;/g, "&#10;") + '"></div>') +
      "</div><div>" +
      '<p class="lesson-row__en">' + esc(l.en) + "</p>" +
      '<h3 class="lesson-row__title">' + esc(l.name) + "</h3>" +
      '<p class="lesson-row__text">' + esc(l.summary) + "</p>" +
      '<dl class="meta meta--row">' +
      '<div><dt>時間</dt><dd>' + esc(l.duration) + "</dd></div>" +
      '<div><dt>料金</dt><dd>' + priceLines(l.price) + "</dd></div>" +
      '<div><dt>予約</dt><dd>' + badge(l.reservation) + "</dd></div></dl>" +
      notes + "</div></article>"
    );
  }

  function renderLessonRows(el) {
    el.innerHTML = (D.lessonGroups || [])
      .map(function (g) {
        var items = lessonsInGroup(g.id, false);
        if (!items.length) return "";
        return (
          '<div class="lesson-block"><div class="sec-head reveal"><span class="sec-head__en">' + esc(g.en) + "</span>" +
          '<h2 class="sec-head__title">' + esc(g.title) + "</h2></div>" +
          '<div class="lesson-rows">' + items.map(lessonRow).join("") + "</div></div>"
        );
      })
      .join("");
  }

  /* ---------- サークルのクラス一覧 ---------- */
  function renderCircleMenus(el) {
    el.innerHTML =
      '<ul class="menu-list">' +
      (D.circleMenus || [])
        .map(function (m) {
          return "<li>" + esc(m) + "</li>";
        })
        .join("") +
      "</ul>";
  }

  /* ---------- 料金表 ---------- */
  function priceRow(label, note, price) {
    return (
      '<div class="price-row"><span class="price-row__label">' + esc(label) +
      (note ? '<span class="price-row__note">' + esc(note) + "</span>" : "") +
      "</span>" + price + "</div>"
    );
  }

  function renderPricing(el) {
    var boxes = (D.lessonGroups || [])
      .map(function (g) {
        var rows = lessonsInGroup(g.id, false)
          .map(function (l) {
            var memo = l.duration + "／" + l.reservation;
            return priceRow(l.name, memo, '<span class="price-row__price">' + priceLines(l.price) + "</span>");
          })
          .join("");
        return '<div class="price-box"><h3 class="price-box__title">' + esc(g.title) + "</h3>" + rows + "</div>";
      })
      .join("");

    var fees = D.fees;
    if (fees) {
      var feeRows = fees.items
        .map(function (i) {
          var isMoney = /[0-9]/.test(i.price);
          return priceRow(
            i.label,
            i.note,
            '<span class="' + (isMoney ? "price-row__price" : "price-row__ask") + '">' + esc(i.price) + "</span>"
          );
        })
        .join("");
      boxes += '<div class="price-box"><h3 class="price-box__title">' + esc(fees.title) + "</h3>" + feeRows + "</div>";
    }

    var P = D.pricing || {};
    var memo = [P.taxNote, P.note].filter(Boolean).join(" ");
    el.innerHTML = '<div class="price-grid">' + boxes + "</div>" + (memo ? notice(memo) : "");
  }

  /* ---------- サークル時間割 ---------- */
  function renderSchedule(el) {
    var T = D.schedule;
    if (!T) return;
    var days = T.days
      .map(function (d) {
        var body;
        if (d.closed) {
          body = '<p class="tt-closed">定休日</p>';
        } else if (!d.slots.length) {
          body = '<p class="tt-closed">—</p>';
        } else {
          body = d.slots
            .map(function (s) {
              return (
                '<div class="tt-slot"><span class="tt-slot__time">' + esc(s.time) +
                (s.tbc ? '<span class="tt-slot__tbc">要確認</span>' : "") + "</span>" +
                '<span class="tt-slot__name">' + esc(s.name) + "</span>" +
                (s.teacher ? '<span class="tt-slot__who">' + esc(s.teacher) + "</span>" : "") +
                (s.note ? '<span class="tt-slot__note">' + esc(s.note) + "</span>" : "") +
                "</div>"
              );
            })
            .join("");
        }
        return (
          '<div class="tt-day' + (d.closed ? " tt-day--closed" : "") + '"><div class="tt-day__head">' +
          esc(d.day) + '</div><div class="tt-day__list">' + body + "</div></div>"
        );
      })
      .join("");

    var notes = (T.notes || [])
      .map(function (n) {
        return "<li>" + esc(n) + "</li>";
      })
      .join("");

    el.innerHTML =
      '<div class="timetable">' + days + "</div>" +
      (notes ? '<ul class="tt-notes">' + notes + "</ul>" : "") +
      (T.note ? notice(T.note) : "");
  }

  /* ---------- ボディーカラーリング ---------- */
  function renderColorsTeaser(el) {
    var C = D.colors;
    if (!C || !C.enabled) {
      el.hidden = true;
      return;
    }
    el.innerHTML =
      '<a class="colors-teaser" href="colors.html">' +
      '<span class="colors-teaser__tag">New' + (C.status ? "｜" + esc(C.status) : "") + "</span>" +
      '<span class="colors-teaser__name">' + esc(C.name) + "</span>" +
      '<span class="colors-teaser__text">' + esc(C.summary) + "</span></a>";
  }

  function renderColors(el) {
    var C = D.colors;
    if (!C || !C.enabled) {
      el.innerHTML = '<p class="prose">現在、ご案内はありません。</p>';
      return;
    }
    var secs = (C.sections || [])
      .map(function (s) {
        return '<section class="colors-sec"><h2 class="subhead">' + esc(s.title) + '</h2><p class="prose">' + esc(s.text) + "</p></section>";
      })
      .join("");
    el.innerHTML =
      '<div class="colors-box">' +
      (C.status ? '<p class="colors-box__status">' + esc(C.status) + "</p>" : "") +
      '<p class="colors-box__summary">' + esc(C.summary) + "</p>" +
      (C.photo
        ? '<img class="photo colors-box__photo" style="--ratio:1/1" src="' + esc(C.photo) + '" alt="' + esc(C.photoAlt || C.name) + '" loading="lazy">'
        : "") +
      (secs ||
        (C.photo ? "" : '<div class="ph" style="--ratio:3/2" data-label="【colors】メニューや料金、写真が決まり次第、ここに掲載します&#10;横長 3:2"></div>')) +
      (C.url ? '<p class="section-more"><a class="btn" href="' + esc(C.url) + '" target="_blank" rel="noopener">くわしく見る</a></p>' : "") +
      "</div>";
  }

  /* ---------- お知らせ ---------- */
  function renderNews(el) {
    var list = (D.news || []).slice();
    list.sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var limit = parseInt(el.getAttribute("data-limit"), 10);
    if (limit > 0) list = list.slice(0, limit);

    if (!list.length) {
      el.innerHTML = '<p class="card__text">現在、お知らせはありません。</p>';
      return;
    }

    var rows = list
      .map(function (n) {
        var inner =
          '<div class="news-item__meta"><span class="news-item__date">' + esc(n.date.replace(/-/g, ".")) + "</span>" +
          (n.category ? '<span class="news-item__cat">' + esc(n.category) + "</span>" : "") +
          '</div><p class="news-item__title">' + esc(n.title) + "</p>";
        return n.url
          ? '<li class="news-item"><a href="' + esc(n.url) + '">' + inner + "</a></li>"
          : '<li class="news-item"><div>' + inner + "</div></li>";
      })
      .join("");
    el.innerHTML = '<ul class="news-list">' + rows + "</ul>";
  }

  var RENDERERS = {
    strengths: renderStrengths,
    lessons: renderLessons,
    "lesson-rows": renderLessonRows,
    "circle-menus": renderCircleMenus,
    pricing: renderPricing,
    schedule: renderSchedule,
    news: renderNews,
    colors: renderColors,
    "colors-teaser": renderColorsTeaser
  };

  function run() {
    document.querySelectorAll("[data-render]").forEach(function (el) {
      var fn = RENDERERS[el.getAttribute("data-render")];
      if (fn) fn(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
