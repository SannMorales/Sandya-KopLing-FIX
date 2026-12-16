(() => {
  const navAnchors = document.querySelectorAll('.nav-center-pill a');
  const sections = Array.from(document.querySelectorAll('section[id]'));

  function onScroll() {
    const probeY = (window.scrollY || window.pageYOffset) + 180;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= probeY) activeId = sec.id;
    }
    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu Drawer
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  // Hero Interactive Prompt Quick-Jump
  const promptInput = document.getElementById('hero-prompt-input');
  const promptGo = document.getElementById('hero-prompt-go');
  const promptChips = document.querySelectorAll('[data-jump]');

  function jumpToTarget(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  promptChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (promptInput) promptInput.value = chip.textContent.trim();
      jumpToTarget(chip.getAttribute('data-jump'));
    });
  });
  if (promptGo) {
    promptGo.addEventListener('click', () => {
      const q = (promptInput ? promptInput.value : '').toLowerCase();
      if (q.includes('empathize') || q.includes('riset') || q.includes('persona')) jumpToTarget('#empathize');
      else if (q.includes('define') || q.includes('hmw') || q.includes('journey')) jumpToTarget('#define');
      else if (q.includes('ideate') || q.includes('sketsa') || q.includes('crazy') || q.includes('ia')) jumpToTarget('#ideate');
      else if (q.includes('test') || q.includes('revisi')) jumpToTarget('#test');
      else if (q.includes('profil') || q.includes('tim')) jumpToTarget('#profil');
      else jumpToTarget('#prototype');
    });
  }

  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  // Live Figma Module Jumper
  const canvasFrame = document.getElementById('live-canvas-embed');
  const nodeBtns = document.querySelectorAll('[data-figma-node]');
  nodeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nodeId = btn.getAttribute('data-figma-node');
      nodeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (canvasFrame && nodeId) {
        canvasFrame.src = `https://embed.figma.com/design/2MlW6agivki54PGkBCuqyu/PROTOTYPE?node-id=${nodeId}&embed-host=share`;
      }
    });
  });

  // Main Scenario Stepper
  const stepBtns = document.querySelectorAll('[data-step]');
  const stepPanels = document.querySelectorAll('[data-step-panel]');
  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-step');
      stepBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      stepPanels.forEach((p) => {
        p.style.display = p.getAttribute('data-step-panel') === target ? 'grid' : 'none';
      });
    });
  });

  // Lightbox Zoom Modal
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbZoomIn = document.getElementById('lb-zoom-in');
  const lbZoomOut = document.getElementById('lb-zoom-out');
  const lbZoomReset = document.getElementById('lb-zoom-reset');
  const lbZoomPct = document.getElementById('lb-zoom-pct');
  const lbClose = document.getElementById('lb-close');
  let zoom = 1;

  function applyZoom() {
    if (lbImg) lbImg.style.transform = `scale(${zoom})`;
    if (lbZoomPct) lbZoomPct.textContent = `${Math.round(zoom * 100)}%`;
  }
  function openLightbox(src, caption) {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = caption || 'Pratinjau gambar';
    if (lbCaption) lbCaption.textContent = caption || '';
    zoom = 1;
    applyZoom();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.getAttribute('data-lightbox'), el.getAttribute('data-caption')));
  });
  if (lbZoomIn) lbZoomIn.addEventListener('click', () => { zoom = Math.min(3, zoom + 0.25); applyZoom(); });
  if (lbZoomOut) lbZoomOut.addEventListener('click', () => { zoom = Math.max(0.75, zoom - 0.25); applyZoom(); });
  if (lbZoomReset) lbZoomReset.addEventListener('click', () => { zoom = 1; applyZoom(); });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb && !lb.hidden) closeLightbox(); });
})();
