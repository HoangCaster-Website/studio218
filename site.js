function fitMobileLayout() {
  const scale = Math.min(1, document.documentElement.clientWidth / 420);
  document.documentElement.style.setProperty("--mobile-scale", scale);
}

fitMobileLayout();
window.addEventListener("resize", fitMobileLayout);

const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }
});

document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
