// Section reveal on scroll. Does nothing without IntersectionObserver or with reduced motion.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  var sections = document.querySelectorAll("main > section:not(.hero)");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  sections.forEach(function (section) {
    section.classList.add("reveal");
    observer.observe(section);
  });
})();
