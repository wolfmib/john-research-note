import * as core from './core.js?v=eff9d08a80';

const HUB = JSON.parse(document.getElementById('hub-data').textContent);
const app = document.getElementById('app');
const PART = 10; // categories in one fold of the home list
const KIND = Object.fromEntries(HUB.kinds.map(kind => [kind.id, kind]));
const CATS = HUB.categories;
const SETS = CATS.flatMap(cat => cat.sets.map((set, i) => ({ ...set, cat, n: i + 1 })));
const SET = new Map(SETS.map(set => [set.id, set]));
const WORDS = SETS.flatMap(set => set.words);
const CAT_OF = new Map(SETS.flatMap(set => set.words.map(word => [word, set.cat])));

// ---- stored progress ----
let storageWorks = true;
const load = () => {
  try { return core.readState(localStorage.getItem(core.STORE_KEY)); } catch { storageWorks = false; return core.newState(); }
};
let state = load();
const save = () => {
  try { localStorage.setItem(core.STORE_KEY, JSON.stringify(state)); storageWorks = true; } catch { storageWorks = false; }
};
const today = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
};
const seed = () => (Math.random() * 2 ** 32) >>> 0;

// ---- text helpers ----
const esc = text => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mt = text => `<span lang="mt">${esc(text)}</span>`;
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const setName = set => (set.cat.sets.length > 1 ? `${set.cat.title}, Set ${set.n}` : set.cat.title);
const bar = (n, of) => `<div class="bar${n === of ? ' full' : ''}"><i style="width:${of ? (100 * n) / of : 0}%"></i></div>`;
const sentence = ({ mt: text, form }) => {
  const at = text.toLowerCase().indexOf(form.toLowerCase());
  return at < 0 ? esc(text) : `${esc(text.slice(0, at))}<b>${esc(text.slice(at, at + form.length))}</b>${esc(text.slice(at + form.length))}`;
};

// ---- data files: one per category, loaded when it is opened ----
const WORD = new Map();
const CARD = new Map();
const loading = new Map();
function loadCategory(cat) {
  if (!loading.has(cat.id)) {
    loading.set(cat.id, fetch(cat.file).then(answer => {
      if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
      return answer.json();
    }).then(data => data.sets.forEach(set => {
      set.words.forEach(word => WORD.set(word.id, word));
      set.cards.forEach(card => CARD.set(card.id, card));
    })).catch(error => { loading.delete(cat.id); throw error; }));
  }
  return loading.get(cat.id);
}
const loadWords = ids => Promise.all([...new Set(ids.map(id => CAT_OF.get(id)))].filter(Boolean).map(loadCategory));

// ---- what is on the screen besides the stored progress ----
let shown = null; // place of the card whose answer is on the screen
let revealed = false;
let result = null;
let confirmReset = false;
let notice = '';
let homeScroll = 0;
const openParts = new Map();

const go = hash => { if (location.hash === hash) render(); else location.hash = hash; };

// ---- home ----
function homeView() {
  const learned = core.learnedCount(state, WORDS);
  const days = core.lastDays(state, today());
  const now = days[days.length - 1];
  const next = core.nextSet(state, SETS);
  const missed = core.missedWords(state, WORDS).length;
  const parts = [];
  for (let i = 0; i < CATS.length; i += PART) parts.push(CATS.slice(i, i + PART));
  return `
<h1 tabindex="-1">Malti words</h1>
<section class="card" aria-label="Progress">
  <p class="total" style="margin-top:0"><span><b class="num">${learned}</b> <span class="muted">of ${WORDS.length} words learned</span></span></p>
  ${bar(learned, WORDS.length)}
  <p class="today num"><b>Today:</b> ${plural(now.learned, 'word')} learned, ${plural(now.answered, 'card')} answered</p>
  <ul class="days num" aria-label="Words learned in the last 7 days">${days.map((day, i) => `
    <li class="${day.learned ? 'some' : ''}${i === 6 ? ' now' : ''}">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.weekday]}<b>${day.learned}</b></li>`).join('')}
  </ul>
</section>
${storageWorks ? '' : '<p class="card small">Progress cannot be saved in this browser.</p>'}
<div class="stack">
  ${next ? `<button class="btn primary two" data-act="next" data-set="${next.id}">${esc(setName(next))}<small>${stepText(next)}</small></button>` : ''}
  ${missed ? `<a class="btn secondary" href="#review">Review: ${plural(missed, 'missed word')}</a>` : ''}
</div>
${parts.map((cats, i) => partView(cats, i, parts.length, next)).join('')}
${toolsView()}`;
}

