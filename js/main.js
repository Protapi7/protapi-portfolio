(function () {
  'use strict';

  const D = window.D;
  const $ = (id) => document.getElementById(id);
  const DRAFT_KEY = 'protapi_portfolio_draft_v1';
  const TOKEN_KEY = 'protapi_gh_token_v1';
  const THEME_KEY = 'protapi_theme_pref_v1';
  const AUTH_KEY = 'protapi_admin_unlocked_v1';

  const DEFAULT_DATA = {
    version: 1,
    site: {
      brand: 'PROTAPI',
      bgWord: 'PROTAPI',
      pageTitle: 'Protapi — Portfolio',
      eyebrow: 'Portfolio · 2026',
      heroTitle: 'Hi, I’m <em>Protapi.</em><br>Five crafts,<br>one bag.',
      heroDesc:
        'I’m a creator who codes, designs, photographs, films and paints. Every tattoo on this bag opens a different side of me — turn it around and take a look.',
      githubUser: 'Protapi7',
      githubRepo: 'protapi-portfolio',
      githubBranch: 'main',
      showHeroTags: true
    },
    theme: {
      mode: 'auto',
      light: { bg: '#efe5d3', bg2: '#d8c3a2', ink: '#241810', mut: '#6a5442', card: '#fbf5e8f2', acc: '#b4481f' },
      dark: { bg: '#17110d', bg2: '#2b1f16', ink: '#f4e9d7', mut: '#b7a38c', card: '#221912f2', acc: '#ef8450' }
    },
    admin: {
      username: 'admin',
      passHash: '339cdeac93f511d7e32d4b5be0528a946736f585e19421fa5ca7fb9bec442126'
    },
    about: {
      badge: '—',
      title: 'About',
      description:
        'I’m Protapi — a multi-disciplinary creator. I code, design, photograph, film and paint, and I believe all five feed each other. This is my bag of everything I carry with me.',
      tags: ['Creator', 'Storyteller', 'Lifelong learner'],
      links: [{ label: 'GitHub Profile', url: 'https://github.com/Protapi7' }]
    },
    contact: {
      badge: '@',
      title: 'Contact',
      description: 'Want to work together or just say hello? Reach out directly via GitHub, email, WhatsApp, or Instagram.',
      email: '',
      whatsapp: '',
      instagram: '',
      github: 'https://github.com/Protapi7',
      website: 'https://protapi7.github.io/protapi-portfolio/',
      location: 'Lakshadweep, India',
      tags: ['Open for collaborations', 'Web & 3D', 'Creative Direction']
    },
    categories: [
      {
        id: 'programmer',
        name: 'Programmer',
        icon: '</>',
        az: -0.55,
        h: 0.7,
        showOnBag: true,
        description:
          'I turn ideas into working software — clean code, fast interfaces, and tools that make life easier. Explore all my live GitHub web apps and program works below.',
        tags: ['JavaScript', 'Python', 'Web apps', 'Three.js', 'Automation']
      },
      {
        id: 'designer',
        name: 'Designer',
        icon: '✒',
        az: 0.5,
        h: 0.5,
        showOnBag: true,
        description:
          'Brands, posters and interfaces made with a careful eye for balance, colour and feeling. Good design should be felt before it is noticed.',
        tags: ['UI / UX', 'Branding', 'Posters', 'Typography']
      },
      {
        id: 'photographer',
        name: 'Photographer',
        icon: '◉',
        az: Math.PI / 2,
        h: 0.55,
        showOnBag: true,
        description:
          'Island light, sea, people and quiet moments — captured one frame at a time and edited to feel the way the moment felt.',
        tags: ['Landscape', 'Portrait', 'Street', 'Editing']
      },
      {
        id: 'videographer',
        name: 'Videographer',
        icon: '▶',
        az: -Math.PI / 2,
        h: 0.55,
        showOnBag: true,
        description: 'Short films, reels and stories — shot, cut and colour-graded from start to finish.',
        tags: ['Filming', 'Editing', 'Colour grade', 'Reels']
      },
      {
        id: 'painter',
        name: 'Painter',
        icon: '✎',
        az: Math.PI,
        h: 0.5,
        showOnBag: true,
        description: 'Brush, colour and canvas — the slow, hands-on side of my creativity where nothing is rushed.',
        tags: ['Acrylic', 'Watercolour', 'Sketching', 'Canvas']
      }
    ],
    projects: [
      {
        id: 'proj-cipherhub',
        title: 'CipherHub',
        categoryId: 'programmer',
        summary:
          'Interactive cryptographic playground & custom language generator with Caesar, Atbash, Morse, Binary, frequency analysis, and key export/import.',
        liveUrl: 'https://protapi7.github.io/cipherhub/',
        repoUrl: 'https://github.com/Protapi7/cipherhub',
        image: '',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Cryptography'],
        year: '2026',
        status: 'Live',
        featured: true,
        order: 1
      },
      {
        id: 'proj-prochat',
        title: 'ProChat',
        categoryId: 'programmer',
        summary:
          'Real-time end-to-end encrypted messenger (RSA-OAEP + AES-GCM) with Gemini AI assistant, mobile & email auth, PWA, and Chrome extension.',
        liveUrl: 'https://protapi7.github.io/prochat/',
        repoUrl: 'https://github.com/Protapi7/prochat',
        image: '',
        tags: ['JavaScript', 'E2EE', 'Gemini AI', 'PWA'],
        year: '2026',
        status: 'Live',
        featured: true,
        order: 2
      },
      {
        id: 'proj-studyassist',
        title: 'StudyAssist',
        categoryId: 'programmer',
        summary:
          'AI-powered study companion that turns any syllabus into chapterwise notes, 2/5/10-mark Q&A, and interactive topic mindmaps in the browser.',
        liveUrl: 'https://protapi7.github.io/studyassist/',
        repoUrl: 'https://github.com/Protapi7/studyassist',
        image: '',
        tags: ['JavaScript', 'Gemini API', 'Mindmaps', 'EdTech'],
        year: '2026',
        status: 'Live',
        featured: true,
        order: 3
      },
      {
        id: 'proj-timesoflakshadweep',
        title: 'Times of Lakshadweep',
        categoryId: 'programmer',
        summary:
          'Official news portal for Lakshadweep islands featuring a live breaking news ticker, search, dark mode, and a built-in GitHub editorial admin CMS.',
        liveUrl: 'https://protapi7.github.io/timesoflakshadweep/',
        repoUrl: 'https://github.com/Protapi7/timesoflakshadweep',
        image: '',
        tags: ['HTML', 'Editorial CMS', 'GitHub API', 'News Portal'],
        year: '2026',
        status: 'Live',
        featured: true,
        order: 4
      },
      {
        id: 'proj-lakexplorer',
        title: 'Lakexplorer: Kadmat & Amini',
        categoryId: 'programmer',
        summary:
          'Interactive 3D Lakshadweep travel itinerary website with a custom Three.js lagoon scene, day-by-day route explorer, and admin editor.',
        liveUrl: 'https://protapi7.github.io/lakexplorerkadmatpackage/',
        repoUrl: 'https://github.com/Protapi7/lakexplorerkadmatpackage',
        image: '',
        tags: ['Three.js', '3D Web', 'JavaScript', 'Travel'],
        year: '2026',
        status: 'Live',
        featured: true,
        order: 5
      },
      {
        id: 'proj-rectangle-language',
        title: 'Rectangle Language',
        categoryId: 'programmer',
        summary:
          'Visual cipher generator that encodes words into joined geometric rectangles, supports interactive tile decoding, and exports SVG or PNG.',
        liveUrl: 'https://protapi7.github.io/rectangle-language/',
        repoUrl: 'https://github.com/Protapi7/rectangle-language',
        image: '',
        tags: ['HTML', 'SVG / PNG', 'Visual Cipher', 'Design'],
        year: '2026',
        status: 'Live',
        featured: false,
        order: 6
      },
      {
        id: 'proj-portfolio',
        title: 'Protapi 3D Bag Portfolio',
        categoryId: 'designer',
        summary:
          'Interactive 3D leather bag portfolio with tattooed crafts, live project showcase, and full-access Admin CMS with direct GitHub Pages publishing.',
        liveUrl: 'https://protapi7.github.io/protapi-portfolio/',
        repoUrl: 'https://github.com/Protapi7/protapi-portfolio',
        image: '',
        tags: ['Three.js', '3D UI', 'Admin CMS', 'GitHub Pages'],
        year: '2026',
        status: 'Live',
        featured: true,
        order: 7
      }
    ]
  };

  let state = clone(DEFAULT_DATA);
  let hasDraft = false;
  let adminUnlocked = sessionStorage.getItem(AUTH_KEY) === '1';
  let activeFilter = 'all';
  let editingProjectId = null;
  let editingCategoryId = null;

  // Utilities
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url) return '';
    const trimmed = String(url).trim();
    if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
    return '';
  }

  function slugify(str) {
    return (
      String(str || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'cat-' + Date.now()
    );
  }

  function splitTags(str) {
    return String(str || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function fail(m) {
    const l = $('load');
    if (l) {
      l.textContent = m;
      l.style.opacity = 1;
    }
  }
  addEventListener('error', (e) => fail('Error: ' + e.message));

  let toastTimer = null;
  function toast(msg) {
    const t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // SHA-256 with WebCrypto + pure-JS fallback
  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(str);
      const digest = await window.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return pureSha256(str);
  }

  function pureSha256(ascii) {
    function rightRotate(v, a) {
      return (v >>> a) | (v << (32 - a));
    }
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;
    let hash = (pureSha256.h = pureSha256.h || []);
    let k = (pureSha256.k = pureSha256.k || []);
    let primeCounter = k.length;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while ((ascii.length % 64) - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15],
          w2 = w[i - 2];
        const a = hash[0],
          e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : '') + b.toString(16);
      }
    }
    return result;
  }

  // Merge helper so partial configs remain intact
  function normalizeData(raw) {
    const merged = clone(DEFAULT_DATA);
    if (!raw || typeof raw !== 'object') return merged;
    if (raw.site) merged.site = Object.assign(merged.site, raw.site);
    if (raw.theme) {
      merged.theme.mode = raw.theme.mode || merged.theme.mode;
      if (raw.theme.light) merged.theme.light = Object.assign(merged.theme.light, raw.theme.light);
      if (raw.theme.dark) merged.theme.dark = Object.assign(merged.theme.dark, raw.theme.dark);
    }
    if (raw.admin) merged.admin = Object.assign(merged.admin, raw.admin);
    if (raw.about) merged.about = Object.assign(merged.about, raw.about);
    if (raw.contact) merged.contact = Object.assign(merged.contact, raw.contact);
    if (Array.isArray(raw.categories) && raw.categories.length) merged.categories = raw.categories;
    if (Array.isArray(raw.projects)) merged.projects = raw.projects;
    return merged;
  }

  async function loadPortfolioData() {
    let liveData = clone(DEFAULT_DATA);
    try {
      const res = await fetch('data/portfolio.json?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        liveData = normalizeData(json);
      }
    } catch (e) {
      console.warn('Using bundled default portfolio data:', e.message);
    }

    const draftRaw = localStorage.getItem(DRAFT_KEY);
    if (draftRaw) {
      try {
        state = normalizeData(JSON.parse(draftRaw));
        hasDraft = true;
      } catch (_) {
        state = liveData;
        hasDraft = false;
      }
    } else {
      state = liveData;
      hasDraft = false;
    }
    return liveData;
  }

  function saveDraftLocal() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    hasDraft = true;
    updateDraftBadge();
  }

  function updateDraftBadge() {
    const b = $('draftBadge');
    if (b) b.style.display = hasDraft ? 'inline-flex' : 'none';
  }

  // Theme application
  function getEffectiveThemeMode() {
    const pref = localStorage.getItem(THEME_KEY) || state.theme.mode || 'auto';
    if (pref === 'light' || pref === 'dark') return pref;
    return matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  }

  function applyTheme() {
    const pref = localStorage.getItem(THEME_KEY) || state.theme.mode || 'auto';
    const root = document.documentElement;
    if (pref === 'light' || pref === 'dark') root.setAttribute('data-theme', pref);
    else root.removeAttribute('data-theme');

    const effective = getEffectiveThemeMode();
    const palette = effective === 'dark' ? state.theme.dark : state.theme.light;
    if (palette) {
      root.style.setProperty('--bg', palette.bg);
      root.style.setProperty('--bg2', palette.bg2);
      root.style.setProperty('--ink', palette.ink);
      root.style.setProperty('--mut', palette.mut);
      root.style.setProperty('--card', palette.card);
      root.style.setProperty('--acc', palette.acc);
    }
    const btn = $('bTheme');
    if (btn) btn.textContent = effective === 'dark' ? '☀' : '☾';
  }

  function toggleTheme() {
    const next = getEffectiveThemeMode() === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme();
  }

  // Three.js 3D Bag Scene
  function b64(s) {
    const b = atob(s),
      u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return u.buffer;
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  $('bgword').after(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  const ctl = new THREE.OrbitControls(cam, renderer.domElement);
  ctl.enableDamping = true;
  ctl.enablePan = false;
  ctl.minDistance = 1.8;
  ctl.maxDistance = 9;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6a4a, 1.0));
  const dl = new THREE.DirectionalLight(0xffffff, 1.6);
  dl.position.set(3, 4, 5);
  scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0xffd9b0, 0.9);
  dl2.position.set(-4, 2, -4);
  scene.add(dl2);

  function size() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setSize(w, h);
    cam.aspect = w / h;
    if (w > 760) cam.setViewOffset(w, h, -w * 0.16, 0, w, h);
    else cam.setViewOffset(w, h, 0, h * 0.06, w, h);
    cam.updateProjectionMatrix();
  }
  addEventListener('resize', size);
  size();

  let bagMesh = null,
    bagBB = null,
    bagSize = null,
    bagCenter = null;
  let spots = [];
  let tween = null,
    cur = -1;
  const homePos = new THREE.Vector3(),
    homeTgt = new THREE.Vector3(0, 0, 0);

  function go(p, t) {
    tween = { p: p.clone(), t: t.clone() };
  }

  function buildBag() {
    try {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b64(D.pos)), 3));
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(b64(D.uv)), 2));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(b64(D.nrm)), 3));
      g.setIndex(new THREE.BufferAttribute(new Uint32Array(b64(D.idx)), 1));
      g.computeBoundingBox();

      const mat = new THREE.MeshStandardMaterial({ color: 0x6b4426, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
      const tl = new THREE.TextureLoader();
      const tex = (u, cb) =>
        tl.load(
          u,
          (t) => {
            t.flipY = false;
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            t.anisotropy = renderer.capabilities.getMaxAnisotropy();
            cb(t);
          },
          undefined,
          () => console.warn('texture failed')
        );
      tex(D.t[0], (t) => {
        t.encoding = THREE.sRGBEncoding;
        mat.map = t;
        mat.color.set(0xffffff);
        mat.needsUpdate = true;
      });
      tex(D.t[1], (t) => {
        mat.roughnessMap = t;
        mat.metalnessMap = t;
        mat.roughness = 1;
        mat.metalness = 1;
        mat.needsUpdate = true;
      });
      tex(D.t[2], (t) => {
        mat.normalMap = t;
        mat.needsUpdate = true;
      });

      const m = new THREE.Mesh(g, mat);
      const b = g.boundingBox,
        sz = b.getSize(new THREE.Vector3()),
        c = b.getCenter(new THREE.Vector3());
      const s = 2.4 / sz.y;
      m.scale.setScalar(s);
      m.position.copy(c.multiplyScalar(-s));
      scene.add(m);
      m.updateMatrixWorld(true);

      bagMesh = m;
      bagBB = new THREE.Box3().setFromObject(m);
      bagSize = bagBB.getSize(new THREE.Vector3());
      bagCenter = bagBB.getCenter(new THREE.Vector3());

      homePos.set(0, 0.35, Math.max(5.2, bagSize.y * 2.15));
      cam.position.copy(homePos);
      ctl.autoRotate = true;
      ctl.autoRotateSpeed = 1.4;
      $('load').style.opacity = 0;
      setTimeout(() => $('load')?.remove(), 700);
    } catch (e) {
      fail('Could not build the bag: ' + e.message);
      console.error(e);
    }
  }

  function rebuildBagSpots() {
    spots.forEach((s) => s.el && s.el.remove());
    spots = [];
    const dock = $('dock');
    dock.innerHTML = '';

    const rc = new THREE.Raycaster();
    state.categories.forEach((cat, ix) => {
      const numLabel = (ix + 1 < 10 ? '0' : '') + (ix + 1);
      let pt = null,
        n = null,
        el = null;

      if (bagMesh && cat.showOnBag !== false) {
        const az = Number(cat.az) || 0;
        const h = Number(cat.h) || 0.55;
        const y = bagBB.min.y + bagSize.y * h;
        const R = Math.max(bagSize.x, bagSize.z) * 2;
        const o = new THREE.Vector3(bagCenter.x + Math.sin(az) * R, y, bagCenter.z + Math.cos(az) * R);
        const d = new THREE.Vector3(-Math.sin(az), 0, -Math.cos(az));
        rc.set(o, d);
        const hit = rc.intersectObject(bagMesh)[0];
        if (hit) {
          pt = hit.point.clone();
          n = hit.face.normal.clone().transformDirection(bagMesh.matrixWorld);
          if (n.dot(d) > 0) n.negate();
        } else {
          n = d.clone().negate();
          pt = bagCenter.clone().addScaledVector(n, Math.max(bagSize.x, bagSize.z) / 2);
        }
        pt.addScaledVector(n, 0.03);

        el = document.createElement('div');
        el.className = 'tat';
        el.innerHTML = '<b>' + esc(cat.icon || '✦') + '</b><span>' + esc(cat.name) + '</span>';
        el.onclick = () => openCategory(ix);
        document.body.appendChild(el);
      }

      spots.push({ cat, pt, n, el });

      const bt = document.createElement('button');
      bt.className = 'pill';
      bt.innerHTML = '<small>' + numLabel + '</small>' + esc(cat.name);
      bt.onclick = () => openCategory(ix);
      dock.appendChild(bt);
    });
  }

  // UI Rendering
  function renderSiteCopy() {
    const s = state.site;
    document.title = s.pageTitle || 'Protapi — Portfolio';
    $('brandText').textContent = s.brand || 'PROTAPI';
    $('bgword').textContent = s.bgWord || s.brand || 'PROTAPI';
    $('heroEyebrow').textContent = s.eyebrow || '';
    $('heroTitle').innerHTML = s.heroTitle || '';
    $('heroDesc').textContent = s.heroDesc || '';

    const tagsEl = $('heroTags');
    if (s.showHeroTags !== false) {
      tagsEl.style.display = '';
      tagsEl.innerHTML = state.categories.map((c) => '<span>' + esc(c.name) + '</span>').join('');
    } else {
      tagsEl.style.display = 'none';
    }

    $('projCountBadge').textContent = state.projects.length;
    updateDraftBadge();
  }

  function showPanel(badge, title, desc, tags, actionsHtml, worksHtml) {
    $('pn').textContent = badge;
    $('pt').textContent = title;
    $('pd').textContent = desc;
    $('pg').innerHTML = (tags || []).map((x) => '<span>' + esc(x) + '</span>').join('');
    $('pactions').innerHTML = actionsHtml || '';
    $('pworks').innerHTML = worksHtml || '';
    $('panel').classList.add('open');
    $('hero').classList.add('off');
    $('hint').style.opacity = 0;
    ctl.autoRotate = false;
  }

  function openCategory(ix) {
    if (!state.categories.length) return;
    cur = ix;
    const s = spots[ix];
    const cat = s.cat;
    const numLabel = (ix + 1 < 10 ? '0' : '') + (ix + 1);
    const works = getSortedProjects().filter((p) => p.categoryId === cat.id);

    const actionsHtml =
      '<button class="pill sm primary" data-open-showcase="' +
      esc(cat.id) +
      '">' +
      (works.length ? 'Browse ' + works.length + ' ' + esc(cat.name) + ' Work' + (works.length > 1 ? 's' : '') + ' ↗' : 'Browse All Projects ↗') +
      '</button>';

    let worksHtml = '';
    if (works.length) {
      worksHtml +=
        '<div class="panel-works-head"><span>Linked Works (' +
        works.length +
        ')</span></div>' +
        works
          .map((p) => {
            const live = safeUrl(p.liveUrl);
            const repo = safeUrl(p.repoUrl);
            return (
              '<div class="mini-work">' +
              '<div class="mini-work-top"><h4>' +
              esc(p.title) +
              '</h4>' +
              '<span class="status-chip ' +
              (p.status === 'Live' ? 'live' : '') +
              '">' +
              esc(p.status || 'Live') +
              '</span></div>' +
              '<p>' +
              esc(p.summary) +
              '</p>' +
              '<div class="mini-work-links">' +
              (live
                ? '<a class="pill sm primary" href="' + esc(live) + '" target="_blank" rel="noopener">Live Site ↗</a>'
                : '') +
              (repo
                ? '<a class="pill sm" href="' + esc(repo) + '" target="_blank" rel="noopener">GitHub</a>'
                : '') +
              '</div></div>'
            );
          })
          .join('');
    } else {
      worksHtml =
        '<div class="panel-works-head"><span>Projects</span></div>' +
        '<p style="margin:0;font-size:13px">No projects added in this category yet. Use <b>Admin → Projects</b> to add works here.</p>';
    }

    showPanel(numLabel, cat.name, cat.description, cat.tags, actionsHtml, worksHtml);
    $('next').style.display = state.categories.length > 1 ? '' : 'none';
    document.querySelectorAll('.dock .pill').forEach((b, j) => b.classList.toggle('a', j === ix));
    if (s.pt && s.n) go(s.pt.clone().addScaledVector(s.n, 2.4), s.pt);

    const btn = $('pactions').querySelector('[data-open-showcase]');
    if (btn) btn.onclick = () => openShowcase(cat.id);
  }

  function openInfo(kind) {
    cur = -1;
    document.querySelectorAll('.dock .pill').forEach((b) => b.classList.remove('a'));
    $('next').style.display = 'none';

    if (kind === 'about') {
      const a = state.about;
      const links = (a.links || [])
        .map((l) => {
          const u = safeUrl(l.url);
          return u ? '<a class="pill sm primary" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>' : '';
        })
        .join('');
      showPanel(a.badge || '—', a.title || 'About', a.description, a.tags, links, '');
    } else {
      const c = state.contact;
      const btns = [];
      if (c.email) btns.push('<a class="pill sm primary" href="mailto:' + esc(c.email) + '">Email ↗</a>');
      if (c.whatsapp) {
        const wa = c.whatsapp.replace(/[^0-9]/g, '');
        if (wa) btns.push('<a class="pill sm primary" href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp ↗</a>');
      }
      if (c.instagram) {
        const ig = c.instagram.startsWith('http') ? c.instagram : 'https://instagram.com/' + c.instagram.replace(/^@/, '');
        if (safeUrl(ig)) btns.push('<a class="pill sm" href="' + esc(safeUrl(ig)) + '" target="_blank" rel="noopener">Instagram ↗</a>');
      }
      if (safeUrl(c.github)) btns.push('<a class="pill sm" href="' + esc(safeUrl(c.github)) + '" target="_blank" rel="noopener">GitHub ↗</a>');
      if (safeUrl(c.website)) btns.push('<a class="pill sm" href="' + esc(safeUrl(c.website)) + '" target="_blank" rel="noopener">Portfolio ↗</a>');

      const extraTags = [...(c.tags || [])];
      if (c.location) extraTags.unshift(c.location);
      showPanel(c.badge || '@', c.title || 'Contact', c.description, extraTags, btns.join(''), '');
    }
  }

  function backToBag() {
    cur = -1;
    $('panel').classList.remove('open');
    $('hero').classList.remove('off');
    ctl.autoRotate = true;
    document.querySelectorAll('.dock .pill').forEach((b) => b.classList.remove('a'));
    go(homePos, homeTgt);
  }

  // Projects Showcase
  function getSortedProjects() {
    return [...state.projects].sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
  }

  function getCategoryById(id) {
    return state.categories.find((c) => c.id === id);
  }

  function openShowcase(filterCatId) {
    activeFilter = filterCatId || 'all';
    $('showcaseModal').classList.add('open');
    $('showcaseModal').setAttribute('aria-hidden', 'false');
    renderShowcase();
  }

  function closeShowcase() {
    $('showcaseModal').classList.remove('open');
    $('showcaseModal').setAttribute('aria-hidden', 'true');
  }

  function renderShowcase() {
    const filtersEl = $('showcaseFilters');
    const allCount = state.projects.length;
    const pills = [
      { id: 'all', label: 'All (' + allCount + ')' },
      ...state.categories.map((c) => {
        const cnt = state.projects.filter((p) => p.categoryId === c.id).length;
        return { id: c.id, label: c.name + ' (' + cnt + ')' };
      })
    ];

    filtersEl.innerHTML = pills
      .map(
        (p) =>
          '<button class="pill sm ' +
          (activeFilter === p.id ? 'a' : '') +
          '" data-filter="' +
          esc(p.id) +
          '">' +
          esc(p.label) +
          '</button>'
      )
      .join('');
    filtersEl.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        activeFilter = b.dataset.filter;
        renderShowcase();
      };
    });

    const q = ($('showcaseSearch').value || '').trim().toLowerCase();
    const list = getSortedProjects().filter((p) => {
      if (activeFilter !== 'all' && p.categoryId !== activeFilter) return false;
      if (!q) return true;
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.summary || '').toLowerCase().includes(q) ||
        (p.liveUrl || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });

    const grid = $('showcaseGrid');
    if (!list.length) {
      grid.innerHTML =
        '<div class="card-box" style="grid-column:1/-1;text-align:center"><h3>No projects match</h3><p class="muted-text">Try another category or add a new project in Admin Studio.</p></div>';
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const cat = getCategoryById(p.categoryId);
        const live = safeUrl(p.liveUrl);
        const repo = safeUrl(p.repoUrl);
        const cover = p.image
          ? '<img class="proj-cover" src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">'
          : '<div class="proj-cover-placeholder"><span class="proj-cover-icon">' +
            esc(cat ? cat.icon : '✦') +
            '</span><span class="status-chip">' +
            (p.featured ? '★ Featured' : esc(cat ? cat.name : 'Project')) +
            '</span></div>';

        return (
          '<article class="proj-card">' +
          cover +
          '<div class="proj-body">' +
          '<div class="proj-meta"><span>' +
          esc(cat ? cat.name : p.categoryId) +
          (p.year ? ' · ' + esc(p.year) : '') +
          '</span><span class="status-chip ' +
          (p.status === 'Live' ? 'live' : '') +
          '">' +
          esc(p.status || 'Live') +
          '</span></div>' +
          '<h3>' +
          esc(p.title) +
          '</h3>' +
          '<p>' +
          esc(p.summary) +
          '</p>' +
          '<div class="tags">' +
          (p.tags || []).map((t) => '<span>' + esc(t) + '</span>').join('') +
          '</div>' +
          '<div class="proj-foot">' +
          (live
            ? '<a class="pill sm primary" href="' + esc(live) + '" target="_blank" rel="noopener">Open Live Site ↗</a>'
            : '') +
          (repo
            ? '<a class="pill sm" href="' + esc(repo) + '" target="_blank" rel="noopener">GitHub Repo</a>'
            : '') +
          '</div></div></article>'
        );
      })
      .join('');
  }

  // Admin Studio
  function openAdmin(initialTab) {
    $('adminModal').classList.add('open');
    $('adminModal').setAttribute('aria-hidden', 'false');
    if (adminUnlocked) {
      $('adminLoginView').style.display = 'none';
      $('adminWorkspace').style.display = 'flex';
      $('adminLogoutBtn').style.display = '';
      renderAdminAll();
      if (initialTab) switchAdminTab(initialTab);
    } else {
      $('adminLoginView').style.display = 'flex';
      $('adminWorkspace').style.display = 'none';
      $('adminLogoutBtn').style.display = 'none';
      $('loginError').textContent = '';
      $('loginUser').value = state.admin.username || 'admin';
      $('loginPass').value = '';
      setTimeout(() => $('loginPass').focus(), 50);
    }
  }

  function closeAdmin() {
    $('adminModal').classList.remove('open');
    $('adminModal').setAttribute('aria-hidden', 'true');
    if (location.hash === '#admin') history.replaceState(null, '', location.pathname + location.search);
  }

  function switchAdminTab(tabName) {
    document.querySelectorAll('#adminTabs .pill').forEach((b) => b.classList.toggle('a', b.dataset.tab === tabName));
    document.querySelectorAll('.admin-tab-pane').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + tabName));
  }

  function applyChangesLiveInUI() {
    saveDraftLocal();
    applyTheme();
    renderSiteCopy();
    rebuildBagSpots();
    if ($('showcaseModal').classList.contains('open')) renderShowcase();
    if (cur >= 0 && cur < state.categories.length) openCategory(cur);
    renderAdminAll();
  }

  function renderAdminAll() {
    renderAdminProjects();
    renderAdminCategories();
    populateSiteForm();
    populateAboutContactForm();
    populatePublishForm();
  }

  function renderAdminProjects() {
    const list = getSortedProjects();
    $('adminProjCount').textContent = list.length;

    const sel = $('pfCategory');
    const prevVal = sel.value;
    sel.innerHTML = state.categories.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>').join('');
    if (prevVal && state.categories.some((c) => c.id === prevVal)) sel.value = prevVal;

    const box = $('adminProjectList');
    box.innerHTML = list
      .map((p) => {
        const cat = getCategoryById(p.categoryId);
        return (
          '<div class="admin-item ' +
          (editingProjectId === p.id ? 'editing' : '') +
          '">' +
          '<div class="admin-item-info">' +
          '<h4>' +
          esc(p.title) +
          ' <span class="status-chip ' +
          (p.status === 'Live' ? 'live' : '') +
          '">' +
          esc(cat ? cat.name : p.categoryId) +
          '</span></h4>' +
          '<p>' +
          esc(p.liveUrl || p.repoUrl || p.summary) +
          '</p></div>' +
          '<div class="row-gap">' +
          '<button type="button" class="pill sm" data-edit-proj="' +
          esc(p.id) +
          '">Edit</button>' +
          '<button type="button" class="pill sm danger" data-del-proj="' +
          esc(p.id) +
          '">Delete</button>' +
          '</div></div>'
        );
      })
      .join('');

    box.querySelectorAll('[data-edit-proj]').forEach((b) => {
      b.onclick = () => loadProjectIntoForm(b.dataset.editProj);
    });
    box.querySelectorAll('[data-del-proj]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('Delete this project?')) return;
        state.projects = state.projects.filter((p) => p.id !== b.dataset.delProj);
        if (editingProjectId === b.dataset.delProj) resetProjectForm();
        applyChangesLiveInUI();
        toast('Project removed');
      };
    });
  }

  function loadProjectIntoForm(id) {
    const p = state.projects.find((x) => x.id === id);
    if (!p) return;
    editingProjectId = p.id;
    $('projFormTitle').textContent = 'Edit Project: ' + p.title;
    $('pfId').value = p.id;
    $('pfTitle').value = p.title || '';
    $('pfCategory').value = p.categoryId || (state.categories[0] && state.categories[0].id) || '';
    $('pfLiveUrl').value = p.liveUrl || '';
    $('pfRepoUrl').value = p.repoUrl || '';
    $('pfStatus').value = p.status || 'Live';
    $('pfYear').value = p.year || '2026';
    $('pfOrder').value = p.order || 1;
    $('pfSummary').value = p.summary || '';
    $('pfTags').value = (p.tags || []).join(', ');
    $('pfImage').value = p.image || '';
    $('pfFeatured').checked = !!p.featured;
    renderAdminProjects();
  }

  function resetProjectForm() {
    editingProjectId = null;
    $('projFormTitle').textContent = 'Add New Project';
    $('projectForm').reset();
    $('pfId').value = '';
    $('pfYear').value = String(new Date().getFullYear());
    $('pfOrder').value = state.projects.length + 1;
    $('pfStatus').value = 'Live';
    if (state.categories[0]) $('pfCategory').value = state.categories[0].id;
    renderAdminProjects();
  }

  function renderAdminCategories() {
    $('adminCatCount').textContent = state.categories.length;
    const box = $('adminCategoryList');
    box.innerHTML = state.categories
      .map((c) => {
        const cnt = state.projects.filter((p) => p.categoryId === c.id).length;
        return (
          '<div class="admin-item ' +
          (editingCategoryId === c.id ? 'editing' : '') +
          '">' +
          '<div class="admin-item-info">' +
          '<h4><span>' +
          esc(c.icon) +
          '</span> ' +
          esc(c.name) +
          ' <span class="status-chip">' +
          cnt +
          ' works</span></h4>' +
          '<p>' +
          (c.showOnBag !== false ? 'On 3D Bag (angle ' + Number(c.az).toFixed(2) + ', height ' + Number(c.h).toFixed(2) + ')' : 'Showcase / Dock only') +
          '</p></div>' +
          '<div class="row-gap">' +
          '<button type="button" class="pill sm" data-edit-cat="' +
          esc(c.id) +
          '">Edit</button>' +
          '<button type="button" class="pill sm danger" data-del-cat="' +
          esc(c.id) +
          '">Delete</button>' +
          '</div></div>'
        );
      })
      .join('');

    box.querySelectorAll('[data-edit-cat]').forEach((b) => {
      b.onclick = () => loadCategoryIntoForm(b.dataset.editCat);
    });
    box.querySelectorAll('[data-del-cat]').forEach((b) => {
      b.onclick = () => {
        if (state.categories.length <= 1) {
          toast('Keep at least one category.');
          return;
        }
        if (!confirm('Delete this category? Projects in it will stay but need a new category.')) return;
        state.categories = state.categories.filter((c) => c.id !== b.dataset.delCat);
        if (editingCategoryId === b.dataset.delCat) resetCategoryForm();
        applyChangesLiveInUI();
        toast('Category deleted');
      };
    });
  }

  function loadCategoryIntoForm(id) {
    const c = state.categories.find((x) => x.id === id);
    if (!c) return;
    editingCategoryId = c.id;
    $('catFormTitle').textContent = 'Edit Category: ' + c.name;
    $('cfId').value = c.id;
    $('cfName').value = c.name || '';
    $('cfIcon').value = c.icon || '✦';
    $('cfDesc').value = c.description || '';
    $('cfTags').value = (c.tags || []).join(', ');
    $('cfShowOnBag').checked = c.showOnBag !== false;
    $('cfAz').value = Number(c.az) || 0;
    $('cfH').value = Number(c.h) || 0.55;
    $('cfAzVal').textContent = Number($('cfAz').value).toFixed(2);
    $('cfHVal').textContent = Number($('cfH').value).toFixed(2);
    renderAdminCategories();
  }

  function resetCategoryForm() {
    editingCategoryId = null;
    $('catFormTitle').textContent = 'Add New Category';
    $('categoryForm').reset();
    $('cfId').value = '';
    $('cfShowOnBag').checked = true;
    $('cfAz').value = '0';
    $('cfH').value = '0.55';
    $('cfAzVal').textContent = '0.00';
    $('cfHVal').textContent = '0.55';
    renderAdminCategories();
  }

  function populateSiteForm() {
    const s = state.site;
    const t = state.theme;
    $('sfBrand').value = s.brand || '';
    $('sfBgWord').value = s.bgWord || '';
    $('sfPageTitle').value = s.pageTitle || '';
    $('sfEyebrow').value = s.eyebrow || '';
    $('sfGhUser').value = s.githubUser || 'Protapi7';
    $('sfHeroTitle').value = s.heroTitle || '';
    $('sfHeroDesc').value = s.heroDesc || '';
    $('sfShowHeroTags').checked = s.showHeroTags !== false;

    $('tfMode').value = t.mode || 'auto';
    $('tfLightAcc').value = (t.light && t.light.acc) || '#b4481f';
    $('tfLightBg').value = (t.light && t.light.bg) || '#efe5d3';
    $('tfDarkAcc').value = (t.dark && t.dark.acc) || '#ef8450';
    $('tfDarkBg').value = (t.dark && t.dark.bg) || '#17110d';
    $('tfDarkInk').value = (t.dark && t.dark.ink) || '#f4e9d7';
  }

  function populateAboutContactForm() {
    const a = state.about;
    const c = state.contact;
    $('afDesc').value = a.description || '';
    $('afTags').value = (a.tags || []).join(', ');
    $('cfContactDesc').value = c.description || '';
    $('cfEmail').value = c.email || '';
    $('cfWhatsapp').value = c.whatsapp || '';
    $('cfInstagram').value = c.instagram || '';
    $('cfGithub').value = c.github || '';
    $('cfWebsite').value = c.website || '';
    $('cfLocation').value = c.location || '';
    $('cfContactTags').value = (c.tags || []).join(', ');
  }

  function populatePublishForm() {
    $('pubOwner').value = state.site.githubUser || 'Protapi7';
    $('pubRepo').value = state.site.githubRepo || 'protapi-portfolio';
    $('pubBranch').value = state.site.githubBranch || 'main';
    $('secUser').value = state.admin.username || 'admin';
    const savedTok = localStorage.getItem(TOKEN_KEY);
    if (savedTok) $('pubToken').value = savedTok;
  }

  // Sync GitHub Repositories & Live Pages
  async function syncGitHubRepos() {
    const user = ($('sfGhUser').value || state.site.githubUser || 'Protapi7').trim();
    const box = $('githubSyncBox');
    box.style.display = 'block';
    box.innerHTML = 'Fetching repositories and live GitHub Pages for <b>' + esc(user) + '</b>…';

    try {
      const res = await fetch('https://api.github.com/users/' + encodeURIComponent(user) + '/repos?per_page=100&sort=updated');
      if (!res.ok) throw new Error('GitHub API returned ' + res.status);
      const repos = await res.json();

      if (!Array.isArray(repos) || !repos.length) {
        box.innerHTML = 'No public repositories found for <b>' + esc(user) + '</b>.';
        return;
      }

      const itemsHtml = repos
        .map((r) => {
          const pagesUrl = r.has_pages ? 'https://' + user.toLowerCase() + '.github.io/' + r.name + '/' : '';
          const liveUrl = safeUrl(r.homepage) || pagesUrl;
          const already = state.projects.find(
            (p) =>
              (p.repoUrl && p.repoUrl.toLowerCase() === r.html_url.toLowerCase()) ||
              (liveUrl && p.liveUrl && p.liveUrl.toLowerCase() === liveUrl.toLowerCase())
          );
          return (
            '<div class="sync-item">' +
            '<div style="min-width:0;flex:1"><b>' +
            esc(r.name) +
            '</b> ' +
            (liveUrl ? '<span class="status-chip live">Live Site</span>' : '<span class="status-chip">Repo Only</span>') +
            '<div class="muted-text" style="margin:2px 0 0">' +
            esc(liveUrl || r.html_url) +
            '</div></div>' +
            (already
              ? '<button type="button" class="pill sm" data-sync-edit="' + esc(already.id) + '">Linked ✓</button>'
              : '<button type="button" class="pill sm primary" data-sync-add="' + esc(r.name) + '">+ Import</button>') +
            '</div>'
          );
        })
        .join('');

      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong>GitHub Repositories (' +
        repos.length +
        ')</strong><button type="button" class="pill sm" id="closeSyncBox">Hide</button></div>' +
        itemsHtml;

      $('closeSyncBox').onclick = () => {
        box.style.display = 'none';
      };

      box.querySelectorAll('[data-sync-edit]').forEach((b) => {
        b.onclick = () => loadProjectIntoForm(b.dataset.syncEdit);
      });

      box.querySelectorAll('[data-sync-add]').forEach((b) => {
        b.onclick = () => {
          const r = repos.find((x) => x.name === b.dataset.syncAdd);
          if (!r) return;
          const pagesUrl = r.has_pages ? 'https://' + user.toLowerCase() + '.github.io/' + r.name + '/' : '';
          const liveUrl = safeUrl(r.homepage) || pagesUrl;
          const defaultCat = state.categories.find((c) => c.id === 'programmer')?.id || state.categories[0]?.id || 'programmer';
          const newProj = {
            id: 'proj-' + slugify(r.name) + '-' + Date.now().toString(36),
            title: r.name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()),
            categoryId: defaultCat,
            summary: r.description || 'Web project hosted on GitHub' + (liveUrl ? ' with a live GitHub Pages site.' : '.'),
            liveUrl: liveUrl,
            repoUrl: r.html_url,
            image: '',
            tags: [r.language, liveUrl ? 'GitHub Pages' : 'GitHub'].filter(Boolean),
            year: String(new Date(r.pushed_at || Date.now()).getFullYear()),
            status: liveUrl ? 'Live' : 'In Progress',
            featured: false,
            order: state.projects.length + 1
          };
          state.projects.push(newProj);
          applyChangesLiveInUI();
          loadProjectIntoForm(newProj.id);
          syncGitHubRepos();
          toast('Imported ' + newProj.title);
        };
      });
    } catch (err) {
      box.innerHTML = '<span class="error-text">Failed to sync GitHub repos: ' + esc(err.message) + '</span>';
    }
  }

  // Direct Live Publish to GitHub via Contents API
  async function publishToGitHub() {
    const owner = ($('pubOwner').value || '').trim();
    const repo = ($('pubRepo').value || '').trim();
    const branch = ($('pubBranch').value || 'main').trim();
    const token = ($('pubToken').value || '').trim();
    const message = ($('pubMessage').value || 'Update portfolio via Admin Studio').trim();
    const box = $('publishStatusBox');

    if (!owner || !repo || !token) {
      box.style.display = 'block';
      box.innerHTML = '<span class="error-text">Please enter GitHub Owner, Repository, and Personal Access Token.</span>';
      return;
    }

    if ($('pubRememberToken').checked) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);

    state.site.githubUser = owner;
    state.site.githubRepo = repo;
    state.site.githubBranch = branch;

    box.style.display = 'block';
    box.innerHTML = 'Publishing updated <code>data/portfolio.json</code> to <b>' + esc(owner + '/' + repo) + '</b>…';

    const apiBase = 'https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/contents/data/portfolio.json';
    const headers = {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };

    try {
      let existingSha = undefined;
      const getRes = await fetch(apiBase + '?ref=' + encodeURIComponent(branch), { headers });
      if (getRes.ok) {
        const meta = await getRes.json();
        existingSha = meta.sha;
      } else if (getRes.status !== 404) {
        const errData = await getRes.json().catch(() => ({}));
        throw new Error(errData.message || 'GitHub GET failed (' + getRes.status + ')');
      }

      const jsonText = JSON.stringify(state, null, 2) + '\n';
      const contentB64 = btoa(unescape(encodeURIComponent(jsonText)));

      const putRes = await fetch(apiBase, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message,
          content: contentB64,
          branch,
          sha: existingSha
        })
      });

      const putData = await putRes.json();
      if (!putRes.ok) throw new Error(putData.message || 'GitHub PUT failed (' + putRes.status + ')');

      localStorage.removeItem(DRAFT_KEY);
      hasDraft = false;
      updateDraftBadge();

      const commitUrl = putData.commit && putData.commit.html_url ? putData.commit.html_url : '';
      const pagesUrl = 'https://' + owner.toLowerCase() + '.github.io/' + repo + '/';
      box.innerHTML =
        '<strong>✅ Published Live!</strong> GitHub Pages will finish rebuilding in ~30–60 seconds.<br>' +
        (commitUrl ? '<a href="' + esc(commitUrl) + '" target="_blank" rel="noopener">View Commit ↗</a> · ' : '') +
        '<a href="' + esc(pagesUrl) + '" target="_blank" rel="noopener">Open Live Site ↗</a>';
      toast('Published live to GitHub!');
    } catch (err) {
      box.innerHTML = '<span class="error-text">Publish failed: ' + esc(err.message) + '</span>';
    }
  }

  async function checkPagesStatus() {
    const owner = ($('pubOwner').value || '').trim();
    const repo = ($('pubRepo').value || '').trim();
    const token = ($('pubToken').value || '').trim();
    const box = $('publishStatusBox');
    box.style.display = 'block';
    box.innerHTML = 'Checking GitHub Pages status…';
    try {
      const headers = { Accept: 'application/vnd.github+json' };
      if (token) headers.Authorization = 'Bearer ' + token;
      const res = await fetch('https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/pages', { headers });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'HTTP ' + res.status);
      box.innerHTML =
        'Pages Status: <b>' +
        esc(data.status || 'unknown') +
        '</b> · URL: <a href="' +
        esc(data.html_url) +
        '" target="_blank" rel="noopener">' +
        esc(data.html_url) +
        '</a>';
    } catch (err) {
      box.innerHTML = '<span class="error-text">Could not read Pages status: ' + esc(err.message) + '</span>';
    }
  }

  // Image Upload Compression
  function handleImageUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 800;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        $('pfImage').value = canvas.toDataURL('image/jpeg', 0.78);
        toast('Image compressed & attached');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Event Wiring
  function wireEvents() {
    $('close').onclick = backToBag;
    $('next').onclick = () => {
      if (state.categories.length) openCategory((cur + 1) % state.categories.length);
    };
    $('bAbout').onclick = () => openInfo('about');
    $('bContact').onclick = () => openInfo('contact');
    $('bTheme').onclick = toggleTheme;
    $('bProjects').onclick = () => openShowcase('all');
    $('heroProjectsBtn').onclick = () => openShowcase('all');
    $('closeShowcase').onclick = closeShowcase;
    $('showcaseSearch').oninput = renderShowcase;
    $('showcaseAddBtn').onclick = () => {
      closeShowcase();
      openAdmin('projects');
    };

    $('bAdmin').onclick = () => openAdmin();
    $('closeAdmin').onclick = closeAdmin;

    $('adminLogoutBtn').onclick = () => {
      adminUnlocked = false;
      sessionStorage.removeItem(AUTH_KEY);
      openAdmin();
      toast('Admin Studio locked');
    };

    $('adminLoginForm').onsubmit = async (e) => {
      e.preventDefault();
      const user = ($('loginUser').value || '').trim();
      const pass = $('loginPass').value || '';
      const hash = await sha256Hex(pass);
      if (user === (state.admin.username || 'admin') && hash === state.admin.passHash) {
        adminUnlocked = true;
        sessionStorage.setItem(AUTH_KEY, '1');
        openAdmin();
        toast('Welcome back, ' + user);
      } else {
        $('loginError').textContent = 'Invalid username or password.';
      }
    };

    document.querySelectorAll('#adminTabs .pill').forEach((btn) => {
      btn.onclick = () => switchAdminTab(btn.dataset.tab);
    });

    $('btnSaveDraft').onclick = () => {
      saveDraftLocal();
      toast('Saved draft in this browser');
    };
    $('btnQuickPublish').onclick = () => {
      switchAdminTab('publish');
      const tok = ($('pubToken').value || '').trim();
      if (tok) publishToGitHub();
      else toast('Enter your GitHub Token below to publish live');
    };

    $('btnNewProject').onclick = resetProjectForm;
    $('pfResetBtn').onclick = resetProjectForm;
    $('btnSyncGithub').onclick = syncGitHubRepos;
    $('pfImageFile').onchange = (e) => handleImageUpload(e.target.files[0]);

    $('projectForm').onsubmit = (e) => {
      e.preventDefault();
      const id = $('pfId').value || 'proj-' + slugify($('pfTitle').value) + '-' + Date.now().toString(36);
      const proj = {
        id,
        title: $('pfTitle').value.trim(),
        categoryId: $('pfCategory').value,
        liveUrl: $('pfLiveUrl').value.trim(),
        repoUrl: $('pfRepoUrl').value.trim(),
        status: $('pfStatus').value,
        year: $('pfYear').value.trim(),
        order: Number($('pfOrder').value) || state.projects.length + 1,
        summary: $('pfSummary').value.trim(),
        tags: splitTags($('pfTags').value),
        image: $('pfImage').value.trim(),
        featured: $('pfFeatured').checked
      };
      const idx = state.projects.findIndex((p) => p.id === id);
      if (idx >= 0) state.projects[idx] = proj;
      else state.projects.push(proj);
      editingProjectId = id;
      $('pfId').value = id;
      applyChangesLiveInUI();
      toast('Project saved');
    };

    $('btnNewCategory').onclick = resetCategoryForm;
    $('cfResetBtn').onclick = resetCategoryForm;
    $('cfAz').oninput = () => {
      $('cfAzVal').textContent = Number($('cfAz').value).toFixed(2);
    };
    $('cfH').oninput = () => {
      $('cfHVal').textContent = Number($('cfH').value).toFixed(2);
    };

    $('categoryForm').onsubmit = (e) => {
      e.preventDefault();
      const existingId = $('cfId').value;
      const name = $('cfName').value.trim();
      let id = existingId || slugify(name);
      if (!existingId && state.categories.some((c) => c.id === id)) id += '-' + Date.now().toString(36);

      const cat = {
        id,
        name,
        icon: $('cfIcon').value.trim() || '✦',
        description: $('cfDesc').value.trim(),
        tags: splitTags($('cfTags').value),
        showOnBag: $('cfShowOnBag').checked,
        az: Number($('cfAz').value) || 0,
        h: Number($('cfH').value) || 0.55
      };
      const idx = state.categories.findIndex((c) => c.id === id);
      if (idx >= 0) state.categories[idx] = cat;
      else state.categories.push(cat);
      editingCategoryId = id;
      $('cfId').value = id;
      applyChangesLiveInUI();
      toast('Category saved & 3D bag updated');
    };

    $('siteForm').onsubmit = (e) => {
      e.preventDefault();
      state.site.brand = $('sfBrand').value.trim() || 'PROTAPI';
      state.site.bgWord = $('sfBgWord').value.trim() || state.site.brand;
      state.site.pageTitle = $('sfPageTitle').value.trim() || 'Protapi — Portfolio';
      state.site.eyebrow = $('sfEyebrow').value.trim();
      state.site.githubUser = $('sfGhUser').value.trim() || 'Protapi7';
      state.site.heroTitle = $('sfHeroTitle').value;
      state.site.heroDesc = $('sfHeroDesc').value;
      state.site.showHeroTags = $('sfShowHeroTags').checked;

      state.theme.mode = $('tfMode').value;
      localStorage.removeItem(THEME_KEY);
      state.theme.light.acc = $('tfLightAcc').value;
      state.theme.light.bg = $('tfLightBg').value;
      state.theme.dark.acc = $('tfDarkAcc').value;
      state.theme.dark.bg = $('tfDarkBg').value;
      state.theme.dark.ink = $('tfDarkInk').value;
      applyChangesLiveInUI();
      toast('Site & theme settings applied');
    };

    $('aboutContactForm').onsubmit = (e) => {
      e.preventDefault();
      state.about.description = $('afDesc').value.trim();
      state.about.tags = splitTags($('afTags').value);
      state.contact.description = $('cfContactDesc').value.trim();
      state.contact.email = $('cfEmail').value.trim();
      state.contact.whatsapp = $('cfWhatsapp').value.trim();
      state.contact.instagram = $('cfInstagram').value.trim();
      state.contact.github = $('cfGithub').value.trim();
      state.contact.website = $('cfWebsite').value.trim();
      state.contact.location = $('cfLocation').value.trim();
      state.contact.tags = splitTags($('cfContactTags').value);
      applyChangesLiveInUI();
      toast('About & Contact updated');
    };

    $('btnPublishGithub').onclick = publishToGitHub;
    $('btnCheckPages').onclick = checkPagesStatus;

    $('btnDownloadJson').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'portfolio.json';
      a.click();
      URL.revokeObjectURL(a.href);
    };

    $('btnCopyJson').onclick = async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
        toast('Copied portfolio.json to clipboard');
      } catch (_) {
        toast('Copy failed — use Download instead');
      }
    };

    $('importJsonFile').onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          state = normalizeData(JSON.parse(r.result));
          applyChangesLiveInUI();
          toast('Imported JSON configuration');
        } catch (err) {
          toast('Invalid JSON file: ' + err.message);
        }
      };
      r.readAsText(f);
    };

    $('btnResetDraft').onclick = async () => {
      if (!confirm('Discard local draft changes and reload live published portfolio?')) return;
      localStorage.removeItem(DRAFT_KEY);
      hasDraft = false;
      await loadPortfolioData();
      applyTheme();
      renderSiteCopy();
      rebuildBagSpots();
      renderAdminAll();
      toast('Reloaded live portfolio');
    };

    $('securityForm').onsubmit = async (e) => {
      e.preventDefault();
      const newUser = $('secUser').value.trim();
      const newPass = $('secPass').value;
      if (!newUser) return;
      state.admin.username = newUser;
      if (newPass) state.admin.passHash = await sha256Hex(newPass);
      $('secPass').value = '';
      saveDraftLocal();
      toast('Admin login updated (publish live to apply globally)');
    };

    ctl.addEventListener('start', () => {
      ctl.autoRotate = false;
      tween = null;
    });

    addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('adminModal').classList.contains('open')) closeAdmin();
        else if ($('showcaseModal').classList.contains('open')) closeShowcase();
      }
    });
  }

  // Render Loop
  const v = new THREE.Vector3(),
    tc = new THREE.Vector3();
  (function loop() {
    requestAnimationFrame(loop);
    if (tween) {
      cam.position.lerp(tween.p, 0.07);
      ctl.target.lerp(tween.t, 0.07);
      if (cam.position.distanceTo(tween.p) < 0.01) tween = null;
    }
    ctl.update();
    spots.forEach((s) => {
      if (!s.el || !s.pt || !s.n) return;
      v.copy(s.pt).project(cam);
      tc.copy(cam.position).sub(s.pt).normalize();
      s.el.classList.toggle('on', s.n.dot(tc) > 0.25 && v.z < 1);
      s.el.style.transform = 'translate(' + ((v.x + 1) / 2) * innerWidth + 'px,' + ((1 - v.y) / 2) * innerHeight + 'px)';
    });
    renderer.render(scene, cam);
  })();

  // Boot
  (async function init() {
    buildBag();
    wireEvents();
    await loadPortfolioData();
    applyTheme();
    renderSiteCopy();
    rebuildBagSpots();
    if (location.hash === '#admin') openAdmin();
  })();
})();
