export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function percentage(score) {
  return `${score}%`;
}