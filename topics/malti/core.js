// Card logic of the Malti word hub: state, scoring, the learned rule, progress codes.
// No DOM and no storage access here, so node can test it (tests/hub/core.test.mjs).

export const STORE_KEY = 'malti-hub:v1';
export const KINDS = ['mt-en', 'en-mt', 'cloze'];
export const ROUND_SIZE = 20;
export const RULE = 'A word is learned when all three of its cards have been answered right.';
const ALL = 7;
const DAY_RE = /^\d{4}-\d\d-\d\d$/;
const CODE_HEAD = 'JM1';

export const bit = kind => 1 << KINDS.indexOf(kind);
export const cardId = (wordId, kind) => `${wordId}.${kind}`;
export const splitCard = id => {
  const at = id.lastIndexOf('.');
  return { word: id.slice(0, at), kind: id.slice(at + 1) };
};

// State: words {id: "RML"} three digits 0-7, one bit for each kind of card:
//   R answered right at least once, M missed at least once, L the latest answer was wrong.
// sets {id: {learn: next learn card 0-20, best: [n|null x3], run}}, review {run}, days {date: [learned, answered, right]}.
export const newState = () => ({ v: 1, words: {}, sets: {}, review: { run: null }, days: {}, last: null });

const digits = value => (/^[0-7]{3}$/.test(value || '') ? [...value].map(Number) : [0, 0, 0]);
const count = (value, max) => (Number.isInteger(value) && value >= 0 && value <= max ? value : null);

function cleanRun(run) {
  if (!run || !Array.isArray(run.cards) || !run.cards.length || run.cards.length > 60) return null;
  if (!run.cards.every(id => typeof id === 'string' && KINDS.includes(splitCard(id).kind))) return null;
  if (typeof run.answers !== 'string' || !/^[0-3]*$/.test(run.answers) || run.answers.length > run.cards.length) return null;
  if (typeof run.marks !== 'string' || !/^[01]*$/.test(run.marks) || run.marks.length !== run.answers.length) return null;
  return { cards: run.cards, answers: run.answers, marks: run.marks,
    round: KINDS.includes(run.round) ? run.round : null, fresh: count(run.fresh, 60) || 0 };
}

// Reads whatever was stored; anything unusable is dropped, never thrown.
export function readState(text) {
  let raw;
  try { raw = JSON.parse(text); } catch { return newState(); }
  const state = newState();
  if (!raw || typeof raw !== 'object' || raw.v !== 1) return state;
  for (const [id, value] of Object.entries(raw.words || {})) {
    if (/^[0-7]{3}$/.test(value) && value !== '000') state.words[id] = value;
  }
  for (const [id, set] of Object.entries(raw.sets || {})) {
    if (!set || typeof set !== 'object') continue;
    state.sets[id] = { learn: count(set.learn, ROUND_SIZE) || 0,
      best: KINDS.map((_, i) => count((set.best || [])[i], ROUND_SIZE)), run: cleanRun(set.run) };
  }
  for (const [day, value] of Object.entries(raw.days || {})) {
    if (DAY_RE.test(day) && Array.isArray(value)) state.days[day] = [0, 1, 2].map(i => count(value[i], 1e6) || 0);
  }
  if (raw.review) state.review.run = cleanRun(raw.review.run);
  if (typeof raw.last === 'string') state.last = raw.last;
  return state;
}

export const setState = (state, id) => (state.sets[id] ||= { learn: 0, best: [null, null, null], run: null });
export const holder = (state, scope) => (scope === 'review' ? state.review : setState(state, scope));

// ---- words ----
export const rightMask = (state, word) => digits(state.words[word])[0];
export const isLearned = (state, word) => rightMask(state, word) === ALL;
export const learnedCount = (state, words) => words.reduce((n, word) => n + (isLearned(state, word) ? 1 : 0), 0);

