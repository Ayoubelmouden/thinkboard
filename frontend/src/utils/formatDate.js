// utils/formatDate.js
// Transforme une date MongoDB en "Dec 7, 2026"

export function formatDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
