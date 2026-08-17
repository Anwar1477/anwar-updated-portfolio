export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const navbarOffset = 72;
  const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;

  window.scrollTo({ top, behavior: 'smooth' });
}
