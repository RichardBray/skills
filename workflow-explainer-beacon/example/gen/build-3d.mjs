import { writeFileSync } from 'node:fs';

const INK = '#141414', ORANGE = '#fa5d19', GREEN = '#1faa59', RED = '#e5382d', PAPER = '#efe9dd', MUTED = '#6b6556';
const css = `
.hlmode{background:transparent!important;border-color:transparent!important;box-shadow:none!important}.hlmode *{color:transparent!important}.hlmode .hi{color:#fff!important}
@font-face{font-family:S;src:url(SuisseIntl-400.woff2);font-weight:400}
@font-face{font-family:S;src:url(SuisseIntl-500.woff2);font-weight:500}
@font-face{font-family:M;src:url(GeistMono-Variable.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;font-family:S,sans-serif;color:${INK};position:relative;overflow:hidden;background:${PAPER}}
#bg{position:absolute;inset:0;background:${PAPER};background-image:radial-gradient(#cdc5b3 2.2px,transparent 2.7px);background-size:38px 38px}
#bg.dark{background:#111;background-image:none}
.abs{position:absolute}
.tabs{position:absolute;left:120px;top:166px;width:840px;height:66px;display:flex;border:4px solid ${INK};border-radius:16px;background:#fff;box-shadow:6px 6px 0 ${INK};overflow:hidden;font:600 20px M;letter-spacing:1px}
.tab{flex:1;display:flex;align-items:center;justify-content:center;border-right:3px solid ${INK}}.tab:last-child{border:none}
.tab.on{background:${ORANGE};color:#fff}.tab.done{background:${INK};color:#fff}
.card{position:absolute;background:#fff;border:4px solid ${INK};border-radius:26px;box-shadow:10px 10px 0 ${INK};overflow:hidden}
.lab{font:600 22px M;letter-spacing:1.6px;text-transform:uppercase;color:${MUTED}}
.big{font-weight:500;letter-spacing:-3px;line-height:1}
.stk{position:absolute;background:${ORANGE};color:#fff;border:4px solid ${INK};border-radius:14px;font:700 40px S;padding:12px 24px;box-shadow:7px 7px 0 ${INK};white-space:nowrap;letter-spacing:-.5px}
.num{font-weight:500;font-size:210px;color:${ORANGE};letter-spacing:-9px;line-height:1}
.chip{display:inline-block;font:600 24px M;border:3px solid ${INK};border-radius:12px;padding:10px 16px;margin:0 12px 12px 0;background:#fff;box-shadow:4px 4px 0 ${INK}}
.co{position:absolute;background:#fff;border:4px solid ${INK};border-radius:22px;box-shadow:8px 8px 0 ${INK};padding:22px 26px}
.co h3{font:500 40px S;letter-spacing:-1px}.co .sub{font:500 21px M;color:${MUTED};margin-top:10px;line-height:1.35}
`;

const TABS = ['SETUP', 'ASK', 'SUN', 'POWER', 'VERDICT'];
const tabs = (a) => `<div class=tabs>${TABS.map((t, i) => `<div class="tab ${a !== null && i < a ? 'done' : ''}">${a !== null && i < a ? t : '?'}</div>`).join('')}</div>`;
const L = (id, style, cls, inner) => `<div data-layer=${id} class="${cls}" style="${style}">${inner}</div>`;
const head = (id, n, word, top = 280) => L(id, `left:120px;top:${top}px;display:flex;align-items:flex-end;gap:30px`, 'abs', `<div class=num>${n}</div><div class=big style="font-size:100px;padding-bottom:14px;letter-spacing:-4px">${word}</div>`);
const ICON = (bg, ch, fg = '#fff') => `<div style="width:64px;height:64px;border-radius:16px;background:${bg};color:${fg};border:3px solid ${INK};font:700 34px S;display:flex;align-items:center;justify-content:center;flex:none">${ch}</div>`;
const scenes = [];

scenes.push({ tab: null, dark: true, layers: [
  { d: 0.2, html: L('a', 'left:100px;top:250px;width:880px;text-align:center', 'abs', `<div style="font:600 30px M;letter-spacing:3px;color:#fff;opacity:.9">THE SOLAR SALESMAN SAYS</div><div class=big style="font-size:84px;letter-spacing:-3.5px;color:#fff;margin-top:20px;text-shadow:0 6px 30px rgba(0,0,0,.6)">Pays for itself</div>`) },
  { d: 2.1, html: L('b', 'left:100px;top:440px;width:880px;text-align:center', 'abs', `<div class=big style="font-size:84px;letter-spacing:-3.5px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.6)">in <span style="background:${ORANGE};padding:0 16px;border-radius:14px">7 years?</span></div>`) },
  { d: 4.3, html: L('d', 'left:640px;top:1480px;transform:rotate(-4deg)', 'stk', '5 STEPS') },
] });

