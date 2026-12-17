import './local-events.js';
import { address } from './content.js';
import { translate } from './i18n.js';

const esc = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

const eventSketches = {
  market: `<circle cx="99" cy="27" r="20" fill="#faebc9" stroke="none"/>
    <path d="M5 67h132M20 71h42m14 0h42M13 65V36h46v29M10 36l8-15h36l8 15z" fill="#faf6ee"/>
    <path d="M10 36v3q4 7 9 0 4 7 9 0 4 7 8 0 4 7 8 0 4 7 9 0 4 7 9 0v-3zM13 54h46v4H13z" fill="#f3dda5"/>
    <path d="M19 36l5-15m4 15 2-15m6 15V21m8 15-2-15m11 15-5-15M20 44v9m32-9v9m-27 11v-6m11 6v-6m11 6v-6M29 54v-6h7v6m4 0v-8h5v8M9 8q27 14 59 1"/>
    <path d="M17 12v5m10-2v4m10-3v3m10-4v4m10-6v4M89 66v-8h6v8"/>
    <path d="M92 15 77 34h8L70 47h9L63 60h58l-16-13h9L99 34h8z" fill="#faf6ee"/>
    <path d="M92 4l2 5 6 .5-5 4 1 6-4-3-5 3 1-6-5-4 7-.5z" fill="#f3dda5"/>
    <path d="M81 29q7 4 20 0M76 42q17 7 32 0M72 53q24 8 41-1M123 17v10m-5-5h10m-2 14v6m-3-3h6"/>
    <g fill="#b28c5a" stroke="none"><circle cx="91" cy="31" r="2.4"/><circle cx="82" cy="44" r="2.4"/><circle cx="100" cy="45" r="2.4"/><circle cx="93" cy="56" r="2.4"/></g>`,
  gate: `<circle cx="103" cy="23" r="19" stroke="none" fill="#f3dda5"/>
    <path d="M30 43h82l5 23H25z" fill="#faf6ee"/><path d="M26 62h9m16 0h9m22 0h9m16 0h9M36 66v-6a7 7 0 0 1 14 0v6m12 0V56a9 9 0 0 1 18 0v10m12 0v-6a7 7 0 0 1 14 0v6" fill="white"/>
    <path d="M39 34V19h64v15M31 42v-9h80v9" fill="#faf6ee"/>
    <path d="M47 9h48q6 9 19 7-5 7-18 6H46q-13 1-18-6 13 2 19-7ZM38 26h66q9 7 20 4-6 7-20 7H38q-14 0-20-7 11 3 20-4Z" fill="#faebc9"/>
    <path d="M42 7h58M28 43h86M9 66h124M38 71h66M50 22v4m12-4v4m18-4v4m12-4v4M41 37v6m12-6v6m9-6v6m18-6v6m9-6v6m12-6v6M66 37h10v6H66zM46 32h50M54 16h34M14 20V9M9 14.5h10m111 28v11m-5-5.5h10M7 45l10 13m1-15 3 10m103 7 9-5" stroke-width="1.25"/>`,
  lantern: `<path d="M7 9 Q72 32 135 8 M33 17V26 M71 20V33 M109 16V24"/>
    <g fill="#f3dda5"><ellipse cx="33" cy="38" rx="12" ry="11"/><ellipse cx="71" cy="46" rx="14" ry="12"/><ellipse cx="109" cy="36" rx="11" ry="10"/></g>
    <path d="M29 27 Q33 24 37 27 M29 49H37 M33 49V55 M33 27 Q23 38 33 49 Q43 38 33 27 M65 34H77 M65 58H77 M71 58V64 M71 34 Q58 46 71 58 Q84 46 71 34 M105 25H113 M105 46H113 M109 46V52 M109 26 Q100 36 109 46 Q118 36 109 26 M8 62Q26 58 54 64 M21 68H41 M51 71H94 M86 63Q104 58 134 61 M106 67H123"/>`,
  ddp: `<circle cx="98" cy="26" r="17" fill="#f3dda5" stroke="none"/>
    <path d="M6 58 Q32 54 47 39 Q63 22 95 30 C116 35 128 46 133 55 Q111 68 66 61 Q35 55 6 58Z" fill="#faf6ee"/>
    <path d="M10 58 C52 54 70 13 116 40 M18 58 C58 56 88 26 126 48 M38 59 Q77 51 132 55 M49 57 Q81 42 125 48 M32 55 Q40 56 45 59 M46 48 Q62 48 67 61 M58 39 Q86 42 91 63 M77 33 Q106 37 114 60 M62 62 L69 68 H114 L121 60 M12 68 H132 M72 63 V68 M81 63 V68 M90 63 V68 M99 63 V68 M108 63 V68" stroke-width="1"/>
    <path d="M31 17 Q31 26 24 26 Q31 26 31 35 Q31 26 38 26 Q31 26 31 17Z M52 10V19 M48 14.5H56"/>`
};