// Records one answer. Returns true when this answer made the word learned. A learned word stays learned.
export function record(state, word, kind, right, today) {
  const [r, m, l] = digits(state.words[word]);
  const b = bit(kind);
  const next = right ? [r | b, m, l & ~b] : [r, m | b, l | b];
  state.words[word] = next.join('');
  const fresh = r !== ALL && next[0] === ALL;
  const day = (state.days[today] ||= [0, 0, 0]);
  if (fresh) day[0] += 1;
  day[1] += 1;
  if (right) day[2] += 1;
  return fresh;
}

export function lastDays(state, today, n = 7) {
  const [y, m, d] = today.split('-').map(Number);
  return Array.from({ length: n }, (_, i) => {
    const date = new Date(Date.UTC(y, m - 1, d - (n - 1 - i)));
    const [learned, answered, right] = state.days[date.toISOString().slice(0, 10)] || [0, 0, 0];
    return { weekday: date.getUTCDay(), learned, answered, right };
  });
}

// ---- sets: set = {id, words: [ids]} from the index ----
export function setStatus(state, set) {
  const own = state.sets[set.id];
  const learned = learnedCount(state, set.words);
  const cards = set.words.reduce((n, word) => n + KINDS.filter(kind => rightMask(state, word) & bit(kind)).length, 0);
  const best = own ? own.best : [null, null, null];
  const played = best.filter(score => score !== null).length;
  const started = Boolean(own && (own.learn || own.run || played)) || cards > 0
    || set.words.some(word => state.words[word]);
  return { state: learned === set.words.length ? 'done' : started ? 'progress' : 'new', learned, cards,
    played, best, bestTotal: best.reduce((n, score) => n + (score || 0), 0) };
}

export const openCards = (state, set) => KINDS.flatMap(kind =>
  set.words.filter(word => !(rightMask(state, word) & bit(kind))).map(word => cardId(word, kind)));

// What comes next in a set: learn, run (unfinished), round (kind), open (cards never right), done.
export function nextStep(state, set) {
  const own = state.sets[set.id] || { learn: 0, best: [null, null, null], run: null };
  if (own.run) return { type: 'run', at: own.run.answers.length, of: own.run.cards.length };
  if (isDone(state, set)) return { type: 'done' };
  const round = own.best.indexOf(null);
  if (own.learn < set.words.length && round === 0) return { type: 'learn', at: own.learn };
  if (round >= 0) return { type: 'round', kind: KINDS[round] };
  return { type: 'open', cards: openCards(state, set) };
}
export const isDone = (state, set) => learnedCount(state, set.words) === set.words.length;

// The set to go on with: the last one used while it is unfinished, else the first unfinished one after it, else any.
export function nextSet(state, sets, after = null) {
  const last = sets.findIndex(set => set.id === (after || state.last));
  if (!after && last >= 0 && !isDone(state, sets[last])) return sets[last];
  const order = [...sets.slice(last + 1), ...sets.slice(0, Math.max(last, 0))];
  return order.find(set => !isDone(state, set)) || null;
}

// ---- review ----
export function reviewCards(state, known, which) {
  const at = which === 'open' ? 2 : 1;
  const has = new Set(known);
  return Object.keys(state.words).filter(word => has.has(word)).flatMap(word =>
    KINDS.filter(kind => digits(state.words[word])[at] & bit(kind)).map(kind => cardId(word, kind)));
}
export const missedWords = (state, known, which = 'all') =>
  [...new Set(reviewCards(state, known, which).map(id => splitCard(id).word))];

