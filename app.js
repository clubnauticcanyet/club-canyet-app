
const LAT = 41.7596;
const LON = 2.98205;

const $ = id => document.getElementById(id);
const dirs = ['Tramuntana','Gregal','Llevant','Xaloc','Migjorn','Garbí','Ponent','Mestral'];

function compass(deg) {
  if (!Number.isFinite(deg)) return '—';
  return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}

function val(x, d = 0) {
  return Number.isFinite(x) ? x.toFixed(d) : '—';
}

function set(id, value) {
  const el = $(id);
  if (el) el.textContent = value;
}

function isoLocal(s) {
  return new Date(s).toLocaleTimeString('ca-ES', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

let weather, marine, loadedAt;

async function load() {
  set('statusText', 'ACTUALITZANT');

  try {
    const wurl = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&forecast_days=2&timezone=Europe%2FMadrid&wind_speed_unit=kmh`;

    const murl = `https://marine-api.open-meteo.com/v1/marine?latitude=${LAT}&longitude=${LON}&current=wave_height,wave_direction,wave_period&hourly=wave_height,wave_direction,wave_period&forecast_days=2&timezone=Europe%2FMadrid`;

    const [wr, mr] = await Promise.all([fetch(wurl), fetch(murl)]);
    if (!wr.ok || !mr.ok) throw new Error('Error de dades');

    [weather, marine] = await Promise.all([wr.json(), mr.json()]);
    if (!weather.current || !marine.current) throw new Error('Dades incompletes');

    loadedAt = new Date();
    render();

    set('statusText', 'DADES DISPONIBLES');
    set('updated', 'Actualitzat ' + loadedAt.toLocaleTimeString('ca-ES', {
      hour: '2-digit',
      minute: '2-digit'
    }));
  } catch (e) {
    set('statusText', 'SENSE CONNEXIÓ');
    set('decisionTitle', 'Dades no disponibles');
    set('decisionText', 'No es pot valorar la sortida sense dades completes de vent i mar.');
    set('decisionLabel', 'CONSULTA NO DISPONIBLE');
  }
}

function render() {
  const wc = weather.current;
  const mc = marine.current;

  set('wind', val(wc.wind_speed_10m));
  set('direction', compass(wc.wind_direction_10m));
  set('degrees', Math.round(wc.wind_direction_10m) + '°');
  set('gust', val(wc.wind_gusts_10m));
  set('wave', val(mc.wave_height, 2));
  set('waveDir', compass(mc.wave_direction));
  set('waveDegrees', Math.round(mc.wave_direction) + '°');
  set('period', val(mc.wave_period, 1));

  const wind = wc.wind_speed_10m;
  const gust = wc.wind_gusts_10m;
  const wave = mc.wave_height;
  const period = mc.wave_period;

  let label, title, desc, color;

  if (wind >= 25 || gust >= 35 || wave >= 1.2) {
    label = 'NO ES RECOMANA SORTIR';
    title = 'Condicions exigents';
    desc = 'El vent, les ràfegues o l’onatge presenten valors elevats.';
    color = 'var(--red)';
  } else if (wind >= 15 || gust >= 22 || wave >= 0.7 || (wave >= 0.5 && period >= 8)) {
    label = 'SORTIDA AMB PRECAUCIÓ';
    title = 'Cal valorar bé la situació';
    desc = 'Revisa la previsió completa, el retorn i els avisos oficials.';
    color = 'var(--amber)';
  } else {
    label = 'SORTIDA FAVORABLE';
    title = 'Valors de previsió moderats';
    desc = 'Els valors consultats són moderats, però no garanteixen condicions segures.';
    color = 'var(--green)';
  }

  set('decisionLabel', label);
  set('decisionTitle', title);
  set('decisionText', desc);

  if ($('decision')) $('decision').style.borderTopColor = color;

  const times = weather.hourly.time;
  const wh = weather.hourly.wind_speed_10m;
  const wg = weather.hourly.wind_gusts_10m;
  const mh = marine.hourly.wave_height;
  const mp = marine.hourly.wave_period;
  const now = Date.now();
  const rows = [];

  for (let i = 0; i < times.length && rows.length < 12; i++) {
    if (new Date(times[i]).getTime() >= now) {
      rows.push(`<tr>
        <td>${isoLocal(times[i])}</td>
        <td>${val(wh[i])} km/h</td>
        <td>${val(wg[i])} km/h</td>
        <td>${val(mh[i], 2)} m</td>
        <td>${val(mp[i], 1)} s</td>
      </tr>`);
    }
  }

  if ($('hourly')) $('hourly').innerHTML = rows.join('');
  returnSummary();
}

function returnSummary() {
  if (!weather || !marine) return;

  const h = Number($('returnHour').value);
  const target = new Date(Date.now() + h * 3600000);
  const times = weather.hourly.time;

  let idx = times.findIndex(t => new Date(t) >= target);
  if (idx < 0) idx = times.length - 1;

  const wind = weather.hourly.wind_speed_10m[idx];
  const gust = weather.hourly.wind_gusts_10m[idx];
  const wave = marine.hourly.wave_height[idx];

  $('returnSummary').textContent =
    `A les ${isoLocal(times[idx])}: vent ${val(wind)} km/h, ràfegues ${val(gust)} km/h i onatge ${val(wave, 2)} m.`;
}

if ($('returnHour')) $('returnHour').addEventListener('change', returnSummary);
if ($('refresh')) $('refresh').addEventListener('click', load);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

load();
setInterval(load, 15 * 60 * 1000);
