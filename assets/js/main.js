/* ============================================================
   YUNOCA - main.js
   このファイルには以下の挙動を実装しています。
   1. スクロールでヘッダーの背景を切り替える
   2. モバイル用ドロワーナビの開閉
   3. スクロールでふわっと要素をフェードインさせる（.reveal要素）
   4. スマホ下部固定のLINE予約ボタンの表示/非表示
   5. ヒーロー背景画像の控えめなパララックス
   6. お客様の声スライダー（自動再生・矢印・ドット・スワイプ対応）
   7. FAQのアコーディオン開閉

   ▼機能を追加・変更したい場合は、各セクションのコメントを参考にしてください。
============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* ----------------------------------------------------------
     1. ヘッダーのスクロール状態
     一定量スクロールしたら .scrolled クラスを付与し、
     背景を透明→白（半透明）に切り替える
  ---------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const SCROLL_THRESHOLD = 40;

  function updateHeaderState() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ----------------------------------------------------------
     2. モバイルナビの開閉
  ---------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navMobile = document.getElementById("navMobile");

  navToggle.addEventListener("click", function () {
    const isOpen = navMobile.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // モバイルナビ内のリンクをクリックしたら自動で閉じる
  navMobile.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMobile.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ----------------------------------------------------------
     3. スクロールでふわっとフェードイン（.reveal要素）
     画面内に入ったら .is-visible を付与するだけのシンプルな実装。
     prefers-reduced-motion の場合はCSS側で即時表示に切り替わります。
  ---------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // 一度表示したら監視を終了
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    revealTargets.forEach(function (target) {
      revealObserver.observe(target);
    });
  } else {
    // IntersectionObserver未対応ブラウザ向けフォールバック：即時表示
    revealTargets.forEach(function (target) {
      target.classList.add("is-visible");
    });
  }

  /* ----------------------------------------------------------
     4. スマホ下部固定のLINE予約ボタン
     ファーストビューを過ぎたら表示する
  ---------------------------------------------------------- */
  const stickyCta = document.getElementById("stickyCta");
  const heroSection = document.getElementById("hero");

  if (stickyCta && heroSection && "IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          // ヒーローセクションが画面から出たら固定ボタンを表示
          if (!entry.isIntersecting) {
            stickyCta.classList.add("visible");
          } else {
            stickyCta.classList.remove("visible");
          }
        });
      },
      { threshold: 0 }
    );
    heroObserver.observe(heroSection);
  }

  /* ----------------------------------------------------------
     5. ヒーロー背景のさりげないパララックス
     スクロール量に応じて背景画像をゆっくり動かす（動きは控えめ）。
     prefers-reduced-motion の場合は動かさない。
  ---------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const parallaxImg = document.querySelector("[data-parallax]");

  if (parallaxImg && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            const offset = window.scrollY * 0.12; // 動きの強さ（控えめ）
            parallaxImg.style.transform = "translateY(" + offset + "px) scale(1.05)";
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ----------------------------------------------------------
     6. お客様の声スライダー
     矢印クリック・ドットクリックで1枚ずつ切り替え。
     一定時間ごとに自動で次のスライドへ進む（ホバー中は停止）。
  ---------------------------------------------------------- */
  const voiceTrack = document.getElementById("voiceTrack");

  if (voiceTrack) {
    const slides = Array.from(voiceTrack.children);
    const dotsWrap = document.getElementById("voiceDots");
    const prevBtn = document.getElementById("voicePrev");
    const nextBtn = document.getElementById("voiceNext");
    let current = 0;
    let autoplayTimer = null;

    // ドットを動的に生成
    slides.forEach(function (_, i) {
      const dot = document.createElement("button");
      dot.className = "voice-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", (i + 1) + "件目の声を表示");
      dot.addEventListener("click", function () {
        goTo(i);
      });
      dotsWrap.appendChild(dot);
    });

    function update() {
      voiceTrack.style.transform = "translateX(-" + current * 100 + "%)";
      Array.from(dotsWrap.children).forEach(function (dot, i) {
        dot.classList.toggle("active", i === current);
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      update();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    prevBtn.addEventListener("click", function () { prev(); resetAutoplay(); });
    nextBtn.addEventListener("click", function () { next(); resetAutoplay(); });

    function startAutoplay() {
      if (prefersReducedMotion) return; // 動きを抑えたい方には自動再生しない
      autoplayTimer = setInterval(next, 6000);
    }
    function stopAutoplay() {
      if (autoplayTimer) clearInterval(autoplayTimer);
    }
    function resetAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    const sliderWrap = document.querySelector(".voice-slider");
    sliderWrap.addEventListener("mouseenter", stopAutoplay);
    sliderWrap.addEventListener("mouseleave", startAutoplay);

    // スマホでのスワイプ操作にも対応
    let touchStartX = 0;
    voiceTrack.addEventListener("touchstart", function (e) {
      touchStartX = e.touches[0].clientX;
      stopAutoplay();
    }, { passive: true });
    voiceTrack.addEventListener("touchend", function (e) {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (diff > 40) prev();
      if (diff < -40) next();
      startAutoplay();
    }, { passive: true });

    update();
    startAutoplay();
  }

  /* ----------------------------------------------------------
     7. FAQアコーディオン
     クリックした質問だけ開閉する（複数同時オープン可）。
  ---------------------------------------------------------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");

      if (isOpen) {
        item.classList.remove("open");
        question.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("open");
        question.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
});
