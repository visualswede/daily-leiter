/* Daily Leiter: chooses one entry a day and fills in the page. Weather data: Open-Meteo.com (CC BY 4.0). */
const KEY = 'daily-leiter';
const FEED = 'https://api.open-meteo.com/v1/forecast?latitude=45.2333&longitude=-93.2913&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph';
const MATCH = 3;            // odds for an entry that suits the weather; every other entry gets 1
const COLD = 10;            // °F and below also counts as "cold"
const HEAT = 85;            // °F and above also counts as "heat"
const WIND = 20;            // mph and above also counts as "wind"
const WAIT = 3000;          // ms to wait for the weather
const STALE = 15 * 60000;   // ms before the weather line is refreshed

/* The Leiter day runs 6 AM to 6 AM, Central wall-clock time. */
function dayKey(now) {
  const p = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric' }).formatToParts(now)) p[type] = +value;
  return new Date(Date.UTC(p.year, p.month - 1, p.day - (p.hour < 6 ? 1 : 0))).toISOString().slice(0, 10);
}

/* WMO weather code to the words on the line and the kinds an entry can match.
   An entry marked "any" suits no weather in particular, so it always keeps even odds. */
function readWeather(temp, code, wind) {
  const [words, kind] =
    code <= 1 ? ['and clear', 'sun'] :
    code === 2 ? ['and partly cloudy', 'sun'] :
    code === 3 ? ['and overcast', 'overcast'] :
    code <= 48 ? ['and foggy', 'fog'] :
    [56, 57, 66, 67].includes(code) ? ['with freezing rain', 'rain'] :
    code <= 55 ? ['and drizzling', 'rain'] :
    code <= 65 || (code >= 80 && code <= 82) ? ['and raining', 'rain'] :
    code <= 86 ? ['and snowing', 'snow'] :
    ['and storming', 'rain'];
  const kinds = [kind];
  if (temp <= COLD) kinds.push('cold');
  if (temp >= HEAT) kinds.push('heat');
  if (wind >= WIND) kinds.push('wind');
  return { line: `${Math.round(temp)}° ${words} in Andover`, kinds };
}

/* Today's state. A pick already made for today is returned untouched. */
function pick(entries, state, day, kinds, rand) {
  if (state.day === day && entries.some(e => e.id === state.id)) return state;
  let seen = state.seen || [];
  let pool = entries.filter(e => !seen.includes(e.id));
  if (!pool.length) {
    seen = [];
    pool = entries.filter(e => e.id !== state.id);
    if (!pool.length) pool = entries;
  }
  const odds = pool.map(e => (e.weather || []).some(k => kinds.includes(k)) ? MATCH : 1);
  let n = rand() * odds.reduce((a, b) => a + b, 0);
  let i = 0;
  while (i < pool.length - 1 && (n -= odds[i]) >= 0) i++;
  return { day, id: pool[i].id, seen: [...seen, pool[i].id] };
}

function start() {
  const $ = id => document.getElementById(id);
  const preview = new URLSearchParams(location.search).get('preview');
  let entries = [], memory = {}, shown = '', askedAt = 0, timer = 0, busy = false;

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return memory } };
  const save = s => { memory = s; try { localStorage.setItem(KEY, JSON.stringify(s)) } catch {} };

  const weather = async () => {
    askedAt = Date.now();
    let w = null;
    try {
      const r = await fetch(FEED, { signal: AbortSignal.timeout(WAIT) });
      const c = r.ok && (await r.json()).current;
      if (c && Number.isFinite(c.temperature_2m) && Number.isFinite(c.weather_code)) w = readWeather(c.temperature_2m, c.weather_code, c.wind_speed_10m);
    } catch {}
    $('wx').textContent = w ? w.line : '';
    $('wx').hidden = !w;
    return w;
  };

  const show = e => {
    if (shown === e.id) return;
    shown = e.id;
    $('n').textContent = e.note;
    $('t').textContent = `${e.artist && e.artist !== 'Saul Leiter' ? `${e.artist}: ` : ''}${e.title}, ${e.year}`;
    $('w').textContent = e.why;
    $('l').textContent = e.link.label;
    $('l').href = e.link.url;
    $('bg').textContent = e.settings;
    $('tr').textContent = e.gear;
    $('c').hidden = false;
    Glass.show(Glass.has(e.scene) ? e.scene : 'gray');
  };

  /* Runs on load, on return to the page and once a minute while it is visible. */
  const today = async () => {
    if (busy || !entries.length) return;
    busy = true;
    try {
      const fixed = entries.find(e => e.id === preview);
      const locked = () => { const s = read(); return s.day === dayKey(new Date()) && entries.find(e => e.id === s.id) };
      const ready = fixed || locked();
      if (ready) show(ready);
      const w = !ready || Date.now() - askedAt > STALE ? await weather() : null;
      if (!ready) {
        // read again: another tab may have made the pick while the weather loaded
        const s = pick(entries, read(), dayKey(new Date()), w ? w.kinds : [], Math.random);
        save(s);
        show(entries.find(e => e.id === s.id));
      }
    } finally { busy = false }
  };

  const wake = () => {
    clearInterval(timer);
    if (document.hidden) return;
    timer = setInterval(today, 60000);
    today();
  };

  fetch('entries.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(r.status); return r.json() }).then(list => {
    entries = list;
    for (const e of entries) {
      const n = e.note.trim().split(/\s+/).length;
      if (n > 25) console.warn(`${e.id}: the note is ${n} words. The limit is 25.`);
      if (!Glass.has(e.scene)) console.warn(`${e.id}: there is no "${e.scene}" scene, so it uses gray.`);
    }
    if (preview && !entries.some(e => e.id === preview)) console.warn(`No entry called "${preview}". Showing today's.`);
    document.addEventListener('visibilitychange', wake);
    wake();
  }).catch(err => {
    console.error(err);
    $('n').textContent = "Couldn't load today's entry. Reload to try again.";
    $('c').hidden = false;
    for (const x of $('c').children) x.hidden = x.id !== 'n';
  });
}

if (typeof document !== 'undefined') start();