export function renderLocalEvents(language, icon, selectedId) {
  const section = document.getElementById('localEvents');
  if (!section) return;
  const lang = ({'zh-Hans':'zh','zh-Hant':'zh-TW'})[language] || language;
  const phrase = (...values) => translate(values, language);
  const t = values => values[lang] || values.ko;
  const cards = window.extayEvents.schedule();
  const version = lang + cards.map(e => e.id + e.date + '/' + e.offset + '/' + e.sessions[0].open).join(',');
  if (version === section.dataset.version) return;
  section.dataset.version = version;
  section.hidden = !cards.length;
  const deck = section.querySelector('.events-deck');
  const previous = selectedId || deck.querySelector('[aria-current="true"]')?.dataset.event;
  if (!cards.length) {
    deck.replaceChildren();
    return;
  }

  section.querySelector('h2').textContent = phrase('지금 서울에서','What’s on in Seoul','ソウルのイベント','首尔热门活动','首爾熱門活動');
  const nav = section.querySelector('.events-nav');
  nav.hidden = cards.length < 2;
  const [prev, next] = nav.querySelectorAll('button');
  prev.setAttribute('aria-label',phrase('이전 행사','Previous event','前のイベント','上一个活动','上一個活動'));
  next.setAttribute('aria-label',phrase('다음 행사','Next event','次のイベント','下一个活动','下一個活動'));
  const directions = phrase('숙소에서 길찾기','Directions from ABODE','宿からのルート','从住宿出发','從住宿出發');
  const details = phrase('공식 안내','Event details','公式案内','官方详情','官方詳情');
  const free = phrase('무료','Free','無料','免费','免費');
  const localDate = (date, year) => new Intl.DateTimeFormat(
    {ko:'ko-KR',en:'en-GB',ja:'ja-JP',zh:'zh-CN','zh-TW':'zh-TW'}[lang],
    {timeZone:'UTC',year:year?'numeric':undefined,month:lang==='en'?'short':'numeric',day:'numeric'}
  ).format(new Date(date+'T00:00Z'));

  deck.innerHTML = cards.map(event => {
    const {id, title, category, venue, note, date, offset, sessions, start, end, url} = event;
    const when = offset === 0 ? phrase('오늘','Today','本日','今天','今天')
      : offset === 1 ? phrase('내일','Tomorrow','明日','明天','明天')
      : phrase('진행 중','Now open','開催中','进行中','進行中');
    const nextDay = phrase('다음 날','next day','翌日','次日','翌日');
    const times = sessions.map(({open,close,closeDate,note:show},index) => {
      const closing = '<time datetime="' + closeDate + 'T' + close + '+09:00">' + close + '</time>';
      if (offset < 0) {
        const until = phrase('{time}까지','until {time}','{time}まで','至 {time}','至 {time}');
        return when + ' · ' + until.replace('{time}',closing);
      }
      const label = index ? esc(t(show)) : when;
      const overnight = closeDate !== date ? nextDay + ' ' : '';
      return label + ' <time datetime="' + date + 'T' + open + '+09:00">' + open + '</time>–' + overnight + closing;
    }).join('<br>');
    const route = new URL('https://www.google.com/maps/dir/');
    route.search = new URLSearchParams({api:'1', origin:address, destination:event.destination, travelmode:'transit'});
    const name = esc(t(title));
    const yearsDiffer = start.slice(0,4) !== end.slice(0,4);
    return `<article class="event-card" data-event="${id}" aria-labelledby="event-${id}">
      <header>
        <svg class="event-art" viewBox="0 0 142 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${eventSketches[id] || ''}</svg>
        <p class="event-type"><span>${event.fee ? esc(t(event.fee)) : free}</span> ${esc(t(category))}</p>
        <h3 id="event-${id}">${name}</h3>
      </header>
      <p class="event-venue">${esc(t(venue))} · ${esc(t(note))}</p>
      <div class="event-hours">
        <p>${icon('calendar')}<span><time datetime="${start}">${localDate(start,yearsDiffer || lang!=='en')}</time> – <time datetime="${end}">${localDate(end,yearsDiffer || lang==='en')}</time></span></p>
        <p>${icon('clock')}<span>${times}</span></p>
      </div>
      <div class="event-links">
        <a href="${esc(route.href)}" target="_blank" rel="noopener noreferrer" aria-label="${directions} · ${name}">${icon('map')}${directions}</a>
        <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${details} · ${name}">${details}${icon('forward')}</a>
      </div>
    </article>`;
  }).join('');

  const items = Array.from(deck.children);
  let current = -1;
  function select(index) {
    if (index === current || !items[index]) return;
    current = index;
    nav.querySelector('.events-count').textContent = (index+1)+' / '+items.length;
    items.forEach((item, i) => {
      item.setAttribute('aria-current',String(i === index));
      item.inert = i !== index;
    });
  }
  function go(index) {
    const target = (index+items.length)%items.length;
    deck.scrollTo({left:target*deck.clientWidth,behavior:'instant'});
    select(target);
  }
  prev.onclick = () => go(current-1);
  next.onclick = () => go(current+1);
  deck.onscroll = () => {
    if (deck.clientWidth) select(Math.round(deck.scrollLeft/deck.clientWidth));
  };
  go(Math.max(0, cards.findIndex(card => card.id === previous)));
}
