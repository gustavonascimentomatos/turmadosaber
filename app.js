{
/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const money = v => Number(v).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
const uid = () => Math.random().toString(36).slice(2, 9);
const dfmt = ms => new Date(ms).toLocaleDateString('pt-BR', {day: '2-digit', month: 'short'});
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 2600); };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } }).observe(document.body, {childList: true, subtree: true});

/* ---------- ilustrações ---------- */
function kid(x, y, s, o) {
  const st = 'stroke="#1d2340" stroke-width="3" stroke-linejoin="round"';
  let back = '', front = '';
  if (o.style === 'long') { back = `<path d="M-54 -150C-54 -218 54 -218 54 -150L58 -78H-58z" fill="${o.hair}" ${st}/>`; front = `<path d="M-48 -158C-42 -206 42 -206 48 -158C22 -182-22 -182-48 -158z" fill="${o.hair}" ${st}/>`; }
  if (o.style === 'short') front = `<path d="M-47 -156C-46 -210 46 -210 47 -156C30 -176-30 -180-47 -156z" fill="${o.hair}" ${st}/>`;
  if (o.style === 'puffs') { back = `<circle cx="-46" cy="-188" r="24" fill="${o.hair}" ${st}/><circle cx="46" cy="-188" r="24" fill="${o.hair}" ${st}/>`; front = `<path d="M-46 -160C-44 -206 44 -206 46 -160C28 -178-28 -178-46 -160z" fill="${o.hair}" ${st}/>`; }
  if (o.style === 'curly') for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i * .14); front += `<circle cx="${(Math.cos(a) * 42).toFixed(1)}" cy="${(-150 + Math.sin(a) * 42).toFixed(1)}" r="17" fill="${o.hair}" ${st}/>`; }
  const arm = o.wave ? `<g class="wave"><path d="M50 -78C78 -104 88 -146 90 -172" stroke="#1d2340" stroke-width="27" stroke-linecap="round" fill="none"/><path d="M50 -78C78 -104 88 -146 90 -172" stroke="${o.shirt}" stroke-width="21" stroke-linecap="round" fill="none"/><circle cx="91" cy="-184" r="15" fill="${o.skin}" ${st}/></g>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${back}${arm}
    <path d="M-80 4C-80 -68-52 -96 0 -96S80 -68 80 4z" fill="${o.shirt}" ${st}/>
    <path d="M-34 -88L0 -60 34 -88" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <rect x="-12" y="-112" width="24" height="22" fill="${o.skin}" ${st}/>
    <circle cy="-150" r="46" fill="${o.skin}" ${st}/>${front}
    <circle cx="-16" cy="-148" r="5" fill="#1d2340"/><circle cx="16" cy="-148" r="5" fill="#1d2340"/>
    <circle cx="-28" cy="-132" r="7" fill="#ff8a8a" opacity=".55"/><circle cx="28" cy="-132" r="7" fill="#ff8a8a" opacity=".55"/>
    <path d="M-14 -128Q0 -114 14 -128" fill="none" stroke="#1d2340" stroke-width="3.5" stroke-linecap="round"/></g>`;
}
const KIDS = [
  {skin: '#c98b62', hair: '#2b1d14', style: 'puffs', shirt: '#ff5d6c'},
  {skin: '#f1c7a5', hair: '#7a4a22', style: 'short', shirt: '#2952e3', wave: true},
  {skin: '#8d5a3b', hair: '#1b1b1b', style: 'curly', shirt: '#22b07d'},
  {skin: '#f3d2b6', hair: '#c4862f', style: 'long', shirt: '#8b5cf6'}
];
$('#heroSvg').innerHTML = `
  <rect x="36" y="26" width="428" height="240" rx="14" fill="#a8693a" stroke="#1d2340" stroke-width="3"/>
  <rect x="50" y="40" width="400" height="212" rx="6" fill="#2a3a8f"/>
  <path d="M50 40h400v30H50z" fill="#fff" opacity=".05"/>
  <text class="chalk" x="76" y="98" font-size="34">a² + b² = c²</text>
  <text class="chalk" x="330" y="98" font-size="38">ABC</text>
  <text class="chalk" x="76" y="152" font-size="28" opacity=".85">3 × 4 = 12</text>
  <path d="M366 128l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#ffc62e"/>
  <rect x="30" y="262" width="440" height="12" rx="4" fill="#8a5428" stroke="#1d2340" stroke-width="3"/>
  <rect x="96" y="254" width="30" height="8" rx="3" fill="#fff"/><rect x="134" y="255" width="20" height="7" rx="3" fill="#ff5d6c"/>
  <g transform="translate(520 440) rotate(-16)">
    <rect x="-20" y="-330" width="40" height="290" fill="#ff5d6c" stroke="#1d2340" stroke-width="3"/>
    <rect x="-20" y="-330" width="13" height="290" fill="#fff" opacity=".25"/>
    <rect x="-20" y="-356" width="40" height="28" rx="6" fill="#ffb3c1" stroke="#1d2340" stroke-width="3"/>
    <path d="M-20 -40L0 6 20 -40z" fill="#f5d4a3" stroke="#1d2340" stroke-width="3"/><path d="M-7 -10L0 6 7 -10z" fill="#1d2340"/>
  </g>
  ${kid(140, 444, 1, KIDS[0])}${kid(390, 444, .96, KIDS[2])}${kid(268, 444, 1.12, KIDS[1])}`;
