'use strict';

const $ = id => document.getElementById(id);
const meta = document.documentElement.dataset;
const esc = value => String(value ?? '').replace(/[&<>"']/g,
  ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const icons = {
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z',
  info: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 11v5m0-9v.1',
  github: 'M9 21.5v-3.3c0-1 .3-1.7.9-2.2-3.6-.4-6.2-1.7-6.2-6a4.7 4.7 0 0 1 1.4-3.4 5 5 0 0 1 .2-3.5s1.2-.4 3.7 1.3a13 13 0 0 1 6 0c2.5-1.7 3.7-1.3 3.7-1.3a5 5 0 0 1 .2 3.5 4.7 4.7 0 0 1 1.4 3.4c0 4.3-2.6 5.6-6.2 6 .6.5.9 1.3.9 2.3v3.2M9 19c-5 1.5-4.4-2.6-6.8-3',
  upRight: 'M6 18 18 6M6 6h12v12', up: 'M12 20V4M5 11l7-7 7 7', down:'m6 9 6 6 6-6',
  prev:'m15 6-6 6 6 6', next:'m9 6 6 6-6 6', close:'M6 6l12 12M6 18 18 6',
  search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0Zm-2.1 5.4L21 21',
  sort:'M6 20V4L3 7m3-3 3 3m3 0h9m-9 5h6m-6 5h3',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M4 5h.1M4 12h.1M4 19h.1M9 5h12M9 12h12M9 19h12',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  moon:'M20.8 14A9.1 9.1 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z',
  box:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  puzzle:'M4 8V5h5V4a3 3 0 0 1 6 0v1h5v5h-1a2.5 2.5 0 0 0 0 5h1v5h-5v-1a3 3 0 0 0-6 0v1H4v-5a3 3 0 1 0 0-6Z',
  spark:'M10 3c1.4 6.5 2.5 7.6 9 9-6.5 1.4-7.6 2.5-9 9-1.4-6.5-2.5-7.6-9-9 6.5-1.4 7.6-2.5 9-9ZM19 2v5m-2.5-2.5h5M19 17v4m-2-2h4',
  palette:'M12 3a9 9 0 1 0 0 18c3 0 3-2 2-3.5-1-1.6-.4-3 2-3h2a4 4 0 0 0 3-4C21 6.2 16.4 3 12 3ZM7 12h.2M9 8h.2M14 7h.2M17 10h.2',
  bubble:'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4ZM8 9h8m-8 4h5',
  nodes:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 15l5-7m2 0 5 7M8 18h8',
  layers:'m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5',
  database:'M4 6c0-5 16-5 16 0S4 11 4 6ZM4 6v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0',
  mountain:'m2 19 8-15 5 9 3-5 4 11ZM7 10l3 2 3-2',
  books:'M3 4h4v16H3zM10 4v16m3-15 4-1 4 15-4 1z',
  terminal:'m4 5 7 7-7 7m9-1h8',
  star:'m12 2.4 2.9 6.1 6.7.9-4.9 4.8 1.2 6.8-5.9-3.3L6.1 21l1.2-6.8-4.9-4.8 6.7-.9z',
  clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6.5V12l3.5 2',
  copy:'M9 9h12v12H9zM15 5V3H3v12h2', check:'m4 12 5 5L20 6',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  trend:'m3 17 6-6 4 4 8-8m0 0h-6m6 0v6'
};
const icon = name => `<svg class="ico${name === 'star' ? ' star' : ''}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(node => node.outerHTML = icon(node.dataset.icon));

const topics = {
  all: ['All packages', 'box'],
  new: ['New', 'spark'],
  extensions: ['Extensions', 'puzzle', /^(pi-)?extensions?$|^pi-plugin$/],
  skills: ['Skills', 'spark', /^(pi-|agent-)?skills?$/],
  themes: ['Themes', 'palette', /^(pi-)?themes?$/],
  prompts: ['Prompts', 'bubble', /^(pi-)?prompts?(-templates?)?$/],
  providers: ['Providers', 'layers', /^(pi-|model-)?providers?$/],
  mcp: ['MCP', 'nodes', /^(pi-)?mcp(-server|-client)?$/]
};
const read = key => { try { return JSON.parse(localStorage.getItem('pie:' + key)); } catch { return null; } };
function write(key, value) {
  try { localStorage.setItem('pie:' + key, value); return true; } catch { return false; }
}
const stored = read('saved');
const saved = new Set(Array.isArray(stored) ? stored : []);
const params = new URLSearchParams(location.search);
let topic = Object.hasOwn(topics, params.get('topic')) ? params.get('topic') : 'all';
let tag = params.get('tag') || '';
let repoFilter = params.get('repo') || '';
let groupRepos = params.get('group') === '1';
let onlySaved = params.has('saved');
let page = Math.max(1, parseInt(params.get('page'), 10) || 1);
let records = null;
const pageSize = 30;
const number = n => Number(n).toLocaleString('en-US');
const short = new Intl.NumberFormat('en', {notation:'compact', maximumFractionDigits:1});
const date = value => new Date(value).toLocaleDateString('en-US', {dateStyle:'medium', timeZone:'UTC'});
const target = 'target="_blank" rel="noopener noreferrer"';
const command = p => 'pi install npm:' + p.n;
const active = (button, on) => button.setAttribute('aria-pressed', String(on));
const topicKeys = Object.keys(topics);
$('query').value = params.get('q') || '';
$('sort').value = params.get('sort') || 'stars';
if (!$('sort').value) $('sort').value = 'stars';
$('updated').textContent = ' · ' + date(meta.updated);
$('topics').innerHTML = topicKeys.map(key => `<button class="pill" data-topic="${key}">${icon(topics[key][1])}${topics[key][0]}</button>`).join('');
$('topics').insertAdjacentHTML('beforeend', `<button class="pill" id="more" aria-haspopup="dialog" disabled>More tags ${icon('down')}</button>`);

function prepare(row, id) {
  if (!/^(?:@[\w.-]+\/)?[\w.-]+$/.test(row.n) || !Array.isArray(row.k)) throw Error('Invalid package');
  const name = row.n.toLowerCase();
  const tags = [...new Set(row.k.filter(k => typeof k === 'string').map(k => k.trim().toLowerCase()).filter(Boolean))];
  const repo = /^https:\/\/(github\.com|gitlab\.com|bitbucket\.org|codeberg\.org)\/[\w./-]+$/.test(row.r) ? row.r : '';
  const owner = repo.split('/')[3] || '';
  const groups = topicKeys.slice(2).filter(key => tags.some(k => topics[key][2].test(k)));
  const base = row.n.split('/').pop();
  const title = ['pi', 'pi-extension', 'pi-plugin', 'pi-package'].includes(base) ? row.n : base;
  const fallbackAuthor = row.n.includes('/') ? (title === row.n ? '' : row.n.split('/')[0]) : owner;
  const authorHandle = typeof row.a === 'string' ? row.a.trim() : '';
  const author = authorHandle || fallbackAuthor;
  const subtitle = [author, row.v && 'v' + row.v].filter(Boolean).join(' · ');
  const isNew = Number.isFinite(row.w) && !Number.isFinite(row.wp);
  const series = Array.isArray(row.h) ? row.h.filter(Number.isFinite) : [];
  const growth = Number.isFinite(row.w) && Number.isFinite(row.wp) && row.wp > 0 ? row.w - row.wp : 0;
  const growthPct = growth > 0 ? growth / row.wp : 0;
  const risingScore = growth >= 50 && row.w >= 100 ? growthPct * Math.log10(row.w) : 0;
  return { ...row, id, tags, repo, owner, groups, name, title, author, authorHandle, subtitle,
    isNew, series, growth, growthPct, risingScore,
    text: [name, owner, authorHandle, ...tags, row.d].join(' ').toLowerCase(),
    pushed: Date.parse(row.g?.p), published: Date.parse(row.t) };
}

function art(p) {
  const styles = [
    [/caveman|mountain|climb/, 'peach', 'mountain'],
    [/mem0|database|storage|cache/, 'sage', 'database'],
    [/memory|recall|knowledge/, 'rose', 'nodes'],
    [/documentation|context7|wiki|reader/, 'blue', 'books'],
    [/context|provider/, 'gold', 'layers'],
    [/skills?|ponytail/, 'violet', 'spark'],
    [/theme|color|palette/, 'peach', 'palette'],
    [/prompt|chat/, 'sage', 'bubble'],
    [/mcp|bridge|connect/, 'blue', 'nodes']
  ];
  const [, color, shape] = styles.find(([test]) => test.test([p.name, ...p.tags].join(' ')))
    || [null, ['peach','sage','rose','blue','gold','violet'][p.id % 6], p.groups.length ? topics[p.groups[0]][1] : 'terminal'];
  return `<span class="art ${color}">${icon(shape)}</span>`;
}

function saveButton(p) {
  const on = saved.has(p.n);
  const label = (on ? 'Unsave ' : 'Save ') + esc(p.n);
  return `<button class="save" title="${label}" aria-label="${label}" aria-pressed="${on}">${icon('bookmark')}</button>`;
}
function copyButton(p, label = 'Copy install') {
  return `<button class="mini copy" title="${esc(command(p))}" aria-label="Copy install command for ${esc(p.n)}">${icon('copy')}${label}</button>`;
}
function keywords(p, all = false) {
  const useful = p.tags.filter(k => !['pi', 'pi-package', 'pi-extension', 'pi-coding-agent', 'extension'].includes(k));
  const shown = all ? p.tags : useful.length ? useful.slice(0, 3) : p.tags.slice(0, 2);
  return `<div class="tags">${shown.map(k => `<button class="tag${tag === k ? ' chosen' : ''}" data-tag="${esc(k)}" title="Filter by ${esc(k)}">${esc(k)}</button>`).join('')}</div>`;
}
function age(time) {
  const days = Math.max(0, Math.floor((Date.now() - time) / 86400000));
  return days === 0 ? 'Today' : days < 60 ? days+'d ago' : days < 365 ? Math.floor(days/30)+'mo ago' : Math.floor(days/365)+'y ago';
}
function sparkline(p, wide = false) {
  const s = p.series;
  if (!s || s.length < 2) return '';
  const w = wide ? 64 : 38;
  const h = wide ? 20 : 14;
  const pad = 2;
  const min = Math.min(...s);
  const max = Math.max(...s);
  const span = max - min || 1;
  const pts = s.map((v, i) => {
    const x = pad + (i / (s.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const trend = s[s.length - 1] > s[0] ? 'up' : s[s.length - 1] < s[0] ? 'down' : 'flat';
  const tip = `Weekly downloads trend: ${s.map(n => short.format(n)).join(' → ')}`;
  return `<svg class="sparkline ${trend}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(tip)}"><title>${esc(tip)}</title><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function formatRise(pct) {
  const value = Math.round(pct * 100);
  return '+' + (value >= 1000 ? short.format(value) : number(value)) + '%';
}
function stats(p, full = false) {
  const sort = $('sort').value;
  const stale = p.g?.stale ? ' (last known)' : '';
  const gh = Number.isFinite(p.g?.s);
  const stars = gh ? `<a href="${esc(p.repo)}" ${target} title="${number(p.g.s)} GitHub stars${stale}">${icon('star')}${full ? number(p.g.s)+' stars' : short.format(p.g.s)}${stale ? '*' : ''}</a>` : '';
  const downloads = Number.isFinite(p.w) ? `<span title="${number(p.w)} weekly npm downloads">${icon('download')}${full ? number(p.w)+' downloads / week' : short.format(p.w)+'/wk'}${sparkline(p, full)}</span>` : '';
  const rise = p.growth > 0 && (full || sort === 'rising')
    ? `<span class="rise-badge" title="${number(p.wp)} → ${number(p.w)} weekly downloads (${formatRise(p.growthPct)})">${icon('trend')}${formatRise(p.growthPct)}</span>` : '';
  const published = p.published && (full || sort === 'published' || !p.pushed);
  const time = (published ? p.published : p.pushed);
  const timeLabel = published ? 'Published ' : 'Repo activity ';
  const recent = time ? `<span title="${timeLabel}${date(time)}${published ? '' : stale}">${icon('clock')}${full ? timeLabel + date(time) : age(time)}</span>` : '';
  const extra = full && published && p.pushed ? `<span>${icon('github')}Repo activity ${date(p.pushed)}</span>` : '';
  const first = full ? stars + downloads + rise : (sort === 'rising' ? rise + downloads : sort === 'downloads' ? downloads || stars : stars || downloads);
  return `<div class="stats">${first + recent + extra || '<span>Stats unavailable</span>'}</div>`;
}
function renderRising(show) {
  const box = $('rising');
  if (!box) return;
  if (!show || !records) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  const top = records.filter(p => p.risingScore > 0)
    .sort((a, b) => b.risingScore - a.risingScore || b.growth - a.growth || a.name.localeCompare(b.name))
    .slice(0, 6);
  if (!top.length) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  box.hidden = false;
  box.innerHTML = `<div class="rising-head"><div><h2 id="rising-title">${icon('trend')}Rising</h2><p>Fastest weekly download growth since previous snapshot</p></div><button class="pill" id="see-rising">See all rising</button></div>
    <div class="rising-grid">${top.map(p => `<article class="rising-card row" data-id="${p.id}">
      <div class="head">${art(p)}<div class="title"><h3><button class="pkg" aria-label="View ${esc(p.n)}" title="${esc(p.n)}">${esc(p.title)}</button></h3>
      <div class="sub">${esc(p.author || 'npm package')}</div></div><span class="rise-badge" title="${number(p.wp)} → ${number(p.w)} / wk">${formatRise(p.growthPct)}</span></div>
      <div class="rising-meta"><span>${icon('download')}${short.format(p.w)}/wk</span>${sparkline(p)}<span class="muted">from ${short.format(p.wp)}</span></div>
    </article>`).join('')}</div>`;
  const btn = $('see-rising');
  if (btn) btn.onclick = () => { $('sort').value = 'rising'; firstPage(); goToResults(); };
}
function card(p) {
  const newBadge = p.isNew ? '<span class="new-badge" title="New in this snapshot">New</span>' : '';
  const moreRepo = p.repoMore > 0
    ? `<button class="more-repo" data-repo="${esc(p.repo)}" title="Show all ${p.repoMore + 1} packages in this repository">+${p.repoMore} in repo</button>` : '';
  return `<article class="row" data-id="${p.id}">
    <div class="head">${art(p)}
      <div class="title"><h3><button class="pkg" aria-label="View ${esc(p.n)}" title="${esc(p.n)}">${esc(p.title)}</button>${newBadge}</h3>
      <div class="sub">${esc(p.subtitle || 'npm package')}${moreRepo}</div></div>${saveButton(p)}
    </div>
    <p class="desc">${esc(p.d || 'No description provided.')}</p>
    ${keywords(p)}
    <div class="bottom">${stats(p)}${copyButton(p)}</div>
  </article>`;
}
function paginate(total) {
  const pages = new Set([1,page-1,page,page+1,total].filter(n => n >= 1 && n <= total));
  let buttons = '';
  let previous = 0;
  for (const n of pages) {
    if (n > previous + 1) buttons += '<span>…</span>';
    buttons += `<button data-page="${n}" aria-label="Page ${n}" ${n === page ? 'aria-current="page"' : ''}>${n}</button>`;
    previous = n;
  }
  $('pagination').innerHTML = total <= 1 ? '' : `<button data-page="${page-1}" aria-label="Previous page" ${page === 1 ? 'disabled' : ''}>${icon('prev')}</button>${buttons}<button data-page="${page+1}" aria-label="Next page" ${page === total ? 'disabled' : ''}>${icon('next')}</button>`;
}
function updateUrl() {
  const url = new URL(location.href);
  const values = { q: $('query').value.trim(), topic: topic !== 'all' && topic, tag, repo: repoFilter,
    group: groupRepos && '1', page: page > 1 && page, sort: $('sort').value !== 'stars' && $('sort').value, saved: onlySaved && '1' };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(null, '', url);
}
function refreshNav() {
  active($('saved'), onlySaved);
  active($('browse'), !onlySaved);
  $('saved-count').textContent = saved.size;
  $('saved-count').hidden = !saved.size;
}
function render() {
  const q = $('query').value.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  const sort = $('sort').value;
  refreshNav();
  $('clear-query').hidden = !$('query').value;
  $('slash').hidden = !!$('query').value;
  $('reset').hidden = !q && topic === 'all' && !tag && !repoFilter && !groupRepos;
  if ($('group-repos')) active($('group-repos'), groupRepos);
  for (const button of $('topics').querySelectorAll('[data-topic]')) active(button, topic === button.dataset.topic);
  const applied = [];
  if (tag) applied.push(`<button class="pill" data-tag="">${esc(tag)} ${icon('close')}</button>`);
  if (repoFilter) applied.push(`<button class="pill" data-repo="">${esc(repoFilter.replace('https://github.com/', ''))} ${icon('close')}</button>`);
  $('applied').innerHTML = applied.join('');
  if (!records) return;
  const matches = records.filter(p => (!onlySaved || saved.has(p.n))
    && (topic === 'all' || (topic === 'new' ? p.isNew : p.groups.includes(topic)))
    && (!tag || p.tags.includes(tag))
    && (!repoFilter || p.repo === repoFilter)
    && words.every(w => p.text.includes(w)));
  const attr = {stars: p => p.g?.s, relevance: p => p.g?.s, rising: p => p.risingScore || -Infinity,
    downloads: p => p.w, recent: p => p.pushed, oldest: p => -p.pushed, published: p => p.published}[sort];
  const rank = p => p.name === q ? 0 : p.name.startsWith(q) ? 1 : p.name.includes(q) ? 2 : 3;
  const value = p => Number.isFinite(attr(p)) ? attr(p) : -Infinity;
  matches.sort((a,b) => (q && sort === 'relevance' && rank(a) - rank(b)) ||
    (attr ? value(b) - value(a) : sort === 'category' && (a.groups[0] || '~').localeCompare(b.groups[0] || '~')) ||
    (sort === 'rising' && b.growth - a.growth) ||
    a.name.localeCompare(b.name));
  let displayed = matches;
  if (groupRepos && !repoFilter) {
    const counts = new Map();
    for (const p of matches) if (p.repo) counts.set(p.repo, (counts.get(p.repo) || 0) + 1);
    const seenRepos = new Set();
    displayed = [];
    for (const p of matches) {
      if (p.repo) {
        if (seenRepos.has(p.repo)) continue;
        seenRepos.add(p.repo);
        displayed.push({ ...p, repoMore: counts.get(p.repo) - 1 });
      } else {
        displayed.push({ ...p, repoMore: 0 });
      }
    }
  } else {
    displayed = matches.map(p => ({ ...p, repoMore: 0 }));
  }
  const pages = Math.ceil(displayed.length / pageSize);
  page = Math.max(1, Math.min(page, pages));
  renderRising(!onlySaved && !q && topic === 'all' && !tag && !repoFilter && page === 1 && sort === 'stars');
  const start = (page-1) * pageSize;
  $('count').textContent = groupRepos && !repoFilter && displayed.length !== matches.length
    ? `${number(displayed.length)} repos (${number(matches.length)} pkgs)`
    : `${number(displayed.length)} ${onlySaved ? 'saved' : displayed.length === 1 ? 'package' : 'packages'}`;
  const blank = onlySaved && !saved.size;
  $('cards').innerHTML = displayed.slice(start, start + pageSize).map(card).join('') || `<div class="empty">
    <h2>${blank ? 'No saved packages yet' : 'No matching packages'}</h2>
    <p>${blank ? 'Use the bookmark on a package to keep it in this browser.' : 'Try another search or clear the selected filters.'}</p>
    <button class="pill solid" id="again">${blank ? 'Explore packages' : 'Clear filters'}</button></div>`;
  if ($('again')) $('again').onclick = () => reset(blank ? false : onlySaved);
  paginate(pages);
  updateUrl();
}
function firstPage() { page = 1; render(); }
function reset(showSaved) {
  onlySaved = showSaved;
  $('query').value = tag = repoFilter = '';
  topic = 'all';
  groupRepos = false;
  $('topics').scrollLeft = 0;
  firstPage();
}
function show(html, id) {
  $('details').innerHTML = html;
  $('details').dataset.id = id ?? '';
  $('dialog').showModal();
  $('dialog').scrollTop = 0;
}
let popular;
$('more').onclick = () => {
  if (!popular) {
    const freq = new Map();
    for (const p of records) for (const k of p.tags) freq.set(k, (freq.get(k) || 0) + 1);
    popular = [...freq].filter(([k]) => !['pi-package','pi'].includes(k)).sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }
  show(`<h2 id="dialog-title">Browse tags</h2>
    <div class="search"><input type="search" id="find-tag" aria-label="Find a tag" placeholder="Find a tag…"></div>
    <div id="tag-list"></div>`);
  const input = $('find-tag');
  input.oninput = () => {
    const term = input.value.trim().toLowerCase();
    $('tag-list').innerHTML = popular.filter(([k]) => k.includes(term)).slice(0, 60).map(([k,n]) =>
      `<button class="tag" data-tag="${esc(k)}">${esc(k)} <b>${number(n)}</b></button>`).join('') || '<p>No matching tags</p>';
  };
  input.oninput();
  input.focus();
};
function details(p) {
  const repoLabel = p.repo.startsWith('https://github.com/') ? 'GitHub' : 'Source';
  show(`<div class="detail-top">${art(p)}<span>${p.v ? 'v' + esc(p.v) : 'npm package'}${p.authorHandle ? ' · by ' + esc(p.authorHandle) : ''}${p.isNew ? ' <span class="new-badge">New</span>' : ''}</span>${saveButton(p)}</div>
    <h2 id="dialog-title">${esc(p.n).replace('/', '/<wbr>')}</h2>
    <p>${esc(p.d || 'No description provided.')}</p>
    ${keywords(p, true)}${stats(p, true)}
    ${p.g?.stale ? '<small>* GitHub was unavailable at refresh. These are the last known repository stats.</small>' : ''}
    ${!p.v ? '<small>Retained from an earlier search. Check npm for the current version.</small>' : ''}
    <div class="command"><code>${esc(command(p)).replace('/', '/<wbr>')}</code>${copyButton(p, 'Copy')}</div>
    <small>Review the package source before installing. Extensions can run code on your machine.</small>
    <div class="links"><a class="pill solid" href="https://www.npmjs.com/package/${esc(p.n)}" ${target}>View on npm ${icon('upRight')}</a>
    ${p.repo ? `<a class="pill" href="${esc(p.repo)}" ${target}>${repoLabel} ${icon('upRight')}</a>` : ''}</div>`, p.id);
}
$('about').onclick = () => show(`<h2 id="dialog-title">About Pie</h2>
  <p>Pie is an independent directory of packages for the <a href="https://pi.dev/" ${target}>Pi coding agent</a>. Search by name, keyword, description, or repository owner. Select a package to see its source and install command.</p>
  <p>On ${date(meta.updated)}, npm reported ${number(meta.reported)} results but returned ${number(meta.observed)} distinct packages before repeating. We kept ${number(meta.count - meta.observed)} earlier entries to make this partial catalogue more useful.</p>
  <p>Stars and activity refer to the whole GitHub repository. An asterisk marks older cached stats. Weekly downloads and release dates come from npm where available.</p>
  <p>Bookmarks stay in this browser. Copying a command never runs it.</p>
  <div class="links"><a class="pill" href="https://github.com/dotcommander/pie-data/tree/${meta.revision}" ${target}>View snapshot ${icon('upRight')}</a></div>`);


let timer;
function toast(message) {
  clearTimeout(timer);
  $('toast').textContent = message;
  timer = setTimeout(() => $('toast').textContent = '', 2400);
}
async function copy(p, button) {
  try {
    await navigator.clipboard.writeText(command(p));
    const original = button.innerHTML;
    button.innerHTML = icon('check') + 'Copied';
    button.classList.add('copied');
    button.disabled = true;
    if (!$('dialog').open) toast('Install command copied');
    setTimeout(() => {
      button.innerHTML = original;
      button.classList.remove('copied');
      button.disabled = false;
    }, 1600);
  } catch {
    if (!$('dialog').open) details(p);
    const code = $('details').querySelector('code');
    window.getSelection().selectAllChildren(code);
    $('details').querySelector('.command + small').textContent = 'Clipboard access is unavailable. Copy the selected command manually.';
  }
}
function toggleSaved(p) {
  if (saved.has(p.n)) saved.delete(p.n);
  else saved.add(p.n);
  const stored = write('saved', JSON.stringify([...saved]));
  refreshNav();
  document.querySelectorAll(`[data-id="${p.id}"] .save`).forEach(button => {
    const focused = document.activeElement === button;
    const parent = button.parentElement;
    button.outerHTML = saveButton(p);
    if (focused) parent.querySelector('.save').focus({preventScroll:true});
  });
  if (onlySaved) render();
  const message = saved.has(p.n) ? 'Saved in this browser' : 'Removed from saved';
  if (!stored && $('dialog').open) $('details').querySelector('small').textContent = 'Storage unavailable. Changes apply to this visit only.';
  else toast(stored ? message : 'Storage unavailable. Changes apply to this visit only.');
}
function goToResults() {
  $('results').focus({preventScroll:true});
  $('results').scrollIntoView({block:'start'});
}
document.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (button?.hasAttribute('data-tag')) {
    if ($('dialog').open) $('dialog').close();
    tag = tag === button.dataset.tag ? '' : button.dataset.tag;
    firstPage();
    goToResults();
    return;
  }
  if (button?.hasAttribute('data-repo')) {
    if ($('dialog').open) $('dialog').close();
    repoFilter = button.dataset.repo;
    if (repoFilter) groupRepos = false;
    firstPage();
    goToResults();
    return;
  }
  if (button?.dataset.topic) {
    topic = button.dataset.topic;
    tag = '';
    firstPage();
    return;
  }
  if (button?.dataset.page) {
    page = Number(button.dataset.page);
    render();
    goToResults();
    return;
  }
  const row = e.target.closest('[data-id]');
  if (!row || row.dataset.id === '' || e.target.closest('a')) return;
  const p = records[row.dataset.id];
  if (button?.classList.contains('copy')) copy(p, button);
  else if (button?.classList.contains('save')) toggleSaved(p);
  else if (row.classList.contains('row') && !window.getSelection().toString()) details(p);
});
$('dialog').querySelector('.close').onclick = () => $('dialog').close();
$('dialog').onclick = e => {
  if (e.target !== $('dialog')) return;
  const r = $('dialog').getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $('dialog').close();
};
$('query').oninput = firstPage;
$('sort').onchange = firstPage;
if ($('group-repos')) $('group-repos').onclick = () => { groupRepos = !groupRepos; firstPage(); };
$('saved').onclick = () => reset(true);
$('browse').onclick = () => reset(false);
$('reset').onclick = () => reset(onlySaved);
$('clear-query').onclick = () => { $('query').value = ''; firstPage(); $('query').focus(); };
$('slash').onclick = () => $('query').focus();
$('back').onclick = () => { window.scrollTo(0,0); $('query').focus({preventScroll:true}); };
document.addEventListener('keydown', e => {
  if ($('dialog').open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/' && e.target !== $('query')) {
    e.preventDefault();
    $('query').focus();
    $('query').select();
  }
});
function layout(mode) {
  $('cards').classList.toggle('compact', mode === 'list');
  active($('grid'), mode !== 'list');
  active($('list'), mode === 'list');
}
for (const mode of ['grid', 'list']) $(mode).onclick = () => {
  layout(mode);
  write('layout', JSON.stringify(mode));
};
function theme() {
  const dark = meta.theme === 'dark';
  $('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('theme').title = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode';
  $('theme').setAttribute('aria-label', $('theme').title);
}
$('theme').onclick = () => {
  meta.theme = meta.theme === 'dark' ? 'light' : 'dark';
  write('theme', meta.theme);
  theme();
};

async function loadCatalogue() {
  $('cards').setAttribute('aria-busy', 'true');
  $('count').textContent = 'Loading packages…';
  $('cards').innerHTML = '<div class="ghost" aria-hidden="true"></div>'.repeat(6);
  const mirrors = [
    'https://cdn.jsdelivr.net/gh/dotcommander/pie-data@' + meta.revision,
    'https://raw.githubusercontent.com/dotcommander/pie-data/' + meta.revision
  ];
  for (const base of mirrors) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const parts = await Promise.all(Array.from({length:Number(meta.parts)}, async (_, i) => {
        const res = await fetch(`${base}/catalogue-${i + 1}.json`, {signal:controller.signal, credentials:'omit'});
        if (!res.ok) throw Error('Catalogue unavailable');
        return res.json();
      }));
      const rows = parts.flat();
      if (rows.length !== Number(meta.count) || new Set(rows.map(p => p.n)).size !== rows.length) throw Error('Incomplete snapshot');
      records = rows.map(prepare);
      break;
    } catch (err) {
      controller.abort();
      console.warn('Could not load catalogue from ' + base, err);
    } finally { clearTimeout(timeout); }
  }
  $('cards').setAttribute('aria-busy','false');
  if (records) {
    $('more').disabled = false;
    render();
  }
  else {
    $('count').textContent = 'Catalogue unavailable';
    $('cards').innerHTML = `<div class="empty"><h2>Couldn’t load the packages</h2>
      <p>Check your connection and try again.</p><button class="pill solid" id="retry">Retry</button></div>`;
    $('retry').onclick = loadCatalogue;
  }
}
theme();
layout(read('layout'));
render();
loadCatalogue();
