// Año actual en el pie
document.getElementById('year').textContent = new Date().getFullYear();

// Borde inferior del menú al hacer scroll
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Botones de la galería de capturas
document.querySelectorAll('.gallery').forEach((gallery) => {
  const track = gallery.querySelector('.gallery__track');
  const [prev, next] = gallery.querySelectorAll('.gallery__btn');

  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  };

  gallery.querySelectorAll('.gallery__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = track.clientWidth * 0.8 * Number(btn.dataset.dir);
      track.scrollBy({ left: step, behavior: 'smooth' });
    });
  });

  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
