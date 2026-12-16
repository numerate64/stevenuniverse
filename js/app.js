/* Shared menu and a date-seeded gentle note. All effects are local and optional. */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  const note = document.querySelector("#beach-city-note");
  if (note && window.GEM_DATA) {
    const day = Math.floor(Date.now() / 86400000);
    note.textContent = GEM_DATA.notes[day % GEM_DATA.notes.length];
  }
});