// ---- runs ----
export function random(seed) { // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(list, seed) {
  const out = [...list];
  const next = random(seed);
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// round: the kind when this is a full round of a set (only those give a best score), else null.
export function startRun(state, scope, cards, seed, round = null) {
  const run = { cards: shuffle(cards, seed), answers: '', marks: '', round, fresh: 0 };
  holder(state, scope).run = run;
  if (scope !== 'review') state.last = scope;
  return run;
}

// Answers the current card of the run of this scope. card = {id, correct}. The run keeps what was chosen.
export function answer(state, scope, card, choice, today) {
  const run = holder(state, scope).run;
  if (!run || run.cards[run.answers.length] !== card.id) throw new Error('not the current card');
  const right = choice === card.correct;
  run.answers += String(choice);
  run.marks += right ? '1' : '0';
  const { word, kind } = splitCard(card.id);
  if (record(state, word, kind, right, today)) run.fresh += 1;
  return right;
}

export const runResult = run => ({
  score: [...run.marks].filter(mark => mark === '1').length,
  total: run.cards.length,
  missed: run.cards.filter((_, i) => run.marks[i] === '0'),
  fresh: run.fresh,
});

// Closes a finished run: takes it out of the state and keeps the best score of a full round.
export function finishRun(state, scope) {
  const own = holder(state, scope);
  const run = own.run;
  if (!run || run.answers.length < run.cards.length) throw new Error('the run is not finished');
  own.run = null;
  const result = { ...runResult(run), scope, round: run.round };
  if (scope !== 'review' && run.round) {
    const i = KINDS.indexOf(run.round);
    result.before = own.best[i];
    own.best[i] = Math.max(own.best[i] || 0, result.score);
  }
  return result;
}

// ---- progress as text: JM1.<check>.<base64url of JSON> ----
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export function fnv(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return hash >>> 0;
}
export function shortId(id) { // 30 bits in 5 characters
  let n = fnv(id) >>> 2;
  let out = '';
  for (let i = 0; i < 5; i += 1) { out += ALPHABET[n & 63]; n >>>= 6; }
  return out;
}

// Unfinished runs stay on their device; words, best scores, learn positions and days travel.
export function exportCode(state) {
  const words = {};
  for (const id of Object.keys(state.words).sort()) words[state.words[id]] = (words[state.words[id]] || '') + shortId(id);
  const sets = {};
  for (const [id, set] of Object.entries(state.sets)) sets[id] = [set.learn, ...set.best];
  const body = btoa(JSON.stringify({ w: words, s: sets, d: state.days }))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${CODE_HEAD}.${fnv(body).toString(36)}.${body}`;
}

// Adds the progress of a code to the state (nothing is lost, importing twice changes nothing more).
// Returns {learned: total now, unknown: words this page does not hold}. Throws an Error with a readable message.
export function importCode(state, code, knownWords, knownSets) {
  const [head, check, body, rest] = String(code).replace(/\s+/g, '').split('.');
  if (head !== CODE_HEAD || !body || rest !== undefined) throw new Error('This is not a progress code.');
  if (fnv(body).toString(36) !== check) throw new Error('The code is incomplete.');
  let data;
  try { data = JSON.parse(atob(body.replace(/-/g, '+').replace(/_/g, '/'))); } catch { throw new Error('This is not a progress code.'); }
  const incoming = readState(JSON.stringify({ v: 1, days: data.d,
    sets: Object.fromEntries(Object.entries(data.s || {}).map(([id, [learn, ...best]]) => [id, { learn, best }])) }));
  const byShort = new Map(knownWords.map(id => [shortId(id), id]));
  let unknown = 0;
  for (const [value, ids] of Object.entries(data.w || {})) {
    if (!/^[0-7]{3}$/.test(value) || typeof ids !== 'string') continue;
    for (const short of ids.match(/.{5}/g) || []) {
      const id = byShort.get(short);
      if (!id) { unknown += 1; continue; }
      const [mine, theirs] = [digits(state.words[id]), digits(value)];
      state.words[id] = mine.map((mask, i) => mask | theirs[i]).join('');
    }
  }
  for (const id of knownSets) {
    const theirs = incoming.sets[id];
    if (!theirs) continue;
    const mine = setState(state, id);
    mine.learn = Math.max(mine.learn, theirs.learn);
    mine.best = mine.best.map((score, i) => (theirs.best[i] === null ? score : Math.max(score || 0, theirs.best[i])));
  }
  for (const [day, value] of Object.entries(incoming.days)) {
    const mine = state.days[day] || [0, 0, 0];
    state.days[day] = mine.map((n, i) => Math.max(n, value[i]));
  }
  return { learned: learnedCount(state, knownWords), unknown };
}
