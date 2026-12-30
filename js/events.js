export function emitEventSelected(eventId, source) {
  document.dispatchEvent(
    new CustomEvent("egypt:eventSelected", {
      detail: { eventId, source }
    })
  );
}
