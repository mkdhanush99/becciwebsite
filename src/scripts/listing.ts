// Opportunity detail page: live status and the way back to the visitor's results. Part of the one site script
// loaded by SiteSearch.astro; it does nothing on other pages.
import { computeStatus, STATUS_LABEL, deadlineText } from '../lib/status';
const el = document.querySelector<HTMLElement>('[data-detail]');
if (el) {
  const d = el.dataset;
  const rec = { closingDate: d.closing || undefined, openingDate: d.opening || undefined, amendedDate: d.amended || undefined, rolling: !!d.rolling, awaitingNotice: !!d.awaiting };
  const st = computeStatus(rec);
  const pill = el.querySelector<HTMLElement>('[data-status-pill]')!;
  pill.className = `status status--${st}`; pill.textContent = STATUS_LABEL[st];
  el.querySelector('[data-deadline]')!.textContent = deadlineText(rec);
}
// Return to the exact results the visitor came from (query, filters, scroll).
const back = document.querySelector<HTMLAnchorElement>('[data-back]');
const ret = sessionStorage.getItem('finder-return');
if (back && ret) {
  back.href = ret;
  back.textContent = '← Back to results';
  back.addEventListener('click', (e) => {
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && ref.origin === location.origin && ref.pathname + ref.search === ret) { e.preventDefault(); history.back(); }
  });
}