const CAPS = ['Alfabetização', 'Matemática', 'Ciências', 'Redação'], BGS = ['#ffe08a', '#cfe0ff', '#c9f0dc', '#ffd0d6'];
$('#gallery').innerHTML = KIDS.map((k, i) => `<figure class="pol" style="margin:0"><svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${BGS[i]}"/><circle cx="160" cy="40" r="50" fill="#fff" opacity=".45"/>${kid(100, 206, .84, {...k, wave: false})}</svg><figcaption>${CAPS[i]}</figcaption></figure>`).join('');

/* ---------- dados de exemplo ---------- */
const SUBJ = {
  'Matemática': {g: 'x²', c: '#2952e3'}, 'Português': {g: 'Aa', c: '#ff5d6c'}, 'Ciências': {g: 'H₂O', c: '#16a372'},
  'Inglês': {g: 'Hi!', c: '#8b5cf6'}, 'Alfabetização': {g: 'ABC', c: '#f59e0b'}, 'Redação': {g: '¶', c: '#e2557a'}, 'Física': {g: 'E=mc²', c: '#0e8fb0'}
};
const TEACHERS = [
  {id: 't1', name: 'Prof. Marcos Lima', email: 'marcos@exemplo.com'},
  {id: 't2', name: 'Profa. Ana Ribeiro', email: 'ana@exemplo.com'},
  {id: 't3', name: 'Profa. Júlia Santos', email: 'julia@exemplo.com'},
  {id: 't4', name: 'Prof. Daniel Costa', email: 'daniel@exemplo.com'}
];
const L = (...t) => t.map(([title, min]) => ({id: uid(), title, min}));
const Q = (q, opts, ans) => ({id: uid(), q, opts, ans});
const SEED_COURSES = () => [
  {id: 'c1', title: 'Frações sem medo', subject: 'Matemática', grade: 'Fundamental II', teacher: 't1', price: 89, desc: 'Do conceito de fração às quatro operações, com exemplos do dia a dia.', published: true,
    lessons: L(['O que é uma fração', 9], ['Frações equivalentes', 12], ['Somar e subtrair', 14], ['Multiplicar e dividir', 13], ['Problemas com frações', 15]),
    acts: [Q('Quanto é 1/2 + 1/4?', ['3/4', '2/6', '1/6', '2/4'], 0), Q('Qual fração é equivalente a 2/3?', ['3/2', '4/6', '2/6', '6/4'], 1)]},
  {id: 'c2', title: 'Interpretação de texto', subject: 'Português', grade: 'Fundamental II', teacher: 't2', price: 79, desc: 'Estratégias para entender o que o texto diz e o que ele quer dizer.', published: true,
    lessons: L(['Ler com objetivo', 10], ['Ideia principal e secundária', 12], ['Inferência', 11], ['Gêneros textuais', 14]),
    acts: [Q('Inferir é:', ['Copiar o texto', 'Concluir algo que não está escrito', 'Resumir o título', 'Contar parágrafos'], 1)]},
  {id: 'c3', title: 'Funções do 1º e 2º grau', subject: 'Matemática', grade: 'Ensino Médio', teacher: 't1', price: 119, desc: 'Gráficos, raízes e aplicações, com exercícios no estilo do ENEM.', published: true,
    lessons: L(['O que é uma função', 11], ['Função afim', 14], ['Gráfico da reta', 12], ['Função quadrática', 16], ['Vértice e raízes', 15], ['Exercícios do ENEM', 20]),
    acts: [Q('A raiz de f(x) = 2x − 6 é:', ['2', '3', '6', '−3'], 1)]},
  {id: 'c4', title: 'Corpo humano', subject: 'Ciências', grade: 'Fundamental II', teacher: 't3', price: 79, desc: 'Sistemas do corpo explicados com animações e experiências simples.', published: true,
    lessons: L(['Células e tecidos', 10], ['Sistema digestório', 12], ['Sistema respiratório', 11], ['Sistema circulatório', 13]),
    acts: [Q('Qual órgão bombeia o sangue?', ['Pulmão', 'Fígado', 'Coração', 'Estômago'], 2)]},
  {id: 'c5', title: 'Inglês para o dia a dia', subject: 'Inglês', grade: 'Fundamental II', teacher: 't4', price: 99, desc: 'Vocabulário, conversação e as principais estruturas, sem decoreba.', published: true,
    lessons: L(['Greetings', 8], ['Simple present', 12], ['Daily routine', 10], ['Past tense', 14]),
    acts: [Q('"She ___ to school every day."', ['go', 'goes', 'going', 'gone'], 1)]},
  {id: 'c6', title: 'Ler e escrever com alegria', subject: 'Alfabetização', grade: 'Fundamental I', teacher: 't2', price: 89, desc: 'Letras, sílabas e primeiras leituras com jogos e músicas.', published: true,
    lessons: L(['As vogais', 7], ['Sílabas simples', 9], ['Formando palavras', 10], ['Primeiras frases', 10]),
    acts: [Q('Qual palavra começa com a letra B?', ['Casa', 'Bola', 'Dado', 'Fada'], 1)]},
  {id: 'c7', title: 'Redação para o ENEM', subject: 'Redação', grade: 'Ensino Médio', teacher: 't2', price: 149, desc: 'Estrutura do texto dissertativo, repertório e as cinco competências.', published: true,
    lessons: L(['As 5 competências', 12], ['Introdução', 14], ['Desenvolvimento', 16], ['Proposta de intervenção', 15], ['Correção comentada', 18]),
    acts: [Q('Quantas competências a redação do ENEM avalia?', ['3', '4', '5', '6'], 2)]},
  {id: 'c8', title: 'Movimento e energia', subject: 'Física', grade: 'Ensino Médio', teacher: 't1', price: 119, desc: 'Cinemática e energia mecânica com muitos exercícios resolvidos.', published: true,
    lessons: L(['Velocidade média', 12], ['Movimento uniforme', 14], ['Aceleração', 13], ['Energia cinética e potencial', 15]),
    acts: [Q('Um carro anda 120 km em 2 h. A velocidade média é:', ['40 km/h', '60 km/h', '120 km/h', '240 km/h'], 1)]}
];
function seed() {
  const courses = SEED_COURSES();
  const names = ['Lívia Martins', 'Pedro Henrique', 'Sofia Almeida', 'Gabriel Souza', 'Manuela Rocha', 'Arthur Nogueira', 'Helena Duarte', 'Davi Carvalho', 'Alice Pereira', 'Bernardo Teixeira', 'Laura Mendes', 'Miguel Barros'];
  let r = 11; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const students = [], sales = [], now = Date.now();
  names.forEach((name, i) => {
    const s = {id: 's' + (i + 1), name, email: i ? name.split(' ')[0].normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase() + '@exemplo.com' : 'livia@exemplo.com', courses: [], done: {}, answers: {}, since: 0};
    const pick = i === 0 ? ['c1', 'c2'] : [...new Set([0, 1].slice(0, 1 + (rnd() < .4)).map(() => courses[Math.floor(rnd() * 8)].id))];
    pick.forEach(cid => {
      const c = courses.find(x => x.id === cid), at = now - Math.floor(rnd() * 40) * 864e5 - 3600e3;
      s.courses.push(cid); s.since = s.since ? Math.min(s.since, at) : at;
      const method = rnd() < .58 ? 'pix' : 'cartao';
      sales.push({id: uid(), sid: s.id, cid, method, parcelas: method === 'pix' ? 1 : 1 + Math.floor(rnd() * 6), value: c.price, at});
      c.lessons.forEach((l, k) => { if (rnd() < (i === 0 && cid === 'c2' ? .3 : .55) && k < c.lessons.length - 1) s.done[l.id] = true; });
    });
    students.push(s);
  });
  courses[0].lessons.slice(0, 2).forEach(l => students[0].done[l.id] = true);
  return {courses, students, sales, session: null};
}