scenes.push({ tab: 0, layers: [
  { d: 0.1, html: head('head', 1, 'SETUP', 270) },
  { d: 0.4, html: L('c1', 'left:120px;top:470px;width:840px;height:300px;transform:rotate(-.8deg)', 'card', `<div style="padding:28px 36px"><div class=lab>Add the Firecrawl plugin</div><div style="display:flex;align-items:center;gap:26px;margin-top:30px"><div style="width:120px;height:120px;border-radius:26px;background:${ORANGE};display:flex;align-items:center;justify-content:center;flex:none"><img src=logo-orange.svg style="width:74px;filter:brightness(0) invert(1)"></div><div style="flex:1"><div class=big style="font-size:50px;letter-spacing:-1px">Firecrawl</div><div style="font:500 24px M;color:${MUTED};margin-top:8px">Firecrawl Alexandria · plugin for Claude</div></div><div style="background:${INK};color:#fff;font:600 32px S;padding:16px 30px;border-radius:14px">Add</div></div></div>`) },
] });

const prompt = (hl) => `<div style="padding:28px 36px"><div style="display:flex;align-items:center;gap:16px;${hl ? 'visibility:hidden' : ''}"><img src=claude.svg style="width:44px"><b style="font:600 30px S">Claude</b></div><div style="font:500 42px S;letter-spacing:-1.2px;line-height:1.25;margin-top:18px;width:740px">Use the <span class=hi style="${hl ? `background:${ORANGE};color:#fff;` : ''}padding:0 10px;border-radius:8px;-webkit-box-decoration-break:clone;box-decoration-break:clone">rooftop solar payback</span> skill on a 7 kW system in Phoenix.</div></div><div style="position:absolute;right:28px;bottom:24px;width:64px;height:64px;border-radius:32px;background:${INK};color:#fff;font:600 36px S;display:flex;align-items:center;justify-content:center;${hl ? 'visibility:hidden' : ''}">↑</div>`;
const sources = [['NASA', 'Sunshine, 10 years'], ['EIA', 'Power prices'], ['Wildfire risk', 'Insurance hazard'], ['Census', 'Local income']];
scenes.push({ tab: 1, layers: [
  { d: 0.1, html: head('head', 2, 'ASK', 270) },
  { d: 0.3, html: L('b', 'left:120px;top:470px;width:840px;height:330px', 'card', prompt(false)) },
  { d: 0.9, html: L('hl', 'left:120px;top:470px;width:840px;height:330px', 'card hlmode', prompt(true)) },
  ...sources.map((c, i) => ({ d: 3.0 + i * 0.25, html: L('k' + i, `left:${120 + (i % 2) * 430}px;top:${830 + Math.floor(i / 2) * 170}px;width:410px;height:148px;transform:rotate(${[-1.2, 1, 1, -1][i]}deg)`, 'co', `<h3 style="font-size:38px;letter-spacing:-.8px;white-space:nowrap">${c[0]}</h3><div class=sub style="margin-top:12px;font-size:23px">${c[1]}</div>`) })),
] });

const big = (lab, val, unit, hl, col = ORANGE) => `<div style="padding:28px 40px"><div class=lab style="${hl ? 'visibility:hidden' : ''}">${lab}</div><div style="display:flex;align-items:flex-end;gap:22px;margin-top:14px"><div class=big style="font-size:110px"><span class=hi style="${hl ? `background:${col};color:#fff;` : `color:${col};`}padding:0 14px;border-radius:14px">${val}</span></div><div style="font:500 36px S;padding-bottom:16px;${hl ? 'visibility:hidden' : ''}">${unit}</div></div></div>`;
scenes.push({ tab: 2, layers: [
  { d: 0.1, html: head('head', 3, 'SUN', 270) },
  { d: 1.18, html: L('m', 'left:120px;top:470px;width:840px;height:250px;transform:rotate(-.6deg)', 'card', big('NASA · Phoenix · 10-year average', '5.8', 'sun hours a day', false)) },
  { d: 1.3, html: L('hl', 'left:120px;top:470px;width:840px;height:250px;transform:rotate(-.6deg)', 'card hlmode', big('NASA · Phoenix · 10-year average', '5.8', 'sun hours a day', true)) },
  { d: 3.14, html: L('c', 'left:120px;top:760px;width:840px;height:190px;transform:rotate(.5deg)', 'card', `<div style="padding:0 40px;height:100%;display:flex;align-items:center;gap:22px">${ICON('#ffd34d', '☀', INK)}<div><div class=lab>7 kW system · per year</div><div class=big style="font-size:60px;letter-spacing:-2px;margin-top:6px">≈ 11,900 kWh</div></div></div>`) },
] });