function partView(cats, i, parts, next) {
  const words = cats.flatMap(cat => cat.sets.flatMap(set => set.words));
  const list = cats.map(cat => `
<section class="card cat">
  <header><h2>${esc(cat.title)}</h2><span class="lvl small muted">${cat.level_from === cat.level_to ? cat.level_from : `${cat.level_from}–${cat.level_to}`}</span></header>
  ${cat.sets.map(set => setRow(SET.get(set.id))).join('')}
</section>`).join('');
  if (parts === 1) return list;
  const open = openParts.has(i) ? openParts.get(i) : cats.some(cat => next && next.cat.id === cat.id);
  return `<details class="part" data-part="${i}"${open ? ' open' : ''}>
  <summary><span class="cap"><b>Part ${i + 1}</b><span class="small muted">${esc(cats[0].title)} – ${esc(cats[cats.length - 1].title)}</span>
  <span class="small muted num">${core.learnedCount(state, words)} of ${words.length} words learned</span></span></summary>
  ${list}</details>`;
}

const TAG = { new: 'New', progress: 'In progress', done: 'Done' };
function setRow(set) {
  const status = core.setStatus(state, set);
  const facts = status.state === 'new' ? `${set.words.length} words`
    : `${status.learned}/${set.words.length} learned${status.played ? ` · best ${bestText(status)}` : ''}`;
  return `<a class="setrow" href="#${set.id}"><span class="name">Set ${set.n}</span><span class="fact num">${facts}</span><span class="tag ${status.state}">${TAG[status.state]}</span></a>`;
}
const bestText = status => `${status.bestTotal}/${status.played * core.ROUND_SIZE}`;

function stepText(set) {
  const step = core.nextStep(state, set);
  if (step.type === 'learn') return step.at ? `Learn, word ${step.at + 1} of ${set.words.length}` : 'Learn';
  if (step.type === 'run') return `Practise, card ${Math.min(step.at + 1, step.of)} of ${step.of}`;
  if (step.type === 'round') return `Practise: ${KIND[step.kind].title}`;
  if (step.type === 'open') return `Practise: ${plural(step.cards.length, 'card')} not yet right`;
  return 'Done';
}

function toolsView() {
  return `
<section class="card" style="margin-top:28px">
  <details class="fold" id="move"><summary>Copy progress to another device</summary>
    <textarea id="code" readonly aria-label="Progress code of this device" rows="3"></textarea>
    <button class="btn secondary" data-act="copy" style="margin-top:10px">Copy code</button>
    <textarea id="code-in" aria-label="Progress code from another device" placeholder="Code from another device" rows="3" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
    <button class="btn secondary" data-act="import" style="margin-top:10px">Add this progress</button>
  </details>
  <p id="notice" class="small" role="status">${esc(notice)}</p>
</section>
<div class="stack" id="reset">${confirmReset
    ? `<p>Delete all progress on this device?</p><button class="btn danger" data-act="reset-yes">Delete progress</button><button class="btn secondary" data-act="reset-no">Keep progress</button>`
    : '<button class="btn secondary" data-act="reset">Reset progress</button>'}</div>
<p class="foot">The Maltese has not been checked by a native speaker.<br>Version ${esc(HUB.version)}</p>`;
}

