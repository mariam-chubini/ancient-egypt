import { EGYPT_EVENTS, ERA_LABELS } from "./data.js";
import { emitEventSelected } from "./events.js";

export function initTimeline() {
  const track = document.getElementById("timeline-track");
  const detail = document.getElementById("timeline-detail");

  track.innerHTML = EGYPT_EVENTS.map(
    (ev) => `
      <button class="timeline-node" data-id="${ev.id}" data-era="${ev.era}">
        <div class="timeline-date">${ev.date}</div>
        <div class="timeline-title">${ev.title}</div>
      </button>
    `
  ).join("");

  track.querySelectorAll(".timeline-node").forEach((btn) => {
    btn.addEventListener("click", () => {
      emitEventSelected(btn.dataset.id, "timeline");
    });
  });

  function renderActive(eventId) {
    const ev = EGYPT_EVENTS.find((item) => item.id === eventId);
    if (!ev) return;

    track.querySelectorAll(".timeline-node").forEach((node) => {
      const isActive = node.dataset.id === eventId;
      node.classList.toggle("active", isActive);
      if (isActive) {
        node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });

    detail.innerHTML = `
      <h3>${ev.title}</h3>
      <div class="detail-meta">${ev.date} • ${ERA_LABELS[ev.era]} • ლოკაცია: ${ev.site}</div>
      <p>${ev.summary}</p>
    `;
  }

  document.addEventListener("egypt:eventSelected", (e) => {
    renderActive(e.detail.eventId);
  });

  renderActive(EGYPT_EVENTS[0].id);
}
