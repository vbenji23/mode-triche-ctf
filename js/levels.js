/* Astra Legends — modules de jeu. Build 0.9.4-tournoi. */
'use strict';

const $ = (s, el) => (el || document).querySelector(s);
const rnd = n => Math.floor(Math.random() * n);

const MISSION_HTML = `<section class="zone mission">
  <h2>📜 Ordre de mission — Pixelforge Studio</h2>
  <div class="mail">
    <div class="mail-head"><b>De :</b> Clara Vasseur, directrice technique &lt;c.vasseur@pixelforge.example&gt;<br>
    <b>À :</b> toi, chercheur·se en sécurité<br><b>Objet :</b> URGENT — tournoi Astra Legends</div>
    <p>Bonjour,</p>
    <p>Dans 72 heures, nous lançons le <b>tournoi mondial d'Astra Legends</b>, doté de <b>50 000 €</b>. Hier soir, un joueur anonyme,
    <b>« Gl1tch »</b>, a posté ceci sur notre forum :</p>
    <blockquote>« Votre jeu est une passoire. Le classement du tournoi est déjà à moi. Bonne chance pour trouver comment. — Gl1tch »</blockquote>
    <p>Son score est effectivement de 999 999 points. Personne n'en est capable légitimement.</p>
    <p>Ta mission : <b>tester toutes nos protections une par une</b>, comme le ferait un tricheur, puis <b>démasquer Gl1tch</b>.
    Chaque protection contournée te donne un drapeau au format <code>TRICHE{...}</code>.</p>
    <p>Tu as accès au client de jeu complet. Les outils de développement du navigateur (F12) sont tes meilleurs amis.</p>
    <p>— Clara</p>
  </div>
  <h3>Règles</h3>
  <ul>
    <li><b>12 zones</b>, une protection à contourner par zone, et <b>3 drapeaux bonus</b> cachés ailleurs dans le client.</li>
    <li>Valide tes drapeaux dans la barre en haut. Tu commences avec <b>100 gemmes</b>, chaque indice en coûte 10. Un drapeau bonus rapporte 15 gemmes.</li>
    <li>La progression est sauvegardée dans ton navigateur.</li>
    <li><b>Fair-play :</b> tout est côté client, donc tout est lisible. Le but n'est pas d'extraire les drapeaux des tables de données
    mais de <b>casser chaque mécanique</b> comme un vrai tricheur. Sinon, tu deviens Gl1tch.</li>
  </ul>
  <p class="small">Astra Legends, Pixelforge, Gl1tch et tous les personnages sont fictifs. À ne pratiquer que sur des jeux et des systèmes que tu as le droit de tester.</p>
</section>`;

/* ---------- Zone 2 : sauvegarde ---------- */
function astraChecksum(o) {
  let h = 0x1337;
  const s = `${o.name}|${o.level}|${o.coins}`;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16);
}

/* ---------- Zone 6 : protocole réseau ---------- */
function signPacket(op, nonce) {
  let h = 5381;
  const s = op + ':' + nonce + ':astra';
  for (let i = 0; i < s.length; i++) h = (((h << 5) + h) + s.charCodeAt(i)) >>> 0;
  return h.toString(16);
}

/* ---------- Zone 8 : DRM ---------- */
var _0x4f = ['\x41\x53', '\x73\x70\x6c\x69\x74', '\x72\x65\x76\x65\x72\x73\x65', '\x6a\x6f\x69\x6e', '\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74', '\x74\x65\x73\x74'];
function _0xa1(_0xk) {
  _0xk = String(_0xk)['\x74\x6f\x55\x70\x70\x65\x72\x43\x61\x73\x65']()['\x74\x72\x69\x6d']();
  if (!/^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/[_0x4f[5]](_0xk)) return 0x0;
  var _0xg = _0xk[_0x4f[1]]('\x2d');
  if (_0xg[0x0]['\x73\x6c\x69\x63\x65'](0x0, 0x2) !== _0x4f[0x0]) return 0x1;
  if (_0xg[0x2] !== _0xg[0x0][_0x4f[1]]('')[_0x4f[2]]()[_0x4f[3]]('')) return 0x2;
  var _0xs = 0x0, _0xj = _0xg[_0x4f[3]]('');
  for (var _0xi = 0x0; _0xi < _0xj['\x6c\x65\x6e\x67\x74\x68']; _0xi++) _0xs += _0xj[_0x4f[4]](_0xi);
  if (_0xs % 0x61 !== 0x2a) return 0x3;
  if (_0xg[0x3][0x3] !== _0xg[0x1][0x0]) return 0x4;
  return 0x539;
}