// ---- one set ----
function setView(set) {
  const status = core.setStatus(state, set);
  const own = state.sets[set.id] || { learn: 0, best: [null, null, null], run: null };
  const step = core.nextStep(state, set);
  const main = step.type === 'learn' ? 'learn' : step.type === 'run' ? 'run' : step.type === 'round' ? step.kind : step.type;
  const look = name => (main === name ? 'primary' : 'secondary');
  const open = core.openCards(state, set);
  return `
<a class="back" href="#">‹ All sets</a>
<h1 tabindex="-1">${esc(set.cat.title)}</h1>
<p class="muted">Set ${set.n} · ${set.words.length} words</p>
<section class="card"><p class="num" style="margin-bottom:8px">${status.learned} of ${set.words.length} words learned</p>${bar(status.learned, set.words.length)}</section>
<div class="stack">
  <a class="btn two ${look('learn')}" href="#${set.id}/learn">Learn<small>${own.learn === 0 ? `${set.words.length} word cards` : own.learn < set.words.length ? `Word ${own.learn + 1} of ${set.words.length}` : 'Seen'}</small></a>
  ${own.run ? `<a class="btn two primary" href="#${set.id}/practise">Go on<small>${own.run.round ? KIND[own.run.round].title : 'Repeat'}, card ${Math.min(own.run.answers.length + 1, own.run.cards.length)} of ${own.run.cards.length}</small></a>` : ''}
  ${HUB.kinds.map((kind, i) => `<button class="btn two ${look(kind.id)}" data-act="round" data-set="${set.id}" data-kind="${kind.id}">Practise: ${esc(kind.title)}<small>${own.best[i] === null ? `${set.words.length} cards` : `Best ${own.best[i]}/${set.words.length}`}</small></button>`).join('')}
  ${status.played === 3 && open.length ? `<button class="btn ${look('open')}" data-act="open" data-set="${set.id}">Practise: ${plural(open.length, 'card')} not yet right</button>` : ''}
</div>
<section class="card"><h2>Words</h2><ul class="list">${set.words.map(id => {
    const word = WORD.get(id);
    const cards = core.KINDS.filter(kind => core.rightMask(state, id) & core.bit(kind)).length;
    return `<li><b>${mt(word.mt)}</b><span>${esc(word.en[0])}</span><i class="${cards === 3 ? 'got' : ''}">${cards === 3 ? 'learned' : `${cards}/3`}</i></li>`;
  }).join('')}</ul></section>`;
}

const topbar = (href, where, at, of) => `
<div class="topbar"><div class="row"><a class="quit" href="${href}" aria-label="Close">✕</a><span class="where">${esc(where)}</span><span class="count num">${at} of ${of}</span></div>${bar(at, of)}</div>`;