const KEY = 'turma-do-saber-demo-v1';
let state;
function load() { try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) { state = null; } if (!state || !state.courses) state = seed(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
load();

const course = id => state.courses.find(c => c.id === id);
const teacher = id => TEACHERS.find(t => t.id === id);
const student = id => state.students.find(s => s.id === id);
const me = () => state.session?.role === 'aluno' ? student(state.session.id) : null;
const progress = (s, c) => c.lessons.length ? Math.round(100 * c.lessons.filter(l => s.done[l.id]).length / c.lessons.length) : 0;
const cover = (c, h) => { const sj = SUBJ[c.subject] || {g: '?', c: '#2952e3'}; return `<div class="cover" style="background:${sj.c}${h ? ';height:' + h + 'px' : ''}"><span class="tag">${esc(c.grade)}</span><span>${sj.g}</span></div>`; };

/* ---------- vitrine ---------- */
let filter = 'Todos';
function renderCatalog() {
  const pub = state.courses.filter(c => c.published);
  const cats = ['Todos', 'Fundamental I', 'Fundamental II', 'Ensino Médio', ...new Set(pub.map(c => c.subject))];
  $('#catFilters').innerHTML = cats.map(c => `<button type="button" class="chip" data-filter="${esc(c)}" aria-pressed="${c === filter}">${esc(c)}</button>`).join('');
  const st = me();
  const list = pub.filter(c => filter === 'Todos' || c.grade === filter || c.subject === filter);
  $('#catalog').innerHTML = list.map(c => {
    const owned = st?.courses.includes(c.id), mins = c.lessons.reduce((a, l) => a + Number(l.min || 0), 0);
    return `<article class="course">${cover(c)}<div class="body"><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>
      <div class="meta"><span>${esc(c.subject)}</span><span>${c.lessons.length} aulas · ${mins} min</span><span>${esc(teacher(c.teacher)?.name)}</span></div>
      <div class="buy">${owned ? `<span class="owned">Você já tem este curso</span><a class="btn small sun" href="#aluno" data-open="${c.id}">Estudar</a>`
        : `<span class="price">${money(c.price)}<small>ou 6x de ${money(c.price / 6)}</small></span><button class="btn small" type="button" data-buy="${c.id}">Comprar</button>`}</div></div></article>`;
  }).join('') || '<p class="empty">Nenhum curso nesse filtro.</p>';
}
function renderNav() {
  const s = state.session, who = s?.role === 'aluno' ? student(s.id)?.name : s?.role === 'professor' ? teacher(s.id)?.name : 'Administração';
  $('#navAct').innerHTML = s ? `<a class="btn small sun" href="#${s.role}">${esc((who || '').split(' ').slice(0, 2).join(' '))}</a><button class="btn small alt" type="button" id="logout">Sair</button>`
    : `<button class="btn small alt" type="button" data-login="aluno">Entrar</button>`;
}

/* ---------- modal ---------- */
let payTimer;
function openModal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; document.body.style.overflow = 'hidden'; $('#modalBody').querySelector('input,button')?.focus(); }
function closeModal() { clearTimeout(payTimer); $('#modal').hidden = true; document.body.style.overflow = ''; }
$('#modalClose').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });

