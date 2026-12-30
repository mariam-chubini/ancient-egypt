import { EGYPT_EVENTS } from "./data.js";
import { initTimeline } from "./timeline.js";
import { initMap } from "./map.js";
import { initGallery } from "./gallery.js";
import { initChart } from "./chart.js";

document.addEventListener("DOMContentLoaded", () => {
  initTimeline();
  initMap();
  initGallery();
  initChart();

  const statusEl = document.getElementById("sync-status");

  document.addEventListener("egypt:eventSelected", (e) => {
    const ev = EGYPT_EVENTS.find((item) => item.id === e.detail.eventId);
    if (ev && statusEl) {
      statusEl.innerHTML = `აქტიური ნარატივი: <strong>${ev.title} (${ev.site})</strong> — წყარო: ${e.detail.source}`;
    }
  });

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach((section) => {
      gsap.from(section, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true
        }
      });
    });
  }
});
