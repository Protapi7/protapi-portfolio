(function () {
  'use strict';

  const D = window.D;
  const $ = (id) => document.getElementById(id);
  const DRAFT_KEY = 'protapi_portfolio_draft_v2';
  const TOKEN_KEY = 'protapi_gh_token_v1';
  const THEME_KEY = 'protapi_theme_pref_v1';
  const AUTH_KEY = 'protapi_admin_unlocked_v1';

  const DEFAULT_DATA = {
    version: 2,
    site: {
      brand: 'PROTAPI',
      bgWord: 'PROO',
      pageTitle: 'Protapi — Portfolio',
      eyebrow: 'Portfolio · 2001',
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
      passHash: '339cdeac93f511d7e32d4b5be0528a946736f585e19421fa5ca7fb9bec442126',
      encryptedVault: ''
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
        experienceType: 'projects',
        subcategories: ['Web Apps', '3D & Creative', 'AI & Tools'],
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
        experienceType: 'mixed',
        subcategories: ['UI / UX', 'Branding', 'Posters'],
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
        experienceType: 'gallery',
        subcategories: ['Island & Sea', 'Landscape', 'Portrait', 'Street'],
        az: 1.5708,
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
        experienceType: 'videos',
        subcategories: ['Short Films', 'Reels', 'Drone & Travel'],
        az: -1.5708,
        h: 0.55,
        showOnBag: true,
        description: 'Short films, reels and stories — shot, cut and colour-graded from start to finish.',
        tags: ['Filming', 'Editing', 'Colour grade', 'Reels']
      },
      {
        id: 'painter',
        name: 'Painter',
        icon: '✎',
        experienceType: 'gallery',
        subcategories: ['Acrylic', 'Watercolour', 'Sketching'],
        az: Math.PI,
        h: 0.5,
        showOnBag: true,
        description: 'Brush, colour and canvas — the slow, hands-on side of my creativity where nothing is rushed.',
        tags: ['Acrylic', 'Watercolour', 'Sketching', 'Canvas']
      },
      {
        id: 'writings',
        name: 'Writings',
        icon: 'ʚ♡ɞ',
        experienceType: 'writings',
        subcategories: ['Poems', 'Short Stories', 'Essays & Blogs'],
        az: -2.35,
        h: 0.68,
        showOnBag: true,
        description: 'Poems, stories, and personal reflections — read full pieces or explore my writing blog.',
        tags: ['Poems', 'Stories', 'Blogging']
      }
    ],
    projects: [
      {
        id: 'proj-cipherhub',
        title: 'CipherHub',
        categoryId: 'programmer',
        subcategory: 'Web Apps',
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
        subcategory: 'AI & Tools',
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
        subcategory: 'AI & Tools',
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
        subcategory: 'Web Apps',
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
        subcategory: '3D & Creative',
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
        subcategory: '3D & Creative',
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
        subcategory: 'UI / UX',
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
      },
      {
        id: 'proj-lakexplorer-mx4ajjiy',
        title: 'LakExplorer',
        categoryId: 'programmer',
        subcategory: 'Web Apps',
        liveUrl: 'https://lakexplorer007.github.io/lakexplorer/',
        repoUrl: 'https://github.com/lakexplorer007/lakexplorer',
        status: 'Live',
        year: '2026',
        order: 1,
        summary:
          'Book ready-made packages across all 8 islands (Agatti, Kadmat, Kalpeni, Minicoy, Amini, Kiltan, Chetlat, Kavaratti) or book scuba, beach stays, drone shoots and rentals. Instant confirmation via WhatsApp & secure QR.',
        tags: ['JavaScript', 'HTML', 'CSS'],
        image: '',
        featured: true
      },
      {
        id: 'proj-identity-mx4c2hsg',
        title: 'Identity',
        categoryId: 'writings',
        subcategory: 'Short Stories',
        liveUrl: 'https://mjwritingsamini.blogspot.com/',
        repoUrl: '',
        status: 'Live',
        year: '2026',
        order: 1,
        summary: 'Story blog exploring identity, island life, and personal reflections.',
        content: '',
        tags: ['Blog', 'Stories'],
        image: '',
        featured: false
      }
    ]
  };

  let state = clone(DEFAULT_DATA);
  let hasDraft = false;
  let adminUnlocked = sessionStorage.getItem(AUTH_KEY) === '1';
  let activeFilter = 'all';
  let activeSubfilter = 'all';
  let activePanelSub = 'all';
  let editingProjectId = null;
  let editingCategoryId = null;
  let lightboxItems = [];
  let lightboxIdx = 0;
  let readerItems = [];
  let readerIdx = 0;
  let readerFontSize = 18;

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
    if (/^(https?:|mailto:|tel:|data:image\/)/i.test(trimmed)) return trimmed;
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

  // SHA-256 + WebCrypto AES-GCM Vault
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

  function bytesToB64(bytes) {
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function b64ToBytes(b64Str) {
    const bin = atob(b64Str);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deriveVaultKey(password, salt) {
    const baseKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptTokenVault(token, password) {
    if (!window.crypto || !window.crypto.subtle) throw new Error('WebCrypto requires HTTPS or localhost.');
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveVaultKey(password, salt);
    const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(token));
    return JSON.stringify({
      v: 1,
      salt: bytesToB64(salt),
      iv: bytesToB64(iv),
      data: bytesToB64(new Uint8Array(cipher))
    });
  }

  async function decryptTokenVault(vaultStr, password) {
    if (!vaultStr || !window.crypto || !window.crypto.subtle) return '';
    const v = JSON.parse(vaultStr);
    const salt = b64ToBytes(v.salt);
    const iv = b64ToBytes(v.iv);
    const data = b64ToBytes(v.data);
    const key = await deriveVaultKey(password, salt);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
    return new TextDecoder().decode(plain);
  }

  // Video URL helpers
  function parseVideoEmbed(url) {
    if (!url) return null;
    const u = String(url).trim();
    let m = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
    if (m) {
      return {
        kind: 'iframe',
        src: 'https://www.youtube.com/embed/' + m[1] + '?autoplay=1&rel=0',
        thumb: 'https://img.youtube.com/vi/' + m[1] + '/hqdefault.jpg'
      };
    }
    m = u.match(/vimeo\.com\/(\d+)/);
    if (m) {
      return {
        kind: 'iframe',
        src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1',
        thumb: ''
      };
    }
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(u)) {
      return { kind: 'video', src: u, thumb: '' };
    }
    return { kind: 'external', src: u, thumb: '' };
  }

  function getItemThumbnail(p) {
    if (p.image) return safeUrl(p.image);
    const v = parseVideoEmbed(p.videoUrl || p.liveUrl);
    if (v && v.thumb) return v.thumb;
    return '';
  }

  function estimateReadTime(text) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
    if (!words) return '';
    const mins = Math.max(1, Math.round(words / 180));
    return mins + ' min read · ' + words + ' words';
  }

  // Data Normalization & Storage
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
    if (Array.isArray(raw.categories) && raw.categories.length) {
      merged.categories = raw.categories.map((c) => ({
        experienceType: inferExperienceType(c),
        subcategories: [],
        showOnBag: true,
        tags: [],
        ...c
      }));
    }
    if (Array.isArray(raw.projects)) {
      merged.projects = raw.projects.map((p) => ({
        subcategory: '',
        videoUrl: '',
        duration: '',
        meta: '',
        location: '',
        content: '',
        tags: [],
        ...p
      }));
    }
    return merged;
  }

  function inferExperienceType(cat) {
    if (cat.experienceType) return cat.experienceType;
    const id = (cat.id || '').toLowerCase();
    if (id.includes('photo') || id.includes('paint') || id.includes('art')) return 'gallery';
    if (id.includes('video') || id.includes('film')) return 'videos';
    if (id.includes('writ') || id.includes('poem') || id.includes('blog')) return 'writings';
    if (id.includes('design')) return 'mixed';
    return 'projects';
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
    updateStatusBadges();
  }

  function updateStatusBadges() {
    const db = $('draftBadge');
    if (db) db.style.display = hasDraft ? 'inline-flex' : 'none';
    const gb = $('ghConnBadge');
    if (gb) {
      const hasTok = !!(localStorage.getItem(TOKEN_KEY) || ($('pubToken') && $('pubToken').value.trim()));
      gb.textContent = hasTok ? 'GitHub: Connected ✓' : 'GitHub: Not Linked';
      gb.classList.toggle('ok', hasTok);
    }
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

  function computeBagPoint(azVal, hVal) {
    const az = Number(azVal) || 0;
    const h = Number(hVal) || 0.55;
    if (!bagMesh) return null;
    const rc = new THREE.Raycaster();
    const y = bagBB.min.y + bagSize.y * h;
    const R = Math.max(bagSize.x, bagSize.z) * 2;
    const o = new THREE.Vector3(bagCenter.x + Math.sin(az) * R, y, bagCenter.z + Math.cos(az) * R);
    const d = new THREE.Vector3(-Math.sin(az), 0, -Math.cos(az));
    rc.set(o, d);
    const hit = rc.intersectObject(bagMesh)[0];
    let pt, n;
    if (hit) {
      pt = hit.point.clone();
      n = hit.face.normal.clone().transformDirection(bagMesh.matrixWorld);
      if (n.dot(d) > 0) n.negate();
    } else {
      n = d.clone().negate();
      pt = bagCenter.clone().addScaledVector(n, Math.max(bagSize.x, bagSize.z) / 2);
    }
    pt.addScaledVector(n, 0.03);
    return { pt, n };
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

    state.categories.forEach((cat, ix) => {
      const numLabel = (ix + 1 < 10 ? '0' : '') + (ix + 1);
      let pt = null,
        n = null,
        el = null;

      if (bagMesh && cat.showOnBag !== false) {
        const res = computeBagPoint(cat.az, cat.h);
        if (res) {
          pt = res.pt;
          n = res.n;
          el = document.createElement('div');
          el.className = 'tat';
          el.innerHTML = '<b>' + esc(cat.icon || '✦') + '</b><span>' + esc(cat.name) + '</span>';
          el.onclick = () => openCategory(ix);
          document.body.appendChild(el);
        }
      }

      spots.push({ cat, pt, n, el });

      const bt = document.createElement('button');
      bt.className = 'pill';
      bt.innerHTML = '<small>' + numLabel + '</small>' + esc(cat.name);
      bt.onclick = () => openCategory(ix);
      dock.appendChild(bt);
    });
  }

  // Category & Subcategory helpers
  function getSortedProjects() {
    return [...state.projects].sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
  }

  function getCategoryById(id) {
    return state.categories.find((c) => c.id === id);
  }

  function getSubcategoriesForCategory(cat) {
    if (!cat) return [];
    const set = new Set(cat.subcategories || []);
    state.projects.forEach((p) => {
      if (p.categoryId === cat.id && p.subcategory) set.add(p.subcategory);
    });
    return Array.from(set);
  }

  function getExperienceLabel(exp) {
    if (exp === 'gallery') return 'Photo & Art Gallery';
    if (exp === 'videos') return 'Video Cinema';
    if (exp === 'writings') return 'Reading Room';
    if (exp === 'projects') return 'Live Projects';
    return 'Showcase';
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
    updateStatusBadges();
  }

  function showPanel(badge, title, desc, tags, subcatsHtml, actionsHtml, worksHtml) {
    $('pn').textContent = badge;
    $('pt').textContent = title;
    $('pd').textContent = desc;
    $('pg').innerHTML = (tags || []).map((x) => '<span>' + esc(x) + '</span>').join('');
    $('psubcats').innerHTML = subcatsHtml || '';
    $('pactions').innerHTML = actionsHtml || '';
    $('pworks').innerHTML = worksHtml || '';
    $('panel').classList.add('open');
    $('hero').classList.add('off');
    $('hint').style.opacity = 0;
    ctl.autoRotate = false;
  }

  function renderPanelWorks(cat) {
    const allWorks = getSortedProjects().filter((p) => p.categoryId === cat.id);
    const works = activePanelSub === 'all' ? allWorks : allWorks.filter((p) => p.subcategory === activePanelSub);
    const exp = inferExperienceType(cat);

    if (!works.length) {
      return (
        '<div class="panel-works-head"><span>Items (0)</span></div>' +
        '<p style="margin:0;font-size:13px">No items in this view yet. Add items via <b>Admin → Items &amp; Works</b>.</p>'
      );
    }

    return (
      '<div class="panel-works-head"><span>' +
      esc(getExperienceLabel(exp)) +
      ' (' +
      works.length +
      ')</span></div>' +
      works
        .map((p) => {
          const thumb = getItemThumbnail(p);
          const live = safeUrl(p.liveUrl);
          const repo = safeUrl(p.repoUrl);
          const hasVid = !!(p.videoUrl || (exp === 'videos' && live));
          const hasWriting = !!(p.content && p.content.trim());

          const buttons = [];
          if (thumb && (exp === 'gallery' || exp === 'mixed')) {
            buttons.push('<button type="button" class="pill xs primary" data-panel-lightbox="' + esc(p.id) + '">View Fullscreen ↗</button>');
          }
          if (hasVid) {
            buttons.push('<button type="button" class="pill xs primary" data-panel-video="' + esc(p.id) + '">Watch ▶</button>');
          }
          if (hasWriting) {
            buttons.push('<button type="button" class="pill xs primary" data-panel-read="' + esc(p.id) + '">Read Piece ↗</button>');
          }
          if (live) {
            buttons.push(
              '<a class="pill xs ' +
                (buttons.length ? '' : 'primary') +
                '" href="' +
                esc(live) +
                '" target="_blank" rel="noopener">' +
                (exp === 'writings' ? 'Open Blog ↗' : 'Live Site ↗') +
                '</a>'
            );
          }
          if (repo) {
            buttons.push('<a class="pill xs" href="' + esc(repo) + '" target="_blank" rel="noopener">GitHub</a>');
          }

          return (
            '<div class="mini-work">' +
            (thumb ? '<img class="mini-work-thumb" src="' + esc(thumb) + '" alt="' + esc(p.title) + '">' : '') +
            '<div class="mini-work-top"><h4>' +
            esc(p.title) +
            '</h4><span class="status-chip ' +
            (p.status === 'Live' ? 'live' : '') +
            '">' +
            esc(p.subcategory || p.status || 'Live') +
            '</span></div>' +
            '<p>' +
            esc(p.summary) +
            '</p>' +
            '<div class="mini-work-links">' +
            buttons.join('') +
            '</div></div>'
          );
        })
        .join('')
    );
  }

  function openCategory(ix, keepSub) {
    if (!state.categories.length) return;
    cur = ix;
    if (!keepSub) activePanelSub = 'all';
    const s = spots[ix];
    const cat = s.cat;
    const numLabel = (ix + 1 < 10 ? '0' : '') + (ix + 1);
    const exp = inferExperienceType(cat);
    const subs = getSubcategoriesForCategory(cat);

    const subcatsHtml = subs.length
      ? '<button type="button" class="pill xs ' +
        (activePanelSub === 'all' ? 'a' : '') +
        '" data-panel-sub="all">All</button>' +
        subs
          .map(
            (sub) =>
              '<button type="button" class="pill xs ' +
              (activePanelSub === sub ? 'a' : '') +
              '" data-panel-sub="' +
              esc(sub) +
              '">' +
              esc(sub) +
              '</button>'
          )
          .join('')
      : '';

    const actionsHtml =
      '<button class="pill sm primary" data-open-showcase="' +
      esc(cat.id) +
      '">Open ' +
      esc(getExperienceLabel(exp)) +
      ' ↗</button>';

    const worksHtml = renderPanelWorks(cat);
    showPanel(numLabel, cat.name, cat.description, cat.tags, subcatsHtml, actionsHtml, worksHtml);

    $('next').style.display = state.categories.length > 1 ? '' : 'none';
    document.querySelectorAll('.dock .pill').forEach((b, j) => b.classList.toggle('a', j === ix));
    if (s.pt && s.n) go(s.pt.clone().addScaledVector(s.n, 2.4), s.pt);

    wirePanelInteractions(cat, ix);
  }

  function wirePanelInteractions(cat, ix) {
    $('psubcats')
      .querySelectorAll('[data-panel-sub]')
      .forEach((b) => {
        b.onclick = () => {
          activePanelSub = b.dataset.panelSub;
          openCategory(ix, true);
        };
      });

    const openBtn = $('pactions').querySelector('[data-open-showcase]');
    if (openBtn) openBtn.onclick = () => openShowcase(cat.id, activePanelSub);

    $('pworks')
      .querySelectorAll('[data-panel-lightbox]')
      .forEach((b) => {
        b.onclick = () => openLightboxById(b.dataset.panelLightbox, cat.id, activePanelSub);
      });
    $('pworks')
      .querySelectorAll('[data-panel-video]')
      .forEach((b) => {
        b.onclick = () => openCinemaById(b.dataset.panelVideo);
      });
    $('pworks')
      .querySelectorAll('[data-panel-read]')
      .forEach((b) => {
        b.onclick = () => openReaderById(b.dataset.panelRead, cat.id, activePanelSub);
      });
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
      showPanel(a.badge || '—', a.title || 'About', a.description, a.tags, '', links, '');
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
      showPanel(c.badge || '@', c.title || 'Contact', c.description, extraTags, '', btns.join(''), '');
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

  // Portfolio Showcase & Live Experiences
  function openShowcase(filterCatId, filterSub) {
    activeFilter = filterCatId || 'all';
    activeSubfilter = filterSub || 'all';
    $('showcaseModal').classList.add('open');
    $('showcaseModal').setAttribute('aria-hidden', 'false');
    renderShowcase();
  }

  function closeShowcase() {
    $('showcaseModal').classList.remove('open');
    $('showcaseModal').setAttribute('aria-hidden', 'true');
  }

  function getShowcaseFilteredList() {
    const q = ($('showcaseSearch').value || '').trim().toLowerCase();
    return getSortedProjects().filter((p) => {
      if (activeFilter !== 'all' && p.categoryId !== activeFilter) return false;
      if (activeFilter !== 'all' && activeSubfilter !== 'all' && p.subcategory !== activeSubfilter) return false;
      if (!q) return true;
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.summary || '').toLowerCase().includes(q) ||
        (p.subcategory || '').toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q) ||
        (p.meta || '').toLowerCase().includes(q) ||
        (p.content || '').toLowerCase().includes(q) ||
        (p.liveUrl || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }

  function renderShowcase() {
    const activeCat = activeFilter === 'all' ? null : getCategoryById(activeFilter);
    const expMode = activeCat ? inferExperienceType(activeCat) : 'mixed';

    $('showcaseEyebrow').textContent = activeCat ? getExperienceLabel(expMode) : 'Portfolio Experience';
    $('showcaseTitle').textContent = activeCat ? activeCat.name + ' — ' + getExperienceLabel(expMode) : 'All Works & Live Experiences';

    const filtersEl = $('showcaseFilters');
    const pills = [
      { id: 'all', label: 'All (' + state.projects.length + ')' },
      ...state.categories.map((c) => ({
        id: c.id,
        label: c.name + ' (' + state.projects.filter((p) => p.categoryId === c.id).length + ')'
      }))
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
        activeSubfilter = 'all';
        renderShowcase();
      };
    });

    // Subcategories bar
    const subEl = $('showcaseSubfilters');
    if (activeCat) {
      const subs = getSubcategoriesForCategory(activeCat);
      if (subs.length) {
        const catItems = state.projects.filter((p) => p.categoryId === activeCat.id);
        subEl.style.display = 'flex';
        subEl.innerHTML =
          '<span class="subfilter-label">Subcategories:</span>' +
          '<button class="pill xs ' +
          (activeSubfilter === 'all' ? 'a' : '') +
          '" data-sub="all">All (' +
          catItems.length +
          ')</button>' +
          subs
            .map((sub) => {
              const cnt = catItems.filter((p) => p.subcategory === sub).length;
              return (
                '<button class="pill xs ' +
                (activeSubfilter === sub ? 'a' : '') +
                '" data-sub="' +
                esc(sub) +
                '">' +
                esc(sub) +
                ' (' +
                cnt +
                ')</button>'
              );
            })
            .join('');
        subEl.querySelectorAll('button').forEach((b) => {
          b.onclick = () => {
            activeSubfilter = b.dataset.sub;
            renderShowcase();
          };
        });
      } else {
        subEl.style.display = 'none';
      }
    } else {
      subEl.style.display = 'none';
    }

    const list = getShowcaseFilteredList();
    const grid = $('showcaseGrid');
    grid.className = 'projects-grid mode-' + expMode;

    if (!list.length) {
      grid.innerHTML =
        '<div class="card-box" style="grid-column:1/-1;text-align:center"><h3>Nothing here yet</h3><p class="muted-text">Add items to this category or subcategory in Admin Studio.</p></div>';
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const cat = getCategoryById(p.categoryId);
        const itemExp = cat ? inferExperienceType(cat) : 'projects';
        const thumb = getItemThumbnail(p);
        const live = safeUrl(p.liveUrl);
        const repo = safeUrl(p.repoUrl);
        const hasVid = !!(p.videoUrl || (itemExp === 'videos' && live));
        const hasWriting = !!(p.content && p.content.trim());

        let coverHtml = '';
        if (thumb) {
          coverHtml =
            '<div class="proj-cover-wrap" data-card-open="' +
            esc(p.id) +
            '">' +
            '<img class="proj-cover" src="' +
            esc(thumb) +
            '" alt="' +
            esc(p.title) +
            '" loading="lazy">' +
            (hasVid ? '<div class="play-badge">▶</div>' : '') +
            (p.duration ? '<span class="dur-badge">' + esc(p.duration) + '</span>' : '') +
            '</div>';
        } else {
          coverHtml =
            '<div class="proj-cover-placeholder">' +
            '<span class="proj-cover-icon">' +
            esc(cat ? cat.icon : '✦') +
            '</span>' +
            '<span class="status-chip">' +
            (p.featured ? '★ Featured' : esc(p.subcategory || (cat ? cat.name : 'Work'))) +
            '</span></div>';
        }

        const extraMeta = [p.location, p.meta].filter(Boolean).join(' · ');
        const snippetHtml =
          itemExp === 'writings' && hasWriting
            ? '<div class="writing-snippet">' + esc(p.content.slice(0, 220)) + '</div>'
            : '';

        const footBtns = [];
        if (thumb && (itemExp === 'gallery' || itemExp === 'mixed')) {
          footBtns.push('<button type="button" class="pill sm primary" data-open-lb="' + esc(p.id) + '">View Fullscreen ↗</button>');
        }
        if (hasVid) {
          footBtns.push('<button type="button" class="pill sm primary" data-open-vid="' + esc(p.id) + '">Play Video ▶</button>');
        }
        if (hasWriting) {
          footBtns.push('<button type="button" class="pill sm primary" data-open-read="' + esc(p.id) + '">Read Piece ↗</button>');
        }
        if (live) {
          footBtns.push(
            '<a class="pill sm ' +
              (footBtns.length ? '' : 'primary') +
              '" href="' +
              esc(live) +
              '" target="_blank" rel="noopener">' +
              (itemExp === 'writings' ? 'Open Blog ↗' : 'Open Live Site ↗') +
              '</a>'
          );
        }
        if (repo) {
          footBtns.push('<a class="pill sm" href="' + esc(repo) + '" target="_blank" rel="noopener">GitHub Repo</a>');
        }

        const cardCls =
          'proj-card' +
          (itemExp === 'gallery' ? ' is-gallery' : '') +
          (itemExp === 'videos' ? ' is-video' : '') +
          (itemExp === 'writings' ? ' is-writing' : '');

        return (
          '<article class="' +
          cardCls +
          '">' +
          coverHtml +
          '<div class="proj-body">' +
          '<div class="proj-meta"><span>' +
          esc(cat ? cat.name : p.categoryId) +
          (p.subcategory ? ' · ' + esc(p.subcategory) : '') +
          (p.year ? ' · ' + esc(p.year) : '') +
          '</span><span class="status-chip ' +
          (p.status === 'Live' ? 'live' : '') +
          '">' +
          esc(p.status || 'Live') +
          '</span></div>' +
          '<h3>' +
          esc(p.title) +
          '</h3>' +
          (extraMeta ? '<div class="muted-inline">' + esc(extraMeta) + '</div>' : '') +
          '<p>' +
          esc(p.summary) +
          '</p>' +
          snippetHtml +
          '<div class="tags">' +
          (p.tags || []).map((t) => '<span>' + esc(t) + '</span>').join('') +
          '</div>' +
          '<div class="proj-foot">' +
          footBtns.join('') +
          '</div></div></article>'
        );
      })
      .join('');

    grid.querySelectorAll('[data-card-open]').forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.cardOpen;
        const p = state.projects.find((x) => x.id === id);
        if (!p) return;
        const c = getCategoryById(p.categoryId);
        const exp = c ? inferExperienceType(c) : 'projects';
        if (p.videoUrl || exp === 'videos') openCinemaById(id);
        else openLightboxById(id, activeFilter, activeSubfilter);
      };
    });
    grid.querySelectorAll('[data-open-lb]').forEach((b) => {
      b.onclick = () => openLightboxById(b.dataset.openLb, activeFilter, activeSubfilter);
    });
    grid.querySelectorAll('[data-open-vid]').forEach((b) => {
      b.onclick = () => openCinemaById(b.dataset.openVid);
    });
    grid.querySelectorAll('[data-open-read]').forEach((b) => {
      b.onclick = () => openReaderById(b.dataset.openRead, activeFilter, activeSubfilter);
    });
  }

  // Lightbox Experience
  function openLightboxById(id, catFilter, subFilter) {
    lightboxItems = getSortedProjects().filter((p) => {
      if (catFilter && catFilter !== 'all' && p.categoryId !== catFilter) return false;
      if (subFilter && subFilter !== 'all' && p.subcategory !== subFilter) return false;
      return !!getItemThumbnail(p);
    });
    lightboxIdx = Math.max(0, lightboxItems.findIndex((p) => p.id === id));
    if (!lightboxItems.length) return;
    $('lightboxModal').classList.add('open');
    $('lightboxModal').setAttribute('aria-hidden', 'false');
    renderLightbox();
  }

  function renderLightbox() {
    const p = lightboxItems[lightboxIdx];
    if (!p) return;
    const cat = getCategoryById(p.categoryId);
    $('lbCatBadge').textContent = (cat ? cat.name : '') + (p.subcategory ? ' · ' + p.subcategory : '');
    $('lbCounter').textContent = lightboxIdx + 1 + ' / ' + lightboxItems.length;
    $('lbImg').src = getItemThumbnail(p);
    $('lbImg').alt = p.title || '';
    $('lbTitle').textContent = p.title || '';

    const meta = [];
    if (p.location) meta.push('📍 ' + p.location);
    if (p.meta) meta.push('📷 ' + p.meta);
    if (p.year) meta.push('📅 ' + p.year);
    $('lbMeta').innerHTML = meta.map((m) => '<span>' + esc(m) + '</span>').join('');
    $('lbDesc').textContent = p.summary || '';
    $('lbTags').innerHTML = (p.tags || []).map((t) => '<span>' + esc(t) + '</span>').join('');

    const links = [];
    if (safeUrl(p.liveUrl)) {
      links.push('<a class="pill sm primary" href="' + esc(safeUrl(p.liveUrl)) + '" target="_blank" rel="noopener">Open Original ↗</a>');
    }
    $('lbLinks').innerHTML = links.join('');
    $('lbPrev').style.display = lightboxItems.length > 1 ? '' : 'none';
    $('lbNext').style.display = lightboxItems.length > 1 ? '' : 'none';
  }

  function closeLightbox() {
    $('lightboxModal').classList.remove('open');
    $('lightboxModal').setAttribute('aria-hidden', 'true');
  }

  // Video Cinema Experience
  function openCinemaById(id) {
    const p = state.projects.find((x) => x.id === id);
    if (!p) return;
    const cat = getCategoryById(p.categoryId);
    const vUrl = safeUrl(p.videoUrl || p.liveUrl);
    const parsed = parseVideoEmbed(vUrl);

    $('cinCatBadge').textContent = (cat ? cat.name : 'Video') + (p.subcategory ? ' · ' + p.subcategory : '');
    $('cinDuration').textContent = [p.duration, p.year].filter(Boolean).join(' · ');
    $('cinTitle').textContent = p.title || '';
    $('cinDesc').textContent = p.summary || '';
    $('cinTags').innerHTML = (p.tags || []).map((t) => '<span>' + esc(t) + '</span>').join('');

    const ext = $('cinExternal');
    if (vUrl) {
      ext.href = vUrl;
      ext.style.display = '';
    } else {
      ext.style.display = 'none';
    }

    const stage = $('cinemaPlayer');
    if (parsed && parsed.kind === 'iframe') {
      stage.innerHTML =
        '<iframe src="' +
        esc(parsed.src) +
        '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else if (parsed && parsed.kind === 'video') {
      stage.innerHTML = '<video src="' + esc(parsed.src) + '" controls autoplay playsinline></video>';
    } else {
      stage.innerHTML =
        '<div style="color:#fff;text-align:center;padding:24px"><p>External video hosted off-site.</p>' +
        (vUrl ? '<a class="pill primary" href="' + esc(vUrl) + '" target="_blank" rel="noopener">Watch Video ↗</a>' : '') +
        '</div>';
    }

    $('cinemaModal').classList.add('open');
    $('cinemaModal').setAttribute('aria-hidden', 'false');
  }

  function closeCinema() {
    $('cinemaPlayer').innerHTML = '';
    $('cinemaModal').classList.remove('open');
    $('cinemaModal').setAttribute('aria-hidden', 'true');
  }

  // Writings Reading Room Experience
  function openReaderById(id, catFilter, subFilter) {
    readerItems = getSortedProjects().filter((p) => {
      if (catFilter && catFilter !== 'all' && p.categoryId !== catFilter) return false;
      if (subFilter && subFilter !== 'all' && p.subcategory !== subFilter) return false;
      return !!(p.content && p.content.trim());
    });
    readerIdx = Math.max(0, readerItems.findIndex((p) => p.id === id));
    if (!readerItems.length) return;
    $('readerModal').classList.add('open');
    $('readerModal').setAttribute('aria-hidden', 'false');
    renderReader();
  }

  function renderReader() {
    const p = readerItems[readerIdx];
    if (!p) return;
    const cat = getCategoryById(p.categoryId);
    $('rdCatBadge').textContent = cat ? cat.name : 'Writings';
    $('rdReadTime').textContent = estimateReadTime(p.content);
    $('rdSubcat').textContent = [p.subcategory, p.year].filter(Boolean).join(' · ');
    $('rdTitle').textContent = p.title || '';
    $('rdSummary').textContent = p.summary || '';
    $('rdBody').textContent = p.content || '';
    $('rdBody').style.setProperty('--reader-size', readerFontSize + 'px');
    $('rdTags').innerHTML = (p.tags || []).map((t) => '<span>' + esc(t) + '</span>').join('');

    const links = [];
    if (safeUrl(p.liveUrl)) {
      links.push('<a class="pill sm primary" href="' + esc(safeUrl(p.liveUrl)) + '" target="_blank" rel="noopener">Read Original Post ↗</a>');
    }
    $('rdLinks').innerHTML = links.join('');
    $('rdPrev').style.display = readerItems.length > 1 ? '' : 'none';
    $('rdNext').style.display = readerItems.length > 1 ? '' : 'none';
  }

  function closeReader() {
    $('readerModal').classList.remove('open');
    $('readerModal').setAttribute('aria-hidden', 'true');
  }

  // Admin Studio
  function openAdmin(initialTab) {
    $('adminModal').classList.add('open');
    $('adminModal').setAttribute('aria-hidden', 'false');
    updateStatusBadges();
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
    if (cur >= 0 && cur < state.categories.length) openCategory(cur, true);
    renderAdminAll();
  }

  function renderAdminAll() {
    renderAdminItemFilters();
    renderAdminProjects();
    renderAdminCategories();
    populateSiteForm();
    populateAboutContactForm();
    populatePublishForm();
  }

  function renderAdminItemFilters() {
    const catSel = $('adminFilterCat');
    const prevCat = catSel.value || 'all';
    catSel.innerHTML =
      '<option value="all">Filter: All Categories</option>' +
      state.categories.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>').join('');
    catSel.value = prevCat === 'all' || state.categories.some((c) => c.id === prevCat) ? prevCat : 'all';

    const subSel = $('adminFilterSub');
    const prevSub = subSel.value || 'all';
    const selectedCat = catSel.value === 'all' ? null : getCategoryById(catSel.value);
    const subs = selectedCat
      ? getSubcategoriesForCategory(selectedCat)
      : Array.from(new Set(state.projects.map((p) => p.subcategory).filter(Boolean)));
    subSel.innerHTML =
      '<option value="all">Filter: All Subcategories</option>' +
      subs.map((s) => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
    subSel.value = prevSub === 'all' || subs.includes(prevSub) ? prevSub : 'all';
  }

  function updateItemFormByCategory() {
    const cat = getCategoryById($('pfCategory').value) || state.categories[0];
    const exp = cat ? inferExperienceType(cat) : 'projects';

    // Update Subcategory select
    const subs = getSubcategoriesForCategory(cat);
    const subSel = $('pfSubcategory');
    const prev = subSel.value;
    subSel.innerHTML =
      '<option value="">— None / General —</option>' + subs.map((s) => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
    if (prev && subs.includes(prev)) subSel.value = prev;

    // Show/hide dynamic fields cleanly
    $('pfRepoWrap').style.display = exp === 'projects' || exp === 'mixed' ? 'flex' : 'none';
    $('pfVideoFields').style.display = exp === 'videos' || exp === 'mixed' ? 'grid' : 'none';
    $('pfGalleryFields').style.display = exp === 'gallery' || exp === 'videos' || exp === 'mixed' ? 'grid' : 'none';
    $('pfWritingFields').style.display = exp === 'writings' || exp === 'mixed' ? 'block' : 'none';

    $('pfLiveLabel').textContent =
      exp === 'writings'
        ? 'External Blog / Post URL (optional)'
        : exp === 'gallery'
        ? 'External Link / High-Res URL (optional)'
        : 'Live Website / External Link';
  }

  function renderAdminProjects() {
    const fCat = $('adminFilterCat').value || 'all';
    const fSub = $('adminFilterSub').value || 'all';
    const list = getSortedProjects().filter((p) => {
      if (fCat !== 'all' && p.categoryId !== fCat) return false;
      if (fSub !== 'all' && p.subcategory !== fSub) return false;
      return true;
    });
    $('adminProjCount').textContent = list.length;

    const sel = $('pfCategory');
    const prevVal = sel.value;
    sel.innerHTML = state.categories.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>').join('');
    if (prevVal && state.categories.some((c) => c.id === prevVal)) sel.value = prevVal;
    updateItemFormByCategory();

    const box = $('adminProjectList');
    box.innerHTML = list
      .map((p) => {
        const cat = getCategoryById(p.categoryId);
        const subLabel = p.subcategory ? ' · ' + p.subcategory : '';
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
          esc((cat ? cat.name : p.categoryId) + subLabel) +
          '</span></h4>' +
          '<p>' +
          esc(p.liveUrl || p.videoUrl || p.location || p.summary) +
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
        if (!confirm('Delete this item?')) return;
        state.projects = state.projects.filter((p) => p.id !== b.dataset.delProj);
        if (editingProjectId === b.dataset.delProj) resetProjectForm();
        applyChangesLiveInUI();
        toast('Item removed');
      };
    });
  }

  function loadProjectIntoForm(id) {
    const p = state.projects.find((x) => x.id === id);
    if (!p) return;
    editingProjectId = p.id;
    $('projFormTitle').textContent = 'Edit Item: ' + p.title;
    $('pfId').value = p.id;
    $('pfTitle').value = p.title || '';
    $('pfCategory').value = p.categoryId || (state.categories[0] && state.categories[0].id) || '';
    updateItemFormByCategory();
    $('pfSubcategory').value = p.subcategory || '';
    $('pfNewSubcat').value = '';
    $('pfLiveUrl').value = p.liveUrl || '';
    $('pfRepoUrl').value = p.repoUrl || '';
    $('pfVideoUrl').value = p.videoUrl || '';
    $('pfDuration').value = p.duration || '';
    $('pfMeta').value = p.meta || '';
    $('pfLocation').value = p.location || '';
    $('pfContent').value = p.content || '';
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
    $('projFormTitle').textContent = 'Add New Item';
    $('projectForm').reset();
    $('pfId').value = '';
    $('pfYear').value = String(new Date().getFullYear());
    $('pfOrder').value = state.projects.length + 1;
    $('pfStatus').value = 'Live';
    const fCat = $('adminFilterCat').value;
    if (fCat && fCat !== 'all') $('pfCategory').value = fCat;
    else if (state.categories[0]) $('pfCategory').value = state.categories[0].id;
    updateItemFormByCategory();
    renderAdminProjects();
  }

  function renderAdminCategories() {
    $('adminCatCount').textContent = state.categories.length;
    const box = $('adminCategoryList');
    box.innerHTML = state.categories
      .map((c) => {
        const cnt = state.projects.filter((p) => p.categoryId === c.id).length;
        const exp = inferExperienceType(c);
        const subCnt = (c.subcategories || []).length;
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
          esc(getExperienceLabel(exp)) +
          '</span> <span class="status-chip">' +
          cnt +
          ' items</span></h4>' +
          '<p>' +
          (subCnt ? 'Subcategories: ' + esc(c.subcategories.join(', ')) + ' · ' : '') +
          (c.showOnBag !== false ? 'Bag angle ' + Number(c.az).toFixed(2) + ', height ' + Number(c.h).toFixed(2) : 'Showcase only') +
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
        if (!confirm('Delete this category?')) return;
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
    $('cfExperience').value = inferExperienceType(c);
    $('cfSubcategories').value = (c.subcategories || []).join(', ');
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
    $('cfExperience').value = 'projects';
    $('cfShowOnBag').checked = true;
    $('cfAz').value = '0';
    $('cfH').value = '0.55';
    $('cfAzVal').textContent = '0.00';
    $('cfHVal').textContent = '0.55';
    renderAdminCategories();
  }

  function previewSpotOnBag(azVal, hVal) {
    const res = computeBagPoint(azVal, hVal);
    if (res) {
      ctl.autoRotate = false;
      go(res.pt.clone().addScaledVector(res.n, 2.7), res.pt);
    }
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
    updateStatusBadges();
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
            subcategory: 'Web Apps',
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

  // GitHub Access Verification, Encrypted Vault & Live Publish
  async function verifyGitHubToken() {
    const owner = ($('pubOwner').value || '').trim();
    const repo = ($('pubRepo').value || '').trim();
    const token = ($('pubToken').value || '').trim();
    const box = $('publishStatusBox');
    box.style.display = 'block';

    if (!token) {
      box.innerHTML = '<span class="error-text">Enter a GitHub Personal Access Token first.</span>';
      return;
    }

    box.innerHTML = 'Verifying token permissions…';
    try {
      const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
      const uRes = await fetch('https://api.github.com/user', { headers });
      if (!uRes.ok) throw new Error('Invalid or expired token (HTTP ' + uRes.status + ')');
      const user = await uRes.json();

      const rRes = await fetch('https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo), { headers });
      if (!rRes.ok) throw new Error('Could not access repo ' + owner + '/' + repo);
      const repoInfo = await rRes.json();
      const canPush = !!(repoInfo.permissions && repoInfo.permissions.push);

      if ($('pubRememberToken').checked) localStorage.setItem(TOKEN_KEY, token);
      updateStatusBadges();

      box.innerHTML =
        '<strong>✅ Authenticated as @' +
        esc(user.login) +
        '</strong> · Write access to <code>' +
        esc(owner + '/' + repo) +
        '</code>: <b>' +
        (canPush ? 'Granted ✓' : 'Read-only (needs Contents write scope)') +
        '</b>';
    } catch (err) {
      box.innerHTML = '<span class="error-text">' + esc(err.message) + '</span>';
    }
  }

  async function saveEncryptedVault() {
    const token = ($('pubToken').value || '').trim();
    if (!token) {
      toast('Paste your GitHub token first');
      return;
    }
    const pwd = prompt('Enter your current Admin Password to encrypt the GitHub token vault:');
    if (!pwd) return;
    const hash = await sha256Hex(pwd);
    if (hash !== state.admin.passHash) {
      toast('Incorrect Admin Password');
      return;
    }
    try {
      state.admin.encryptedVault = await encryptTokenVault(token, pwd);
      if ($('pubRememberToken').checked) localStorage.setItem(TOKEN_KEY, token);
      saveDraftLocal();
      updateStatusBadges();
      toast('Encrypted multi-device vault saved! Click Publish Live to sync to GitHub.');
    } catch (err) {
      toast('Encryption failed: ' + err.message);
    }
  }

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
    updateStatusBadges();

    state.site.githubUser = owner;
    state.site.githubRepo = repo;
    state.site.githubBranch = branch;

    box.style.display = 'block';
    box.innerHTML = 'Publishing updated <code>data/portfolio.json</code> to <b>' + esc(owner + '/' + repo) + '</b>…';

    const apiBase =
      'https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/contents/data/portfolio.json';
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
      updateStatusBadges();

      const commitUrl = putData.commit && putData.commit.html_url ? putData.commit.html_url : '';
      const pagesUrl = 'https://' + owner.toLowerCase() + '.github.io/' + repo + '/';
      box.innerHTML =
        '<strong>✅ Published Live!</strong> GitHub Pages will finish rebuilding in ~30–60 seconds.<br>' +
        (commitUrl ? '<a href="' + esc(commitUrl) + '" target="_blank" rel="noopener">View Commit ↗</a> · ' : '') +
        '<a href="' +
        esc(pagesUrl) +
        '" target="_blank" rel="noopener">Open Live Site ↗</a>';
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
      const res = await fetch(
        'https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/pages',
        { headers }
      );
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
        const maxW = 1200;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        $('pfImage').value = canvas.toDataURL('image/jpeg', 0.82);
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

    // Lightbox, Cinema, Reader controls
    $('closeLightbox').onclick = closeLightbox;
    $('lbPrev').onclick = () => {
      if (!lightboxItems.length) return;
      lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightbox();
    };
    $('lbNext').onclick = () => {
      if (!lightboxItems.length) return;
      lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
      renderLightbox();
    };

    $('closeCinema').onclick = closeCinema;

    $('closeReader').onclick = closeReader;
    $('rdFontDown').onclick = () => {
      readerFontSize = Math.max(14, readerFontSize - 2);
      $('rdBody').style.setProperty('--reader-size', readerFontSize + 'px');
    };
    $('rdFontUp').onclick = () => {
      readerFontSize = Math.min(26, readerFontSize + 2);
      $('rdBody').style.setProperty('--reader-size', readerFontSize + 'px');
    };
    $('rdPrev').onclick = () => {
      if (!readerItems.length) return;
      readerIdx = (readerIdx - 1 + readerItems.length) % readerItems.length;
      renderReader();
    };
    $('rdNext').onclick = () => {
      if (!readerItems.length) return;
      readerIdx = (readerIdx + 1) % readerItems.length;
      renderReader();
    };

    // Admin Studio controls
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
        // Auto-unlock encrypted GitHub token vault if present and not already stored locally
        if (state.admin.encryptedVault && !localStorage.getItem(TOKEN_KEY)) {
          try {
            const unlockedTok = await decryptTokenVault(state.admin.encryptedVault, pass);
            if (unlockedTok) {
              localStorage.setItem(TOKEN_KEY, unlockedTok);
              toast('GitHub token unlocked from vault!');
            }
          } catch (_) {
            console.warn('Could not decrypt stored vault with this password');
          }
        }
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
      const tok = ($('pubToken').value || localStorage.getItem(TOKEN_KEY) || '').trim();
      if (tok) {
        $('pubToken').value = tok;
        publishToGitHub();
      } else {
        toast('Enter your GitHub Token below to publish live');
      }
    };

    $('adminFilterCat').onchange = () => {
      renderAdminItemFilters();
      renderAdminProjects();
    };
    $('adminFilterSub').onchange = renderAdminProjects;
    $('pfCategory').onchange = updateItemFormByCategory;

    $('pfAddSubBtn').onclick = () => {
      const subName = ($('pfNewSubcat').value || '').trim();
      const cat = getCategoryById($('pfCategory').value);
      if (!subName || !cat) return;
      cat.subcategories = cat.subcategories || [];
      if (!cat.subcategories.includes(subName)) cat.subcategories.push(subName);
      $('pfNewSubcat').value = '';
      updateItemFormByCategory();
      $('pfSubcategory').value = subName;
      applyChangesLiveInUI();
      toast('Added subcategory "' + subName + '" to ' + cat.name);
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
        subcategory: $('pfSubcategory').value || '',
        liveUrl: $('pfLiveUrl').value.trim(),
        repoUrl: $('pfRepoUrl').value.trim(),
        videoUrl: $('pfVideoUrl').value.trim(),
        duration: $('pfDuration').value.trim(),
        meta: $('pfMeta').value.trim(),
        location: $('pfLocation').value.trim(),
        content: $('pfContent').value,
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
      toast('Item saved');
    };

    $('btnNewCategory').onclick = resetCategoryForm;
    $('cfResetBtn').onclick = resetCategoryForm;
    $('cfPreviewBagBtn').onclick = () => {
      previewSpotOnBag($('cfAz').value, $('cfH').value);
      toast('Previewing position on 3D bag behind modal');
    };
    $('bagPresets')
      .querySelectorAll('button')
      .forEach((b) => {
        b.onclick = () => {
          $('cfAz').value = b.dataset.az;
          $('cfH').value = b.dataset.h;
          $('cfAzVal').textContent = Number(b.dataset.az).toFixed(2);
          $('cfHVal').textContent = Number(b.dataset.h).toFixed(2);
          if (editingCategoryId) {
            const c = getCategoryById(editingCategoryId);
            if (c) {
              c.az = Number(b.dataset.az);
              c.h = Number(b.dataset.h);
              applyChangesLiveInUI();
            }
          }
          previewSpotOnBag(b.dataset.az, b.dataset.h);
        };
      });

    $('cfAz').oninput = () => {
      $('cfAzVal').textContent = Number($('cfAz').value).toFixed(2);
      if (editingCategoryId) {
        const c = getCategoryById(editingCategoryId);
        if (c) {
          c.az = Number($('cfAz').value);
          rebuildBagSpots();
          previewSpotOnBag(c.az, c.h);
        }
      }
    };
    $('cfH').oninput = () => {
      $('cfHVal').textContent = Number($('cfH').value).toFixed(2);
      if (editingCategoryId) {
        const c = getCategoryById(editingCategoryId);
        if (c) {
          c.h = Number($('cfH').value);
          rebuildBagSpots();
          previewSpotOnBag(c.az, c.h);
        }
      }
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
        experienceType: $('cfExperience').value || 'projects',
        subcategories: splitTags($('cfSubcategories').value),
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
      previewSpotOnBag(cat.az, cat.h);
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

    $('btnVerifyToken').onclick = verifyGitHubToken;
    $('btnSaveVault').onclick = saveEncryptedVault;
    $('btnClearToken').onclick = () => {
      localStorage.removeItem(TOKEN_KEY);
      $('pubToken').value = '';
      if (state.admin.encryptedVault && confirm('Also remove the encrypted multi-device vault from portfolio.json?')) {
        state.admin.encryptedVault = '';
        saveDraftLocal();
      }
      updateStatusBadges();
      toast('Saved token cleared');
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
      if (newPass) {
        state.admin.passHash = await sha256Hex(newPass);
        const curTok = ($('pubToken').value || localStorage.getItem(TOKEN_KEY) || '').trim();
        if (state.admin.encryptedVault && curTok) {
          state.admin.encryptedVault = await encryptTokenVault(curTok, newPass);
        }
      }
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
        if ($('lightboxModal').classList.contains('open')) closeLightbox();
        else if ($('cinemaModal').classList.contains('open')) closeCinema();
        else if ($('readerModal').classList.contains('open')) closeReader();
        else if ($('adminModal').classList.contains('open')) closeAdmin();
        else if ($('showcaseModal').classList.contains('open')) closeShowcase();
      } else if ($('lightboxModal').classList.contains('open')) {
        if (e.key === 'ArrowLeft') $('lbPrev').click();
        if (e.key === 'ArrowRight') $('lbNext').click();
      } else if ($('readerModal').classList.contains('open')) {
        if (e.key === 'ArrowLeft') $('rdPrev').click();
        if (e.key === 'ArrowRight') $('rdNext').click();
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