const DEMO = {aluno: ['livia@exemplo.com', 'Aluno'], professor: ['marcos@exemplo.com', 'Professor'], admin: ['admin@exemplo.com', 'Administração']};
function loginModal(role = 'aluno', next) {
  openModal(`<h2 id="modalTitle">Entrar</h2>
    <div class="seg">${Object.keys(DEMO).map(r => `<button type="button" data-role="${r}" aria-pressed="${r === role}">${DEMO[r][1]}</button>`).join('')}</div>
    <form class="panel" id="loginForm" style="border:0;padding:0"><label>E-mail<input id="lEmail" type="email" autocomplete="username" value="${DEMO[role][0]}"></label>
    <label>Senha<input id="lPass" type="password" autocomplete="current-password" value="1234"></label><p class="err" id="lErr"></p>
    <button class="btn wide" type="submit">Entrar como ${DEMO[role][1].toLowerCase()}</button>
    <p class="note">Demonstração: os acessos de exemplo já estão preenchidos (senha 1234).</p></form>`);
  $('#modalBody').querySelectorAll('[data-role]').forEach(b => b.addEventListener('click', () => loginModal(b.dataset.role, next)));
  $('#loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const em = $('#lEmail').value.trim().toLowerCase(), ok = $('#lPass').value === '1234';
    let id = null;
    if (role === 'aluno') id = state.students.find(s => s.email === em)?.id;
    if (role === 'professor') id = TEACHERS.find(t => t.email === em)?.id;
    if (role === 'admin' && em === 'admin@exemplo.com') id = 'admin';
    if (!id || !ok) { $('#lErr').textContent = 'E-mail ou senha incorretos.'; return; }
    state.session = {role, id}; save(); closeModal();
    if (location.hash === '#' + role) route(); else location.hash = next || role;
  });
}

