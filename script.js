// MIM Tutors revision preview (demonstration build).
// FORM_LINKS intentionally empty: registration is NOT live.
const FORM_LINKS = { parent: '', instructor: '' };
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }
  document.querySelectorAll('form[data-demo]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const n = f.querySelector('.demo-note');
      if (n) { n.hidden = false; n.scrollIntoView({behavior:'smooth', block:'center'}); }
    });
  });
});
