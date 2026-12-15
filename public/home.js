// Gerakan halaman depan: teks berjalan dan kartu yang muncul saat digulir.
// Tanpa JavaScript halaman tetap terbaca penuh.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var track = document.querySelector('.ticker-track');
  if (track) {
    track.appendChild(track.firstElementChild.cloneNode(true));
    track.classList.add('run');
  }

  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  var items = document.querySelectorAll('.sec .kicker, .sec h2, .card, .cta h2, .cta p, .cta .actions');
  var observer = new IntersectionObserver(function (entries) {
    var order = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      entry.target.classList.remove('wait');
      entry.target.animate(
        [{ opacity: 0, transform: 'translateY(40px) scale(.96)' }, { opacity: 1, transform: 'none' }],
        { duration: 650, delay: order++ * 110, easing: 'cubic-bezier(.2,.8,.3,1.15)', fill: 'backwards' }
      );
    });
  }, { threshold: 0.15 });
  items.forEach(function (item) {
    item.classList.add('wait');
    observer.observe(item);
  });
})();