/* ---------- checkout ---------- */
function pixSvg(seedTxt) {
  let r = [...seedTxt].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7) >>> 0 || 1; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const n = 25, fin = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  let out = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fin(x, y) && rnd() < .5) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  const f = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg viewBox="0 0 25 25" shape-rendering="crispEdges" aria-label="QR Code Pix de exemplo"><g fill="#1d2340">${out}${f(0, 0)}${f(18, 0)}${f(0, 18)}</g></svg>`;
}
function checkout(cid) {
  const c = course(cid), st = me();
  if (st?.courses.includes(cid)) { location.hash = 'aluno'; openCourse = cid; route(); return; }
  if (state.session && state.session.role !== 'aluno') { toast('Entre como aluno para comprar'); loginModal('aluno'); return; }
  const co = {cid, method: 'pix', name: st?.name || '', email: st?.email || ''};
  const draw = () => {
    openModal(`<h2 id="modalTitle">Finalizar compra</h2>
      <div class="sumline"><div><b>${esc(c.title)}</b><br><small class="note">${esc(c.subject)} · ${c.lessons.length} aulas · 12 meses de acesso</small></div><span class="price">${money(c.price)}</span></div>
      ${st ? '' : `<div class="grid2" style="margin-bottom:14px"><label class="full">Nome do aluno<input id="cName" autocomplete="name" value="${esc(co.name)}"></label><label class="full">E-mail para acesso<input id="cEmail" type="email" autocomplete="email" value="${esc(co.email)}"></label></div>`}
      <div class="seg"><button type="button" data-m="pix" aria-pressed="${co.method === 'pix'}">Pix</button><button type="button" data-m="cartao" aria-pressed="${co.method === 'cartao'}">Cartão de crédito</button></div>
      <div id="payArea">${co.method === 'pix' ? `<p class="note">O código Pix aparece ao gerar o pagamento. A confirmação é automática.</p><button class="btn wide" type="button" id="genPix">Gerar Pix de ${money(c.price)}</button>`
      : `<div class="grid2"><label class="full">Número do cartão<input id="kNum" inputmode="numeric" autocomplete="cc-number" value="4242 4242 4242 4242"></label>
        <label class="full">Nome impresso<input id="kName" autocomplete="cc-name" value="${esc(co.name.toUpperCase())}"></label>
        <label>Validade<input id="kExp" inputmode="numeric" autocomplete="cc-exp" value="12/29"></label><label>CVV<input id="kCvv" inputmode="numeric" autocomplete="cc-csc" value="123"></label>
        <label class="full">Parcelas<select id="kParc">${[1, 2, 3, 4, 5, 6].map(p => `<option value="${p}">${p}x de ${money(c.price / p)} sem juros</option>`).join('')}</select></label></div>
        <button class="btn wide" type="button" id="payCard" style="margin-top:12px">Pagar ${money(c.price)}</button>`}
      <p class="err" id="cErr"></p></div>
      <p class="note" style="margin-top:12px">Demonstração: nenhum pagamento é cobrado. Não digite dados reais de cartão; na versão final, o pagamento passa por um gateway como Mercado Pago, Pagar.me ou Asaas.</p>`);
    $('#modalBody').querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { keep(); co.method = b.dataset.m; draw(); }));
    $('#genPix')?.addEventListener('click', () => { if (!who()) return; showPix(); });
    $('#payCard')?.addEventListener('click', () => {
      if (!who()) return;
      const num = $('#kNum').value.replace(/\D/g, '');
      if (num.length < 13 || !/^\d{2}\/\d{2}$/.test($('#kExp').value.trim()) || $('#kCvv').value.replace(/\D/g, '').length < 3) { $('#cErr').textContent = 'Confira número, validade e CVV.'; return; }
      const b = $('#payCard'); b.disabled = true; b.textContent = 'Processando…';
      payTimer = setTimeout(() => paid('cartao', Number($('#kParc').value)), 1200);
    });
  };
  const keep = () => { if ($('#cName')) { co.name = $('#cName').value.trim(); co.email = $('#cEmail').value.trim(); } };
  const who = () => { keep(); if (st) return true; if (co.name.length < 3 || !/^\S+@\S+\.\S+$/.test(co.email)) { $('#cErr').textContent = 'Informe nome e um e-mail válido para receber o acesso.'; return false; } return true; };
  const showPix = () => {
    const code = `00020126580014BR.GOV.BCB.PIX0136${uid()}-${uid()}-turmadosaber520400005303986540${c.price.toFixed(2)}5802BR6009SAO PAULO`;
    $('#payArea').innerHTML = `<div class="qr">${pixSvg(code)}<div><p class="note" style="margin:0 0 6px">Pix copia e cola</p><p class="code">${esc(code)}</p>
      <button class="btn small alt" type="button" id="copyPix">Copiar código</button></div></div>
      <p class="wait" style="margin-top:14px"><i></i>Aguardando pagamento… a confirmação chega sozinha.</p>
      <button class="link" type="button" id="simPix">Simular pagamento agora</button>`;
    $('#copyPix').addEventListener('click', async () => { try { await navigator.clipboard.writeText(code); toast('Código Pix copiado'); } catch (e) { toast('Não foi possível copiar'); } });
    $('#simPix').addEventListener('click', () => { clearTimeout(payTimer); paid('pix', 1); });
    payTimer = setTimeout(() => paid('pix', 1), 6000);
  };
  const paid = (method, parcelas) => {
    let s = st;
    if (!s) {
      s = state.students.find(x => x.email === co.email.toLowerCase());
      if (!s) { s = {id: 's' + uid(), name: co.name, email: co.email.toLowerCase(), courses: [], done: {}, answers: {}, since: Date.now()}; state.students.push(s); }
      state.session = {role: 'aluno', id: s.id};
    }
    if (!s.courses.includes(cid)) s.courses.push(cid);
    state.sales.push({id: uid(), sid: s.id, cid, method, parcelas, value: c.price, at: Date.now()});
    save(); renderNav(); renderCatalog();
    openModal(`<div class="success"><div class="big"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></div><h2 id="modalTitle" style="padding:0">Pagamento aprovado!</h2>
      <p>O curso <b>${esc(c.title)}</b> já está liberado na sua área. Enviamos a confirmação para ${esc(s.email)}.</p>
      <a class="btn" href="#aluno" id="goStudy">Começar a estudar</a></div>`);
    $('#goStudy').addEventListener('click', () => { openCourse = cid; closeModal(); });
  };
  draw();
}

/* ---------- área do aluno ---------- */
let openCourse = null, curLesson = null;
function head(role, title, extra = '') { return `<section class="area-head band" style="padding-block:28px"><div class="wrap"><div><span class="role">${role}</span><h1>${esc(title)}</h1></div>${extra}</div></section>`; }
function renderStudent() {
  const s = me(); if (!s) return '';
  if (openCourse && s.courses.includes(openCourse)) return renderPlayer(s, course(openCourse));
  const mine = s.courses.map(course).filter(Boolean), others = state.courses.filter(c => c.published && !s.courses.includes(c.id)).slice(0, 3);
  return head('Área do aluno', `Olá, ${s.name.split(' ')[0]}!`, '<a class="btn small alt" href="#cursos">Ver todos os cursos</a>') + `<section class="band"><div class="wrap">
    <div class="section"><h2>Meus cursos</h2><div class="mine">${mine.map(c => { const p = progress(s, c); return `<article class="course">${cover(c, 90)}<div class="body"><h3>${esc(c.title)}</h3>
      <div class="meta"><span>${c.lessons.filter(l => s.done[l.id]).length} de ${c.lessons.length} aulas</span><span>${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div>
      <div class="buy"><span class="note">${esc(teacher(c.teacher)?.name)}</span><button class="btn small" type="button" data-open="${c.id}">${p ? 'Continuar' : 'Começar'}</button></div></div></article>`; }).join('') || '<p class="empty">Você ainda não tem cursos. Escolha um na vitrine.</p>'}</div></div>
    ${others.length ? `<div class="section"><h2>Recomendados para você</h2><div class="mine">${others.map(c => `<article class="course">${cover(c, 90)}<div class="body"><h3>${esc(c.title)}</h3><div class="buy"><span class="price">${money(c.price)}</span><button class="btn small" type="button" data-buy="${c.id}">Comprar</button></div></div></article>`).join('')}</div></div>` : ''}
  </div></section>`;
}
function renderPlayer(s, c) {
  if (!c.lessons.find(l => l.id === curLesson)) curLesson = (c.lessons.find(l => !s.done[l.id]) || c.lessons[0])?.id;
  const l = c.lessons.find(x => x.id === curLesson), sj = SUBJ[c.subject] || {c: '#2952e3'}, p = progress(s, c);
  const right = c.acts.filter(q => s.answers[q.id] === q.ans).length;
  return head(`${esc(c.subject)} · ${esc(teacher(c.teacher)?.name)}`, c.title, `<button class="btn small alt" type="button" data-back>← Meus cursos</button>`) + `<section class="band"><div class="wrap">
    <div class="player-wrap"><div><div class="player" style="background:${sj.c}">${l ? `<div style="position:relative;z-index:1;display:grid;justify-items:center"><button class="play" type="button" id="play" aria-label="Assistir aula"><svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg></button><h3>${esc(l.title)}</h3><span>${esc(l.min)} min</span></div><div class="vbar"><i id="vbar"></i></div>` : '<h3>Este curso ainda não tem aulas.</h3>'}</div>
      <p class="note" style="margin-top:8px">Vídeo de exemplo: na versão final, aqui toca a aula gravada pelo professor.</p></div>
      <div><div class="meta" style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:6px"><span>Seu progresso</span><span>${p}%</span></div><div class="bar" style="margin-bottom:14px"><i style="width:${p}%"></i></div>
      <ol class="lessons">${c.lessons.map((x, i) => `<li class="${s.done[x.id] ? 'done' : ''}"><button type="button" data-lesson="${x.id}" aria-current="${x.id === curLesson}"><span class="dot">${s.done[x.id] ? '✓' : i + 1}</span><span>${esc(x.title)}</span><small>${esc(x.min)} min</small></button></li>`).join('')}</ol></div></div>
    <div class="section" style="margin-top:34px"><h2>Atividades <small class="note" style="font-size:16px">${right} de ${c.acts.length} certas</small></h2><div class="quiz">${c.acts.map(q => { const a = s.answers[q.id]; return `<div class="q"><b>${esc(q.q)}</b><div class="opts">${q.opts.map((o, i) => `<button type="button" class="opt${a === undefined ? '' : i === q.ans ? ' right' : i === a ? ' wrong' : ''}" data-q="${q.id}" data-a="${i}" ${a === undefined ? '' : 'disabled'}>${esc(o)}</button>`).join('')}</div></div>`; }).join('') || '<p class="empty">O professor ainda não publicou atividades.</p>'}</div></div>
  </div></section>`;
}

/* ---------- área do professor ---------- */
let tCourse = null;
function renderTeacher() {
  const t = teacher(state.session.id), mine = state.courses.filter(c => c.teacher === t.id);
  if (!mine.find(c => c.id === tCourse)) tCourse = mine[0]?.id;
  const c = course(tCourse), enrolled = c ? state.students.filter(s => s.courses.includes(c.id)) : [];
  const allStud = new Set(state.students.filter(s => s.courses.some(id => mine.find(m => m.id === id))).map(s => s.id)).size;
  return head('Área do professor', t.name, '') + `<section class="band"><div class="wrap">
    <div class="kpis"><div class="kpi hl"><small>Meus alunos</small><b>${allStud}</b></div><div class="kpi"><small>Cursos</small><b>${mine.length}</b></div><div class="kpi"><small>Aulas publicadas</small><b>${mine.reduce((a, x) => a + x.lessons.length, 0)}</b></div><div class="kpi"><small>Atividades</small><b>${mine.reduce((a, x) => a + x.acts.length, 0)}</b></div></div>
    <div class="tabs">${mine.map(m => `<button type="button" class="chip" data-tc="${m.id}" aria-pressed="${m.id === tCourse}">${esc(m.title)}${m.published ? '' : ' (aguardando aprovação)'}</button>`).join('')}<button type="button" class="chip" data-tc="new" aria-pressed="false">+ Novo curso</button></div>
    ${c ? `<div class="player-wrap" style="align-items:start">
      <div class="section"><h2>Aulas</h2><div class="scroll"><table class="stack"><thead><tr><th>#</th><th>Título</th><th class="n">Min</th><th></th></tr></thead><tbody>${c.lessons.map((l, i) => `<tr><td>${i + 1}</td><td>${esc(l.title)}</td><td class="n">${esc(l.min)}</td><td><button class="link" type="button" data-dell="${l.id}">Remover</button></td></tr>`).join('') || '<tr><td colspan="4" class="empty">Nenhuma aula ainda.</td></tr>'}</tbody></table></div>
        <form class="panel" id="addLesson" style="margin-top:14px"><b>Adicionar aula</b><div class="grid2"><label class="full">Título da aula<input id="alTitle" required placeholder="Ex.: Porcentagem no dia a dia"></label><label>Duração (min)<input id="alMin" type="number" min="1" value="10"></label><label>Arquivo de vídeo<input id="alFile" type="file" accept="video/*"></label><label class="full">Material de apoio (PDF, opcional)<input id="alPdf" type="file" accept="application/pdf"></label></div><button class="btn" type="submit">Publicar aula</button></form></div>
      <div class="section"><h2>Atividades</h2><div class="quiz">${c.acts.map(q => `<div class="q"><b>${esc(q.q)}</b><small class="note">Resposta: ${esc(q.opts[q.ans])}</small> <button class="link" type="button" data-dela="${q.id}">Remover</button></div>`).join('') || '<p class="empty">Nenhuma atividade ainda.</p>'}</div>
        <form class="panel" id="addAct" style="margin-top:14px"><b>Nova atividade de múltipla escolha</b><label>Pergunta<input id="aaQ" required></label><div class="grid2">${[0, 1, 2, 3].map(i => `<label>Opção ${'ABCD'[i]}<input id="aaO${i}" required></label>`).join('')}</div><label>Resposta certa<select id="aaAns">${[0, 1, 2, 3].map(i => `<option value="${i}">Opção ${'ABCD'[i]}</option>`).join('')}</select></label><button class="btn" type="submit">Publicar atividade</button></form></div></div>
      <div class="section"><h2>Alunos neste curso (${enrolled.length})</h2><div class="scroll"><table class="stack"><thead><tr><th>Aluno</th><th>E-mail</th><th class="n">Progresso</th><th class="n">Acertos</th></tr></thead><tbody>${enrolled.map(s => `<tr><td>${esc(s.name)}</td><td>${esc(s.email)}</td><td class="n">${progress(s, c)}%</td><td class="n">${c.acts.filter(q => s.answers[q.id] === q.ans).length}/${c.acts.length}</td></tr>`).join('') || '<tr><td colspan="4" class="empty">Nenhum aluno ainda.</td></tr>'}</tbody></table></div></div>`
    : `<form class="panel" id="newCourse" style="max-width:620px"><h2>Novo curso</h2><div class="grid2"><label class="full">Título<input id="ncTitle" required></label><label>Matéria<select id="ncSubj">${Object.keys(SUBJ).map(x => `<option>${x}</option>`).join('')}</select></label><label>Série<select id="ncGrade"><option>Fundamental I</option><option>Fundamental II</option><option>Ensino Médio</option></select></label><label class="full">Descrição<textarea id="ncDesc" rows="2"></textarea></label><label>Preço sugerido (R$)<input id="ncPrice" type="number" min="0" value="89"></label></div><button class="btn" type="submit">Criar e enviar para aprovação</button></form>`}
  </div></section>`;
}

/* ---------- área administrativa ---------- */
let aTab = 'vendas', aMethod = '';
function renderAdmin() {
  const now = Date.now(), d30 = state.sales.filter(x => now - x.at <= 30 * 864e5), rev = d30.reduce((a, x) => a + x.value, 0);
  const pixShare = d30.length ? Math.round(100 * d30.filter(x => x.method === 'pix').length / d30.length) : 0;
  const byC = state.courses.map(c => ({c, v: state.sales.filter(x => x.cid === c.id).reduce((a, x) => a + x.value, 0), n: state.sales.filter(x => x.cid === c.id).length})).sort((a, b) => b.v - a.v);
  const max = Math.max(1, ...byC.map(x => x.v));
  const sales = state.sales.filter(x => !aMethod || x.method === aMethod).sort((a, b) => b.at - a.at);
  return head('Administração', 'Painel da escola', '<span class="note">Valores de exemplo</span>') + `<section class="band"><div class="wrap">
    <div class="kpis"><div class="kpi hl"><small>Receita em 30 dias</small><b>${money(rev)}</b></div><div class="kpi"><small>Vendas em 30 dias</small><b>${d30.length}</b></div><div class="kpi"><small>Ticket médio</small><b>${money(d30.length ? rev / d30.length : 0)}</b></div><div class="kpi"><small>Alunos cadastrados</small><b>${state.students.length}</b></div><div class="kpi"><small>Vendas por Pix</small><b>${pixShare}%</b></div></div>
    <div class="section"><h2>Receita por curso, desde o início</h2><div class="rows">${byC.map(({c, v, n}) => `<div class="rowbar"><span>${esc(c.title)} <small class="note">${n} vendas</small></span><div class="track"><i style="width:${(100 * v / max).toFixed(1)}%;background:${(SUBJ[c.subject] || {}).c || '#2952e3'}"></i></div><b>${money(v)}</b></div>`).join('')}</div></div>
    <div class="tabs">${[['vendas', 'Vendas'], ['cursos', 'Cursos'], ['alunos', 'Alunos']].map(([k, l]) => `<button type="button" class="chip" data-at="${k}" aria-pressed="${k === aTab}">${l}</button>`).join('')}</div>
    ${aTab === 'vendas' ? `<div class="tabs">${[['', 'Todas'], ['pix', 'Pix'], ['cartao', 'Cartão']].map(([k, l]) => `<button type="button" class="chip" data-am="${k}" aria-pressed="${k === aMethod}">${l}</button>`).join('')}</div>
      <div class="scroll"><table class="stack"><thead><tr><th>Data</th><th>Aluno</th><th>Curso</th><th>Pagamento</th><th class="n">Valor</th></tr></thead><tbody>${sales.map(x => `<tr><td>${dfmt(x.at)}</td><td>${esc(student(x.sid)?.name)}</td><td>${esc(course(x.cid)?.title)}</td><td><span class="badge ${x.method === 'pix' ? 'pix' : 'card'}">${x.method === 'pix' ? 'Pix' : `Cartão ${x.parcelas}x`}</span></td><td class="n">${money(x.value)}</td></tr>`).join('')}</tbody></table></div>` : ''}
    ${aTab === 'cursos' ? `<div class="scroll"><table class="stack"><thead><tr><th>Curso</th><th>Professor</th><th class="n">Alunos</th><th class="n">Preço (R$)</th><th>Status</th></tr></thead><tbody>${state.courses.map(c => `<tr><td><b>${esc(c.title)}</b><br><small class="note">${esc(c.subject)} · ${esc(c.grade)}</small></td><td>${esc(teacher(c.teacher)?.name)}</td><td class="n">${state.students.filter(s => s.courses.includes(c.id)).length}</td><td class="n"><input class="mini-input" type="number" min="0" step="1" value="${esc(c.price)}" data-price="${c.id}" aria-label="Preço"></td><td><button type="button" class="badge ${c.published ? 'pix' : 'off'}" style="background:none;cursor:pointer;min-height:36px" data-pub="${c.id}">${c.published ? 'Publicado' : 'Rascunho: publicar'}</button></td></tr>`).join('')}</tbody></table></div>` : ''}
    ${aTab === 'alunos' ? `<div class="scroll"><table class="stack"><thead><tr><th>Aluno</th><th>E-mail</th><th>Cursos</th><th class="n">Progresso médio</th><th class="n">Total gasto</th></tr></thead><tbody>${state.students.map(s => { const cs = s.courses.map(course).filter(Boolean); const avg = cs.length ? Math.round(cs.reduce((a, c) => a + progress(s, c), 0) / cs.length) : 0; return `<tr><td>${esc(s.name)}</td><td>${esc(s.email)}</td><td>${cs.map(c => esc(c.title)).join(', ')}</td><td class="n">${avg}%</td><td class="n">${money(state.sales.filter(x => x.sid === s.id).reduce((a, x) => a + x.value, 0))}</td></tr>`; }).join('')}</tbody></table></div>` : ''}
    <p style="margin-top:24px"><button class="link" type="button" id="resetDemo">Restaurar dados de exemplo</button></p>
  </div></section>`;
}

/* ---------- roteamento ---------- */
const AREAS = {aluno: renderStudent, professor: renderTeacher, admin: renderAdmin};
function route() {
  const h = location.hash.slice(1), s = state.session;
  renderNav(); renderCatalog();
  if (AREAS[h] && s?.role === h) { $('#site').hidden = true; $('#area').hidden = false; $('#area').innerHTML = AREAS[h](); $('.links').style.visibility = 'hidden'; return; }
  $('#site').hidden = false; $('#area').hidden = true; $('.links').style.visibility = '';
  if (AREAS[h]) { history.replaceState(null, '', '#inicio'); loginModal(h, h); }
}
const rerender = () => { const h = location.hash.slice(1); if (AREAS[h]) $('#area').innerHTML = AREAS[h](); };
window.addEventListener('hashchange', () => { route(); if (AREAS[location.hash.slice(1)]) scrollTo(0, 0); });

/* ---------- eventos ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  const d = t.dataset;
  if (d.login) { loginModal(d.login, d.login); return; }
  if (t.id === 'logout') { state.session = null; save(); openCourse = null; location.hash = 'inicio'; route(); toast('Você saiu da conta'); return; }
  if (d.filter) { filter = d.filter; renderCatalog(); return; }
  if (d.buy) { checkout(d.buy); return; }
  if (d.open) { openCourse = d.open; curLesson = null; if (location.hash !== '#aluno') return; rerender(); scrollTo(0, 0); return; }
  if ('back' in d) { openCourse = null; rerender(); return; }
  if (d.lesson) { curLesson = d.lesson; rerender(); return; }
  if (t.id === 'play') {
    const s = me(), lid = curLesson; t.disabled = true; let w = 0;
    const step = () => { w += reduce ? 100 : 4; const b = $('#vbar'); if (b) b.style.width = Math.min(w, 100) + '%'; if (w < 100) return void setTimeout(step, 60);
      s.done[lid] = true; save(); const c = course(openCourse), i = c.lessons.findIndex(l => l.id === lid); curLesson = c.lessons[i + 1]?.id || lid; toast('Aula concluída!'); rerender(); };
    step(); return;
  }
  if (d.q) { const s = me(), c = course(openCourse), q = c.acts.find(x => x.id === d.q); s.answers[q.id] = Number(d.a); save(); toast(Number(d.a) === q.ans ? 'Acertou!' : 'Quase! Veja a resposta certa.'); rerender(); return; }
  if (d.tc) { tCourse = d.tc; rerender(); return; }
  if (d.dell) { const c = course(tCourse); c.lessons = c.lessons.filter(l => l.id !== d.dell); save(); rerender(); return; }
  if (d.dela) { const c = course(tCourse); c.acts = c.acts.filter(q => q.id !== d.dela); save(); rerender(); return; }
  if (d.at) { aTab = d.at; rerender(); return; }
  if (d.am !== undefined) { aMethod = d.am; rerender(); return; }
  if (d.pub) { const c = course(d.pub); c.published = !c.published; save(); rerender(); renderCatalog(); toast(c.published ? 'Curso publicado na vitrine' : 'Curso retirado da vitrine'); return; }
  if (t.id === 'resetDemo') { try { localStorage.removeItem(KEY); } catch (x) {} const sess = state.session; load(); state.session = sess; save(); rerender(); renderCatalog(); toast('Dados de exemplo restaurados'); }
});
document.addEventListener('change', e => {
  const p = e.target.dataset?.price; if (!p) return;
  course(p).price = Math.max(0, Number(e.target.value) || 0); save(); renderCatalog(); rerender(); toast('Preço atualizado');
});
document.addEventListener('submit', e => {
  const f = e.target; if (!['addLesson', 'addAct', 'newCourse'].includes(f.id)) return;
  e.preventDefault();
  if (f.id === 'addLesson') { const title = $('#alTitle').value.trim(); if (!title) return; course(tCourse).lessons.push({id: uid(), title, min: Math.max(1, Number($('#alMin').value) || 10)}); toast('Aula publicada para os alunos'); }
  if (f.id === 'addAct') { const opts = [0, 1, 2, 3].map(i => $('#aaO' + i).value.trim()), q = $('#aaQ').value.trim(); if (!q || opts.some(o => !o)) return; course(tCourse).acts.push({id: uid(), q, opts, ans: Number($('#aaAns').value)}); toast('Atividade publicada'); }
  if (f.id === 'newCourse') { const title = $('#ncTitle').value.trim(); if (!title) return; const c = {id: 'c' + uid(), title, subject: $('#ncSubj').value, grade: $('#ncGrade').value, teacher: state.session.id, price: Math.max(0, Number($('#ncPrice').value) || 0), desc: $('#ncDesc').value.trim() || 'Descrição em breve.', published: false, lessons: [], acts: []}; state.courses.push(c); tCourse = c.id; toast('Curso criado. A administração precisa aprovar.'); }
  save(); rerender();
});

route();
}
