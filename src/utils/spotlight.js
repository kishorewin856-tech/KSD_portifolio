/**
 * Updates CSS custom properties `--mx` and `--my` on the hovered card
 * to power a subtle, GPU-friendly pointer spotlight.
 */
export function handleSpotlightMove(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  card.style.setProperty('--mx', `${x}px`);
  card.style.setProperty('--my', `${y}px`);
}