// ---- learn ----
function learnView(set) {
  const own = core.setState(state, set.id);
  const at = Math.min(own.learn, set.words.length - 1);
  const word = WORD.get(set.words[at]);
  const long = word.mt.length > 14 ? ' long' : '';
  return `${topbar(`#${set.id}`, setName(set), at + 1, set.words.length)}
<article class="card">
  <h1 class="word${long}" lang="mt" tabindex="-1">${esc(word.mt)}</h1>
  <p class="kindline">${esc(word.line)} · ${word.level}</p>
  ${word.forms.length ? `<dl class="forms">${word.forms.map(([label, form]) => `<dt>${esc(label)}</dt><dd lang="mt">${esc(form)}</dd>`).join('')}</dl>` : ''}
  <p class="sentence" lang="mt">${sentence(word.example)}</p>
  ${revealed ? `<div class="reveal" role="status"><p class="en">${esc(word.en.join(', '))}</p>${word.literal ? `<p class="small muted">Word for word: ${esc(word.literal)}</p>` : ''}<p style="margin-top:6px">${esc(word.example.en)}</p></div>`
    : '<button class="reveal" data-act="reveal">Show the meaning</button>'}
  ${word.doubt ? '<p class="doubt">A form or the meaning of this word is not certain.</p>' : ''}
</article>
<div class="actions"><div><button class="btn secondary narrow" data-act="learn-back"${at ? '' : ' disabled'}>Back</button><button class="btn primary" data-act="learn-next">${at + 1 < set.words.length ? 'Next' : 'Practise'}</button></div></div>`;
}

// ---- practise ----
function cardView(scope, run) {
  const done = shown !== null;
  const at = done ? shown : run.answers.length;
  const card = CARD.get(run.cards[at]);
  const word = WORD.get(card.word_id);
  const chosen = done ? Number(run.answers[at]) : null;
  const right = chosen === card.correct;
  const maltese = card.kind !== 'mt-en';
  const where = run.round ? KIND[run.round].title : scope === 'review' ? 'Review' : 'Repeat';
  const cls = i => (!done ? '' : i === card.correct ? ' right' : i === chosen ? ' wrong' : ' rest');
  const key = i => (done && i === card.correct ? '✓' : done && i === chosen ? '✗' : i + 1);
  return `${topbar(scope === 'review' ? '#review' : `#${scope}`, where, at + 1, run.cards.length)}
<article class="card">
  <p class="ask">${esc(KIND[card.kind].question)}</p>
  <h1 class="prompt${card.prompt.length > 20 ? ' long' : ''}" tabindex="-1"${card.kind === 'en-mt' ? '' : ' lang="mt"'}>${esc(card.prompt)}</h1>
  ${card.prompt_en ? `<p class="muted" style="margin-top:6px">${esc(card.prompt_en)}</p>` : ''}
</article>
<div class="choices">${card.options.map((option, i) => `
  <button class="choice${cls(i)}" data-act="choose" data-i="${i}"${done ? ' disabled' : ''}><span class="key" aria-hidden="true">${key(i)}</span><span${maltese ? ' lang="mt"' : ''}>${esc(option)}</span></button>`).join('')}
</div>
${done ? `<div class="feedback ${right ? 'ok' : 'bad'}" role="status">
  <p><span class="verdict">${right ? 'Right.' : 'Wrong.'}</span> <b lang="mt">${esc(word.mt)}</b> = ${esc(word.en.join(', '))}</p>
  <p class="ex" lang="mt">${sentence(word.example)}</p><p class="muted">${esc(word.example.en)}</p>
</div>
<div class="actions"><div><button class="btn primary" data-act="card-next">${at + 1 < run.cards.length ? 'Next' : 'Result'}</button></div></div>` : ''}`;
}

function resultView(scope) {
  const set = SET.get(scope);
  const missed = [...new Set(result.missed.map(id => core.splitCard(id).word))];
  const buttons = [];
  if (result.missed.length) buttons.push(`<button class="btn" data-act="repeat">Repeat missed only (${result.missed.length})</button>`);
  let facts = '';
  if (set) {
    const status = core.setStatus(state, set);
    const step = core.nextStep(state, set);
    if (step.type === 'round') buttons.push(`<button class="btn" data-act="round" data-set="${set.id}" data-kind="${step.kind}">Next: ${esc(KIND[step.kind].title)}</button>`);
    if (step.type === 'open' && !result.missed.length) buttons.push(`<button class="btn" data-act="open" data-set="${set.id}">Practise: ${plural(step.cards.length, 'card')} not yet right</button>`);
    const next = core.nextSet(state, SETS, set.id);
    if (next && step.type !== 'round') buttons.push(`<a class="btn" href="#${next.id}">Next set: ${esc(setName(next))}</a>`);
    buttons.push(`<a class="btn" href="#${set.id}">Back to the set</a>`);
    facts = `<p class="num" style="margin:14px 0 8px">${status.learned} of ${set.words.length} words learned${result.fresh ? `, ${result.fresh} new` : ''}</p>${bar(status.learned, set.words.length)}`;
  } else {
    buttons.push('<a class="btn" href="#review">Back to review</a>', '<a class="btn" href="#">All sets</a>');
    if (result.fresh) facts = `<p class="num" style="margin-top:14px">${plural(result.fresh, 'new word')} learned</p>`;
  }
  const best = set && result.round ? state.sets[set.id].best[core.KINDS.indexOf(result.round)] : null;
  return `
<a class="back" href="#">‹ All sets</a>
<p class="muted">${set ? esc(`${setName(set)} · ${result.round ? KIND[result.round].title : 'Repeat'}`) : 'Review'}</p>
<section class="card">
  <h1 class="score num" tabindex="-1">${result.score}<span class="muted" style="font-size:24px"> of ${result.total} right</span></h1>
  ${best !== null ? `<p class="muted num">Best ${best} of ${result.total}</p>` : ''}
  ${facts}
  <p class="small muted" style="margin-top:12px">${core.RULE}</p>
</section>
<div class="stack">${buttons.map((html, i) => html.replace('class="btn"', `class="btn ${i ? 'secondary' : 'primary'}"`)).join('')}</div>
${missed.length ? `<section class="card"><h2>Missed</h2>${wordList(missed)}</section>` : ''}`;
}
const wordList = ids => `<ul class="list">${ids.map(id => `<li><b>${mt(WORD.get(id).mt)}</b><span>${esc(WORD.get(id).en[0])}</span></li>`).join('')}</ul>`;

// ---- review ----
function reviewView() {
  const all = core.reviewCards(state, WORDS, 'all');
  const open = core.reviewCards(state, WORDS, 'open');
  const openWords = core.missedWords(state, WORDS, 'open');
  const rest = core.missedWords(state, WORDS).filter(id => !openWords.includes(id));
  const { run } = state.review;
  const button = (which, cards, text, first) => `<button class="btn two ${first ? 'primary' : 'secondary'}" data-act="review" data-which="${which}">${text}<small>${cards.length > core.ROUND_SIZE ? `${core.ROUND_SIZE} of ${cards.length} cards` : plural(cards.length, 'card')}</small></button>`;
  return `
<a class="back" href="#">‹ All sets</a>
<h1 tabindex="-1">Review</h1>
<p class="muted">${all.length ? 'Words answered wrong at least once' : 'No missed words.'}</p>
<div class="stack">
  ${run ? `<a class="btn two primary" href="#review/practise">Go on<small>Card ${Math.min(run.answers.length + 1, run.cards.length)} of ${run.cards.length}</small></a>` : ''}
  ${open.length ? button('open', open, 'Practise: last answer wrong', !run) : ''}
  ${all.length ? button('all', all, 'Practise: all missed words', !run && !open.length) : ''}
</div>
${openWords.length ? `<section class="card"><h2>Last answer wrong</h2>${wordList(openWords)}</section>` : ''}
${rest.length ? `<section class="card"><h2>Answered right since</h2>${wordList(rest)}</section>` : ''}`;
}

// ---- drawing ----
let turn = 0;
let lastRoute = null;
const route = () => {
  const [scope = '', view = ''] = decodeURIComponent(location.hash.slice(1)).split('/');
  if (scope === 'review') return { scope, view: view === 'practise' ? 'practise' : 'review' };
  if (SET.has(scope)) return { scope, view: ['learn', 'practise'].includes(view) ? view : 'set' };
  return { scope: '', view: 'home' };
};

async function render({ keep = false } = {}) {
  const mine = ++turn;
  const { scope, view } = route();
  const set = SET.get(scope);
  let needed = [];
  if (view === 'set' || view === 'learn') needed = set.words;
  if (view === 'review') needed = core.missedWords(state, WORDS);
  if (view === 'practise') {
    const { run } = core.holder(state, scope);
    if (run && !run.cards.every(id => CAT_OF.has(core.splitCard(id).word))) { core.holder(state, scope).run = null; save(); }
    else if (run) needed = run.cards.map(id => core.splitCard(id).word);
    else if (!result || result.scope !== scope) { location.replace(`#${scope}`); return; }
  }
  try {
    await loadWords(needed);
  } catch {
    if (mine === turn) app.innerHTML = '<a class="back" href="#">‹ All sets</a><section class="card"><p>The words could not be loaded.</p><button class="btn secondary" data-act="retry" style="margin-top:12px">Try again</button></section>';
    return;
  }
  if (mine !== turn) return;
  let html;
  if (view === 'home') html = homeView();
  if (view === 'set') html = setView(set);
  if (view === 'learn') html = learnView(set);
  if (view === 'review') html = reviewView();
  if (view === 'practise') {
    let { run } = core.holder(state, scope);
    if (run && !run.cards.every(id => CARD.has(id))) { core.holder(state, scope).run = null; save(); run = null; }
    if (run && shown === null && run.answers.length === run.cards.length) { result = core.finishRun(state, scope); save(); run = null; }
    if (!run && !result) { location.replace(`#${scope}`); return; }
    html = run ? cardView(scope, run) : resultView(scope);
  }
  app.innerHTML = html;
  const name = view === 'home' ? '' : `${set ? setName(set) : 'Review'} · `;
  document.title = `${name}Malti words`;
  if (keep) return;
  const moved = lastRoute !== null;
  lastRoute = `${scope}/${view}`;
  window.scrollTo(0, view === 'home' ? homeScroll : 0);
  if (moved) app.querySelector('h1')?.focus({ preventScroll: true });
}

