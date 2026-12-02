(() => {
  'use strict';
  const config = window.COMERCIO_CONFIG;
  const data = window.COMERCIO_DATA;
  const galleries = window.COMERCIO_GALLERIES;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const slides = $$('.slide');
  const galleryIndex = { sales: 0, logistics: 0 };
  let current = Math.max(0, slides.findIndex(slide => '#' + slide.id === location.hash));
  let presenting = false;
  let scrollScheduled = false;
  let toastTimeout;
  const format = (value, decimals = 0) => Number(value).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const create = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  function toast(message) {
    $('#toast').textContent = message;
    $('#toast').hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { $('#toast').hidden = true; }, 4000);
  }
  function updateControls() {
    $('#counter').textContent = `${current + 1} / ${slides.length}`;
    $('#current-title').textContent = slides[current].dataset.title;
    $('#previous').disabled = current === 0;
    $('#next').disabled = current === slides.length - 1;
    $('#progress').style.width = `${(current + 1) / slides.length * 100}%`;
    $$('[data-outline-index]').forEach(button => {
      const selected = Number(button.dataset.outlineIndex) === current;
      button.classList.toggle('current', selected);
      if (selected) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }
  function rememberHash() {
    try { history.replaceState(null, '', '#' + slides[current].id); } catch { /* file:// may restrict history */ }
  }
  function go(index, focus = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    if (presenting) {
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      slides[current].scrollTop = 0;
    } else slides[current].scrollIntoView({ behavior: 'instant', block: 'start' });
    updateControls();
    rememberHash();
    if (focus) $('h1, h2', slides[current]).focus({ preventScroll: true });
  }
  function setPresentation(value) {
    presenting = value;
    document.body.classList.toggle('presenting', value);
    $('#presentation-controls').hidden = !value;
    $('#presentation-toggle span').textContent = value ? 'Salir de exposición' : 'Modo exposición';
    $('#presentation-toggle').setAttribute('aria-pressed', String(value));
    if (value) {
      window.scrollTo(0, 0);
      go(current);
    } else {
      slides.forEach(slide => { slide.hidden = false; });
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      requestAnimationFrame(() => go(current));
    }
  }
  function openImage(path, caption) {
    $('#expanded-image').src = path;
    $('#expanded-image').alt = caption;
    $('#image-title').textContent = caption;
    $('#image-download').href = path;
    $('#image-dialog').showModal();
  }
  function setGallery(name, index) {
    const item = galleries[name]?.[index];
    if (!item) return;
    galleryIndex[name] = index;
    const container = $(`[data-gallery-container="${name}"]`);
    const zoom = $('[data-zoom]', container);
    const path = 'assets/charts/' + item.file;
    zoom.dataset.zoom = path;
    zoom.dataset.caption = item.title;
    $('img', zoom).src = path;
    $('img', zoom).alt = item.title;
    $('.gallery-title', container).textContent = item.title;
    $('.gallery-insight', container).textContent = item.insight;
    $('.gallery-note', container).textContent = item.note;
    $$('[data-gallery]', container).forEach(button => {
      const selected = Number(button.dataset.index) === index;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  function setKpis(which) {
    const values = data[which];
    const cards = [
      ['Pedidos únicos', format(values.totalPedidos), 'Registros incluidos'],
      ['Monto final acumulado', format(values.ventasTotales, 2), 'Unidades monetarias'],
      ['Ticket promedio', format(values.ticketPromedio, 2), 'Monto medio por pedido'],
      ['Tasa de devolución', format(values.tasaDevolucion, 2) + ' %', `${format(values.totalDevueltos)} pedidos devueltos`],
      ['Envío promedio', format(values.diasEnvioPromedio, 2), 'Días de envío'],
      ['Calificación promedio', format(values.calificacionPromedio, 2), 'Escala de 1 a 5']
    ];
    $('#kpi-cards').replaceChildren(...cards.map(([label, value, detail]) => {
      const card = create('article', undefined, 'kpi-card');
      card.append(create('span', label), create('strong', value), create('small', detail));
      return card;
    }));
    $('#kpi-selection').textContent = which === 'all' ? 'Todas las categorías · Todas las estaciones' : 'Electronics · Verano · 40 pedidos';
    $$('[data-kpi]').forEach(button => {
      const selected = button.dataset.kpi === which;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  $$('[data-link]').forEach(link => { link.href = config[link.dataset.link]; });
  $$('[data-web]').forEach(link => { link.href = config.website + '#' + link.dataset.web; });
  $$('[data-download]').forEach(link => {
    const path = config[link.dataset.download];
    link.hidden = !path;
    if (path) link.href = path;
  });
  $('#presentation-toggle').setAttribute('aria-pressed', 'false');
  slides.forEach((slide, index) => {
    const button = create('button');
    button.type = 'button';
    button.dataset.outlineIndex = index;
    const title = create('span', slide.dataset.title);
    const owner = config.team[Number(slide.dataset.owner) - 1];
    title.append(create('small', owner ? owner.name : 'Equipo'));
    button.append(create('span', String(index + 1).padStart(2, '0'), 'outline-number'), title);
    $('#outline-list').append(button);
  });
  document.addEventListener('click', async event => {
    const button = event.target.closest('button, a');
    if (!button) return;
    if (button.id === 'presentation-toggle') setPresentation(!presenting);
    else if (button.hasAttribute('data-start')) { current = 0; setPresentation(true); }
    else if (button.id === 'previous') go(current - 1);
    else if (button.id === 'next') go(current + 1);
    else if (button.id === 'outline-open') { updateControls(); $('#outline-dialog').showModal(); }
    else if (button.hasAttribute('data-outline-index')) { $('#outline-dialog').close(); go(Number(button.dataset.outlineIndex)); }
    else if (button.hasAttribute('data-close')) button.closest('dialog').close();
    else if (button.hasAttribute('data-go')) go(slides.findIndex(slide => slide.id === button.dataset.go));
    else if (button.hasAttribute('data-zoom')) openImage(button.dataset.zoom, button.dataset.caption);
    else if (button.hasAttribute('data-gallery')) setGallery(button.dataset.gallery, Number(button.dataset.index));
    else if (button.hasAttribute('data-open-current')) {
      const name = button.dataset.openCurrent;
      const item = galleries[name][galleryIndex[name]];
      openImage('assets/charts/' + item.file, item.title);
    } else if (button.hasAttribute('data-kpi')) setKpis(button.dataset.kpi);
    else if (button.id === 'powerbi-open') {
      if (!$('#powerbi-frame').getAttribute('src')) $('#powerbi-frame').src = config.powerBiUrl;
      $('#powerbi-dialog').showModal();
    } else if (button.id === 'notes-open') {
      const owner = config.team[Number(slides[current].dataset.owner) - 1];
      $('#notes-owner').textContent = owner?.name || 'Equipo';
      $('#notes-heading').textContent = slides[current].dataset.title;
      $('#notes-content').textContent = slides[current].dataset.note;
      $('#notes-dialog').showModal();
    } else if (button.id === 'fullscreen') {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
        else toast('Tu navegador no admite pantalla completa aquí. Puedes usar F11 en computadora.');
      } catch { toast('No se pudo activar pantalla completa. Puedes usar F11 en computadora.'); }
    } else if (button.hasAttribute('data-print')) window.print();
    else if (button.tagName === 'A' && button.getAttribute('href')?.startsWith('#')) {
      const index = slides.findIndex(slide => '#' + slide.id === button.getAttribute('href'));
      if (index >= 0) { event.preventDefault(); go(index); }
    }
  });
  document.addEventListener('fullscreenchange', () => {
    $('#fullscreen').setAttribute('aria-label', document.fullscreenElement ? 'Salir de pantalla completa' : 'Activar pantalla completa');
  });
  document.addEventListener('keydown', event => {
    if (!presenting || $('dialog[open]') || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
    if (event.key === 'Escape') { event.preventDefault(); setPresentation(false); return; }
    if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); go(current + 1); }
    else if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); go(current - 1); }
    else if (event.key === 'Home') { event.preventDefault(); go(0); }
    else if (event.key === 'End') { event.preventDefault(); go(slides.length - 1); }
    else if (event.key === ' ' && !event.target.closest('button,a')) { event.preventDefault(); go(current + (event.shiftKey ? -1 : 1)); }
  });
  $$('dialog').forEach(dialog => dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }));
  window.addEventListener('scroll', () => {
    if (presenting || scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      scrollScheduled = false;
      if (presenting) return;
      let nearest = 0;
      let distance = Infinity;
      slides.forEach((slide, index) => {
        const nextDistance = Math.abs(slide.getBoundingClientRect().top - 110);
        if (nextDistance < distance) { nearest = index; distance = nextDistance; }
      });
      current = nearest;
      updateControls();
    });
  }, { passive: true });
  window.addEventListener('hashchange', () => {
    const index = slides.findIndex(slide => '#' + slide.id === location.hash);
    if (index >= 0) go(index);
  });
  setKpis('all');
  updateControls();
})();
