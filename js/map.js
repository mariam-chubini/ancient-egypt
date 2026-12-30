import { EGYPT_EVENTS, ERA_COLORS } from "./data.js";
import { emitEventSelected } from "./events.js";

export function initMap() {
  const mapEl = document.getElementById("egypt-map");
  if (!mapEl || !window.L) return;

  const map = L.map("egypt-map").setView([26.8206, 30.8025], 6);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18
  }).addTo(map);

  const markers = new Map();

  EGYPT_EVENTS.forEach((ev) => {
    const marker = L.circleMarker(ev.coords, {
      radius: 9,
      fillColor: ERA_COLORS[ev.era],
      color: "#fff8e7",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9
    }).addTo(map);

    marker.bindPopup(`
      <div style="color:#16120c; font-family: 'Noto Sans Georgian', sans-serif;">
        <strong>${ev.site}</strong><br/>
        <span>${ev.title}</span><br/>
        <small>${ev.date}</small>
      </div>
    `);

    marker.on("click", () => {
      emitEventSelected(ev.id, "map");
    });

    markers.set(ev.id, marker);
  });

  setTimeout(() => {
    map.invalidateSize();
  }, 300);

  document.addEventListener("egypt:eventSelected", (e) => {
    const ev = EGYPT_EVENTS.find((item) => item.id === e.detail.eventId);
    const marker = markers.get(e.detail.eventId);
    if (!ev || !marker) return;

    map.flyTo(ev.coords, 8, { duration: 1.1 });
    marker.openPopup();
  });
}