scenes.push({ tab: 3, layers: [
  { d: 0.1, html: head('head', 4, 'POWER', 270) },
  { d: 1.91, html: L('m', 'left:120px;top:470px;width:840px;height:250px;transform:rotate(-.6deg)', 'card', big('EIA · Arizona homes · 24-month average', '15.3¢', 'per kWh', false)) },
  { d: 3.69, html: L('c', 'left:120px;top:760px;width:840px;height:250px;transform:rotate(.5deg)', 'card', big('You save about', '$1,820', 'a year', false, GREEN)) },
  { d: 3.8, html: L('hl', 'left:120px;top:760px;width:840px;height:250px;transform:rotate(.5deg)', 'card hlmode', big('You save about', '$1,820', 'a year', true, GREEN)) },
] });

const pay = (hl) => `<div style="padding:28px 40px"><div class=lab style="${hl ? 'visibility:hidden' : ''}">Example quote · 7 kW</div><div style="font:500 44px S;letter-spacing:-1px;margin-top:14px;${hl ? 'visibility:hidden' : ''}">$21,000 ÷ $1,820 a year</div><div class=big style="font-size:96px;margin-top:10px"><span style="${hl ? 'visibility:hidden' : ''}">= </span><span class=hi style="${hl ? `background:${RED};color:#fff;` : `color:${RED};`}padding:0 14px;border-radius:14px">11.5 years</span></div><div style="font:500 22px M;color:${MUTED};margin-top:10px;${hl ? 'visibility:hidden' : ''}">RANGE 10.7 TO 12.1 · BEST CASE</div></div>`;
scenes.push({ tab: 4, layers: [
  { d: 0.1, html: head('head', 5, 'VERDICT', 270) },
  { d: 0.15, html: L('k', 'left:120px;top:470px;width:840px;height:360px;transform:rotate(-.6deg)', 'card', pay(false)) },
  { d: 2.5, html: L('hl', 'left:120px;top:470px;width:840px;height:360px;transform:rotate(-.6deg)', 'card hlmode', pay(true)) },
  { d: 3.6, html: L('s', 'left:330px;top:880px;transform:rotate(-3deg)', 'stk', 'NOT 7 YEARS') },
  { d: 4.64, html: L('n', 'left:440px;top:1400px', 'abs', `<div style="font:600 20px M;letter-spacing:1px;color:${MUTED};border:3px solid ${MUTED};border-radius:999px;padding:8px 18px">EXAMPLE QUOTE · NOT FINANCIAL ADVICE</div>`) },
] });
const DY = [0, 120, 40, 120, 100, 120];
scenes.forEach((s) => { if (s.tab !== null) s.layers.unshift({ d: 0.1, fixed: true, html: L('tab', `left:${125 + s.tab * 166.4}px;top:170px;width:164px;height:58px;background:${ORANGE};color:#fff;border-radius:${s.tab === 0 ? '12px 4px 4px 12px' : s.tab === 4 ? '4px 12px 12px 4px' : '4px'};display:flex;align-items:center;justify-content:center;font:600 20px M;letter-spacing:1px`, 'abs', TABS[s.tab]) }); });
scenes.forEach((s, i) => s.layers.forEach((l) => { if (l.fixed) return; l.html = l.html.replace(/top:(\d+)px/, (m, v) => `top:${+v + DY[i]}px`); }));
const pageHtml = (s) => `<!doctype html><meta charset=utf-8><style>${css}</style><body><div id=bg class="${s.dark ? 'dark' : ''}">${s.tab === null ? '' : tabs(s.tab)}</div>${s.layers.map((l) => l.html).join('')}`;
scenes.forEach((s, i) => writeFileSync(`s${i}.html`, pageHtml(s)));
writeFileSync('scenes.json', JSON.stringify(scenes.map((s, i) => ({ i, layers: s.layers.map((l) => ({ id: /data-layer=(\w+)/.exec(l.html)[1], d: l.d })) }))));
console.log('scenes', scenes.length);
