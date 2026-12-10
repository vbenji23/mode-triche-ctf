/* Astra Legends — client de jeu (build 0.9.4-tournoi)
 * Tout l'état du joueur vit dans l'objet global ASTRA. Pratique pour déboguer...
 */
'use strict';

window.ASTRA = {
  version: '0.9.4-tournoi',
  config: { speed: 1, fog: true },
  player: { name: 'Recrue', level: 12, hp: 87, cristaux: 120, dlc: [] },
  clock() { return performance.now(); }
};

const MT = (function () {
  const KEY = 'modetriche_v1';
  const HINT_COST = 10;
  let st = { solved: [], gems: 100, hints: {}, start: Date.now(), end: null };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.solved)) st = Object.assign(st, s);
  } catch (e) { /* stockage indisponible : partie non sauvegardée */ }

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  function reveal(i, key) {
    const b = _F[i];
    let s = '';
    if (key === undefined) {
      for (let j = 0; j < b.length; j++) s += String.fromCharCode(b[j] ^ _K[(i * 3 + j) % _K.length]);
    } else {
      const k = new TextEncoder().encode(String(key));
      for (let j = 0; j < b.length; j++) s += String.fromCharCode(b[j] ^ k[j % k.length]);
    }
    return s;
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function toast(msg, kind) {
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3200);
  }

  function flagBox(el, flag, title) {
    el.innerHTML = `<div class="flagbox"><div class="flagbox-title">★ ${esc(title || 'Drapeau trouvé !')} ★</div>
      <code>${esc(flag)}</code><div class="small">Copie-le dans la barre « Valider un drapeau » en haut.</div></div>`;
  }

  function msg(el, text, kind) {
    el.innerHTML = `<div class="msg ${kind || ''}">${esc(text)}</div>`;
  }

  const ALL = ['f1','f2','f3','f4','f5','f6','f7','f8','f9','f10','f11','f12','b1','b2','b3'];
  const MAIN = ALL.slice(0, 12);

  function submit(raw) {
    const flag = String(raw).trim();
    if (!flag) return;
    const h = AstraCrypto.sha256(flag);
    const id = Object.keys(_H).find(k => _H[k] === h);
    if (!id) { toast('✗ Drapeau invalide', 'bad'); return; }
    if (st.solved.includes(id)) { toast('Déjà validé, petit malin.', 'info'); return; }
    st.solved.push(id);
    if (id.startsWith('b')) st.gems += 15;
    if (MAIN.every(f => st.solved.includes(f)) && !st.end) st.end = Date.now();
    save();
    toast(id.startsWith('b') ? '✓ Drapeau BONUS ! +15 gemmes' : '✓ Drapeau validé !', 'good');
    UI.refresh();
  }

  function buyHint(zoneId, n) {
    const k = zoneId + ':' + n;
    if (st.hints[k]) return true;
    if (st.gems < HINT_COST) { toast('Pas assez de gemmes.', 'bad'); return false; }
    st.gems -= HINT_COST;
    st.hints[k] = true;
    save();
    return true;
  }

  function rank() {
    const n = st.solved.length;
    if (n >= 15) return 'Speedrunner Légendaire';
    if (n >= 12) return 'Hacker de speedrun';
    if (n >= 8) return 'Moddeur confirmé';
    if (n >= 4) return 'Tricheur du dimanche';
    return 'Script Kiddie';
  }

  function reset() {
    st = { solved: [], gems: 100, hints: {}, start: Date.now(), end: null };
    save();
    location.reload();
  }

  return {
    get state() { return st; }, reveal, esc, toast, flagBox, msg, submit, buyHint, rank, reset,
    HINT_COST, ALL, MAIN, onKey: null, timers: []
  };
})();

/* Mode debug — retiré de l'interface depuis la 0.9.2. Normalement. */
ASTRA.debug = function (pass) {
  pass = String(pass);
  if (AstraCrypto.sha256(pass) === _DBG) {
    console.log('%c[DEBUG] ' + MT.reveal(14, pass), 'color:#39ff14;font-weight:bold');
    return 'debug ok';
  }
  console.warn('[DEBUG] accès refusé');
  return null;
};

