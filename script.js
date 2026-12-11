(() => {
  const root = document.documentElement;
  const bar = document.getElementById("scrollBar");
  const hero = document.querySelector(".hero");
  let ticking = false;

  function frame() {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    if (hero && root.classList.contains("motion")) {
      const hp = Math.min(Math.max(scrollY / hero.offsetHeight, 0), 1);
      hero.style.setProperty("--hp", hp.toFixed(4));
    }
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  frame();

  const items = document.querySelectorAll("[data-reveal]");
  if (!root.classList.contains("motion") || !("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("in"));
    return;
  }
  // stagger siblings inside the same grid
  document.querySelectorAll(".grid").forEach(g =>
    g.querySelectorAll(":scope > [data-reveal]").forEach((el, i) => el.style.setProperty("--d", (i * 0.08) + "s")));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
  items.forEach(el => io.observe(el));
})();
