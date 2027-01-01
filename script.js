/* ColorVana — Complete Reference Colouring Studio Engine (Vanilla JS) */
(() => {
  'use strict';

  const CANVAS_SIZE = 800;
  const MAX_HISTORY = 24;
  const FILL_TOLERANCE = 38;
  const RECENT_KEY = 'colorvana_recent_colors';

  const CATEGORIES = [
    { name: 'Rangoli Designs', icon: '🪔' },
    { name: 'Mandala Art', icon: '🌸' },
    { name: 'Anime & Manga', icon: '✨' },
    { name: 'Abstract & Zentangle', icon: '🌀' },
    { name: 'Flowers & Nature', icon: '🌹' },
    { name: 'Fantasy Art', icon: '🏰' },
    { name: 'Fashion & Lifestyle', icon: '👗' },
    { name: 'Mixed Designs', icon: '🎨' }
  ];

  const PALETTE = [
    '#6D28D9', '#8B5CF6', '#C084FC', '#4C1D95',
    '#0D9488', '#14B8A6', '#5EEAD4', '#0284C7',
    '#F43F5E', '#FB7185', '#E11D48', '#EC4899',
    '#F59E0B', '#FACC15', '#FDE047', '#FB923C',
    '#10B981', '#1E1B4B', '#FDE6D2', '#FFFFFF'
  ];

  // Fallback mirrors data/artworks.json so opening index.html directly via file:// also works
  const FALLBACK_ARTWORKS = [
    { id: 'rangoli-001', title: 'Floral Diwali Rangoli', category: 'Rangoli Designs', difficulty: 'Medium', referenceImage: 'assets/rangoli/floral-diwali-reference.svg', outlineImage: 'assets/rangoli/floral-diwali-outline.svg', description: 'Traditional layered lotus and marigold Rangoli inspired by festive Diwali courtyards.', tags: ['rangoli', 'diwali', 'floral', 'indian'], trending: true, featured: true },
    { id: 'rangoli-002', title: 'Peacock Rangoli', category: 'Rangoli Designs', difficulty: 'Advanced', referenceImage: 'assets/rangoli/peacock-rangoli-reference.svg', outlineImage: 'assets/rangoli/peacock-rangoli-outline.svg', description: 'Vibrant peacock feather medallion with concentric jewel-toned eye motifs.', tags: ['rangoli', 'peacock', 'indian', 'traditional'], trending: true, featured: true },
    { id: 'rangoli-003', title: 'Geometric Star Rangoli', category: 'Rangoli Designs', difficulty: 'Easy', referenceImage: 'assets/rangoli/geometric-star-reference.svg', outlineImage: 'assets/rangoli/geometric-star-outline.svg', description: 'Crisp symmetrical star Rangoli designed with bold interlocking polygons.', tags: ['rangoli', 'geometric', 'star', 'easy'], trending: false, featured: false },
    { id: 'mandala-001', title: 'Royal Lotus Mandala', category: 'Mandala Art', difficulty: 'Medium', referenceImage: 'assets/mandala/royal-lotus-mandala-reference.svg', outlineImage: 'assets/mandala/royal-lotus-mandala-outline.svg', description: 'Balanced concentric lotus mandala with soothing floral symmetry.', tags: ['mandala', 'lotus', 'relaxing', 'floral'], trending: true, featured: true },
    { id: 'mandala-002', title: 'Celestial Sun Mandala', category: 'Mandala Art', difficulty: 'Advanced', referenceImage: 'assets/mandala/celestial-sun-mandala-reference.svg', outlineImage: 'assets/mandala/celestial-sun-mandala-outline.svg', description: 'Radiant 24-ray solar mandala framed inside a midnight indigo halo.', tags: ['mandala', 'sun', 'celestial', 'advanced'], trending: false, featured: false },
    { id: 'anime-001', title: 'Sakiko — Lantern Festival', category: 'Anime & Manga', difficulty: 'Medium', referenceImage: 'assets/anime/sakiko-lantern-girl-reference.svg', outlineImage: 'assets/anime/sakiko-lantern-girl-outline.svg', description: 'Original anime-inspired festival portrait with flowing hair ribbon and glowing lanterns.', tags: ['anime', 'portrait', 'festival', 'original'], trending: true, featured: true },
    { id: 'anime-002', title: 'Mystic Kitsune Mask', category: 'Anime & Manga', difficulty: 'Easy', referenceImage: 'assets/anime/mystic-kitsune-mask-reference.svg', outlineImage: 'assets/anime/mystic-kitsune-mask-outline.svg', description: 'Original folklore-inspired fox mask decorated with crimson swirls and teal ribbons.', tags: ['anime', 'kitsune', 'mask', 'japanese'], trending: false, featured: false },
    { id: 'abstract-001', title: 'Zen Waves & Ornaments', category: 'Abstract & Zentangle', difficulty: 'Easy', referenceImage: 'assets/abstract/zen-waves-reference.svg', outlineImage: 'assets/abstract/zen-waves-outline.svg', description: 'Flowing zentangle wave ribbons accented with bold floating ornamental spheres.', tags: ['abstract', 'zentangle', 'waves', 'relaxing'], trending: false, featured: false },
    { id: 'nature-001', title: 'Botanical Rose & Butterfly', category: 'Flowers & Nature', difficulty: 'Medium', referenceImage: 'assets/nature/botanical-rose-butterfly-reference.svg', outlineImage: 'assets/nature/botanical-rose-butterfly-outline.svg', description: 'Layered garden rose visited by a vibrant violet and teal butterfly.', tags: ['nature', 'rose', 'butterfly', 'floral'], trending: true, featured: false },
    { id: 'fantasy-001', title: 'Crescent Moon Castle', category: 'Fantasy Art', difficulty: 'Medium', referenceImage: 'assets/fantasy/crescent-moon-castle-reference.svg', outlineImage: 'assets/fantasy/crescent-moon-castle-outline.svg', description: 'Fairytale hilltop castle rising beneath a golden crescent moon and starry sky.', tags: ['fantasy', 'castle', 'moon', 'magic'], trending: false, featured: true },
    { id: 'fashion-001', title: 'Couture Evening Gown', category: 'Fashion & Lifestyle', difficulty: 'Easy', referenceImage: 'assets/fashion/couture-evening-gown-reference.svg', outlineImage: 'assets/fashion/couture-evening-gown-outline.svg', description: 'Glamorous pleated ballroom gown displayed under a gilded boutique arch.', tags: ['fashion', 'dress', 'couture', 'lifestyle'], trending: false, featured: false },
    { id: 'mixed-001', title: 'Royal Paisley Medallion', category: 'Mixed Designs', difficulty: 'Medium', referenceImage: 'assets/mixed/royal-paisley-medallion-reference.svg', outlineImage: 'assets/mixed/royal-paisley-medallion-outline.svg', description: 'Festive Indian-inspired medallion blending paisley teardrops and jewel accents.', tags: ['mixed', 'paisley', 'indian', 'festival'], trending: false, featured: false }
  ];

  const INFO_PAGES = {
    about: {
      title: 'About ColorVana',
      html: '<p><strong>ColorVana</strong> — <em>Unleash Your Colors, Create Your Art.</em> — is a dedicated online reference colouring platform built for adults, art lovers, and creative minds worldwide.</p><p>Every artwork pairs a coloured reference guide on the left with a matching black-and-white outline canvas on the right, helping you experiment with palettes, gradients, and colour harmony.</p>'
    },
    contact: {
      title: 'Contact Us',
      html: '<p>Have an artwork suggestion, spotted a bug, or want to collaborate on a new collection?</p><p>You can add your official contact email on your Blogger Contact page (for example: <strong>hello@your-domain.com</strong>). Because ColorVana runs purely in the browser, no private form data is stored on this page.</p>'
    },
    privacy: {
      title: 'Privacy Policy',
      html: '<p>ColorVana respects your privacy. We do not require accounts, passwords, or personal information to use the colouring studio.</p><p>Your colouring strokes remain locally inside your browser. Only your recently picked colour swatches are saved in your device\'s <code>localStorage</code>. When advertising is enabled later via an authorised provider such as Adsterra, please update your live Blogger Privacy Policy with the relevant ad-partner disclosure.</p>'
    },
    terms: {
      title: 'Terms & Conditions',
      html: '<p>All demonstration artworks provided in ColorVana are original creative designs intended for personal, relaxing, and educational colouring.</p><p>You are welcome to download and share your finished coloured PNG artwork for personal use. Please do not redistribute the raw website source or claim the original line art templates as your own commercial product.</p>'
    }
  };

  let artworks = [];
  let activeCategory = 'All';
  let searchQuery = '';

  // Studio state
  let currentArt = null;
  let activeTool = 'bucket';
  let activeColor = '#6D28D9';
  let brushSize = 14;
  let zoomLevel = 1;
  let isDrawing = false;
  let lastPoint = null;
  let lineMask = new Uint8Array(CANVAS_SIZE * CANVAS_SIZE);
  let historyStack = [];
  let historyIndex = -1;
  let recentColors = loadRecentColors();

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const paintCanvas = $('paintCanvas');
  const outlineCanvas = $('outlineCanvas');
  const paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
  const outlineCtx = outlineCanvas.getContext('2d', { willReadFrequently: true });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadRecentColors() {
    try {
      const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
    } catch {
      return [];
    }
  }

  function saveRecentColor(hex) {
    const clean = hex.toUpperCase();
    recentColors = [clean, ...recentColors.filter((c) => c !== clean)].slice(0, 6);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentColors));
    } catch { /* ignore storage restrictions */ }
    renderPalette();
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  async function init() {
    await loadArtworks();
    $('statTotal').textContent = artworks.length;
    renderCategories();
    renderTrending();
    renderRangoli();
    renderFilterPills();
    renderGallery();
    renderPalette();
    bindUI();
  }

  async function loadArtworks() {
    try {
      const res = await fetch('data/artworks.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json();
      artworks = Array.isArray(data) ? data.filter(isValidArtwork) : FALLBACK_ARTWORKS;
    } catch {
      artworks = FALLBACK_ARTWORKS;
    }
  }

  function isValidArtwork(item) {
    return item && item.id && item.title && item.category && item.referenceImage && item.outlineImage;
  }

  function createArtworkCard(art) {
    const card = document.createElement('article');
    card.className = 'artwork-card';
    const diff = escapeHtml(art.difficulty || 'Medium');
    card.innerHTML = `
      <div class="artwork-thumb">
        <img src="${escapeHtml(art.referenceImage)}" alt="${escapeHtml(art.title)} coloured reference" loading="lazy" />
        <span class="diff-badge diff-${diff}">${diff}</span>
      </div>
      <div class="artwork-body">
        <span class="artwork-cat">${escapeHtml(art.category)}</span>
        <h3 class="artwork-title">${escapeHtml(art.title)}</h3>
        <p class="artwork-desc">${escapeHtml(art.description || '')}</p>
        <button class="btn btn-primary btn-sm" type="button" data-open-id="${escapeHtml(art.id)}">Open &amp; Colour</button>
      </div>
    `;
    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      img.alt = 'Preview unavailable';
      img.style.background = '#F3EDE2';
    });
    card.querySelector('[data-open-id]').addEventListener('click', () => openStudio(art.id));
    return card;
  }

  function renderCategories() {
    const grid = $('categoryGrid');
    grid.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const count = artworks.filter((a) => a.category === cat.name).length;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'category-card' + (activeCategory === cat.name ? ' active' : '');
      card.innerHTML = `
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${escapeHtml(cat.name)}</div>
        <div class="category-count">${count} ${count === 1 ? 'design' : 'designs'}</div>
      `;
      card.addEventListener('click', () => {
        activeCategory = activeCategory === cat.name ? 'All' : cat.name;
        renderCategories();
        renderFilterPills();
        renderGallery();
        $('gallery').scrollIntoView({ behavior: 'smooth' });
      });
      grid.appendChild(card);
    });
  }

  function renderTrending() {
    const grid = $('trendingGrid');
    grid.innerHTML = '';
    artworks.filter((a) => a.trending).slice(0, 4).forEach((a) => grid.appendChild(createArtworkCard(a)));
  }

  function renderRangoli() {
    const grid = $('rangoliGrid');
    grid.innerHTML = '';
    artworks.filter((a) => a.category === 'Rangoli Designs').forEach((a) => grid.appendChild(createArtworkCard(a)));
  }

  function renderFilterPills() {
    const wrap = $('filterPills');
    wrap.innerHTML = '';
    ['All', ...CATEGORIES.map((c) => c.name)].forEach((name) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn' + (activeCategory === name ? ' active' : '');
      btn.textContent = name;
      btn.addEventListener('click', () => {
        activeCategory = name;
        renderCategories();
        renderFilterPills();
        renderGallery();
      });
      wrap.appendChild(btn);
    });
  }

  function renderGallery() {
    const grid = $('galleryGrid');
    grid.innerHTML = '';
    const q = searchQuery.trim().toLowerCase();
    const list = artworks.filter((a) => {
      const catOk = activeCategory === 'All' || a.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [a.title, a.category, a.difficulty, a.description, ...(a.tags || [])].join(' ').toLowerCase();
      return hay.includes(q);
    });
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">No matching artworks found. Try clearing your search or choosing another category.</div>';
      return;
    }
    list.forEach((a) => grid.appendChild(createArtworkCard(a)));
  }

  // Palette rendering
  function renderPalette() {
    const row = $('paletteRow');
    row.innerHTML = '';
    PALETTE.forEach((hex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch' + (activeColor.toUpperCase() === hex.toUpperCase() ? ' active' : '');
      btn.style.background = hex;
      btn.title = hex;
      btn.setAttribute('aria-label', `Select colour ${hex}`);
      btn.addEventListener('click', () => {
        activeColor = hex;
        renderPalette();
      });
      row.appendChild(btn);
    });

    const pickerLabel = document.createElement('label');
    pickerLabel.className = 'color-picker-label';
    pickerLabel.title = 'Pick custom colour';
    const picker = document.createElement('input');
    picker.type = 'color';
    picker.value = activeColor;
    picker.addEventListener('input', (e) => {
      activeColor = e.target.value;
    });
    picker.addEventListener('change', (e) => {
      activeColor = e.target.value;
      saveRecentColor(activeColor);
    });
    pickerLabel.appendChild(picker);
    row.appendChild(pickerLabel);

    if (recentColors.length) {
      const recentWrap = document.createElement('div');
      recentWrap.className = 'recent-colors';
      const lbl = document.createElement('span');
      lbl.className = 'recent-label';
      lbl.textContent = 'Recent';
      recentWrap.appendChild(lbl);
      recentColors.forEach((hex) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch' + (activeColor.toUpperCase() === hex.toUpperCase() ? ' active' : '');
        b.style.background = hex;
        b.style.width = '24px';
        b.style.height = '24px';
        b.title = `Recent: ${hex}`;
        b.addEventListener('click', () => {
          activeColor = hex;
          renderPalette();
        });
        recentWrap.appendChild(b);
      });
      row.appendChild(recentWrap);
    }
  }

  // Studio open/close
  function openStudio(artId) {
    const art = artworks.find((a) => a.id === artId) || artworks[0];
    if (!art) return;
    currentArt = art;
    $('studioArtTitle').textContent = art.title;
    $('studioDiffBadge').textContent = art.difficulty || 'Medium';
    $('referenceImg').src = art.referenceImage;
    $('referenceImg').alt = `${art.title} coloured reference`;
    $('canvasStatus').textContent = 'Loading outline...';
    $('studioOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';

    // Default mobile view to canvas
    setMobilePane('canvas');
    fitCanvasToViewport();
    loadOutlineToCanvas(art.outlineImage);
  }

  function closeStudio() {
    $('studioOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function setMobilePane(mode) {
    const showRef = mode === 'ref';
    $('refPane').classList.toggle('hidden-mobile', !showRef);
    $('canvasPane').classList.toggle('hidden-mobile', showRef);
    $('toggleRefBtn').classList.toggle('active', showRef);
    $('toggleCanvasBtn').classList.toggle('active', !showRef);
  }

  function loadOutlineToCanvas(src) {
    paintCtx.fillStyle = '#FFFFFF';
    paintCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    outlineCtx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    lineMask.fill(0);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Draw onto an offscreen canvas first to build crisp transparent outline layer + lineMask
      const temp = document.createElement('canvas');
      temp.width = CANVAS_SIZE;
      temp.height = CANVAS_SIZE;
      const tctx = temp.getContext('2d', { willReadFrequently: true });
      tctx.fillStyle = '#FFFFFF';
      tctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Fit image preserving aspect ratio
      const scale = Math.min(CANVAS_SIZE / img.width, CANVAS_SIZE / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (CANVAS_SIZE - dw) / 2;
      const dy = (CANVAS_SIZE - dh) / 2;
      tctx.drawImage(img, dx, dy, dw, dh);

      const imgData = tctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      const outData = outlineCtx.createImageData(CANVAS_SIZE, CANVAS_SIZE);
      const srcPx = imgData.data;
      const dstPx = outData.data;

      for (let i = 0; i < srcPx.length; i += 4) {
        const lum = 0.299 * srcPx[i] + 0.587 * srcPx[i + 1] + 0.114 * srcPx[i + 2];
        const idx = i / 4;
        if (lum < 175) {
          // Dark outline pixel: keep crisp on top layer & mark as boundary
          const alpha = Math.max(0, Math.min(255, Math.round((200 - lum) * 2.2)));
          dstPx[i] = 17;
          dstPx[i + 1] = 17;
          dstPx[i + 2] = 17;
          dstPx[i + 3] = alpha;
          if (lum < 150) {
            lineMask[idx] = 1;
          }
        } else {
          dstPx[i + 3] = 0;
        }
      }
      outlineCtx.putImageData(outData, 0, 0);

      historyStack = [];
      historyIndex = -1;
      pushHistory();
      $('canvasStatus').textContent = 'Ready to colour';
    };
    img.onerror = () => {
      $('canvasStatus').textContent = 'Outline missing — check asset path';
    };
    img.src = src;
  }

  // History
  function pushHistory() {
    const snap = paintCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push(snap);
    if (historyStack.length > MAX_HISTORY) {
      historyStack.shift();
    } else {
      historyIndex++;
    }
    updateHistoryButtons();
  }

  function undo() {
    if (historyIndex <= 0) return;
    historyIndex--;
    paintCtx.putImageData(historyStack[historyIndex], 0, 0);
    updateHistoryButtons();
  }

  function redo() {
    if (historyIndex >= historyStack.length - 1) return;
    historyIndex++;
    paintCtx.putImageData(historyStack[historyIndex], 0, 0);
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    $('btnUndo').disabled = historyIndex <= 0;
    $('btnRedo').disabled = historyIndex >= historyStack.length - 1;
  }

  // Accurate Scanline Flood Fill respecting lineMask with 1px under-outline bleed
  function floodFill(startX, startY, hexColor) {
    const x0 = Math.floor(startX);
    const y0 = Math.floor(startY);
    if (x0 < 0 || y0 < 0 || x0 >= CANVAS_SIZE || y0 >= CANVAS_SIZE) return;
    if (lineMask[y0 * CANVAS_SIZE + x0] === 1) return;

    const imgData = paintCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    const data = imgData.data;
    const [fr, fg, fb] = hexToRgb(hexColor);

    const startOffset = (y0 * CANVAS_SIZE + x0) * 4;
    const sr = data[startOffset];
    const sg = data[startOffset + 1];
    const sb = data[startOffset + 2];

    if (Math.abs(sr - fr) < 4 && Math.abs(sg - fg) < 4 && Math.abs(sb - fb) < 4) return;

    const visited = new Uint8Array(CANVAS_SIZE * CANVAS_SIZE);
    const stack = [[x0, y0]];

    const matches = (idx) => {
      if (visited[idx] || lineMask[idx]) return false;
      const off = idx * 4;
      return (
        Math.abs(data[off] - sr) <= FILL_TOLERANCE &&
        Math.abs(data[off + 1] - sg) <= FILL_TOLERANCE &&
        Math.abs(data[off + 2] - sb) <= FILL_TOLERANCE
      );
    };

    const fillPixel = (idx) => {
      const off = idx * 4;
      data[off] = fr;
      data[off + 1] = fg;
      data[off + 2] = fb;
      data[off + 3] = 255;
      visited[idx] = 1;
    };

    while (stack.length) {
      let [x, y] = stack.pop();
      let idx = y * CANVAS_SIZE + x;
      if (!matches(idx)) continue;

      let left = x;
      while (left > 0 && matches(y * CANVAS_SIZE + (left - 1))) left--;

      let right = x;
      while (right < CANVAS_SIZE - 1 && matches(y * CANVAS_SIZE + (right + 1))) right++;

      let spanUp = false;
      let spanDown = false;

      for (let i = left; i <= right; i++) {
        const cur = y * CANVAS_SIZE + i;
        fillPixel(cur);

        // 1px bleed under adjacent outline to eliminate anti-alias white halos
        if (i > 0 && lineMask[cur - 1]) fillPixel(cur - 1);
        if (i < CANVAS_SIZE - 1 && lineMask[cur + 1]) fillPixel(cur + 1);
        if (y > 0 && lineMask[cur - CANVAS_SIZE]) fillPixel(cur - CANVAS_SIZE);
        if (y < CANVAS_SIZE - 1 && lineMask[cur + CANVAS_SIZE]) fillPixel(cur + CANVAS_SIZE);

        if (y > 0) {
          const up = cur - CANVAS_SIZE;
          if (!spanUp && matches(up)) {
            stack.push([i, y - 1]);
            spanUp = true;
          } else if (spanUp && !matches(up)) {
            spanUp = false;
          }
        }
        if (y < CANVAS_SIZE - 1) {
          const dn = cur + CANVAS_SIZE;
          if (!spanDown && matches(dn)) {
            stack.push([i, y + 1]);
            spanDown = true;
          } else if (spanDown && !matches(dn)) {
            spanDown = false;
          }
        }
      }
    }

    paintCtx.putImageData(imgData, 0, 0);
    saveRecentColor(hexColor);
    pushHistory();
  }

  // Pointer coordinates scaled to 800x800 canvas space
  function getCanvasCoords(e) {
    const rect = paintCanvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE;
    return { x, y };
  }

  function strokeLine(from, to) {
    paintCtx.save();
    paintCtx.lineCap = 'round';
    paintCtx.lineJoin = 'round';
    if (activeTool === 'eraser') {
      paintCtx.strokeStyle = '#FFFFFF';
      paintCtx.lineWidth = brushSize * 1.4;
    } else if (activeTool === 'pencil') {
      paintCtx.strokeStyle = activeColor;
      paintCtx.lineWidth = Math.max(2, brushSize * 0.35);
    } else {
      paintCtx.strokeStyle = activeColor;
      paintCtx.lineWidth = brushSize;
    }
    paintCtx.beginPath();
    paintCtx.moveTo(from.x, from.y);
    paintCtx.lineTo(to.x, to.y);
    paintCtx.stroke();
    paintCtx.restore();
  }

  function applyZoom() {
    $('canvasStage').style.transform = `scale(${zoomLevel})`;
    $('btnZoomFit').textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function fitCanvasToViewport() {
    zoomLevel = 1;
    applyZoom();
  }

  function downloadArtworkPng() {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = CANVAS_SIZE;
    exportCanvas.height = CANVAS_SIZE;
    const ectx = exportCanvas.getContext('2d');
    ectx.fillStyle = '#FFFFFF';
    ectx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ectx.drawImage(paintCanvas, 0, 0);
    ectx.drawImage(outlineCanvas, 0, 0);

    const slug = (currentArt ? currentArt.id : 'artwork').replace(/[^a-z0-9-_]/gi, '-').toLowerCase();
    const link = document.createElement('a');
    link.download = `colorvana-${slug}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    $('canvasStatus').textContent = 'PNG downloaded!';
  }

  // Modals
  function openModal(title, htmlContent, actions) {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = htmlContent;
    const actionsEl = $('modalActions');
    actionsEl.innerHTML = '';
    if (actions && actions.length) {
      actions.forEach((a) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = a.cls || 'btn btn-secondary btn-sm';
        b.textContent = a.label;
        b.addEventListener('click', () => {
          closeModal();
          if (a.onClick) a.onClick();
        });
        actionsEl.appendChild(b);
      });
    } else {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-secondary btn-sm';
      b.textContent = 'Close';
      b.addEventListener('click', closeModal);
      actionsEl.appendChild(b);
    }
    $('modalBackdrop').classList.add('open');
  }

  function closeModal() {
    $('modalBackdrop').classList.remove('open');
  }

  function bindUI() {
    // Mobile nav
    $('mobileMenuBtn').addEventListener('click', () => {
      const open = $('mobileDrawer').classList.toggle('open');
      $('mobileMenuBtn').setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('#mobileDrawer a').forEach((a) => {
      a.addEventListener('click', () => $('mobileDrawer').classList.remove('open'));
    });

    // Search
    $('searchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      searchQuery = $('searchInput').value;
      renderGallery();
      $('gallery').scrollIntoView({ behavior: 'smooth' });
    });
    $('searchInput').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGallery();
    });

    // Hero CTA buttons
    const openRandom = () => {
      if (!artworks.length) return;
      const pick = artworks[Math.floor(Math.random() * artworks.length)];
      openStudio(pick.id);
    };
    $('btnRandomHero').addEventListener('click', openRandom);
    $('btnRandomCta').addEventListener('click', openRandom);
    $('btnOpenFeatured').addEventListener('click', () => openStudio('rangoli-001'));

    // Footer modals
    document.querySelectorAll('[data-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const info = INFO_PAGES[btn.dataset.modal];
        if (info) openModal(info.title, info.html);
      });
    });
    $('modalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('modalBackdrop')) closeModal();
    });

    // Studio buttons
    $('btnCloseStudio').addEventListener('click', closeStudio);
    $('toggleCanvasBtn').addEventListener('click', () => setMobilePane('canvas'));
    $('toggleRefBtn').addEventListener('click', () => setMobilePane('ref'));

    document.querySelectorAll('[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTool = btn.dataset.tool;
        document.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('active', b === btn));
        $('canvasStatus').textContent = `${btn.textContent} active`;
      });
    });

    $('brushSize').addEventListener('input', (e) => {
      brushSize = parseInt(e.target.value, 10) || 14;
      $('brushSizeVal').textContent = `${brushSize}px`;
    });

    $('btnUndo').addEventListener('click', undo);
    $('btnRedo').addEventListener('click', redo);
    $('btnReset').addEventListener('click', () => {
      openModal(
        'Reset Artwork?',
        '<p>This will clear all colours you added on this canvas and restore the blank outline.</p>',
        [
          { label: 'Cancel', cls: 'btn btn-secondary btn-sm' },
          {
            label: 'Yes, Reset',
            cls: 'btn btn-coral btn-sm',
            onClick: () => {
              paintCtx.fillStyle = '#FFFFFF';
              paintCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
              pushHistory();
              $('canvasStatus').textContent = 'Canvas reset';
            }
          }
        ]
      );
    });

    $('btnZoomIn').addEventListener('click', () => {
      zoomLevel = Math.min(2.4, +(zoomLevel + 0.2).toFixed(2));
      applyZoom();
    });
    $('btnZoomOut').addEventListener('click', () => {
      zoomLevel = Math.max(0.6, +(zoomLevel - 0.2).toFixed(2));
      applyZoom();
    });
    $('btnZoomFit').addEventListener('click', fitCanvasToViewport);
    $('btnDownloadPng').addEventListener('click', downloadArtworkPng);

    // Canvas pointer events (mouse + touch unified)
    paintCanvas.addEventListener('pointerdown', (e) => {
      if (!currentArt) return;
      paintCanvas.setPointerCapture(e.pointerId);
      const pt = getCanvasCoords(e);
      if (activeTool === 'bucket') {
        floodFill(pt.x, pt.y, activeColor);
      } else {
        isDrawing = true;
        lastPoint = pt;
        strokeLine(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
      }
    });

    paintCanvas.addEventListener('pointermove', (e) => {
      if (!isDrawing || !lastPoint) return;
      const pt = getCanvasCoords(e);
      strokeLine(lastPoint, pt);
      lastPoint = pt;
    });

    const endStroke = () => {
      if (isDrawing) {
        isDrawing = false;
        lastPoint = null;
        if (activeTool !== 'eraser') saveRecentColor(activeColor);
        pushHistory();
      }
    };
    paintCanvas.addEventListener('pointerup', endStroke);
    paintCanvas.addEventListener('pointercancel', endStroke);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