const UI = (function () {
  let current = 'z0';
  const fmt = ms => {
    const s = Math.floor(ms / 1000);
    return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':');
  };

  function nav() {
    const solved = MT.state.solved;
    const items = [{ id: 'z0', name: 'Mission', icon: '📜' }].concat(ZONES.map(z => z)).concat([{ id: 'end', name: 'Fin de partie', icon: '🏆' }]);
    document.getElementById('nav').innerHTML = items.map((z, i) => {
      const done = z.flag && solved.includes(z.flag);
      const num = z.flag ? `<span class="num">${String(i).padStart(2, '0')}</span>` : '';
      return `<button class="navitem ${z.id === current ? 'active' : ''} ${done ? 'done' : ''}" data-z="${z.id}">
        ${num}<span class="ico">${z.icon}</span><span>${MT.esc(z.name)}</span>${done ? '<span class="ok">✓</span>' : ''}</button>`;
    }).join('');
    document.querySelectorAll('.navitem').forEach(b => b.onclick = () => go(b.dataset.z));
  }

  function stats() {
    const st = MT.state;
    document.getElementById('st-flags').textContent = `${st.solved.length}/15`;
    document.getElementById('st-gems').textContent = st.gems;
    document.getElementById('st-rank').textContent = MT.rank();
  }

  function hintsHtml(z) {
    return `<div class="hints"><h3>Indices <span class="small">(${MT.HINT_COST} gemmes chacun)</span></h3>` +
      z.hints.map((h, i) => {
        const owned = MT.state.hints[z.id + ':' + i];
        return owned ? `<div class="hint open">💡 ${h}</div>`
          : `<button class="btn ghost hint-btn" data-i="${i}">Débloquer l'indice ${i + 1}</button>`;
      }).join('') + '</div>';
  }

  function go(id) {
    current = id;
    MT.onKey = null;
    MT.timers.forEach(t => { clearInterval(t); cancelAnimationFrame(t); });
    MT.timers = [];
    const main = document.getElementById('main');
    if (id === 'z0') main.innerHTML = MISSION_HTML;
    else if (id === 'end') main.innerHTML = endHtml();
    else {
      const z = ZONES.find(x => x.id === id);
      const done = MT.state.solved.includes(z.flag);
      main.innerHTML = `<section class="zone"><div class="zone-head"><span class="ico big">${z.icon}</span>
        <div><h2>${MT.esc(z.name)} ${done ? '<span class="badge">✓ résolu</span>' : ''}</h2>
        <div class="tags">${z.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div></div></div>
        <div class="brief">${z.brief}</div><div class="playfield" id="play"></div>${hintsHtml(z)}</section>`;
      z.render(document.getElementById('play'));
      main.querySelectorAll('.hint-btn').forEach(b => b.onclick = () => {
        if (MT.buyHint(z.id, +b.dataset.i)) { stats(); go(z.id); }
      });
    }
    const rb = document.getElementById('reset-btn'); if (rb) rb.onclick = () => { if (confirm('Tout effacer et recommencer ?')) MT.reset(); };
    nav();
    main.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function endHtml() {
    const st = MT.state;
    const mainDone = MT.MAIN.filter(f => st.solved.includes(f)).length;
    const hints = Object.keys(st.hints).length;
    const t = st.end ? fmt(st.end - st.start) : '—';
    return `<section class="zone end"><h2>🏆 Fin de partie</h2>
      <div class="rank">${MT.esc(MT.rank())}</div>
      <div class="grid3"><div class="card"><b>${mainDone}/12</b><span>drapeaux principaux</span></div>
      <div class="card"><b>${st.solved.filter(f => f.startsWith('b')).length}/3</b><span>drapeaux bonus</span></div>
      <div class="card"><b>${hints}</b><span>indices utilisés</span></div></div>
      <p>${st.end ? `Toutes les zones principales tombées en <b>${t}</b>. Pixelforge te doit une fière chandelle (et une prime).`
        : 'Il reste des protections debout. Gl1tch court toujours…'}</p>
      <p class="small">Il existe 3 drapeaux bonus cachés hors des zones. Les vrais tricheurs fouillent <i>tout</i>.</p>
      <button class="btn danger" id="reset-btn">Réinitialiser la partie</button></section>`;
  }

  function refresh() { stats(); go(current); }

  function init() {
    document.getElementById('flag-form').onsubmit = e => {
      e.preventDefault();
      const i = document.getElementById('flag-input');
      MT.submit(i.value); i.value = '';
    };
    document.addEventListener('keydown', e => { if (MT.onKey && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') MT.onKey(e); });
    setInterval(() => {
      const st = MT.state;
      document.getElementById('st-time').textContent = fmt((st.end || Date.now()) - st.start);
    }, 500);
    stats();
    go('z0');
    const f = MT.reveal(13);
    console.log('%c\n  ___       _               _                                _      \n / _ \\  ___| |_ _ __ __ _  | |    ___  __ _  ___ _ __   __| |___  \n| |_| |/ __| __| \'__/ _` | | |   / _ \\/ _` |/ _ \\ \'_ \\ / _` / __| \n|  _  |\\__ \\ |_| | | (_| | | |__|  __/ (_| |  __/ | | | (_| \\__ \\ \n|_| |_||___/\\__|_|  \\__,_| |_____\\___|\\__, |\\___|_| |_|\\__,_|___/ \n                                      |___/                        ',
      'color:#00e5ff');
    console.log('%c[Pixelforge] build ' + ASTRA.version + ' — trace de compilation : ' +
      Array.from(f, c => c.charCodeAt(0).toString(16)).join(' '), 'color:#888');
  }

  return { init, refresh, go };
})();

window.addEventListener('DOMContentLoaded', UI.init);
