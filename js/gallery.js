import { EGYPT_EVENTS } from "./data.js";
import { emitEventSelected } from "./events.js";

export function initGallery() {
  const stage = document.getElementById("gallery-stage");
  const counter = document.getElementById("gallery-counter");
  const thumbs = document.getElementById("gallery-thumbs");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");

  let currentIndex = 0;

  thumbs.innerHTML = EGYPT_EVENTS.map(
    (ev, idx) => `
      <button class="thumb-btn" data-index="${idx}" title="${ev.title}">
        <img src="${ev.image}" alt="${ev.imageAlt}" loading="lazy"
             onerror="this.onerror=null; this.src='${ev.fallbackImage}';" />
      </button>
    `
  ).join("");

  function renderSlide(index) {
    currentIndex = (index + EGYPT_EVENTS.length) % EGYPT_EVENTS.length;
    const ev = EGYPT_EVENTS[currentIndex];

    stage.innerHTML = `
      <article class="gallery-slide">
        <div class="gallery-image-wrap">
          <img src="${ev.image}" alt="${ev.imageAlt}"
               onerror="this.onerror=null; this.src='${ev.fallbackImage}';" />
        </div>
        <div class="gallery-caption">
          <h3>${ev.title}</h3>
          <p>${ev.date} • ${ev.site} — ${ev.summary}</p>
        </div>
      </article>
    `;

    counter.textContent = `${currentIndex + 1} / ${EGYPT_EVENTS.length}`;
    thumbs.querySelectorAll(".thumb-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === currentIndex);
    });
  }

  prevBtn.addEventListener("click", () => {
    const nextIdx = (currentIndex - 1 + EGYPT_EVENTS.length) % EGYPT_EVENTS.length;
    emitEventSelected(EGYPT_EVENTS[nextIdx].id, "gallery");
  });

  nextBtn.addEventListener("click", () => {
    const nextIdx = (currentIndex + 1) % EGYPT_EVENTS.length;
    emitEventSelected(EGYPT_EVENTS[nextIdx].id, "gallery");
  });

  thumbs.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      emitEventSelected(EGYPT_EVENTS[idx].id, "gallery");
    });
  });

  document.addEventListener("egypt:eventSelected", (e) => {
    const idx = EGYPT_EVENTS.findIndex((item) => item.id === e.detail.eventId);
    if (idx !== -1) renderSlide(idx);
  });

  renderSlide(0);
}
