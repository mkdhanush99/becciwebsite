// Finder behaviour (search, filters, sort, live status) for the opportunity listing pages. Part of the one site
// script loaded by SiteSearch.astro; it does nothing on pages without [data-finder].
import { computeStatus, STATUS_LABEL, deadlineText, todayISO, dueBucket } from '../lib/status';

const root = document.querySelector<HTMLElement>('[data-finder]');
if (root) {
  const FILTER_KEYS = ['status', 'aud', 'geo', 'level', 'scope', 'edu', 'fund', 'stage'];
  const q = root.querySelector<HTMLInputElement>('[data-q]')!;
  const sort = root.querySelector<HTMLSelectElement>('[data-sort]')!;
  const list = root.querySelector<HTMLOListElement>('[data-results]');
  const items = Array.from(root.querySelectorAll<HTMLLIElement>('[data-item]'));
  const boxes = Array.from(root.querySelectorAll<HTMLInputElement>('[data-filter-groups] input[type=checkbox]'));
  const countEl = root.querySelector<HTMLElement>('[data-result-count]')!;
  const applyCount = root.querySelector<HTMLElement>('[data-apply-count]')!;
  const chips = root.querySelector<HTMLUListElement>('[data-chips]')!;
  const active = root.querySelector<HTMLElement>('[data-active]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  const badge = root.querySelector<HTMLElement>('[data-filter-count]')!;
  const sheet = root.querySelector<HTMLDialogElement>('[data-filter-sheet]')!;
  const mobile = window.matchMedia('(max-width: 900px)');
  const today = todayISO();

  // Re-evaluate statuses in the browser so a cached page never shows a stale "Open".
  items.forEach((li) => {
    const d = li.dataset;
    const rec = { closingDate: d.closing || undefined, openingDate: d.opening || undefined, amendedDate: d.amended || undefined, rolling: !!d.rolling, awaitingNotice: !!d.awaiting };
    const st = computeStatus(rec, today);
    if (st !== d.status) {
      li.dataset.status = st;
      const pill = li.querySelector<HTMLElement>('[data-status-pill]')!;
      pill.className = `status status--${st}`;
      pill.textContent = STATUS_LABEL[st];
      const box = boxes.find((b) => b.name === 'status' && b.value === st);
      if (box) box.dataset.label = STATUS_LABEL[st];
    }
    li.querySelector('[data-deadline]')!.textContent = deadlineText(rec, today);
    li.dataset.due = dueBucket(rec, today);
  });

  const selected = () => {
    const s: Record<string, string[]> = {};
    boxes.forEach((b) => { if (b.checked) (s[b.name] ??= []).push(b.value); });
    return s;
  };
  const matches = (li: HTMLLIElement, s: Record<string, string[]>, term: string, skip?: string) => {
    if (term && !term.split(/\s+/).every((t) => li.dataset.text!.includes(t))) return false;
    return Object.entries(s).every(([k, vals]) => {
      if (k === skip) return true;
      const have = (li.dataset[k] ?? '').split('|');
      return vals.some((v) => have.includes(v)); // OR within a group, AND across groups
    });
  };
  const order = ['closing-soon', 'open', 'rolling', 'upcoming', 'amended', 'unconfirmed', 'awaiting-notice', 'closed'];
  const sorters: Record<string, (a: HTMLLIElement, b: HTMLLIElement) => number> = {
    closing: (a, b) => {
      const sa = order.indexOf(a.dataset.status!), sb = order.indexOf(b.dataset.status!);
      const closedA = a.dataset.status === 'closed', closedB = b.dataset.status === 'closed';
      if (closedA !== closedB) return closedA ? 1 : -1;
      const ca = a.dataset.closing || '9999', cb = b.dataset.closing || '9999';
      return ca.localeCompare(cb) || sa - sb || a.dataset.title!.localeCompare(b.dataset.title!);
    },
    latest: (a, b) => b.dataset.verified!.localeCompare(a.dataset.verified!) || a.dataset.title!.localeCompare(b.dataset.title!),
    az: (a, b) => a.dataset.title!.localeCompare(b.dataset.title!),
  };

  const writeURL = (s: Record<string, string[]>) => {
    const p = new URLSearchParams();
    if (q.value.trim()) p.set('q', q.value.trim());
    Object.entries(s).forEach(([k, v]) => p.set(k, v.join(',')));
    if (sort.value !== 'closing') p.set('sort', sort.value);
    const url = `${location.pathname}${p.toString() ? '?' + p : ''}`;
    history.replaceState(history.state, '', url);
  };

  const render = (opts: { pushURL?: boolean } = {}) => {
    const s = selected();
    const term = q.value.trim().toLowerCase();
    let n = 0;
    items.forEach((li) => { const ok = matches(li, s, term); li.hidden = !ok; if (ok) n++; });
    if (list) items.slice().sort(sorters[sort.value]).forEach((li) => list.appendChild(li));
    // counts per option, given the other active groups
    boxes.forEach((b) => {
      const c = items.filter((li) => matches(li, s, term, b.name) && (li.dataset[b.name] ?? '').split('|').includes(b.value)).length;
      const el = root.querySelector(`[data-count-for="${b.name}:${CSS.escape(b.value)}"]`);
      if (el) el.textContent = String(c);
      b.closest('.check')!.toggleAttribute('data-zero', c === 0 && !b.checked);
    });
    const noun = n === 1 ? 'record' : 'records';
    countEl.textContent = items.length ? `${n} ${noun}${n !== items.length ? ` of ${items.length}` : ''}` : '0 records';
    applyCount.textContent = String(n);
    empty.hidden = !(items.length && n === 0);
    // active chips
    chips.innerHTML = '';
    const all = boxes.filter((b) => b.checked);
    if (term) all.unshift(Object.assign(document.createElement('input'), { name: 'q', value: q.value.trim() }));
    all.forEach((b) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'chip';
      const text = b.name === 'q' ? `“${b.value}”` : b.dataset.label ?? b.value;
      btn.setAttribute('aria-label', `Remove filter: ${text}`);
      btn.innerHTML = `<span></span><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      btn.querySelector('span')!.textContent = text;
      btn.addEventListener('click', () => {
        if (b.name === 'q') q.value = ''; else b.checked = false;
        render(); (chips.querySelector('.chip') as HTMLElement | null ?? q).focus();
      });
      li.appendChild(btn); chips.appendChild(li);
    });
    active.hidden = all.length === 0;
    root.querySelector('[data-active-label]')!.textContent = `${all.length} active ${all.length === 1 ? 'filter' : 'filters'}`;
    const fc = boxes.filter((b) => b.checked).length;
    badge.hidden = fc === 0; badge.textContent = String(fc);
    if (opts.pushURL !== false) writeURL(s);
  };

  // Restore state from URL
  const params = new URLSearchParams(location.search);
  q.value = params.get('q') ?? '';
  if (params.get('sort') && sorters[params.get('sort')!]) sort.value = params.get('sort')!;
  FILTER_KEYS.forEach((k) => (params.get(k) ?? '').split(',').filter(Boolean).forEach((v) => {
    const b = boxes.find((x) => x.name === k && x.value === v); if (b) b.checked = true;
  }));
  render({ pushURL: false });

  let t: number | undefined;
  q.addEventListener('input', () => { clearTimeout(t); t = window.setTimeout(() => render(), 120); });
  sort.addEventListener('change', () => render());
  boxes.forEach((b) => b.addEventListener('change', () => render()));
  root.querySelectorAll('[data-clear]').forEach((btn) => btn.addEventListener('click', () => { boxes.forEach((b) => (b.checked = false)); q.value = ''; render(); }));

  // Mobile filter sheet
  root.querySelector('[data-filter-open]')!.addEventListener('click', () => sheet.showModal());
  const closeSheet = () => sheet.close();
  root.querySelector('[data-filter-close]')!.addEventListener('click', closeSheet);
  root.querySelector('[data-filter-apply]')!.addEventListener('click', closeSheet);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
  mobile.addEventListener('change', () => { if (!mobile.matches && sheet.open) sheet.close(); });

  // Remember scroll position for the return trip from a detail page
  const key = 'finder-scroll:' + location.pathname;
  root.querySelectorAll<HTMLAnchorElement>('[data-result-link]').forEach((a) => a.addEventListener('click', () => {
    sessionStorage.setItem(key, JSON.stringify({ y: window.scrollY, url: location.pathname + location.search }));
    sessionStorage.setItem('finder-return', location.pathname + location.search);
  }));
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? 'null');
    if (saved && saved.url === location.pathname + location.search) {
      requestAnimationFrame(() => window.scrollTo(0, saved.y));
      sessionStorage.removeItem(key);
    }
  } catch { /* ignore */ }
}
