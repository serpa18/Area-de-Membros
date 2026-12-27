(function () {
  'use strict';

  const API_URL = 'api.php';

  // --- SVG Icons ---
  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    trail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/><line x1="8" y1="19" x2="10" y2="19"/><line x1="14" y1="19" x2="16" y2="19"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    app: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>'
  };

  // --- Calculator Food Catalog (Preserved from Calculadora-Ref-Livre-Ares.html) ---
  const BASE_ITEMS = [
    ['pz-muc', 'Pizza', 'Muçarela', '1 fatia (pizza grande, ~110 g)', 290, 1],
    ['pz-cal', 'Pizza', 'Calabresa', '1 fatia (~110 g)', 300, 1],
    ['pz-por', 'Pizza', 'Portuguesa', '1 fatia (~120 g)', 280, 1],
    ['x-burger', 'Lanchonete', 'X-burger (pão, hambúrguer ~90 g, queijo, alface, tomate)', '1 unidade', 550, 1],
    ['x-bacon', 'Lanchonete', 'X-bacon', '1 unidade', 750, 1],
    ['art-duplo', 'Lanchonete', 'Hambúrguer artesanal duplo com cheddar e bacon', '1 unidade', 1000, 1],
    ['batata', 'Lanchonete', 'Batata frita', 'porção média (150 g)', 450, 1],
    ['coxinha', 'Lanchonete', 'Coxinha frita', '1 unidade (~120 g)', 330, 1],
    ['pastel', 'Lanchonete', 'Pastel de carne frito', '1 unidade (~100 g)', 320, 1],
    ['pao-queijo', 'Lanchonete', 'Pão de queijo', '1 unidade (~30 g)', 100, 1],
    ['picanha', 'Churrasco e prato feito', 'Picanha grelhada', '100 g', 290, 0.5],
    ['costela', 'Churrasco e prato feito', 'Costela bovina assada', '100 g', 350, 0.5],
    ['linguica', 'Churrasco e prato feito', 'Linguiça toscana', '1 gomo (~70 g)', 200, 1],
    ['pao-alho', 'Churrasco e prato feito', 'Pão de alho', '1 unidade (~50 g)', 150, 1],
    ['arroz', 'Churrasco e prato feito', 'Arroz branco', '4 colheres de sopa (~100 g)', 130, 1],
    ['farofa', 'Churrasco e prato feito', 'Farofa', '2 colheres de sopa (~30 g)', 120, 1],
    ['maionese', 'Churrasco e prato feito', 'Maionese de batata', '3 colheres de sopa (~90 g)', 200, 1],
    ['vinagrete', 'Churrasco e prato feito', 'Vinagrete', '3 colheres de sopa', 40, 1],
    ['lasanha', 'Churrasco e prato feito', 'Lasanha à bolonhesa', '1 porção (~300 g)', 520, 1],
    ['sushi', 'Japonês', 'Sushi ou uramaki simples', '1 peça', 50, 1],
    ['hot', 'Japonês', 'Hot roll (empanado, com cream cheese)', '1 peça', 85, 1],
    ['sashimi', 'Japonês', 'Sashimi de salmão', '1 fatia (~15 g)', 30, 1],
    ['temaki', 'Japonês', 'Temaki de salmão com cream cheese', '1 unidade', 350, 1],
    ['refri', 'Bebida', 'Refrigerante comum', 'lata 350 ml', 140, 1],
    ['cerveja', 'Bebida', 'Cerveja', 'lata 350 ml', 150, 1],
    ['chope', 'Bebida', 'Chope', '300 ml', 125, 1],
    ['vinho', 'Bebida', 'Vinho tinto', 'taça 150 ml', 125, 1],
    ['caipi', 'Bebida', 'Caipirinha', '1 copo (~200 ml)', 230, 1],
    ['zero', 'Bebida', 'Refrigerante zero ou água', 'qualquer quantidade', 0, 1],
    ['suco', 'Bebida', 'Jarra de suco sem açúcar', '1 porção', 140, 1],
    ['brigadeiro', 'Sobremesa', 'Brigadeiro', '1 unidade (~20 g)', 85, 1],
    ['sorvete', 'Sobremesa', 'Sorvete de creme', '1 bola (~60 g)', 120, 1],
    ['pudim', 'Sobremesa', 'Pudim de leite', '1 fatia (~100 g)', 190, 1],
    ['petit', 'Sobremesa', 'Petit gateau', '1 unidade', 450, 1],
    ['acai', 'Sobremesa', 'Açaí com granola, banana e leite condensado', '300 ml', 700, 1]
  ].map(a => ({ id: a[0], g: a[1], n: a[2], p: a[3], k: a[4], s: a[5] }));

  const COMBOS = [
    { n: 'Pizza', d: '2 fatias de muçarela + 1 jarra de suco sem açúcar + 1 bola de sorvete', q: { 'pz-muc': 2, suco: 1, sorvete: 1 } },
    { n: 'Hambúrguer', d: '1 X-burger + batata frita média + refrigerante zero', q: { 'x-burger': 1, batata: 1, zero: 1 } },
    { n: 'Churrasco', d: 'Picanha 150 g + 1 gomo de linguiça + 1 pão de alho + arroz + vinagrete', q: { picanha: 1.5, linguica: 1, 'pao-alho': 1, arroz: 1, vinagrete: 1 } },
    { n: 'Japonês', d: '10 sushis simples + 1 temaki de salmão + 1 hot roll', q: { sushi: 10, temaki: 1, hot: 1 } },
    { n: 'Almoço de família', d: '1 porção de lasanha + maionese de batata + 1 fatia de pudim', q: { lasanha: 1, maionese: 1, pudim: 1 } }
  ];

  // --- App State ---
  const state = {
    loading: true,
    user: null,
    content: null,
    view: 'home', // 'home' | 'lesson' | 'calculator' | 'admin'
    lessonId: '1-0',
    sidebarCollapsed: false,
    drawerOpen: window.innerWidth >= 960,
    searchOpen: false,
    searchQuery: '',
    adminTab: 'users', // 'users' | 'content'
    adminUsers: [],
    adminUserSearch: '',
    adminUserFilter: 'all', // 'all' | 'active' | 'inactive'
    adminUserSort: 'az', // 'az' | 'za' | 'recent' | 'status'
    editingUser: null, // null or user object for modal/form
    deletingUser: null, // user pending delete confirmation
    loginMode: 'login', // 'login' | 'first'
    loginPhoneDraft: '',
    loginInfo: '',
    calc: {
      meta: 1600,
      outras: 600,
      qty: { 'pz-muc': 2, suco: 1, sorvete: 1 },
      customItems: [],
      filterCat: 'Todos',
      search: ''
    }
  };

  // --- Helpers ---
  const nf = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
  const fmt = (n) => nf.format(Math.round(n * 10) / 10);

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPhone(raw) {
    let d = String(raw ?? '').replace(/\D+/g, '');
    if (d.length >= 12 && d.startsWith('55')) d = d.slice(2);
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return raw || '';
  }

  function maskPhoneInput(el) {
    if (!el) return;
    el.addEventListener('input', () => {
      let d = el.value.replace(/\D+/g, '');
      if (d.length >= 12 && d.startsWith('55')) d = d.slice(2);
      d = d.slice(0, 11);
      if (d.length > 7) el.value = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
      else if (d.length > 2) el.value = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      else el.value = d;
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  async function api(action, body = null) {
    const opts = body !== null
      ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
      : { method: 'GET' };
    const res = await fetch(`${API_URL}?action=${encodeURIComponent(action)}`, opts);
    const data = await res.json();
    if (!res.ok || data.ok === false) {
      const err = new Error(data.error || 'Erro na requisição.');
      err.data = data;
      throw err;
    }
    return data;
  }

  function initials(name) {
    const parts = String(name || 'A').trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'A';
  }

  function getAllLessons() {
    const out = [];
    if (!state.content?.modules) return out;
    state.content.modules.forEach((m) => {
      (m.lessons || []).forEach((l) => {
        out.push({ module: m, lesson: l });
      });
    });
    return out;
  }

  function findLesson(id) {
    return getAllLessons().find(x => x.lesson.id === id) || getAllLessons()[0] || null;
  }

  function getCompletedSet() {
    return new Set(state.user?.progress?.completedLessons || []);
  }

  function getProgressStats() {
    const all = getAllLessons();
    const doneSet = getCompletedSet();
    const total = all.length;
    const done = all.filter(x => doneSet.has(x.lesson.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, pct };
  }

  function parseYoutubeEmbed(url) {
    if (!url) return '';
    const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}?rel=0` : '';
  }

  let progressSyncTimer = null;
  function scheduleProgressSync(extra = {}) {
    if (!state.user) return;
    if (!state.user.progress) state.user.progress = {};
    Object.assign(state.user.progress, extra);
    clearTimeout(progressSyncTimer);
    progressSyncTimer = setTimeout(() => {
      api('progress', {
        completedLessons: state.user.progress.completedLessons || [],
        lastLessonId: state.user.progress.lastLessonId || '1-0',
        calcMeta: state.calc.meta,
        calcOutras: state.calc.outras,
        calcCustom: state.calc.customItems
      }).catch(() => {});
    }, 450);
  }

  // --- Navigation ---
  function navigate(view, lessonId = null, scrollTarget = null) {
    if (view === 'lesson' && lessonId) {
      const item = findLesson(lessonId);
      if (item?.lesson?.type === 'calculator') {
        state.view = 'calculator';
      } else if (item) {
        state.view = 'lesson';
        state.lessonId = item.lesson.id;
        scheduleProgressSync({ lastLessonId: item.lesson.id });
      }
    } else {
      state.view = view;
    }
    state.searchOpen = false;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (scrollTarget) {
      setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  function toggleLessonDone(id) {
    const set = getCompletedSet();
    if (set.has(id)) {
      set.delete(id);
      showToast('Aula desmarcada');
    } else {
      set.add(id);
      showToast('Aula marcada como concluída!');
    }
    const arr = Array.from(set);
    scheduleProgressSync({ completedLessons: arr });
    render();
  }

  // --- Render Login ---
  function renderLogin(errorMsg = '') {
    const isFirst = state.loginMode === 'first';
    return `
      <div class="login-page">
        <img src="assets/img/icone-ares-branco.png" alt="" class="login-watermark" aria-hidden="true">
        <div class="login-card">
          <img src="assets/img/logo-ares-branca.png" alt="Ares Consultoria Fitness" class="login-logo">
          <div class="login-eyebrow">Área Exclusiva</div>
          <h1 class="login-title">${isFirst ? 'Primeiro acesso' : 'Acesse sua consultoria'}</h1>
          <p class="login-sub">${isFirst
            ? 'Informe o WhatsApp cadastrado na consultoria e escolha sua senha pessoal.'
            : 'Entre com seu número de WhatsApp (com DDD) e sua senha.'}</p>

          <div class="login-tabs" role="tablist">
            <button type="button" class="login-tab ${!isFirst ? 'active' : ''}" data-loginmode="login">Já tenho senha</button>
            <button type="button" class="login-tab ${isFirst ? 'active' : ''}" data-loginmode="first">Primeiro acesso</button>
          </div>

          ${state.loginInfo ? `<div class="form-info" role="status">${esc(state.loginInfo)}</div>` : ''}
          ${errorMsg ? `<div class="form-error" role="alert">${esc(errorMsg)}</div>` : ''}

          ${!isFirst ? `
            <form id="loginForm">
              <div class="form-group">
                <label for="loginPhone">WhatsApp (com DDD)</label>
                <input class="form-input" id="loginPhone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(66) 99999-9999" value="${esc(state.loginPhoneDraft)}">
              </div>
              <div class="form-group">
                <label for="loginPass">Senha</label>
                <input class="form-input" id="loginPass" type="password" autocomplete="current-password" placeholder="Sua senha (ou deixe em branco no 1º acesso)">
              </div>
              <button type="submit" class="btn-primary full" id="loginBtn">Entrar na Área de Membros</button>
            </form>
          ` : `
            <form id="firstAccessForm">
              <div class="form-group">
                <label for="firstPhone">WhatsApp cadastrado (com DDD)</label>
                <input class="form-input" id="firstPhone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(66) 99999-9999" value="${esc(state.loginPhoneDraft)}">
              </div>
              <div class="form-group">
                <label for="firstPass1">Crie sua senha (mín. 4 caracteres)</label>
                <input class="form-input" id="firstPass1" type="password" autocomplete="new-password" minlength="4" required placeholder="Escolha uma senha">
              </div>
              <div class="form-group">
                <label for="firstPass2">Confirmar senha</label>
                <input class="form-input" id="firstPass2" type="password" autocomplete="new-password" minlength="4" required placeholder="Repita a senha">
              </div>
              <button type="submit" class="btn-primary full" id="firstBtn">Criar senha e entrar</button>
            </form>
          `}

          <div class="login-foot">
            Precisa de ajuda com seu acesso? <a href="https://wa.me/5500000000000?text=Ol%C3%A1%2C+preciso+de+ajuda+com+meu+acesso+na+%C3%A1rea+de+membros" target="_blank" rel="noopener">Fale no WhatsApp</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderInitialPasswordModal(errorMsg = '') {
    return `
      <div class="login-page">
        <img src="assets/img/icone-ares-branco.png" alt="" class="login-watermark" aria-hidden="true">
        <div class="login-card">
          <img src="assets/img/logo-ares-branca.png" alt="Ares Consultoria Fitness" class="login-logo">
          <div class="login-eyebrow">Primeiro Acesso</div>
          <h1 class="login-title">Crie sua senha pessoal</h1>
          <p class="login-sub">Olá, ${esc(state.user.name)}! Defina uma senha só sua para os próximos acessos.</p>
          ${errorMsg ? `<div class="form-error" role="alert">${esc(errorMsg)}</div>` : ''}
          <form id="setupPassForm">
            <div class="form-group">
              <label for="setupPass1">Nova senha (mín. 4 caracteres)</label>
              <input class="form-input" id="setupPass1" type="password" autocomplete="new-password" minlength="4" required placeholder="Digite sua nova senha">
            </div>
            <div class="form-group">
              <label for="setupPass2">Confirmar nova senha</label>
              <input class="form-input" id="setupPass2" type="password" autocomplete="new-password" minlength="4" required placeholder="Repita sua nova senha">
            </div>
            <button type="submit" class="btn-primary full" id="setupPassBtn">Salvar senha e acessar</button>
          </form>
        </div>
      </div>
    `;
  }

  // --- Render Shell (Sidebar + Mobile Nav) ---
  function renderSidebar() {
    const s = state.content.settings;
    const isAdmin = state.user?.role === 'admin';
    return `
      <aside class="sidebar" aria-label="Navegação principal">
        <div class="side-head">
          <img src="assets/img/logo-ares-branca.png" alt="Ares Consultoria Fitness" class="side-logo-full">
          <img src="assets/img/icone-ares-branco.png" alt="Ares" class="side-logo-icon">
          <button type="button" class="collapse-btn" id="toggleCollapse" title="Recolher menu" aria-label="Recolher menu">
            ${state.sidebarCollapsed ? ICONS.chevronRight : ICONS.chevronLeft}
          </button>
        </div>

        <nav class="side-nav">
          <button type="button" class="nav-item ${state.view === 'home' ? 'active' : ''}" data-nav="home">
            ${ICONS.home}<span>Início</span>
          </button>
          <button type="button" class="nav-item ${state.view === 'lesson' ? 'active' : ''}" data-nav="trilha">
            ${ICONS.trail}<span>Trilha & Guias</span>
          </button>
          <button type="button" class="nav-item ${state.view === 'calculator' ? 'active' : ''}" data-nav="calculator">
            ${ICONS.calc}<span>Calculadora Ref. Livre</span>
          </button>
          <button type="button" class="nav-item" id="openSearchBtn">
            ${ICONS.search}<span>Buscar</span>
          </button>

          <div class="side-section-label">Acesso Direto</div>
          <a class="nav-item" href="${esc(s.liveclinUrl)}" target="_blank" rel="noopener">
            ${ICONS.app}<span>Feedbacks</span>
          </a>
          <a class="nav-item" href="${esc(s.whatsappSupportUrl)}" target="_blank" rel="noopener">
            ${ICONS.whatsapp}<span>Suporte WhatsApp</span>
          </a>
          <a class="nav-item" href="${esc(s.instagramUrl)}" target="_blank" rel="noopener">
            ${ICONS.instagram}<span>Instagram</span>
          </a>

          ${isAdmin ? `
            <div class="side-section-label">Gestão</div>
            <button type="button" class="nav-item ${state.view === 'admin' ? 'active' : ''}" data-nav="admin">
              ${ICONS.admin}<span>Painel Admin</span><span class="nav-badge">Admin</span>
            </button>
          ` : ''}
        </nav>

        <div class="side-foot">
          <div class="avatar">${esc(initials(state.user.name))}</div>
          <div class="user-meta">
            <div class="user-name">${esc(state.user.name)}</div>
            <div class="user-role">${isAdmin ? 'Administrador' : 'Aluno Ares'}</div>
          </div>
          <button type="button" class="logout-btn" id="logoutBtn">Sair</button>
        </div>
      </aside>
    `;
  }

  function renderMobileChrome() {
    const s = state.content.settings;
    const isAdmin = state.user?.role === 'admin';
    return `
      <header class="mobile-header">
        <img src="assets/img/logo-ares-branca.png" alt="Ares Consultoria Fitness" data-nav="home" style="cursor:pointer">
        <div class="mobile-actions">
          <button type="button" class="icon-btn" id="mobSearchBtn" aria-label="Buscar">${ICONS.search}</button>
          ${isAdmin ? `<button type="button" class="icon-btn" data-nav="admin" aria-label="Admin" title="Painel Admin">${ICONS.admin}</button>` : ''}
          <button type="button" class="logout-btn" id="mobLogoutBtn">Sair</button>
        </div>
      </header>

      <nav class="mobile-nav" aria-label="Navegação móvel">
        <button type="button" class="mob-tab ${state.view === 'home' ? 'active' : ''}" data-nav="home">
          ${ICONS.home}<span>Início</span>
        </button>
        <button type="button" class="mob-tab ${state.view === 'lesson' ? 'active' : ''}" data-nav="trilha">
          ${ICONS.trail}<span>Guias</span>
        </button>
        <button type="button" class="mob-tab ${state.view === 'calculator' ? 'active' : ''}" data-nav="calculator">
          ${ICONS.calc}<span>Calculadora</span>
        </button>
        <a class="mob-tab" href="${esc(s.liveclinUrl)}" target="_blank" rel="noopener">
          ${ICONS.app}<span>Feedbacks</span>
        </a>
        <a class="mob-tab" href="${esc(s.whatsappSupportUrl)}" target="_blank" rel="noopener">
          ${ICONS.whatsapp}<span>Suporte</span>
        </a>
      </nav>
    `;
  }

  // --- Render Home ---
  function renderHome() {
    const s = state.content.settings;
    const modules = state.content.modules || [];
    const stats = getProgressStats();
    const doneSet = getCompletedSet();
    const rawLastId = (stats.done === 0 && (!state.user?.progress?.lastLessonId || state.user?.progress?.lastLessonId === '1-1'))
      ? '1-0'
      : (state.user?.progress?.lastLessonId || '1-0');
    const last = findLesson(rawLastId);
    const welcomeLesson = findLesson('1-0')?.lesson;
    const welcomeYt = welcomeLesson?.videoType === 'youtube' ? parseYoutubeEmbed(welcomeLesson.videoUrl) : '';

    // Find current active module in Trilha (first incomplete trilha module)
    const trilhaMods = modules.filter(m => m.inTrilha);
    let currentModId = trilhaMods[0]?.id;
    for (const m of trilhaMods) {
      const allDone = (m.lessons || []).every(l => doneSet.has(l.id));
      if (!allDone) { currentModId = m.id; break; }
    }

    return `
      <section class="hero-band">
        <img src="assets/img/icone-ares-branco.png" alt="" class="hero-watermark" aria-hidden="true">
        <div class="hero-inner">
          <div class="hero-top-row">
            <div class="eyebrow">${esc(s.heroEyebrow)}</div>
            <button type="button" class="search-trigger" id="heroSearchBtn">
              ${ICONS.search}
              <span>Buscar aulas, guias ou alimentos...</span>
              <span class="search-kbd">⌘K</span>
            </button>
          </div>

          <h1 class="hero-h1">Continue de onde <em>parou</em>.</h1>
          <p class="hero-sub">${esc(s.heroSubtitle)}</p>

          ${welcomeLesson ? `
            <div class="welcome-video-card">
              <div class="welcome-video-head">
                <div>
                  <div class="eyebrow">COMECE POR AQUI · VÍDEO DE BOAS-VINDAS</div>
                  <h2 class="welcome-video-title">${esc(welcomeLesson.title)}</h2>
                  <p class="welcome-video-sub">${esc(welcomeLesson.summary)}</p>
                </div>
                <div class="welcome-video-actions">
                  <button type="button" class="btn-secondary" data-lesson="1-0">Ver aula</button>
                  ${state.user?.role === 'admin' ? `<button type="button" class="btn-secondary" data-open-admin-content="1">Editar link do vídeo</button>` : ''}
                </div>
              </div>
              ${welcomeLesson.videoType === 'mp4' && welcomeLesson.videoUrl ? `
                <div class="video-frame welcome-video-frame">
                  <video controls playsinline preload="metadata" src="${esc(welcomeLesson.videoUrl)}"></video>
                </div>
              ` : welcomeYt ? `
                <div class="video-frame welcome-video-frame">
                  <iframe src="${esc(welcomeYt)}" title="${esc(welcomeLesson.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
              ` : `
                <div class="welcome-video-empty">
                  <div class="video-placeholder-icon">${ICONS.play}</div>
                  <div class="welcome-video-empty-text">
                    <div style="font-weight:700;font-size:1.05rem;margin-bottom:4px;">Vídeo de boas-vindas em breve</div>
                    <div style="font-size:0.92rem;color:var(--muted-light);">${esc(welcomeLesson.videoPlaceholder || 'O vídeo de boas-vindas será adicionado em breve.')}</div>
                  </div>
                  ${state.user?.role === 'admin' ? `<button type="button" class="btn-primary" data-open-admin-content="1">Adicionar link do YouTube</button>` : ''}
                </div>
              `}
            </div>
          ` : ''}

          ${last ? `
            <div class="continue-card">
              <div class="continue-roman">${esc(last.module.numeral)}</div>
              <div>
                <div class="continue-kicker">MÓDULO ${esc(last.module.numeral)} · ${esc(last.module.title)}</div>
                <h2 class="continue-title">${esc(last.lesson.title)}</h2>
                <div class="progress-track" aria-label="Progresso ${stats.pct}%">
                  <div class="progress-fill" style="width:${stats.pct}%"></div>
                </div>
              </div>
              <div class="continue-actions">
                <button type="button" class="btn-primary" data-lesson="${esc(last.lesson.id)}">
                  ${stats.done > 0 ? 'Retomar aula' : 'Começar agora'}
                </button>
                <button type="button" class="btn-secondary light" data-nav="calculator">
                  Abrir calculadora
                </button>
              </div>
            </div>
          ` : ''}

          <div class="metrics-strip">
            <div class="metric">
              <div class="metric-val">${modules.length}</div>
              <div class="metric-lbl">Módulos</div>
            </div>
            <div class="metric">
              <div class="metric-val">${stats.total}</div>
              <div class="metric-lbl">Conteúdos</div>
            </div>
            <div class="metric">
              <div class="metric-val">${stats.pct}%</div>
              <div class="metric-lbl">Concluído</div>
            </div>
          </div>
        </div>
      </section>

      <section class="trilha-band" id="secTrilha">
        <div class="section-inner">
          <div class="eyebrow">Sua Trilha</div>
          <h2 class="section-heading">Comece pelos fundamentos, na ordem certa.</h2>
          <p class="section-sub">Siga essas etapas para ativar seus feedbacks, dominar a refeição livre, melhorar seu sono e organizar suas marmitas.</p>

          <div class="trilha-list">
            ${trilhaMods.map(m => {
              const totalL = (m.lessons || []).length;
              const doneL = (m.lessons || []).filter(l => doneSet.has(l.id)).length;
              const isCur = m.id === currentModId;
              const isDone = totalL > 0 && doneL === totalL;
              const firstLessonId = m.lessons?.[0]?.id || '1-1';
              return `
                <button type="button" class="trilha-row ${isCur ? 'current' : ''}" data-lesson="${esc(firstLessonId)}">
                  <div class="trilha-roman">${esc(m.numeral)}</div>
                  <div>
                    <div class="trilha-meta">${isDone ? 'Concluído' : (isCur ? 'Você está aqui' : 'Próxima etapa')}</div>
                    <div class="trilha-title">${esc(m.title)}</div>
                    <div class="trilha-desc">${esc(m.description)}</div>
                  </div>
                  <div class="trilha-right">
                    <span class="trilha-pill ${isDone ? 'done' : ''}">${doneL}/${totalL} ${totalL === 1 ? 'item' : 'itens'}</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="tools-band">
        <div class="section-inner">
          <div class="eyebrow">Acesso Rápido</div>
          <h2 class="section-heading">Ferramentas do dia a dia</h2>
          <p class="section-sub on-dark">Tudo que você usa toda semana durante o acompanhamento com a Ares.</p>

          <div class="tools-grid">
            <button type="button" class="tool-card featured" data-nav="calculator">
              <div class="tool-icon">${ICONS.calc}</div>
              <div class="tool-title">Calculadora da Refeição Livre</div>
              <div class="tool-desc">Simule seu prato, escolha combos prontos e copie o resumo calórico sem sair da sua meta diária.</div>
              <div class="tool-link">Abrir calculadora →</div>
            </button>

            <a class="tool-card" href="${esc(s.liveclinUrl)}" target="_blank" rel="noopener">
              <div class="tool-icon">${ICONS.app}</div>
              <div class="tool-title">App de Dieta & Check-in</div>
              <div class="tool-desc">Consulte seu plano alimentar atualizado e preencha seus feedbacks periódicos.</div>
              <div class="tool-link">Acessar app →</div>
            </a>

            <a class="tool-card" href="${esc(s.whatsappSupportUrl)}" target="_blank" rel="noopener">
              <div class="tool-icon">${ICONS.whatsapp}</div>
              <div class="tool-title">Suporte Direto (WhatsApp)</div>
              <div class="tool-desc">Fale diretamente com o Vinny no WhatsApp para tirar dúvidas sobre dieta, treino ou acesso.</div>
              <div class="tool-link">Abrir WhatsApp →</div>
            </a>
          </div>
        </div>
      </section>

      <section class="archive-band" id="secModules">
        <div class="section-inner">
          <div class="eyebrow">Biblioteca Completa</div>
          <h2 class="section-heading">Todos os módulos da consultoria</h2>
          <p class="section-sub on-dark">Explore qualquer guia, vídeo ou material complementar sempre que precisar consultar.</p>

          <div class="modules-grid">
            ${modules.map(m => {
              const totalL = (m.lessons || []).length;
              const doneL = (m.lessons || []).filter(l => doneSet.has(l.id)).length;
              const pct = totalL ? Math.round((doneL / totalL) * 100) : 0;
              const firstLessonId = m.lessons?.[0]?.id || '1-1';
              return `
                <button type="button" class="mod-card" data-lesson="${esc(firstLessonId)}">
                  <div class="mod-top">
                    <span class="mod-roman">${esc(m.numeral)}</span>
                    <span class="mod-count">${totalL} ${totalL === 1 ? 'conteúdo' : 'conteúdos'}</span>
                  </div>
                  <div class="mod-title">${esc(m.title)}</div>
                  <div class="mod-desc">${esc(m.description)}</div>
                  <div class="mod-prog">
                    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                    <span>${pct}%</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <footer class="app-footer">
        <strong>${esc(s.brandName)}</strong> · ${esc(s.supportNote)}
      </footer>
    `;
  }

  // --- Render Lesson / Guide Reader ---
  function renderLessonView() {
    const all = getAllLessons();
    const curIdx = all.findIndex(x => x.lesson.id === state.lessonId);
    const current = curIdx >= 0 ? all[curIdx] : all[0];
    if (!current) return '';

    const { module: mod, lesson } = current;
    const prev = curIdx > 0 ? all[curIdx - 1] : null;
    const next = curIdx < all.length - 1 ? all[curIdx + 1] : null;
    const doneSet = getCompletedSet();
    const isDone = doneSet.has(lesson.id);
    const ytEmbed = lesson.videoType === 'youtube' ? parseYoutubeEmbed(lesson.videoUrl) : '';

    return `
      <div class="lesson-topbar">
        <div class="lesson-crumb">
          <button type="button" class="btn-secondary" data-nav="home" style="padding:7px 12px;">
            ${ICONS.chevronLeft}<span>Início</span>
          </button>
          <span class="lesson-crumb-title">Módulo ${esc(mod.numeral)} · ${esc(lesson.title)}</span>
        </div>
        <div class="lesson-topbar-actions">
          <button type="button" class="btn-secondary" id="toggleDrawerBtn" style="padding:7px 12px;">
            ${ICONS.list}<span>${state.drawerOpen ? 'Ocultar aulas' : 'Ver aulas'}</span>
          </button>
        </div>
      </div>

      <div class="lesson-workspace ${state.drawerOpen ? 'drawer-open' : ''}">
        <div class="lesson-main">
          <div class="lesson-container">
            ${lesson.videoType === 'mp4' && lesson.videoUrl ? `
              <div class="video-frame">
                <video controls playsinline preload="metadata" src="${esc(lesson.videoUrl)}"></video>
              </div>
            ` : ytEmbed ? `
              <div class="video-frame">
                <iframe src="${esc(ytEmbed)}" title="${esc(lesson.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
              </div>
            ` : lesson.videoType === 'youtube' ? `
              <div class="video-placeholder">
                <div class="video-placeholder-icon">${ICONS.play}</div>
                <div style="flex:1">
                  <div style="font-weight:700;margin-bottom:2px;">Vídeo explicativo em breve</div>
                  <div style="font-size:0.9rem;color:var(--muted-light);">${esc(lesson.videoPlaceholder || 'O guia completo em texto já está liberado abaixo.')}</div>
                </div>
                ${state.user?.role === 'admin' ? `<button type="button" class="btn-secondary" data-open-admin-content="1">Adicionar link</button>` : ''}
              </div>
            ` : ''}

            <div class="lesson-header-row">
              <div style="flex:1;min-width:240px;">
                <div class="eyebrow">MÓDULO ${esc(mod.numeral)} · ${esc(mod.title)}</div>
                <h1 class="lesson-h1">${esc(lesson.title)}</h1>
                <p class="lesson-summary">${esc(lesson.summary)}</p>
              </div>
              <button type="button" class="complete-btn ${isDone ? 'is-done' : ''}" id="toggleDoneBtn" data-id="${esc(lesson.id)}">
                ${ICONS.check}<span>${isDone ? 'Concluída' : 'Marcar como concluída'}</span>
              </button>
            </div>

            ${lesson.cta?.url ? `
              <div class="cta-banner">
                <div>
                  <div style="font-weight:700;">Ação rápida desta etapa</div>
                  <div style="font-size:0.9rem;color:var(--muted-light);">Acesse o link oficial diretamente pelo botão ao lado.</div>
                </div>
                <a class="btn-primary" href="${esc(lesson.cta.url)}" target="_blank" rel="noopener">${esc(lesson.cta.label)} →</a>
              </div>
            ` : ''}

            ${(lesson.article || []).length ? `
              <article class="article-card">
                ${lesson.article.map(sec => `
                  <section class="article-section">
                    ${sec.heading ? `<h2>${esc(sec.heading)}</h2>` : ''}
                    ${(sec.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}
                    ${sec.callout ? `<div class="article-callout">${esc(sec.callout)}</div>` : ''}
                  </section>
                `).join('')}
              </article>
            ` : ''}

            ${(lesson.attachments || []).length ? `
              <div class="attachments-card">
                <div class="attachments-title">Materiais & Anexos para Download</div>
                ${lesson.attachments.map(att => `
                  <a class="attach-item" href="${esc(att.url)}" target="_blank" rel="noopener" download>
                    <div class="attach-left">
                      <div class="attach-badge">${esc(att.type || 'PDF')}</div>
                      <div>
                        <div class="attach-name">${esc(att.title)}</div>
                        <div class="attach-size">${esc(att.size)}</div>
                      </div>
                    </div>
                    <span class="btn-secondary" style="padding:7px 12px;">${ICONS.download}<span>Baixar</span></span>
                  </a>
                `).join('')}
              </div>
            ` : ''}

            <div class="lesson-nav-foot">
              ${prev ? `<button type="button" class="btn-secondary" data-lesson="${esc(prev.lesson.id)}">${ICONS.chevronLeft}<span>Anterior: ${esc(prev.lesson.title)}</span></button>` : '<div></div>'}
              ${next ? `<button type="button" class="btn-primary" data-lesson="${esc(next.lesson.id)}"><span>Próxima: ${esc(next.lesson.title)}</span>${ICONS.chevronRight}</button>` : '<div></div>'}
            </div>
          </div>
        </div>

        <aside class="lessons-drawer" aria-label="Lista de aulas">
          ${(state.content.modules || []).map(m => {
            const mDone = (m.lessons || []).filter(l => doneSet.has(l.id)).length;
            return `
              <div class="drawer-mod">
                <div class="drawer-mod-head">
                  <span>${esc(m.numeral)} · ${esc(m.title)}</span>
                  <span>${mDone}/${(m.lessons || []).length}</span>
                </div>
                ${(m.lessons || []).map(l => {
                  const lDone = doneSet.has(l.id);
                  const active = l.id === lesson.id;
                  return `
                    <button type="button" class="drawer-lesson ${active ? 'active' : ''}" data-lesson="${esc(l.id)}">
                      <span class="check-dot ${lDone ? 'done' : ''}">${lDone ? '✓' : ''}</span>
                      <span class="drawer-lesson-title">${esc(l.title)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            `;
          }).join('')}
        </aside>
      </div>
    `;
  }

  // --- Render Calculator View ---
  function getAllCalcItems() {
    return BASE_ITEMS.concat(state.calc.customItems || []);
  }

  function renderCalculatorView() {
    const items = getAllCalcItems();
    const byId = {};
    items.forEach(i => { byId[i.id] = i; });

    const meta = Math.max(0, Number(state.calc.meta) || 0);
    const outras = Math.max(0, Number(state.calc.outras) || 0);
    const budget = meta - outras;

    let total = 0;
    Object.keys(state.calc.qty).forEach(id => {
      if (byId[id]) total += (state.calc.qty[id] || 0) * byId[id].k;
    });
    const rem = budget - total;

    let calcState = 'idle', topLbl = 'Seu orçamento', topNum = fmt(Math.max(budget, 0)), statusMsg = '';
    if (budget <= 0) {
      topNum = '0';
      statusMsg = 'Confere os números: o almoço ou jantar já usa a meta do dia.';
    } else if (total === 0) {
      statusMsg = `Escolhe o que você quer comer. Seu orçamento é de ${fmt(budget)} kcal.`;
    } else if (rem >= 0) {
      calcState = 'ok'; topLbl = 'Sobram'; topNum = fmt(rem);
      statusMsg = `Cabe no orçamento. Sobram ${fmt(rem)} kcal.`;
    } else {
      calcState = 'over'; topLbl = 'Passou'; topNum = fmt(-rem);
      statusMsg = `Passou ${fmt(-rem)} kcal do orçamento. Tira um item ou troca por um mais leve.`;
    }
    const pct = budget > 0 ? Math.min(100, (total / budget) * 100) : 0;

    const cats = ['Todos', 'Pizza', 'Lanchonete', 'Churrasco e prato feito', 'Japonês', 'Bebida', 'Sobremesa'];
    if ((state.calc.customItems || []).length) cats.push('Personalizados');

    const qStr = state.calc.search.trim().toLowerCase();
    const filteredItems = items.filter(i => {
      const catOk = state.calc.filterCat === 'Todos' || i.g === state.calc.filterCat;
      const qOk = !qStr || i.n.toLowerCase().includes(qStr) || i.g.toLowerCase().includes(qStr);
      return catOk && qOk;
    });

    const groups = [];
    filteredItems.forEach(i => { if (!groups.includes(i.g)) groups.push(i.g); });

    const activeIds = items.filter(i => (state.calc.qty[i.id] || 0) > 0);

    return `
      <div class="calc-page">
        <div class="calc-sticky-top" id="calcTopBar" data-s="${calcState}">
          <div class="calc-sticky-in">
            <div>
              <span class="calc-lbl" id="calcTopLbl">${topLbl}</span>
              <span class="calc-num" id="calcTopNum">${topNum}</span><span class="calc-unit">kcal</span>
            </div>
            <div class="calc-bar" aria-hidden="true"><i id="calcBarFill" style="width:${pct}%"></i></div>
          </div>
        </div>

        <div class="calc-wrap">
          <div>
            <div class="eyebrow">Módulo II · Ferramenta Interativa</div>
            <h1 style="font-family:var(--display);font-weight:800;font-size:clamp(2rem,6vw,2.7rem);line-height:1.05;margin:4px 0 8px;">Calculadora da Refeição Livre</h1>
            <p style="color:var(--muted-dark);margin:0;">Troque 1 das refeições principais por algo que você goste de comer, sem estourar o teto de 1x as calorias totais do dia.</p>
          </div>

          <details class="calc-details">
            <summary>Como a refeição livre funciona</summary>
            <div>
              <p>A ref livre é uma refeição na semana em que você come o que tem vontade, sem pesar nada. Só que ela entra na conta do dia, e é pra isso que serve essa calculadora.</p>
              <ul>
                <li>É uma refeição, não o dia inteiro nem o fim de semana todo.</li>
                <li>As outras refeições do dia seguem o plano.</li>
                <li>Não pule refeições pra "guardar" caloria — chegar com muita fome faz passar do ponto.</li>
                <li>Bebida e sobremesa contam e estão na tabela abaixo.</li>
              </ul>
            </div>
          </details>

          <section class="calc-panel">
            <h2>Sua conta (salva automaticamente)</h2>
            <div class="calc-fields">
              <div class="calc-field">
                <label for="calcMeta">Meta do dia (kcal)</label>
                <input id="calcMeta" type="number" inputmode="numeric" min="0" max="9999" step="10" value="${meta}">
              </div>
              <div class="calc-field">
                <label for="calcOutras">Almoço ou jantar (kcal)</label>
                <input id="calcOutras" type="number" inputmode="numeric" min="0" max="9999" step="10" value="${outras}">
              </div>
            </div>
            <div class="calc-budget">
              <span>Orçamento da ref livre (meta − almoço ou jantar)</span>
              <b id="calcBudgetVal">${fmt(Math.max(budget, 0))} kcal</b>
            </div>
          </section>

          <section class="calc-panel">
            <h2>Seu prato</h2>
            <div class="calc-status" id="calcStatusBox" data-s="${calcState}">${esc(statusMsg)}</div>
            <ul class="calc-plate" id="calcPlateList">
              ${!activeIds.length
                ? '<li class="empty">Nada no prato ainda. Escolha um combo ou monte o seu abaixo.</li>'
                : activeIds.map(i => `
                    <li>
                      <span>${fmt(state.calc.qty[i.id])} × ${esc(i.n)}</span>
                      <strong>${fmt(state.calc.qty[i.id] * i.k)} kcal</strong>
                    </li>
                  `).join('') + `<li class="tot"><span>Total</span><span>${fmt(total)} kcal</span></li>`
              }
            </ul>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="calcCopyBtn">Copiar meu prato</button>
              <button type="button" class="btn-secondary light" id="calcClearBtn">Limpar prato</button>
              <button type="button" class="btn-secondary light" data-lesson="2-1">Ler guia completo →</button>
            </div>
          </section>

          <section class="calc-panel">
            <h2>Comece por um combo pronto</h2>
            <p style="font-size:0.9rem;color:var(--muted-dark);margin:0;">Toque em um combo para carregar no prato. Depois troque ou ajuste o que quiser.</p>
            <div class="combo-grid">
              ${COMBOS.map((c, idx) => {
                const cTotal = Object.keys(c.q).reduce((acc, k) => acc + c.q[k] * (byId[k]?.k || 0), 0);
                const cKeys = Object.keys(c.q);
                const qKeys = Object.keys(state.calc.qty);
                const isOn = cKeys.length === qKeys.length && cKeys.every(k => state.calc.qty[k] === c.q[k]);
                return `
                  <button type="button" class="combo-btn ${isOn ? 'on' : ''}" data-combo="${idx}">
                    <span class="cn">${esc(c.n)}</span>
                    <span class="ck">${fmt(cTotal)} kcal</span>
                    <span class="cd">${esc(c.d)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          <section class="calc-panel">
            <h2>Monte o seu prato</h2>
            <div class="calc-filter-bar">
              <input type="search" id="calcSearch" class="calc-search-input" placeholder="Buscar alimento (ex: pizza, sushi, cerveja...)" value="${esc(state.calc.search)}">
              <div class="chip-row">
                ${cats.map(c => `<button type="button" class="chip ${state.calc.filterCat === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
              </div>
            </div>

            <div id="calcItemsWrap">
              ${!groups.length ? '<p style="color:var(--muted-dark);padding:8px 0;">Nenhum alimento encontrado com esse filtro.</p>' : ''}
              ${groups.map(g => `
                <div>
                  <div class="food-group-title">${esc(g)}</div>
                  ${filteredItems.filter(i => i.g === g).map(i => {
                    const q = state.calc.qty[i.id] || 0;
                    return `
                      <div class="food-row ${q > 0 ? 'on' : ''}">
                        <div>
                          <span class="food-nm">${esc(i.n)}</span>
                          <span class="food-pt"><b>${fmt(i.k)} kcal</b> · ${esc(i.p)}</span>
                        </div>
                        <div class="stepper">
                          <button type="button" data-step="${esc(i.id)}" data-delta="${-i.s}" aria-label="Menos ${esc(i.n)}">−</button>
                          <input type="number" inputmode="decimal" min="0" max="99" step="${i.s}" value="${q}" data-qty-input="${esc(i.id)}" aria-label="Quantidade de ${esc(i.n)}">
                          <button type="button" data-step="${esc(i.id)}" data-delta="${i.s}" aria-label="Mais ${esc(i.n)}">+</button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `).join('')}
            </div>

            <form class="custom-food-form" id="customFoodForm">
              <input type="text" id="customName" class="calc-search-input" placeholder="+ Alimento personalizado (ex: Brownie)" required>
              <input type="number" id="customKcal" class="calc-search-input" placeholder="kcal" min="1" max="5000" required>
              <button type="submit" class="btn-primary">Adicionar</button>
            </form>
          </section>

          <details class="calc-details">
            <summary>Passou do orçamento?</summary>
            <div>
              <p>Volte para o plano na refeição seguinte, sem pular nada e sem tentar compensar com jejum.</p>
              <ol>
                <li>Não pule a próxima refeição nem corte caloria pra "pagar" o que comeu.</li>
                <li>Beba de 2 a 3 litros de água e siga o plano normal.</li>
                <li>Anote no check-in o que você comeu. Se o peso subir no dia seguinte, normalmente é retenção de sódio, carboidrato e água — normaliza em alguns dias.</li>
              </ol>
            </div>
          </details>
        </div>
      </div>
    `;
  }

  // --- Render Admin View ---
  function renderAdminView() {
    if (state.user?.role !== 'admin') return '';
    const s = state.content.settings;
    const modules = state.content.modules || [];

    return `
      <div class="admin-wrap">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <div class="eyebrow">Gestão da Plataforma</div>
            <h1 style="font-family:var(--display);font-weight:800;font-size:2rem;margin:2px 0;">Painel Administrativo Ares</h1>
          </div>
          <div class="admin-tabs">
            <button type="button" class="${state.adminTab === 'users' ? 'btn-primary' : 'btn-secondary'}" data-admintab="users">Alunos & Acessos</button>
            <button type="button" class="${state.adminTab === 'content' ? 'btn-primary' : 'btn-secondary'}" data-admintab="content">Vídeos & Links</button>
          </div>
        </div>

        ${state.adminTab === 'users' ? (() => {
          const totalCount = state.adminUsers.length;
          const activeCount = state.adminUsers.filter(u => u.active).length;
          const inactiveCount = totalCount - activeCount;
          const q = state.adminUserSearch.trim().toLowerCase();
          const qDigits = q.replace(/\D+/g, '');

          let filteredUsers = state.adminUsers.filter(u => {
            if (state.adminUserFilter === 'active' && !u.active) return false;
            if (state.adminUserFilter === 'inactive' && u.active) return false;
            if (!q) return true;
            const nameMatch = String(u.name || '').toLowerCase().includes(q);
            const phoneMatch = qDigits && String(u.phone || '').includes(qDigits);
            return nameMatch || phoneMatch;
          });

          filteredUsers = filteredUsers.slice().sort((a, b) => {
            if (state.adminUserSort === 'az') return String(a.name || '').localeCompare(String(b.name || ''), 'pt-BR');
            if (state.adminUserSort === 'za') return String(b.name || '').localeCompare(String(a.name || ''), 'pt-BR');
            if (state.adminUserSort === 'status') return Number(b.active) - Number(a.active) || String(a.name || '').localeCompare(String(b.name || ''), 'pt-BR');
            if (state.adminUserSort === 'recent') return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
            return 0;
          });

          return `
          <div class="admin-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
              <div>
                <h2 style="margin:0;font-family:var(--display);font-size:1.45rem;">Controle de Acesso por Aluno</h2>
                <p style="margin:4px 0 0;font-size:0.9rem;color:var(--muted-light);">Cadastre novos alunos ou desative em 1 clique quem saiu da consultoria.</p>
              </div>
              <button type="button" class="btn-primary" id="newUserBtn">+ Novo Aluno</button>
            </div>

            ${state.editingUser ? `
              <form id="userForm" style="margin-top:18px;padding:18px;border:1px solid var(--accent);border-radius:10px;background:var(--bg-dark);">
                <h3 style="margin:0 0 14px;font-family:var(--display);font-size:1.25rem;">${state.editingUser.id ? 'Editar Usuário' : 'Cadastrar Novo Aluno'}</h3>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
                  <div class="form-group" style="margin:0;">
                    <label>Nome completo</label>
                    <input class="form-input" id="uName" required value="${esc(state.editingUser.name || '')}">
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label>WhatsApp (com DDD)</label>
                    <input class="form-input" id="uPhone" type="tel" inputmode="tel" required placeholder="(66) 99999-9999" value="${esc(formatPhone(state.editingUser.phone || ''))}">
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label>Senha ${state.editingUser.id ? '(opcional)' : '(opcional no 1º acesso)'}</label>
                    <input class="form-input" id="uPass" type="text" placeholder="${state.editingUser.id ? 'Nova senha ou deixe vazio' : 'Deixe vazio para aluno criar no 1º acesso'}">
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label>Perfil</label>
                    <select class="form-input" id="uRole">
                      <option value="student" ${state.editingUser.role !== 'admin' ? 'selected' : ''}>Aluno</option>
                      <option value="admin" ${state.editingUser.role === 'admin' ? 'selected' : ''}>Administrador</option>
                    </select>
                  </div>
                </div>
                ${state.editingUser.id ? `
                  <label style="display:flex;align-items:center;gap:8px;margin-top:12px;font-size:0.88rem;color:var(--muted-light);cursor:pointer;">
                    <input type="checkbox" id="uResetFirst" ${state.editingUser.needsPasswordSetup ? 'checked' : ''}>
                    Liberar 1º acesso (aluno cria nova senha ao entrar)
                  </label>
                ` : ''}
                <div style="display:flex;gap:10px;margin-top:14px;">
                  <button type="submit" class="btn-primary">Salvar usuário</button>
                  <button type="button" class="btn-secondary" id="cancelUserBtn">Cancelar</button>
                </div>
              </form>
            ` : ''}

            ${state.deletingUser ? `
              <div style="margin-top:18px;padding:18px;border:1px solid #FCA5A5;border-radius:10px;background:rgba(180,35,24,0.12);" role="alertdialog" aria-label="Confirmar exclusão">
                <div style="font-weight:700;font-size:1.05rem;margin-bottom:4px;">Excluir permanentemente "${esc(state.deletingUser.name)}"?</div>
                <div style="font-size:0.9rem;color:var(--muted-light);margin-bottom:14px;">WhatsApp: ${esc(formatPhone(state.deletingUser.phone))}. O usuário e seu progresso serão removidos da base. Esta ação não pode ser desfeita.</div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button type="button" class="btn-danger lg" id="confirmDeleteUserBtn">Sim, excluir da base</button>
                  <button type="button" class="btn-secondary" id="cancelDeleteUserBtn">Cancelar</button>
                </div>
              </div>
            ` : ''}

            <div class="admin-toolbar">
              <input type="search" id="adminUserSearch" class="admin-search" placeholder="Buscar aluno por nome ou WhatsApp..." value="${esc(state.adminUserSearch)}">
              <div class="admin-filter-chips" role="group" aria-label="Filtrar por status">
                <button type="button" class="admin-chip ${state.adminUserFilter === 'all' ? 'active' : ''}" data-userfilter="all">Todos (${totalCount})</button>
                <button type="button" class="admin-chip ${state.adminUserFilter === 'active' ? 'active' : ''}" data-userfilter="active">Ativos (${activeCount})</button>
                <button type="button" class="admin-chip ${state.adminUserFilter === 'inactive' ? 'active' : ''}" data-userfilter="inactive">Desativados (${inactiveCount})</button>
              </div>
              <select id="adminUserSort" class="admin-select" aria-label="Ordenar alunos">
                <option value="az" ${state.adminUserSort === 'az' ? 'selected' : ''}>Ordem: A → Z</option>
                <option value="za" ${state.adminUserSort === 'za' ? 'selected' : ''}>Ordem: Z → A</option>
                <option value="status" ${state.adminUserSort === 'status' ? 'selected' : ''}>Ativos primeiro</option>
                <option value="recent" ${state.adminUserSort === 'recent' ? 'selected' : ''}>Mais recentes</option>
              </select>
            </div>

            <table class="user-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>WhatsApp</th>
                  <th>Perfil</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${!filteredUsers.length ? `
                  <tr><td colspan="5" style="text-align:center;color:var(--muted-light);padding:20px 10px;">Nenhum aluno encontrado com esse filtro.</td></tr>
                ` : filteredUsers.map(u => `
                  <tr>
                    <td><strong>${esc(u.name)}</strong></td>
                    <td style="color:var(--muted-light);">${esc(formatPhone(u.phone))}</td>
                    <td>${u.role === 'admin' ? 'Admin' : 'Aluno'}</td>
                    <td>
                      <span class="status-pill ${u.active ? 'active' : 'inactive'}">${u.active ? 'Ativo' : 'Desativado'}</span>
                      ${u.needsPasswordSetup ? '<span class="status-pill pending">1º acesso</span>' : ''}
                    </td>
                    <td>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn-secondary" style="padding:5px 10px;font-size:0.8rem;" data-edit-user="${esc(u.id)}">Editar</button>
                        ${u.id !== state.user.id ? `
                          <button type="button" class="btn-secondary" style="padding:5px 10px;font-size:0.8rem;" data-toggle-user="${esc(u.id)}">
                            ${u.active ? 'Desativar' : 'Reativar'}
                          </button>
                          <button type="button" class="btn-danger" data-delete-user="${esc(u.id)}">Excluir</button>
                        ` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          `;
        })() : `
          <form id="contentAdminForm" class="admin-card">
            <h2 style="margin:0 0 6px;font-family:var(--display);font-size:1.45rem;">Links Oficiais & Vídeos das Aulas</h2>
            <p style="margin:0 0 18px;font-size:0.9rem;color:var(--muted-light);">Cole os links do YouTube (pode ser vídeo não listado) assim que gravar e clique em Salvar.</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-bottom:22px;">
              <div class="form-group" style="margin:0;">
                <label>WhatsApp Suporte / Assistente</label>
                <input class="form-input" id="cfgWhatsapp" value="${esc(s.whatsappSupportUrl)}">
              </div>
              <div class="form-group" style="margin:0;">
                <label>Link do App de Feedbacks / Dieta</label>
                <input class="form-input" id="cfgLiveclin" value="${esc(s.liveclinUrl)}">
              </div>
              <div class="form-group" style="margin:0;">
                <label>Link Instagram</label>
                <input class="form-input" id="cfgInsta" value="${esc(s.instagramUrl)}">
              </div>
            </div>

            <h3 style="font-family:var(--display);font-size:1.15rem;margin:0 0 12px;color:var(--accent-bright);">Vídeos do YouTube por Aula</h3>
            <div style="display:flex;flex-direction:column;gap:12px;">
              ${modules.flatMap(m => (m.lessons || []).filter(l => l.videoType === 'youtube').map(l => `
                <div style="padding:12px;border:1px solid var(--line-dark);border-radius:8px;background:var(--bg-dark);">
                  <div style="font-weight:600;margin-bottom:6px;display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span>Módulo ${esc(m.numeral)} — ${esc(l.title)}</span>
                    ${l.id === '1-0' ? `<span class="nav-badge" style="margin-left:8px;">Topo da Home + Módulo I</span>` : ''}
                  </div>
                  <input class="form-input" data-yt-lesson="${esc(l.id)}" placeholder="https://www.youtube.com/watch?v=..." value="${esc(l.videoUrl || '')}">
                </div>
              `)).join('')}
            </div>

            <div style="margin-top:18px;">
              <button type="submit" class="btn-primary">Salvar alterações do site</button>
            </div>
          </form>
        `}
      </div>
    `;
  }

  // --- Render Search Modal ---
  function renderSearchModal() {
    if (!state.searchOpen) return '';
    const q = state.searchQuery.trim().toLowerCase();
    const entries = [];
    getAllLessons().forEach(({ module, lesson }) => {
      entries.push({
        meta: `Módulo ${module.numeral} · ${module.title}`,
        title: lesson.title,
        text: `${lesson.title} ${lesson.summary} ${(lesson.article || []).map(s => s.heading + ' ' + (s.paragraphs || []).join(' ')).join(' ')}`,
        action: () => navigate('lesson', lesson.id)
      });
    });
    entries.push({
      meta: 'Ferramenta Interativa',
      title: 'Calculadora da Refeição Livre',
      text: 'calculadora calorias pizza hamburguer churrasco sushi cerveja acai refeicao livre',
      action: () => navigate('calculator')
    });

    const hits = q
      ? entries.filter(e => e.text.toLowerCase().includes(q) || e.meta.toLowerCase().includes(q))
      : entries;

    return `
      <div class="modal-backdrop" id="searchBackdrop">
        <div class="modal-box" role="dialog" aria-modal="true" aria-label="Buscar conteúdo">
          <div class="modal-search-top">
            ${ICONS.search}
            <input id="globalSearchInput" type="search" placeholder="O que você procura? (ex: sono, marmita, pizza, feedback)" value="${esc(state.searchQuery)}" autofocus>
            <button type="button" class="logout-btn" id="closeSearchBtn">ESC</button>
          </div>
          <div class="modal-results">
            ${!hits.length ? '<div style="padding:18px;text-align:center;color:var(--muted-light);">Nenhum conteúdo encontrado.</div>' : ''}
            ${hits.map((h, idx) => `
              <button type="button" class="search-res-item" data-search-hit="${idx}">
                <span class="search-res-meta">${esc(h.meta)}</span>
                <span class="search-res-title">${esc(h.title)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // --- Main Render ---
  function render(loginError = '') {
    const root = document.getElementById('app');
    if (state.loading) return;

    if (!state.user) {
      root.innerHTML = renderLogin(loginError);
      bindLoginEvents();
      return;
    }

    if (state.user.needsPasswordSetup) {
      root.innerHTML = renderInitialPasswordModal(loginError);
      bindSetupPasswordEvents();
      return;
    }

    let mainHtml = '';
    if (state.view === 'home') mainHtml = renderHome();
    else if (state.view === 'lesson') mainHtml = renderLessonView();
    else if (state.view === 'calculator') mainHtml = renderCalculatorView();
    else if (state.view === 'admin') mainHtml = renderAdminView();

    root.innerHTML = `
      <div class="shell ${state.sidebarCollapsed ? 'collapsed' : ''}">
        ${renderSidebar()}
        <div class="shell-main">
          ${renderMobileChrome()}
          <main>${mainHtml}</main>
        </div>
      </div>
      ${renderSearchModal()}
    `;

    bindAppEvents();
  }

  // --- Event Binding ---
  function bindLoginEvents() {
    document.querySelectorAll('[data-loginmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const curPhone = document.getElementById('loginPhone') || document.getElementById('firstPhone');
        if (curPhone) state.loginPhoneDraft = curPhone.value;
        state.loginMode = btn.getAttribute('data-loginmode');
        state.loginInfo = '';
        render();
      });
    });

    const phoneEl = document.getElementById('loginPhone');
    maskPhoneInput(phoneEl);
    const firstPhoneEl = document.getElementById('firstPhone');
    maskPhoneInput(firstPhoneEl);

    const form = document.getElementById('loginForm');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const phone = phoneEl.value.trim();
        state.loginPhoneDraft = phone;
        state.loginInfo = '';
        const password = document.getElementById('loginPass').value;
        const btn = document.getElementById('loginBtn');
        btn.disabled = true;
        btn.textContent = 'Entrando...';
        try {
          const res = await api('login', { phone, password });
          hydrateSession(res.user, res.content);
          render();
        } catch (err) {
          if (err.data?.firstAccessRequired) {
            state.loginMode = 'first';
            state.loginInfo = err.message;
            render();
          } else {
            render(err.message);
          }
        }
      });
    }

    const firstForm = document.getElementById('firstAccessForm');
    if (firstForm) {
      firstForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const phone = firstPhoneEl.value.trim();
        state.loginPhoneDraft = phone;
        const p1 = document.getElementById('firstPass1').value;
        const p2 = document.getElementById('firstPass2').value;
        if (p1 !== p2) {
          render('As senhas não conferem. Digite a mesma senha nos dois campos.');
          return;
        }
        const btn = document.getElementById('firstBtn');
        btn.disabled = true;
        btn.textContent = 'Criando senha...';
        try {
          const res = await api('first_access', { phone, password: p1 });
          state.loginMode = 'login';
          state.loginInfo = '';
          state.loginPhoneDraft = '';
          hydrateSession(res.user, res.content);
          showToast('Senha criada! Bem-vindo(a) à Ares.');
          render();
        } catch (err) {
          state.loginInfo = '';
          render(err.message);
        }
      });
    }
  }

  function bindSetupPasswordEvents() {
    const form = document.getElementById('setupPassForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = document.getElementById('setupPass1').value;
      const p2 = document.getElementById('setupPass2').value;
      if (p1 !== p2) {
        render('As senhas não conferem.');
        return;
      }
      const btn = document.getElementById('setupPassBtn');
      btn.disabled = true;
      btn.textContent = 'Salvando...';
      try {
        const res = await api('set_initial_password', { password: p1 });
        state.user = res.user;
        showToast('Senha pessoal salva com sucesso!');
        render();
      } catch (err) {
        render(err.message);
      }
    });
  }

  function ensureWelcomeLesson(content) {
    const mod1 = (content?.modules || []).find(m => m.id === 'mod-1');
    if (!mod1) return;
    if (!Array.isArray(mod1.lessons)) mod1.lessons = [];
    if (!mod1.lessons.some(l => l.id === '1-0')) {
      mod1.description = 'Assista às boas-vindas do Vinny, ative sua assistente virtual no WhatsApp e instale o sistema de feedbacks no celular.';
      mod1.lessons.unshift({
        id: '1-0',
        title: 'Boas-vindas à Consultoria Ares',
        duration: 'Vídeo inicial',
        type: 'video',
        summary: 'Assista à mensagem de boas-vindas do Vinny e veja como aproveitar cada etapa do seu acompanhamento no Time Ares.',
        videoType: 'youtube',
        videoUrl: '',
        videoPlaceholder: 'O vídeo de boas-vindas do Vinny será adicionado aqui em breve. Enquanto isso, siga as etapas abaixo para iniciar sua consultoria.',
        article: [
          {
            heading: 'Bem-vindo(a) ao Time Ares',
            paragraphs: [
              'Seja muito bem-vindo(a) à área de membros oficial da Ares Consultoria Fitness! Este portal foi criado para reunir tudo o que você precisa ao longo do seu acompanhamento: seus primeiros passos, ativação dos feedbacks semanais, sistema de dieta, guias práticos, calculadora da refeição livre e planilhas de treino.',
              'Para começar com o pé direito, assista ao vídeo de boas-vindas acima e siga a Sua Trilha na ordem recomendada: primeiro ative a assistente virtual de feedbacks no WhatsApp e, em seguida, fixe o sistema de dieta e check-ins (App de Feedbacks) na tela inicial do seu celular.'
            ]
          }
        ],
        attachments: []
      });
    }
  }

  function ensureDefaultTrainingSheets(content) {
    const mod5 = (content?.modules || []).find(m => m.id === 'mod-5');
    if (!mod5) return;
    if (mod5.description && mod5.description.includes('Acesso às orientações')) {
      mod5.description = 'Planilhas de treino, divisões semanais e orientações de execução da consultoria.';
    }
    const l51 = (mod5.lessons || []).find(l => l.id === '5-1');
    if (!l51) return;
    if (!Array.isArray(l51.attachments) || l51.attachments.length === 0) {
      l51.title = 'Planilhas de Treino & Orientações Gerais';
      l51.duration = 'Guia + 3 Planilhas';
      l51.summary = 'Baixe as planilhas de treino e entenda como aplicar séries preparatórias, worksets, cadência, descanso e mobilidade.';
      l51.article = [
        {
          heading: 'Como executar suas séries: Warm Up, Feeder Sets e Worksets',
          paragraphs: [
            'Para extrair o máximo resultado das planilhas sem desperdiçar energia ou comprometer a recuperação, respeite a função de cada série antes das séries válidas. Nas séries preparatórias (Warm Up), fique bem longe da falha — cerca de 5 a 6 repetições de reserva, usando 50% a 70% da carga para aquecer articulações e padrão motor. Nos Feeder Sets, faça uma aproximação com 2 a 3 repetições de reserva.',
            'Já nas Working Sets (séries de trabalho), mantenha de 1 a 2 repetições de reserva nas primeiras séries e busque a falha muscular real na última série programada (sempre tentando 1 a 2 repetições a mais quando possível). Caso tenha dúvida sobre o conceito de repetições na reserva, assista ao vídeo de referência: https://youtu.be/LIhTAawDW_o.'
          ]
        },
        {
          heading: 'Cadência e intervalos de descanso',
          paragraphs: [
            'Mantenha a cadência controlada em todas as repetições: não acelere a ponto de perder a técnica do movimento, mas também não reduza demais a velocidade a ponto de prejudicar a produção de força.',
            'O tempo de descanso deve acompanhar a faixa de repetições estipulada na sua ficha: para séries de 15 a 20 repetições, descanse de 1 min a 1 min 30s; para 12 a 15 repetições, de 2 min a 2 min 30s; e para séries pesadas de 3 a 12 repetições, respeite intervalos acima de 3 minutos.'
          ]
        },
        {
          heading: 'Cardio, alongamentos diários e mobilidade',
          paragraphs: [
            'Os alongamentos e mobilidades prescritos na planilha devem ser realizados todos os dias — inclusive nos dias em que você não treinar musculação — e o Stomach Vacuum deve ser feito ao menos 4 vezes por semana em jejum ao acordar ou antes de dormir.',
            'Nos aeróbicos contínuos (LISS), o tempo só começa a contar após atingir a zona de frequência cardíaca alvo (BPM). No protocolo HIIT, faça 2 minutos de aquecimento, execute os tiros na zona alvo alternados com 1 minuto de descanso ativo e finalize com 3 minutos em velocidade mais baixa.'
          ]
        }
      ];
      l51.attachments = [
        {
          title: 'Ficha de Treino — Hipertrofia (Divisão A/B/C/D · Shapefy)',
          type: 'PDF',
          size: '1.7 MB',
          url: 'assets/pdfs/ficha-treino-hipertrofia-abcd.pdf'
        },
        {
          title: 'Planilha de Treino Ares — Modelo 1 (Seg/Ter/Qua/Sex/Sáb)',
          type: 'PDF',
          size: '461 KB',
          url: 'assets/pdfs/planilha-treino-ares-modelo-1.pdf'
        },
        {
          title: 'Planilha de Treino Ares — Modelo 2 (Seg/Ter/Qui/Sex/Sáb)',
          type: 'PDF',
          size: '465 KB',
          url: 'assets/pdfs/planilha-treino-ares-modelo-2.pdf'
        }
      ];
    }
  }

  function hydrateSession(user, content) {
    ensureWelcomeLesson(content);
    ensureDefaultTrainingSheets(content);
    state.user = user;
    state.content = content;
    const p = user.progress || {};
    state.calc.meta = Number(p.calcMeta ?? 1600);
    state.calc.outras = Number(p.calcOutras ?? 600);
    state.calc.customItems = Array.isArray(p.calcCustom) ? p.calcCustom : [];
  }

  function bindAppEvents() {
    // Sidebar collapse
    document.getElementById('toggleCollapse')?.addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      render();
    });

    // Logout
    const doLogout = async () => {
      await api('logout', {}).catch(() => {});
      state.user = null;
      state.view = 'home';
      render();
    };
    document.getElementById('logoutBtn')?.addEventListener('click', doLogout);
    document.getElementById('mobLogoutBtn')?.addEventListener('click', doLogout);

    // Nav triggers
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-nav');
        if (target === 'trilha') {
          navigate('lesson', state.user?.progress?.lastLessonId || state.lessonId || '1-0');
        } else if (target === 'admin') {
          state.view = 'admin';
          loadAdminUsers();
          render();
        } else {
          navigate(target);
        }
      });
    });

    document.querySelectorAll('[data-open-admin-content]').forEach(el => {
      el.addEventListener('click', () => {
        state.view = 'admin';
        state.adminTab = 'content';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });

    // Lesson links
    document.querySelectorAll('[data-lesson]').forEach(el => {
      el.addEventListener('click', () => {
        navigate('lesson', el.getAttribute('data-lesson'));
      });
    });

    // Lesson view controls
    document.getElementById('toggleDrawerBtn')?.addEventListener('click', () => {
      state.drawerOpen = !state.drawerOpen;
      render();
    });
    document.getElementById('toggleDoneBtn')?.addEventListener('click', (e) => {
      toggleLessonDone(e.currentTarget.getAttribute('data-id'));
    });

    // Search modal
    const openSearch = () => {
      state.searchOpen = true;
      state.searchQuery = '';
      render();
      setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 20);
    };
    document.getElementById('openSearchBtn')?.addEventListener('click', openSearch);
    document.getElementById('mobSearchBtn')?.addEventListener('click', openSearch);
    document.getElementById('heroSearchBtn')?.addEventListener('click', openSearch);

    document.getElementById('closeSearchBtn')?.addEventListener('click', () => {
      state.searchOpen = false;
      render();
    });
    document.getElementById('searchBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'searchBackdrop') {
        state.searchOpen = false;
        render();
      }
    });
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const inp = document.getElementById('globalSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      });
    }
    document.querySelectorAll('[data-search-hit]').forEach(el => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-search-hit'));
        const q = state.searchQuery.trim().toLowerCase();
        const entries = getAllLessons().map(({ module, lesson }) => ({
          meta: `Módulo ${module.numeral} · ${module.title}`,
          text: `${lesson.title} ${lesson.summary} ${(lesson.article || []).map(s => s.heading + ' ' + (s.paragraphs || []).join(' ')).join(' ')}`,
          action: () => navigate('lesson', lesson.id)
        }));
        entries.push({
          meta: 'Ferramenta Interativa',
          text: 'calculadora calorias pizza hamburguer churrasco sushi cerveja acai refeicao livre',
          action: () => navigate('calculator')
        });
        const hits = q ? entries.filter(x => x.text.toLowerCase().includes(q) || x.meta.toLowerCase().includes(q)) : entries;
        hits[idx]?.action();
      });
    });

    // Calculator bindings
    if (state.view === 'calculator') bindCalculatorEvents();

    // Admin bindings
    if (state.view === 'admin') bindAdminEvents();
  }

  function bindCalculatorEvents() {
    const metaEl = document.getElementById('calcMeta');
    const outrasEl = document.getElementById('calcOutras');
    metaEl?.addEventListener('input', () => {
      state.calc.meta = Math.max(0, Math.min(9999, parseFloat(metaEl.value) || 0));
      scheduleProgressSync();
      updateCalcDomOnly();
    });
    outrasEl?.addEventListener('input', () => {
      state.calc.outras = Math.max(0, Math.min(9999, parseFloat(outrasEl.value) || 0));
      scheduleProgressSync();
      updateCalcDomOnly();
    });

    document.querySelectorAll('[data-combo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = COMBOS[Number(btn.getAttribute('data-combo'))];
        if (!c) return;
        state.calc.qty = Object.assign({}, c.q);
        render();
      });
    });

    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.calc.filterCat = btn.getAttribute('data-cat');
        render();
      });
    });

    const calcSearch = document.getElementById('calcSearch');
    calcSearch?.addEventListener('input', (e) => {
      state.calc.search = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('calcSearch');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });

    const items = getAllCalcItems();
    const byId = {};
    items.forEach(i => { byId[i.id] = i; });

    function setFoodQty(id, v) {
      const item = byId[id];
      if (!item) return;
      if (!isFinite(v) || v < 0) v = 0;
      if (v > 99) v = 99;
      v = Math.round(v / item.s) * item.s;
      if (v === 0) delete state.calc.qty[id];
      else state.calc.qty[id] = v;
      render();
    }

    document.querySelectorAll('[data-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-step');
        const delta = parseFloat(btn.getAttribute('data-delta'));
        setFoodQty(id, (state.calc.qty[id] || 0) + delta);
      });
    });

    document.querySelectorAll('[data-qty-input]').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.getAttribute('data-qty-input');
        setFoodQty(id, parseFloat(inp.value.replace(',', '.')));
      });
    });

    document.getElementById('calcClearBtn')?.addEventListener('click', () => {
      state.calc.qty = {};
      render();
    });

    document.getElementById('calcCopyBtn')?.addEventListener('click', () => {
      const budget = Math.max(0, (state.calc.meta || 0) - (state.calc.outras || 0));
      let total = 0;
      const lines = items.filter(i => state.calc.qty[i.id] > 0).map(i => {
        const q = state.calc.qty[i.id];
        total += q * i.k;
        return `${fmt(q)} × ${i.n} (${fmt(q * i.k)} kcal)`;
      });
      const text = [
        'Minha refeição livre · Ares Team',
        `Orçamento: ${fmt(budget)} kcal`,
        lines.length ? lines.join('\n') : 'Nenhum item escolhido',
        `Total: ${fmt(total)} kcal`,
        total <= budget ? `Sobraram ${fmt(budget - total)} kcal` : `Passou ${fmt(total - budget)} kcal`
      ].join('\n');

      navigator.clipboard?.writeText(text)
        .then(() => showToast('Resumo copiado para colar no check-in!'))
        .catch(() => showToast('Não foi possível copiar automaticamente.'));
    });

    document.getElementById('customFoodForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('customName').value.trim();
      const kcal = parseFloat(document.getElementById('customKcal').value);
      if (!name || !isFinite(kcal) || kcal <= 0) return;
      const id = 'custom-' + Date.now();
      state.calc.customItems.push({ id, g: 'Personalizados', n: name, p: '1 porção personalizada', k: Math.round(kcal), s: 1 });
      state.calc.qty[id] = 1;
      scheduleProgressSync();
      showToast(`"${name}" adicionado ao prato!`);
      render();
    });
  }

  function updateCalcDomOnly() {
    const items = getAllCalcItems();
    const byId = {};
    items.forEach(i => { byId[i.id] = i; });
    const budget = (state.calc.meta || 0) - (state.calc.outras || 0);
    let total = 0;
    Object.keys(state.calc.qty).forEach(id => {
      if (byId[id]) total += (state.calc.qty[id] || 0) * byId[id].k;
    });
    const rem = budget - total;

    const bVal = document.getElementById('calcBudgetVal');
    if (bVal) bVal.textContent = `${fmt(Math.max(budget, 0))} kcal`;

    const topBar = document.getElementById('calcTopBar');
    const topLbl = document.getElementById('calcTopLbl');
    const topNum = document.getElementById('calcTopNum');
    const barFill = document.getElementById('calcBarFill');
    const statusBox = document.getElementById('calcStatusBox');

    let st = 'idle', lbl = 'Seu orçamento', num = fmt(Math.max(budget, 0)), msg = '';
    if (budget <= 0) {
      num = '0'; msg = 'Confere os números: o almoço ou jantar já usa a meta do dia.';
    } else if (total === 0) {
      msg = `Escolhe o que você quer comer. Seu orçamento é de ${fmt(budget)} kcal.`;
    } else if (rem >= 0) {
      st = 'ok'; lbl = 'Sobram'; num = fmt(rem);
      msg = `Cabe no orçamento. Sobram ${fmt(rem)} kcal.`;
    } else {
      st = 'over'; lbl = 'Passou'; num = fmt(-rem);
      msg = `Passou ${fmt(-rem)} kcal do orçamento. Tira um item ou troca por um mais leve.`;
    }
    if (topBar) topBar.dataset.s = st;
    if (topLbl) topLbl.textContent = lbl;
    if (topNum) topNum.textContent = num;
    if (barFill) barFill.style.width = `${budget > 0 ? Math.min(100, (total / budget) * 100) : 0}%`;
    if (statusBox) { statusBox.dataset.s = st; statusBox.textContent = msg; }
  }

  async function loadAdminUsers() {
    try {
      const res = await api('admin_users');
      state.adminUsers = res.users || [];
      render();
    } catch (err) {
      showToast(err.message);
    }
  }

  function bindAdminEvents() {
    document.querySelectorAll('[data-admintab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.getAttribute('data-admintab');
        if (state.adminTab === 'users') loadAdminUsers();
        else render();
      });
    });

    const adminSearch = document.getElementById('adminUserSearch');
    adminSearch?.addEventListener('input', (e) => {
      state.adminUserSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('adminUserSearch');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });

    document.querySelectorAll('[data-userfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.adminUserFilter = btn.getAttribute('data-userfilter');
        render();
      });
    });

    document.getElementById('adminUserSort')?.addEventListener('change', (e) => {
      state.adminUserSort = e.target.value;
      render();
    });

    document.getElementById('newUserBtn')?.addEventListener('click', () => {
      state.deletingUser = null;
      state.editingUser = { name: '', phone: '', role: 'student', active: true };
      render();
    });

    maskPhoneInput(document.getElementById('uPhone'));

    document.getElementById('cancelUserBtn')?.addEventListener('click', () => {
      state.editingUser = null;
      render();
    });

    document.querySelectorAll('[data-edit-user]').forEach(btn => {
      btn.addEventListener('click', () => {
        const u = state.adminUsers.find(x => x.id === btn.getAttribute('data-edit-user'));
        if (u) {
          state.deletingUser = null;
          state.editingUser = Object.assign({}, u);
          render();
        }
      });
    });

    document.querySelectorAll('[data-delete-user]').forEach(btn => {
      btn.addEventListener('click', () => {
        const u = state.adminUsers.find(x => x.id === btn.getAttribute('data-delete-user'));
        if (u) {
          state.editingUser = null;
          state.deletingUser = u;
          render();
        }
      });
    });

    document.getElementById('cancelDeleteUserBtn')?.addEventListener('click', () => {
      state.deletingUser = null;
      render();
    });

    document.getElementById('confirmDeleteUserBtn')?.addEventListener('click', async () => {
      if (!state.deletingUser) return;
      try {
        const res = await api('admin_delete_user', { id: state.deletingUser.id });
        state.adminUsers = res.users;
        state.deletingUser = null;
        showToast('Usuário excluído da base.');
        render();
      } catch (err) {
        showToast(err.message);
      }
    });

    document.querySelectorAll('[data-toggle-user]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const u = state.adminUsers.find(x => x.id === btn.getAttribute('data-toggle-user'));
        if (!u) return;
        try {
          const res = await api('admin_save_user', {
            id: u.id, name: u.name, phone: u.phone, role: u.role, active: !u.active
          });
          state.adminUsers = res.users;
          showToast(u.active ? 'Acesso desativado!' : 'Acesso reativado!');
          render();
        } catch (err) {
          showToast(err.message);
        }
      });
    });

    document.getElementById('userForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const resetFirstAccess = Boolean(document.getElementById('uResetFirst')?.checked);
        const res = await api('admin_save_user', {
          id: state.editingUser?.id || '',
          name: document.getElementById('uName').value.trim(),
          phone: document.getElementById('uPhone').value.trim(),
          password: document.getElementById('uPass').value,
          role: document.getElementById('uRole').value,
          active: state.editingUser?.active ?? true,
          resetFirstAccess
        });
        state.adminUsers = res.users;
        state.editingUser = null;
        showToast('Usuário salvo com sucesso!');
        render();
      } catch (err) {
        showToast(err.message);
      }
    });

    document.getElementById('contentAdminForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const clone = JSON.parse(JSON.stringify(state.content));
      clone.settings.whatsappSupportUrl = document.getElementById('cfgWhatsapp').value.trim();
      clone.settings.liveclinUrl = document.getElementById('cfgLiveclin').value.trim();
      clone.settings.instagramUrl = document.getElementById('cfgInsta').value.trim();

      document.querySelectorAll('[data-yt-lesson]').forEach(inp => {
        const lid = inp.getAttribute('data-yt-lesson');
        const val = inp.value.trim();
        clone.modules.forEach(m => {
          (m.lessons || []).forEach(l => {
            if (l.id === lid) l.videoUrl = val;
          });
        });
      });

      try {
        const res = await api('admin_save_content', { content: clone });
        state.content = res.content;
        showToast('Vídeos e links atualizados!');
        render();
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  // Keyboard shortcut Cmd/Ctrl+K for global search & Esc to close
  window.addEventListener('keydown', (e) => {
    if (!state.user) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      state.searchOpen = !state.searchOpen;
      state.searchQuery = '';
      render();
      if (state.searchOpen) setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 20);
    } else if (e.key === 'Escape' && state.searchOpen) {
      state.searchOpen = false;
      render();
    }
  });

  // Boot
  (async function init() {
    try {
      const res = await api('me');
      if (res.authenticated) {
        hydrateSession(res.user, res.content);
      }
    } catch (e) {
      // ignore boot errors, show login
    } finally {
      state.loading = false;
      render();
    }
  })();
})();
