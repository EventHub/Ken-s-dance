/* ==========================================================
   main.js — スマホメニューの開閉、スクロール時のフェードイン、ヒーローのスライド
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- スマホメニュー ---------- */
  function setupMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var drawer = document.getElementById("drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      document.documentElement.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    }

    toggle.addEventListener("click", function () {
      setOpen(!document.documentElement.classList.contains("nav-open"));
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });

    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (e) {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- フェードイン ---------- */
  function setupReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (t) { t.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- ヒーローのスライド（ゆっくり切り替え） ---------- */
  function setupHeroSlides() {
    var slides = document.querySelectorAll(".hero__slide");
    if (slides.length < 2 || reduceMotion) return;
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove("is-active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-active");
    }, 6500);
  }

  function init() {
    setupMenu();
    setupReveal();
    setupHeroSlides();
  }

  // ヘッダー等は components.js が生成するため、その完了後に初期化する
  var started = false;
  function start() {
    if (started) return;
    started = true;
    init();
  }
  document.addEventListener("components:ready", start);
  if (document.readyState !== "loading") {
    // components.js が先に完了していた場合の保険
    setTimeout(start, 0);
  }
  window.addEventListener("load", start);
})();
