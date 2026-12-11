/* Kaydırma deneyimi. Sabitleme CSS `position: sticky` ile yapılır; GSAP ScrollTrigger yalnızca
   ilerlemeyi kaydırmaya bağlar (scrub). JS yoksa ya da "hareketi azalt" açıksa sayfa durağan ve tam okunur. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* Üstteki ilerleme çizgisi */
  const bar = $("#scrollBar");
  let ticking = false, max = 0;
  const measure = () => { max = root.scrollHeight - innerHeight; request(); };
  const paint = () => {
    ticking = false;
    if (bar) bar.style.setProperty("--p", max > 0 ? Math.min(scrollY / max, 1).toFixed(4) : "0");
  };
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", measure);
  addEventListener("load", measure);
  measure();

  /* Nav, açılış bölümünün üstündeyken saydam */
  const hero = $(".hero");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => root.classList.toggle("at-top", e.isIntersecting),
      { rootMargin: "0px 0px -94% 0px" }).observe(hero);
  } else {
    root.classList.remove("at-top");
  }

  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!root.classList.contains("motion") || !gsap || !ScrollTrigger) {
    root.classList.remove("motion");
    root.classList.add("ready");
    const details = $(".cv");
    if (details) details.addEventListener("toggle", measure);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  /* Bütün papatyalar viewBox merkezinde (0,0) çizilir; SVG dönüşümleri de o noktadan yapılır.
     Köken, animasyonlardan önce bir kez sabitlenir. */
  gsap.set(".flower .bloom, .flower .pf, .flower .pb, .flower .core, .flower .lit", { svgOrigin: "0 0" });

  /* 1. Açılış: tomurcuktan papatyaya. Sahne sabitken kaydırma ilerlemesi çiçeği açar. */
  const mm = gsap.matchMedia();
  mm.add("(min-height: 521px)", () => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom bottom", scrub: 0.6 }
    });
    tl.fromTo(".hero .bloom", { rotation: -80, scale: 0.66 }, { rotation: 0, scale: 1, duration: 1 }, 0)
      .fromTo(".hero .pf", { scale: 0.4 }, { scale: 1, duration: 0.5, ease: "power2.out", stagger: 0.024 }, 0)
      .fromTo(".hero .pb", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.024 }, 0.12)
      .fromTo(".hero .core", { scale: 0.84 }, { scale: 1, duration: 0.7 }, 0)
      .to(".scroll-hint", { opacity: 0, duration: 0.14 }, 0.02);
  });
  /* Sayfa açılışı: tek seferlik, sıralı giriş */
  gsap.from(".hero-copy > *", { y: 26, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, delay: 0.1, clearProps: "transform,opacity" });
  gsap.from(".hero-flower", { scale: 0.86, duration: 1.2, ease: "power3.out", clearProps: "transform" });

  /* 2. Hakkımda: fotoğraf paralaksı ve kelime kelime belirginleşen metin */
  gsap.fromTo(".photo img", { yPercent: -6, scale: 1.1 }, {
    yPercent: 6, scale: 1, ease: "none",
    scrollTrigger: { trigger: ".photo", start: "top bottom", end: "bottom top", scrub: true }
  });
  const big = $(".about .big");
  if (big) {
    const words = big.textContent.trim().split(/\s+/);
    big.textContent = "";
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.textContent = w;
      big.append(span, i < words.length - 1 ? " " : "");
    });
    gsap.fromTo(big.children, { opacity: 0.16 }, {
      opacity: 1, ease: "none", stagger: 0.08,
      scrollTrigger: { trigger: big, start: "top 80%", end: "bottom 48%", scrub: 0.4 }
    });
  }

  /* 3. Çalışma alanları: aktif başlık parlar, papatyanın yaprakları kaydırdıkça dolar */
  const chapters = $$(".chapter");
  chapters.forEach((el, i) => ScrollTrigger.create({
    trigger: el,
    start: i === 0 ? "top 92%" : "top 60%",
    end: i === chapters.length - 1 ? "bottom 18%" : "bottom 60%",
    toggleClass: "is-active"
  }));
  if ($(".chapters")) {
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: ".chapters", start: "top 62%", end: "bottom 92%", scrub: 0.5 }
    })
      .fromTo(".areas .lit", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.11, ease: "power1.out", stagger: 0.058 }, 0.02)
      .fromTo(".areas .bloom", { rotation: -30 }, { rotation: 120, duration: 1 }, 0)
      .fromTo(".areas .core", { opacity: 0.4 }, { opacity: 1, duration: 0.25 }, 0);
  }

  /* 4. Eğitim ve deneyim: çizgi kaydırdıkça uzar, ucu geçtiği durağı yakar */
  const path = $(".path");
  if (path) {
    gsap.fromTo(".path-line i", { scaleY: 0 }, {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: path, start: "top 64%", end: "bottom 64%", scrub: true }
    });
    $$(".stop, .group-label", path).forEach(el => ScrollTrigger.create({
      trigger: el, start: "top 64%",
      onEnter: () => el.classList.add("is-on"),
      onLeaveBack: () => el.classList.remove("is-on")
    }));
  }
  gsap.set(".chips li", { opacity: 0, y: 12, scale: 0.94 });
  ScrollTrigger.batch(".chips li", {
    start: "top 90%",
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)", stagger: 0.06, overwrite: true }),
    onLeaveBack: batch => gsap.to(batch, { opacity: 0, y: 12, scale: 0.94, duration: 0.3, overwrite: true })
  });

  /* 5. İletişim: arka plan paralaksı */
  gsap.fromTo(".contact-bg", { yPercent: -7 }, {
    yPercent: 7, ease: "none",
    scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true }
  });

  /* Bölüm başlıkları ve kartlar: yumuşak, toplu giriş */
  gsap.set("[data-reveal]", { opacity: 0, y: 26 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 86%",
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, overwrite: true })
  });

  /* Özgeçmiş açılıp kapanınca konumları yeniden hesapla */
  const cv = $(".cv");
  if (cv) cv.addEventListener("toggle", () => { ScrollTrigger.refresh(); measure(); });
  addEventListener("load", () => ScrollTrigger.refresh());

  root.classList.add("ready");
})();
