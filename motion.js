/* GSAP 3D effects. Skipped when the visitor prefers reduced motion. */
(function () {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const tilt = (area, el, max) => {
    area.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = area.getBoundingClientRect();
      gsap.to(el, { rotationY: ((e.clientX - r.left) / r.width - .5) * max, rotationX: -((e.clientY - r.top) / r.height - .5) * max,
        transformPerspective: 900, duration: .5, overwrite: 'auto' });
    });
    area.addEventListener('pointerleave', () => gsap.to(el, { rotationX: 0, rotationY: 0, duration: .8, overwrite: 'auto' }));
  };
  const stage = document.querySelector('.hero-stage');
  if (stage) {
    const card = stage.querySelector('.hero-card');
    gsap.from(card, { rotationY: -18, z: -120, opacity: 0, duration: 1.4, ease: 'power3.out', transformPerspective: 1100 });
    gsap.to('.hero-medal', { y: -14, rotationY: 14, z: 70, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    tilt(stage, card, 10);
  }
  document.querySelectorAll('.service-card, .specialist-card').forEach(c => tilt(c, c, 8));
})();