function begin(scope, cards, round = null) {
  shown = null;
  result = null;
  core.startRun(state, scope, cards, seed(), round);
  save();
  go(`#${scope}/practise`);
}
const beginRound = (set, kind) => begin(set.id, set.words.map(word => core.cardId(word, kind)), kind);

function learnMove(by) {
  const { scope } = route();
  const set = SET.get(scope);
  const own = core.setState(state, scope);
  const at = Math.min(own.learn, set.words.length - 1) + by;
  if (at < 0) return;
  own.learn = at;
  state.last = scope;
  revealed = false;
  save();
  if (at < set.words.length) { render(); return; }
  if (own.run) go(`#${scope}/practise`);
  else beginRound(set, core.KINDS[Math.max(own.best.indexOf(null), 0)]);
}

const ACT = {
  next({ set: id }) {
    const set = SET.get(id);
    const step = core.nextStep(state, set);
    if (step.type === 'learn') go(`#${id}/learn`);
    else if (step.type === 'run') { shown = null; go(`#${id}/practise`); }
    else if (step.type === 'round') beginRound(set, step.kind);
    else if (step.type === 'open') begin(id, step.cards.slice(0, core.ROUND_SIZE));
    else go(`#${id}`);
  },
  round({ set, kind }) { beginRound(SET.get(set), kind); },
  open({ set }) { begin(set, core.openCards(state, SET.get(set)).slice(0, core.ROUND_SIZE)); },
  repeat() { begin(result.scope, result.missed); },
  review({ which }) { begin('review', core.shuffle(core.reviewCards(state, WORDS, which), seed()).slice(0, core.ROUND_SIZE)); },
  reveal() { revealed = true; render({ keep: true }); },
  'learn-next'() { learnMove(1); },
  'learn-back'() { learnMove(-1); },
  choose({ i }) {
    const { scope } = route();
    const { run } = core.holder(state, scope);
    if (!run || shown !== null) return;
    shown = run.answers.length;
    core.answer(state, scope, CARD.get(run.cards[shown]), Number(i), today());
    save();
    render({ keep: true }).then(() => {
      app.querySelector('.feedback')?.scrollIntoView({ block: 'nearest' });
      app.querySelector('[data-act="card-next"]')?.focus({ preventScroll: true });
    });
  },
  'card-next'() { shown = null; render(); },
  retry() { render(); },
  async copy() {
    const field = document.getElementById('code');
    try { await navigator.clipboard.writeText(field.value); say('Code copied.'); } catch { field.focus(); field.select(); say('Copy the marked text.'); }
  },
  import() {
    try {
      const { learned, unknown } = core.importCode(state, document.getElementById('code-in').value, WORDS, SETS.map(set => set.id));
      save();
      notice = `Progress added: ${plural(learned, 'word')} learned${unknown ? `, ${unknown} unknown left out` : ''}.`;
      render({ keep: true });
    } catch (error) { say(error.message); }
  },
  reset() { confirmReset = true; render({ keep: true }).then(() => document.getElementById('reset').scrollIntoView({ block: 'nearest' })); },
  'reset-no'() { confirmReset = false; render({ keep: true }); },
  'reset-yes'() { confirmReset = false; result = null; shown = null; notice = ''; state = core.newState(); save(); homeScroll = 0; openParts.clear(); render(); },
};
const say = text => { notice = text; document.getElementById('notice').textContent = text; };

