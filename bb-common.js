// Helpers shared by overlay and controller.
export const DEFAULTS = {
  homeName: 'HOME', awayName: 'AWAY', homeColor: '#1a6fc4', awayColor: '#c41a1a',
  homeLogo: '', awayLogo: '', homeLogoZoom: 1, awayLogoZoom: 1,
  homeLogoX: 0, awayLogoX: 0, homeLogoY: 0, awayLogoY: 0, homeLogoFlip: false, awayLogoFlip: false,
  homeNameX: 0, awayNameX: 0, homeNameY: 0, awayNameY: 0, nameSize: 34,
  homeScore: 0, awayScore: 0, homeFouls: 0, awayFouls: 0, bonusAt: 5,
  homeTO: 5, awayTO: 5, maxTO: 5, period: '1ST', periodLen: 480,
  clockMs: 480000, clockRunning: false, clockStartAt: 0, poss: '', sponsor: '', presentedBy: true, barCenterNames: false, barSponsorTop: false, layout: 'corner', visible: true,
  ticker1: 'Welcome to BGSN Sports Network | Follow us for live coverage every game day',
  ticker2: 'Welcome to BGSN Sports Network | Follow us for live coverage every game day',
  ticker1On: true, ticker2On: true, tickerSpeed1: 35, tickerSpeed2: 33,
  tickerShift1: 0, tickerShift2: 0, tickerSize1: 38, tickerSize2: 38,
  bugScale: 1, bugX: 0, bugY: 0, clockMode: 'manual'
};

// Team name nudge for the layout on screen. Bar has its own per-team values (barHomeNameX, ...);
// until one is set, Bar uses the Corner value (X is 0 when Center names is ON).
export function nameKey(d, t, axis) {
  return d.layout === 'bar' ? 'bar' + t[0].toUpperCase() + t.slice(1) + 'Name' + axis : t + 'Name' + axis;
}
export function nameOffset(d, t, axis) {
  const v = d[nameKey(d, t, axis)];
  if (v !== undefined && v !== null && v !== '') return Number(v) || 0;
  return axis === 'X' && d.barCenterNames === true ? 0 : Number(d[t + 'Name' + axis]) || 0;
}

// Logo position and zoom work the same way: Bar has barHomeLogoX, barHomeLogoZoom, ... and uses the Corner value until one is set.
export function logoKey(d, t, axis) {
  return d.layout === 'bar' ? 'bar' + t[0].toUpperCase() + t.slice(1) + 'Logo' + axis : t + 'Logo' + axis;
}
export function logoOffset(d, t, axis) {
  const v = d[logoKey(d, t, axis)];
  if (v !== undefined && v !== null && v !== '') return Number(v) || 0;
  return Number(d[t + 'Logo' + axis]) || 0;
}
export function logoZoom(d, t) {
  const v = d[logoKey(d, t, 'Zoom')];
  if (v !== undefined && v !== null && v !== '') return Number(v) || 1;
  return Number(d[t + 'LogoZoom']) || 1;
}

export function withDefaults(d) { return Object.assign({}, DEFAULTS, d || {}); }

export function clockRemaining(d, now = Date.now()) {
  const ms = Number(d.clockMs) || 0;
  if (!d.clockRunning) return Math.max(0, ms);
  return Math.max(0, ms - (now - (Number(d.clockStartAt) || now)));
}

// 1:00 and up -> M:SS ; under a minute -> SS.t (tenths), like an arena clock
export function formatClock(ms) {
  if (ms >= 60000) {
    const s = Math.ceil(ms / 1000);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  const t = Math.ceil(ms / 100);
  return Math.floor(t / 10) + '.' + (t % 10);
}

// "#3 TROJANS" or "TROJANS #3" -> gold "3" (no #), rest white. Built with DOM nodes (no innerHTML).
// Spaces before/after the name are kept around it (the overlay shows them with white-space: pre).
export function setRankText(el, txt) {
  txt = String(txt || '');
  const [, lead, core, trail] = txt.match(/^(\s*)([\s\S]*?)(\s*)$/);
  el.textContent = '';
  const addText = t => { if (t) el.appendChild(document.createTextNode(t)); };
  const addRank = n => { const s = document.createElement('span'); s.className = 'rank'; s.textContent = n; el.appendChild(s); };
  addText(lead);
  let m = core.match(/^#(\d+)\s+(.*)$/);
  if (m) { addRank(m[1]); addText('\u00a0' + m[2]); }
  else if ((m = core.match(/^(.*\S)\s+#(\d+)$/))) { addText(m[1] + '\u00a0'); addRank(m[2]); }
  else addText(core || (lead || trail ? '' : '\u00a0'));
  addText(trail);
}