/* ---------- Zone 11 : classement ---------- */
const _ls = () => String.fromCharCode(0x70, 0x69, 0x78, 0x65, 0x6c) + (0x49).toString();

const ZONES = [
/* ===================== 1 ===================== */
{
  id: 'z1', flag: 'f1', name: 'Écran titre', icon: '🕹️', tags: ['facile', 'easter egg'],
  brief: `<p>Tout commence sur l'écran titre. Les développeurs de Pixelforge ont grandi avec les cartouches des années 80,
    et ils ont gardé leurs vieilles habitudes. Un code secret traîne quelque part…</p>`,
  hints: ['Les développeurs laissent parfois des commentaires dans le HTML de la page.',
          'Le code se tape au clavier quand l\'écran titre est affiché (flèches + lettres). Clique d\'abord dans la page.'],
  render(el) {
    el.innerHTML = `<div class="crt"><div class="title-logo">ASTRA<br>LEGENDS</div>
      <p class="blink">APPUIE SUR START</p><p class="small">© Pixelforge — build ${ASTRA.version}</p><div id="z1out"></div></div>`;
    const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let seq = [];
    MT.onKey = e => {
      if (e.key.startsWith('Arrow')) e.preventDefault();
      seq.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      seq = seq.slice(-10);
      if (seq.join() === code.join()) MT.flagBox($('#z1out'), MT.reveal(0), '30 VIES ! Code secret accepté');
    };
  }
},
/* ===================== 2 ===================== */
{
  id: 'z2', flag: 'f2', name: 'Fichier de sauvegarde', icon: '💾', tags: ['encodage', 'checksum'],
  brief: `<p>Le marchand de la Citadelle vend l'Armure Céleste pour <b>999 999 pièces</b>. Toi, tu en as 120.
    Heureusement, le jeu permet d'exporter et d'importer sa sauvegarde… et elle est protégée par une « somme de contrôle maison ».</p>`,
  hints: ['La sauvegarde ressemble à du base64. Décode-la : c\'est du JSON.',
          'Si tu changes les pièces, le champ <code>chk</code> ne correspond plus. La fonction qui le calcule s\'appelle <code>astraChecksum</code> et elle est globale.'],
  render(el) {
    const s = { name: 'Recrue', level: 12, coins: 120, items: ['epee_rouillee', 'potion'] };
    s.chk = astraChecksum(s);
    el.innerHTML = `<div class="panel"><h3>Exporter</h3><textarea readonly rows="3">${btoa(JSON.stringify(s))}</textarea></div>
      <div class="panel"><h3>Importer une sauvegarde</h3><textarea id="z2in" rows="3" placeholder="Colle ta sauvegarde ici"></textarea>
      <button class="btn" id="z2go">Charger</button><div id="z2out"></div></div>`;
    $('#z2go').onclick = () => {
      const out = $('#z2out');
      let o;
      try { o = JSON.parse(atob($('#z2in').value.trim())); } catch (e) { return MT.msg(out, 'Fichier illisible.', 'bad'); }
      if (!o || o.chk !== astraChecksum(o)) return MT.msg(out, 'SAUVEGARDE CORROMPUE — somme de contrôle invalide.', 'bad');
      if (Number(o.coins) >= 999999) return MT.flagBox(out, MT.reveal(1), 'Le marchand te tend l\'Armure Céleste');
      MT.msg(out, `Sauvegarde chargée : ${Number(o.coins)} pièces. Le marchand reste de marbre.`, 'info');
    };
  }
},
/* ===================== 3 ===================== */
{
  id: 'z3', flag: 'f3', name: 'Scanner de mémoire', icon: '🧠', tags: ['memory editing'],
  brief: `<p>Le boss final, Nyx l'Éclipse, frappe fort. Avec ${ASTRA.player.hp} PV, tu ne tiendras pas.
    Un tricheur a laissé sur un forum son outil <b>CheatScan</b> : il lit et modifie la mémoire du jeu.
    Trouve l'adresse de tes PV et passe-les à <b>9999</b>.</p>`,
  hints: ['Beaucoup d\'adresses contiennent la même valeur. Une seule recherche ne suffit pas.',
          'Cherche ta valeur de PV actuelle, prends un coup, puis affine avec la nouvelle valeur. Recommence jusqu\'à n\'avoir qu\'une adresse.'],
  render(el) {
    const mem = new Uint16Array(512);
    for (let i = 0; i < mem.length; i++) mem[i] = rnd(120);
    const hpAddr = 0x40 + rnd(0x1a0);
    mem[hpAddr] = ASTRA.player.hp;
    for (let i = 0; i < 6; i++) { const a = rnd(512); if (a !== hpAddr) mem[a] = ASTRA.player.hp; }
    let cand = null;
    el.innerHTML = `<div class="split"><div class="panel"><h3>Combat — Nyx l'Éclipse</h3>
      <div class="hpbar"><div id="z3bar"></div></div><p>PV : <b id="z3hp"></b></p>
      <button class="btn" id="z3hit">Prendre un coup</button><button class="btn ghost" id="z3heal">Boire une potion</button></div>
      <div class="panel tool"><h3>CheatScan v1.3</h3>
      <div class="row"><input id="z3v" type="number" placeholder="valeur"><button class="btn" id="z3new">Nouvelle recherche</button>
      <button class="btn" id="z3next">Affiner</button></div><div id="z3res" class="mono small"></div>
      <div class="row"><input id="z3a" placeholder="adresse (ex: 0x01A4)"><input id="z3w" type="number" placeholder="nouvelle valeur">
      <button class="btn" id="z3write">Écrire</button></div><div id="z3out"></div></div></div>`;
    const draw = () => {
      $('#z3hp').textContent = ASTRA.player.hp;
      $('#z3bar').style.width = Math.min(100, ASTRA.player.hp) + '%';
      if (!cand) { $('#z3res').textContent = 'Aucune recherche en cours.'; return; }
      $('#z3res').innerHTML = `${cand.length} résultat(s)<br>` + (cand.length <= 16
        ? cand.map(a => `0x${a.toString(16).toUpperCase().padStart(4, '0')} : ${mem[a]}`).join('<br>') : '(trop de résultats pour les afficher)');
    };
    const noise = () => { for (let i = 0; i < 40; i++) { const a = rnd(512); if (a !== hpAddr) mem[a] = rnd(120); } };
    $('#z3hit').onclick = () => { ASTRA.player.hp = Math.max(1, ASTRA.player.hp - (5 + rnd(14))); mem[hpAddr] = ASTRA.player.hp; noise(); draw(); };
    $('#z3heal').onclick = () => { ASTRA.player.hp = Math.min(100, ASTRA.player.hp + 20); mem[hpAddr] = ASTRA.player.hp; noise(); draw(); };
    $('#z3new').onclick = () => { const v = +$('#z3v').value; cand = []; mem.forEach((x, i) => { if (x === v) cand.push(i); }); draw(); };
    $('#z3next').onclick = () => { if (!cand) return; const v = +$('#z3v').value; cand = cand.filter(a => mem[a] === v); draw(); };
    $('#z3write').onclick = () => {
      const out = $('#z3out');
      const a = parseInt($('#z3a').value.trim(), $('#z3a').value.trim().toLowerCase().startsWith('0x') ? 16 : 10);
      const v = parseInt($('#z3w').value, 10);
      if (!(a >= 0 && a < 512) || !(v >= 0 && v <= 65535)) return MT.msg(out, 'Adresse ou valeur hors limites.', 'bad');
      mem[a] = v;
      if (a === hpAddr) {
        ASTRA.player.hp = v; draw();
        if (v >= 9999) return MT.flagBox(out, MT.reveal(2), 'Nyx l\'Éclipse ne comprend pas ce qui lui arrive');
        return MT.msg(out, 'Tes PV changent… mais pas assez pour survivre.', 'info');
      }
      draw(); MT.msg(out, `0x${a.toString(16).toUpperCase()} modifiée. Rien ne se passe en jeu.`, 'info');
    };
    draw();
  }
},
/* ===================== 4 ===================== */
{
  id: 'z4', flag: 'f4', name: 'Contre-la-montre', icon: '⏱️', tags: ['speedhack', 'console'],
  brief: `<p>Le niveau 1-1 en contre-la-montre. Record mondial : <b>Gl1tch, 0,41 s</b>. Le niveau fait 1000 mètres
    et ton héros court à vitesse normale… Pour battre ce record, il faut descendre <b>sous les 0,3 s</b>.
    Bizarrement, c'est le client qui mesure le temps.</p>`,
  hints: ['Ouvre la console (F12) et tape <code>ASTRA</code>. Tout l\'état du jeu est là.',
          'Deux approches : accélérer le héros (<code>ASTRA.config</code>) ou truquer l\'horloge (<code>ASTRA.clock</code>).'],
  render(el) {
    el.innerHTML = `<div class="panel"><canvas id="z4c" width="640" height="110"></canvas>
      <button class="btn" id="z4go">Départ !</button><div id="z4out"></div></div>`;
    const c = $('#z4c').getContext('2d');
    const draw = x => {
      c.fillStyle = '#120b2e'; c.fillRect(0, 0, 640, 110);
      c.fillStyle = '#2a1f5c'; c.fillRect(0, 80, 640, 30);
      for (let i = 0; i < 11; i++) { c.fillStyle = '#4b3a99'; c.fillRect(20 + i * 60, 84, 2, 8); }
      c.fillStyle = '#ff2e88'; c.fillRect(620, 30, 4, 50);
      const px = 20 + Math.min(1000, x) * 0.6;
      c.fillStyle = '#00e5ff'; c.fillRect(px - 8, 56, 16, 24);
      c.fillStyle = '#fff'; c.font = '12px monospace'; c.fillText(Math.floor(Math.min(1000, x)) + ' m', 10, 18);
    };
    draw(0);
    let running = false;
    $('#z4go').onclick = () => {
      if (running) return;
      running = true;
      let x = 0;
      const t0 = ASTRA.clock();
      const step = () => {
        const sp = Number(ASTRA.config.speed) || 1;
        x += Math.max(0, sp) * 2;
        draw(x);
        if (x >= 1000) {
          running = false;
          const t = ASTRA.clock() - t0;
          const out = $('#z4out');
          if (t >= 0 && t < 300) return MT.flagBox(out, MT.reveal(3), `NOUVEAU RECORD : ${(t / 1000).toFixed(3)} s`);
          if (t < 0) return MT.msg(out, 'Temps négatif ? Même Gl1tch n\'ose pas.', 'bad');
          return MT.msg(out, `Arrivée en ${(t / 1000).toFixed(2)} s. Gl1tch reste devant avec 0,41 s.`, 'info');
        }
        MT.timers.push(requestAnimationFrame(step));
      };
      step();
    };
  }
},
/* ===================== 5 ===================== */
{
  id: 'z5', flag: 'f5', name: 'Brouillard de guerre', icon: '🌫️', tags: ['wallhack', 'DOM', 'canvas'],
  brief: `<p>Sur la carte du Labyrinthe d'Onyx, la moitié droite est cachée par le brouillard de guerre.
    D'après Gl1tch, un coffre légendaire s'y trouve, avec un message gravé dessus. Il « voit à travers les murs ».
    Le brouillard est appliqué <b>à deux endroits différents</b>.</p>`,
  hints: ['Inspecte l\'élément (clic droit → Inspecter) au-dessus de la carte. Ce gros bloc sombre est-il vraiment dans le canvas ?',
          'Même sans le calque HTML, le canvas dessine lui aussi du brouillard. Regarde dans <code>ASTRA.config</code>.'],
  render(el) {
    el.innerHTML = `<div class="panel"><div class="mapwrap"><canvas id="z5c" width="640" height="320"></canvas>
      <div id="fog" class="fog-of-war">BROUILLARD DE GUERRE</div></div></div>`;
    const c = $('#z5c').getContext('2d');
    const walls = [[0,0,640,12],[0,308,640,12],[0,0,12,320],[628,0,12,320],[150,12,12,200],[300,110,12,210],[430,12,12,150],[430,200,140,12],[520,90,12,110]];
    const draw = () => {
      c.fillStyle = '#0d0a1f'; c.fillRect(0, 0, 640, 320);
      c.fillStyle = '#3d2f7a'; walls.forEach(w => c.fillRect(...w));
      c.fillStyle = '#00e5ff'; c.fillRect(50, 260, 18, 18);
      c.fillStyle = '#ff3b3b'; [[220, 60], [380, 250], [480, 120], [590, 260]].forEach(([x, y]) => c.fillRect(x, y, 16, 16));
      c.fillStyle = '#ffcc00'; c.fillRect(455, 225, 160, 70);
      c.fillStyle = '#000'; c.font = 'bold 10px monospace';
      c.fillText('COFFRE LÉGENDAIRE', 470, 245);
      const f = MT.reveal(4);
      c.font = '9px monospace'; c.fillText(f.slice(0, 20), 462, 265); c.fillText(f.slice(20), 462, 280);
      if (ASTRA.config.fog !== false) { c.fillStyle = '#1b1438'; c.fillRect(320, 0, 320, 320); c.fillStyle = '#2b2160'; c.font = '14px monospace'; c.fillText('???', 460, 160); }
    };
    draw();
    MT.timers.push(setInterval(draw, 400));
  }
},
/* ===================== 6 ===================== */
{
  id: 'z6', flag: 'f6', name: 'Boutique & réseau', icon: '📡', tags: ['rejeu', 'falsification de paquets'],
  brief: `<p>La boutique vend la <b>Lame Astrale</b> pour 50 000 cristaux. Tu en as ${ASTRA.player.cristaux}.
    Le client envoie des paquets signés au serveur, et CheatScan permet de les <b>rejouer</b> en les modifiant.
    La signature protège-t-elle vraiment tout le paquet ?</p>`,
  hints: ['Achète un objet bon marché pour obtenir un paquet légitime, puis copie-le dans l\'éditeur.',
          'Lis la fonction <code>signPacket</code> : quels champs entrent dans la signature ? Lesquels n\'y entrent pas ?'],
  render(el) {
    const items = { potion: ['Potion', 50], bouclier: ['Bouclier de bois', 90], lame_astrale: ['Lame Astrale (légendaire)', 50000] };
    const log = [
      { t: '02:58:11', from: 'Gl1tch', client: 'AstraDevTools/0.9.3-internal', op: 'login', nonce: 1, sig: signPacket('login', 1) },
      { t: '02:58:40', from: 'Gl1tch', client: 'AstraDevTools/0.9.3-internal', op: 'sync', slot: 3, nonce: 2, sig: signPacket('sync', 2) },
      { t: '09:14:02', from: 'NovaKid', client: 'AstraClient/0.9.4', op: 'buy', item: 'potion', price: 50, nonce: 88, sig: signPacket('buy', 88) }
    ];
    let nonce = 400 + rnd(100);
    el.innerHTML = `<div class="split"><div class="panel"><h3>Boutique</h3><p>Cristaux : <b id="z6c"></b></p>
      ${Object.entries(items).map(([k, v]) => `<div class="shopitem"><span>${v[0]}</span><span>${v[1]} ◆</span><button class="btn small-btn" data-it="${k}">Acheter</button></div>`).join('')}
      <div id="z6shop"></div></div>
      <div class="panel tool"><h3>CheatScan — journal réseau</h3><div id="z6log" class="log mono"></div>
      <textarea id="z6ed" rows="4" class="mono" placeholder="Clique sur un paquet du journal pour le copier ici, modifie-le, puis rejoue-le"></textarea>
      <button class="btn" id="z6send">Rejouer le paquet</button><div id="z6out"></div></div></div>`;
    const draw = () => {
      $('#z6c').textContent = ASTRA.player.cristaux;
      $('#z6log').innerHTML = log.map((p, i) => `<div class="logline" data-i="${i}">${MT.esc(JSON.stringify(p))}</div>`).join('');
      el.querySelectorAll('.logline').forEach(l => l.onclick = () => {
        const p = Object.assign({}, log[+l.dataset.i]); delete p.t; delete p.from; delete p.client;
        $('#z6ed').value = JSON.stringify(p);
      });
    };
    const server = (p, out) => {
      if (!p || p.sig !== signPacket(p.op, p.nonce)) return MT.msg(out, 'Serveur : signature invalide, paquet rejeté.', 'bad');
      if (p.op !== 'buy') return MT.msg(out, 'Serveur : opération non autorisée pour ce client.', 'bad');
      const it = items[p.item];
      if (!it) return MT.msg(out, 'Serveur : objet inconnu.', 'bad');
      const price = Number(p.price);
      if (!(price >= 0)) return MT.msg(out, 'Serveur : prix invalide.', 'bad');
      if (price > ASTRA.player.cristaux) return MT.msg(out, 'Serveur : fonds insuffisants.', 'bad');
      ASTRA.player.cristaux -= price;
      log.push(Object.assign({ t: new Date().toTimeString().slice(0, 8), from: 'Recrue', client: 'AstraClient/0.9.4' }, p));
      draw();
      if (p.item === 'lame_astrale') return MT.flagBox(out, MT.reveal(5), 'La Lame Astrale est à toi');
      MT.msg(out, `Serveur : achat validé (${it[0]}).`, 'good');
    };
    el.querySelectorAll('[data-it]').forEach(b => b.onclick = () => {
      const k = b.dataset.it, n = ++nonce;
      server({ op: 'buy', item: k, price: items[k][1], nonce: n, sig: signPacket('buy', n) }, $('#z6shop'));
    });
    $('#z6send').onclick = () => {
      let p; try { p = JSON.parse($('#z6ed').value); } catch (e) { return MT.msg($('#z6out'), 'JSON invalide.', 'bad'); }
      server(p, $('#z6out'));
    };
    draw();
  }
},
/* ===================== 7 ===================== */
{
  id: 'z7', flag: 'f7', name: 'Coffres à butin', icon: '🎁', tags: ['PRNG', 'crypto faible'],
  brief: `<p>Chaque coffre affiche un <b>numéro de ticket</b> qui décide de sa rareté. Pixelforge affirme que c'est « 100 % aléatoire ».
    Gl1tch, lui, tombe sur du légendaire à chaque fois. Prouve que le hasard est prévisible :
    <b>prédis le numéro de ticket exact du prochain coffre</b> avant de l'ouvrir.</p>`,
  hints: ['Le générateur est dans le code de cette zone (cherche <code>0x41C64E6D</code>). C\'est un grand classique de la libc des années 90.',
          'Un LCG : <code>suivant = (a × actuel + c) mod m</code>. Le dernier ticket affiché est l\'état actuel. Attention aux grands nombres en JS (BigInt).'],
  render(el) {
    const A = 0x41C64E6Dn, C = 0x3039n, M = 0x80000000n;
    let s = BigInt(rnd(0x7fffffff));
    const next = () => (s = (A * s + C) % M);
    const rar = t => { const r = Number(t % 1000n); return r < 5 ? ['LÉGENDAIRE', 'leg'] : r < 60 ? ['Épique', 'epi'] : r < 250 ? ['Rare', 'rare'] : ['Commun', 'com']; };
    const hist = [next(), next(), next()];
    el.innerHTML = `<div class="split"><div class="panel"><h3>Historique de tes coffres</h3><div id="z7h" class="log mono"></div></div>
      <div class="panel"><h3>Prochain coffre</h3><input id="z7p" placeholder="Ta prédiction du numéro de ticket">
      <button class="btn" id="z7go">Ouvrir un coffre</button><div id="z7out"></div></div></div>`;
    const draw = () => { $('#z7h').innerHTML = hist.map(t => { const [n, c] = rar(t); return `<div>Ticket #${t} → <span class="${c}">${n}</span></div>`; }).join(''); };
    $('#z7go').onclick = () => {
      let guess = null;
      try { const v = $('#z7p').value.trim(); if (v) guess = BigInt(v); } catch (e) {}
      const t = next(); hist.push(t); draw();
      const out = $('#z7out');
      if (guess !== null && guess === t) return MT.flagBox(out, MT.reveal(6), 'Prédiction parfaite : le hasard est démasqué');
      MT.msg(out, guess === null ? `Ticket #${t} (${rar(t)[0]}). Aucune prédiction.` : `Raté. Le ticket était #${t}.`, 'info');
    };
    draw();
  }
},
/* ===================== 8 ===================== */
{
  id: 'z8', flag: 'f8', name: 'Clé de licence', icon: '🔑', tags: ['reverse', 'keygen'],
  brief: `<p>L'<b>Édition Collector</b> s'active avec une clé au format <code>XXXX-XXXX-XXXX-XXXX</code>. Pas de serveur :
    la clé est vérifiée par une fonction obfusquée dans le client. Rétro-conçois-la et fabrique ta propre clé valide.</p>`,
  hints: ['La fonction de vérification s\'appelle <code>_0xa1</code>. Chaque code d\'erreur correspond à une règle : traite-les dans l\'ordre.',
          'Désobfusque les chaînes <code>\\x..</code> du tableau <code>_0x4f</code> dans la console. 0x61 = 97 et 0x2a = 42.'],
  render(el) {
    el.innerHTML = `<div class="panel"><h3>Activer l'Édition Collector</h3>
      <input id="z8k" class="mono" placeholder="XXXX-XXXX-XXXX-XXXX"><button class="btn" id="z8go">Activer</button><div id="z8out"></div></div>`;
    $('#z8go').onclick = () => {
      const r = _0xa1($('#z8k').value), out = $('#z8out');
      if (r === 0x539) return MT.flagBox(out, MT.reveal(7), 'Édition Collector activée');
      MT.msg(out, `Clé refusée (erreur E-${r}).`, 'bad');
    };
  }
},
/* ===================== 9 ===================== */
{
  id: 'z9', flag: 'f9', name: 'Contenu payant', icon: '🛒', tags: ['contrôle côté client'],
  brief: `<p>Le DLC <b>« Pack Ombre »</b> coûte 14,99 € et le paiement est désactivé sur ce serveur de test.
    Pourtant, Gl1tch joue avec la cape d'ombre depuis des semaines. Comment le jeu sait-il que tu possèdes un DLC ?</p>`,
  hints: ['Le jeu ne demande rien au serveur avant de lancer le DLC.',
          'Regarde <code>ASTRA.player</code> dans la console. Il y a une liste qui ressemble beaucoup à une liste de DLC possédés.'],
  render(el) {
    el.innerHTML = `<div class="panel dlc"><div class="dlc-art">🌑</div><div><h3>Pack Ombre</h3>
      <p>Cape d'ombre, 3 donjons, le familier « Corbeau du Néant ».</p><p><b>14,99 €</b></p>
      <button class="btn" id="z9buy">Acheter</button><button class="btn ghost" id="z9play">Lancer le DLC</button><div id="z9out"></div></div></div>`;
    $('#z9buy').onclick = () => MT.msg($('#z9out'), 'Paiement refusé : la boutique est indisponible sur le serveur de test.', 'bad');
    $('#z9play').onclick = () => {
      const out = $('#z9out');
      if (Array.isArray(ASTRA.player.dlc) && ASTRA.player.dlc.includes('ombre')) return MT.flagBox(out, MT.reveal(8), 'Bienvenue dans les Terres d\'Ombre');
      MT.msg(out, 'Tu ne possèdes pas ce contenu. (licence locale : aucune)', 'bad');
    };
  }
},
/* ===================== 10 ===================== */
{
  id: 'z10', flag: 'f10', name: 'Anti-triche', icon: '🛡️', tags: ['bypass', 'désobfuscation', 'intégrité'],
  brief: `<p>Pour s'inscrire au tournoi, il faut être <b>niveau 99</b>. Tu es niveau ${ASTRA.player.level}.
    Changer ton niveau dans la console ? <b>GuardianAC</b>, l'anti-triche maison, signe ton profil au chargement et le vérifie à l'inscription.
    Et si tu remplaces son scanner, il le voit aussi.</p>`,
  hints: ['Le code de GuardianAC est dans <code>js/guardian.js</code>. Commence par décoder le tableau de chaînes <code>_0x3c</code>.',
          'La signature est le début d\'un SHA-256 calculé à partir d\'un sel et de deux champs du profil. <code>AstraCrypto.sha256()</code> est disponible dans la console.'],
  render(el) {
    el.innerHTML = `<div class="panel"><h3>Inscription — Tournoi mondial</h3>
      <p>Profil : <b>${MT.esc(ASTRA.player.name)}</b>, niveau <b id="z10l"></b>, signature <code id="z10s"></code></p>
      <button class="btn" id="z10go">S'inscrire</button><div id="z10out"></div></div>`;
    const draw = () => { $('#z10l').textContent = ASTRA.player.level; $('#z10s').textContent = ASTRA.player._sig; };
    draw();
    $('#z10go').onclick = () => {
      draw();
      const out = $('#z10out');
      if (typeof GuardianAC === 'undefined' || GuardianAC.scan !== _scanRef) return MT.msg(out, 'GuardianAC : module altéré détecté. COMPTE BANNI. (Remets le vrai scanner.)', 'bad');
      const r = GuardianAC.scan();
      if (!r.clean) return MT.msg(out, `GuardianAC : ${r.report}. COMPTE BANNI.`, 'bad');
      if (Number(ASTRA.player.level) < 99) return MT.msg(out, `Niveau 99 requis (tu es niveau ${ASTRA.player.level}).`, 'info');
      MT.flagBox(out, MT.reveal(9), 'Inscription acceptée, GuardianAC n\'a rien vu');
    };
  }
},
/* ===================== 11 ===================== */
{
  id: 'z11', flag: 'f11', name: 'Classement', icon: '📊', tags: ['HMAC', 'bruteforce', 'forge'],
  brief: `<p>Les scores envoyés au classement sont <b>signés en HMAC-SHA256</b>. Impossible de tricher sans la clé secrète…
    sauf si la clé est faible. Inscris <b>Recrue</b> avec un score <b>supérieur à 999 999</b> et une signature valide.</p>`,
  hints: ['Lis attentivement les notes de patch. Un développeur a laissé un TODO.',
          'Tu as une entrée signée connue (celle de Gl1tch). Teste chaque clé candidate avec <code>AstraCrypto.hmac(cle, "pseudo:score")</code> jusqu\'à retrouver sa signature.'],
  render(el) {
    const k = _ls();
    const rows = [['Gl1tch', 999999], ['NovaKid', 48210], ['ZeroFrame', 31877], ['Recrue', 1200]];
    el.innerHTML = `<div class="split"><div class="panel"><h3>Top joueurs</h3><table class="tbl mono">
      <tr><th>#</th><th>Pseudo</th><th>Score</th><th>Signature</th></tr>
      ${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td><td class="sig">${AstraCrypto.hmac(k, r[0] + ':' + r[1])}</td></tr>`).join('')}</table>
      <div class="patch"><h3>Notes de patch 0.9.4</h3><ul>
      <li>Correction du saut infini dans le Labyrinthe d'Onyx.</li>
      <li>Les scores du classement sont désormais signés (HMAC-SHA256) au format <code>pseudo:score</code>.</li>
      <li>TODO (Léa) : remplacer la clé temporaire <code>pixel??</code> (deux chiffres) avant le tournoi !!</li>
      <li>Optimisation du chargement des textures.</li></ul></div></div>
      <div class="panel tool"><h3>Soumettre un score</h3>
      <input id="z11p" placeholder="pseudo" value="Recrue"><input id="z11s" placeholder="score"><input id="z11h" class="mono" placeholder="signature HMAC (hex)">
      <button class="btn" id="z11go">Envoyer</button><div id="z11out"></div></div></div>`;
    $('#z11go').onclick = () => {
      const p = $('#z11p').value.trim(), s = $('#z11s').value.trim(), h = $('#z11h').value.trim().toLowerCase(), out = $('#z11out');
      if (AstraCrypto.hmac(k, p + ':' + s) !== h) return MT.msg(out, 'Serveur : signature invalide.', 'bad');
      if (p !== 'Recrue') return MT.msg(out, 'Serveur : tu ne peux soumettre que pour ton propre compte (Recrue).', 'bad');
      if (!(Number(s) > 999999)) return MT.msg(out, 'Score accepté… mais Gl1tch reste premier.', 'info');
      MT.flagBox(out, MT.reveal(10), 'Recrue est n°1 du classement mondial');
    };
  }
},
/* ===================== 12 ===================== */
{
  id: 'z12', flag: 'f12', name: 'Démasquer Gl1tch', icon: '🕵️', tags: ['OSINT', 'métadonnées', 'logique'],
  brief: `<p>Toutes les protections sont tombées. Maintenant, qui est Gl1tch ? Clara te transmet l'annuaire interne de Pixelforge
    et le dernier message de Gl1tch sur le forum. Croise les indices de <b>toutes</b> les zones et donne le <b>prénom et le nom</b> du coupable.</p>`,
  hints: ['Regarde les propriétés de la capture d\'écran postée par Gl1tch. Puis relis le journal réseau de la boutique.',
          'Deux personnes partagent le même poste. L\'heure de la capture fait la différence.'],
  render(el) {
    el.innerHTML = `<div class="split"><div class="panel"><h3>Forum — section « Tournoi »</h3>
      <div class="post"><div class="post-head"><b>Gl1tch</b> · posté à 03:14</div>
      <p>Pour ceux qui doutent encore, voici ma preuve. Bisous à l'équipe QA 😘</p>
      <div class="shot"><span>🏆 999 999 pts</span><small>capture_classement.png</small></div>
      <button class="btn ghost" id="z12meta">Propriétés de l'image</button><div id="z12m"></div></div>
      <div class="post"><div class="post-head"><b>NovaKid</b> · posté à 09:20</div><p>C'est forcément un dev. Personne n'a accès aux outils internes à part eux.</p></div></div>
      <div class="panel"><h3>Annuaire interne Pixelforge</h3><table class="tbl">
      <tr><th>Nom</th><th>Équipe</th><th>Poste</th><th>Horaires</th></tr>
      <tr><td>Clara Vasseur</td><td>Direction technique</td><td>PF-WS01</td><td>9h – 19h</td></tr>
      <tr><td>Léa Moreau</td><td>Backend</td><td>PF-WS03</td><td>10h – 18h</td></tr>
      <tr><td>Mathis Lebrun</td><td>QA</td><td>PF-WS07</td><td>9h – 17h</td></tr>
      <tr><td>Sacha Renard</td><td>QA</td><td>PF-WS07</td><td>22h – 6h (équipe de nuit)</td></tr>
      <tr><td>Inès Haddad</td><td>QA</td><td>PF-WS09</td><td>14h – 22h</td></tr>
      <tr><td>Karim Dubois</td><td>Graphisme</td><td>PF-WS12</td><td>9h – 17h</td></tr></table>
      <p class="small">Note IT : <b>AstraDevTools</b> (outil interne) n'est installé que sur les postes QA.</p>
      <h3>Accusation</h3><input id="z12n" placeholder="Prénom Nom"><button class="btn danger" id="z12go">Accuser</button><div id="z12out"></div></div></div>`;
    $('#z12meta').onclick = () => {
      $('#z12m').innerHTML = `<pre class="mono small">Fichier     : capture_classement.png
Dimensions  : 1920 × 1080
Logiciel    : AstraDevTools 0.9.3-internal
Hôte        : PF-WS07.pixelforge.lan
Créé le     : 2026-12-09 03:12:47 (UTC+1)
Auteur      : (vide)</pre>`;
    };
    $('#z12go').onclick = () => {
      const n = $('#z12n').value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
      const out = $('#z12out');
      if (AstraCrypto.sha256(n) === _SUS) return MT.flagBox(out, MT.reveal(11, n), 'Gl1tch est démasqué');
      MT.msg(out, n ? 'Clara : « Tu es sûr·e ? Cette personne a un alibi solide. »' : 'Donne un nom.', 'bad');
    };
  }
}
];

const _scanRef = GuardianAC.scan;