app.addEventListener('click', event => {
  const fold = event.target.closest('.part > summary');
  if (fold) openParts.set(Number(fold.parentNode.dataset.part), !fold.parentNode.open);
  const target = event.target.closest('[data-act]');
  if (target && !target.disabled) ACT[target.dataset.act](target.dataset);
});
app.addEventListener('toggle', event => {
  const { target } = event;
  if (target.id === 'move' && target.open) document.getElementById('code').value = core.exportCode(state);
}, true);
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest('textarea')) return;
  const { view } = route();
  if (view === 'practise' && /^[1-4]$/.test(event.key)) app.querySelector(`[data-act="choose"][data-i="${event.key - 1}"]`)?.click();
  if (view === 'learn' && event.key === 'ArrowRight') app.querySelector(revealed ? '[data-act="learn-next"]' : '[data-act="reveal"]')?.click();
  if (view === 'learn' && event.key === 'ArrowLeft') app.querySelector('[data-act="learn-back"]')?.click();
});
window.addEventListener('scroll', () => { if (lastRoute === '/home' && route().view === 'home') homeScroll = window.scrollY; }, { passive: true });
window.addEventListener('hashchange', () => { shown = null; revealed = false; confirmReset = false; notice = ''; render(); });
window.addEventListener('storage', event => {
  if (event.key !== core.STORE_KEY && event.key !== null) return;
  state = load();
  shown = null;
  render({ keep: true });
});
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
render();
