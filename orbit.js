// Decorative layers only. Keep native scrolling and text positions intact.
(() => {
  const hero = document.querySelector('.hero');
  const scene = hero.querySelector('.scene');
  const craft = scene.querySelector('.craft');
  const earth = scene.querySelector('.earth');
  const lab = document.querySelector('.lab-scene');
  const network = lab.querySelector('img');
  const toggle = hero.querySelector('.motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 780px)');
  let paused = false;
  try { paused = localStorage.getItem('portfolio-motion') === 'off'; } catch {}
  let frame = 0;
  let x = 0, y = 0, aimX = 0, aimY = 0;
  const clamp = (v, limit = 1) => Math.max(-limit, Math.min(limit, v));

  function requestUpdate() {
    if (!frame && !paused && !reduced.matches && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }
  }

  function draw() {
    frame = 0;
    const view = scene.getBoundingClientRect();
    const rack = lab.getBoundingClientRect();
    const height = window.innerHeight;
    if (view.bottom > 0 && view.top < height) {
      // Ease the cursor, but track scroll directly, including inertial touch scroll.
      x += (aimX - x) * .095;
      y += (aimY - y) * .095;
      const mobile = compact.matches;
      const distance = Math.max(0, window.scrollY);
      const travel = Math.min(distance, view.height);
      const shift = travel / view.height;
      const drift = Math.min(view.width * .024, 38);
      earth.style.transform = `translate3d(${-x * 9}px, ${travel * (mobile ? .19 : .28) - y * 7}px, 0)`;
      craft.style.transform = `translate3d(${x * drift + shift * drift * 1.9}px, ${y * 24 - travel * .12}px, 0) rotate(${x * 3 + shift * 12}deg)`;
      if (Math.abs(aimX - x) + Math.abs(aimY - y) > .002) requestUpdate();
    } else {
      x = y = aimX = aimY = 0;
    }
    if (rack.bottom >= 0 && rack.top <= height) {
      const progress = clamp((height - 2 * rack.top - rack.height) / (height + rack.height));
      network.style.transform = `translate3d(0, ${progress * (compact.matches ? 9 : 15)}%, 0)`;
    }
  }

  function resetPointer() {
    aimX = aimY = 0;
    requestUpdate();
  }

  function updatePreference() {
    const active = !paused && !reduced.matches;
    cancelAnimationFrame(frame);
    frame = x = y = aimX = aimY = 0;
    toggle.hidden = reduced.matches;
    toggle.setAttribute('aria-pressed', String(active));
    toggle.querySelector('span').textContent = active ? 'Motion on' : 'Motion off';
    for (const layer of [craft, earth, network]) layer.style.removeProperty('transform');
    requestUpdate();
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('portfolio-motion', paused ? 'off' : 'on'); } catch {}
    updatePreference();
  });
  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || compact.matches || paused || reduced.matches) return;
    const rect = scene.getBoundingClientRect();
    aimX = clamp(2 * (event.clientX - rect.left) / rect.width - 1);
    aimY = clamp(2 * (event.clientY - rect.top) / rect.height - 1);
    requestUpdate();
  }, {passive:true});
  hero.addEventListener('pointerleave', resetPointer);
  window.addEventListener('scroll', requestUpdate, {passive:true});
  window.addEventListener('resize', resetPointer);
  window.addEventListener('pageshow', requestUpdate);
  document.addEventListener('visibilitychange', resetPointer);
  reduced.addEventListener('change', updatePreference);
  if ('ResizeObserver' in window) {
    const sizes = new ResizeObserver(requestUpdate);
    sizes.observe(document.querySelector('main'));
  }
  updatePreference();
})();
