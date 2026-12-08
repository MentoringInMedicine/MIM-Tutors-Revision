// MIM Tutors revision preview (demonstration build).
// FORM_LINKS intentionally empty: registration is NOT live.
const FORM_LINKS = { parent: '', instructor: '' };
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-demo]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const n = f.querySelector('.demo-note');
      if (n) { n.hidden = false; n.scrollIntoView({behavior:'smooth', block:'center'}); }
    });
  });
});
