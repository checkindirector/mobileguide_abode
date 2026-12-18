import { airportBus, airportGuide, arrival, address, booking, cover, nightBus, photoRooms, photos, rooms, timetable } from './content.js';
import { directPanelLabels } from './equipment-labels.js';
import { renderLocalEvents } from './event-cards.js';
import { applianceItems } from './equipment.js';
import { applianceAreas, helpTopics, matchHelp, normalize } from './guest-tools.js';
import { label, languages, translate } from './i18n.js';
import { courses, dining, localPhotos, routeCoordinates, sights } from './local-guide.js';
import { buildingMaps, faq, guides, parkingInfo, wifiNetworks, wifiPasswordNotice } from './operations.js';

const paths = {
  home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  room:'M3 17v3m18-3v3M3 17h18v-5H3zM5 12V6h14v6M8 12V9h8v3',
  photos:'M6 17H3V6m3-3h15v15H6zM6 15l4-4 3 3 2-2 6 5m-5-10h.01',
  map:'m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16',
  pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 10m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  guide:'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14',
  compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm4 5-2 6-6 2 2-6 6-2Z',
  calendar:'M4 5h16v15H4zM4 9h16M8 3v4m8-4v4m-7 8 2 2 4-4',
  clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2',
  key:'M12 10a4.5 4.5 0 1 1 3 3l-6 6H5v-4l2-2h3l2-3Z',
  entry:'M11 4h8v16h-8M3 12h11m-4-4 4 4-4 4',
  appliances:'M3 17h18M5 14a7 7 0 0 1 14 0H5Zm7-7V5',
  wifi:'M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01',
  list:'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',
  bag:'M6 7h12a2 2 0 0 1 2 2v10H4V9a2 2 0 0 1 2-2Zm3 0V4h6v3m-7 3v7m8-7v7',
  laundry:'M4 3h16v18H4zM4 7h16m-8 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z',
  waste:'M4 6h16m-14 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
  car:'M5 17v3m14-3v3M3 12l2-6h14l2 6v5H3zm0 0h18M6 14h2m8 0h2',
  plane:'M21 5c0-1.5-1.5-2-2.5-1L13 9.5 5 8l-2 2 6 3.5-2 2H4l-1 1 4 2 2 3 1-1v-3l2-2 3.5 6 2-2-1.5-8L21 5Z',
  food:'M4 3v6c0 2 1 3 3 3s3-1 3-3V3m-3 0v18m12-18c-3 1-5 5-5 9h5m0-9v18',
  airConditioner:'M3 5h18v10H3zM6 12h12m-9 5v3m6-3v3m3-12h.01',
  floorHeat:'M4 15h16v5H4zM7 12V6m-2 2 2-2 2 2m3 4V4m-2 2 2-2 2 2m3 6V6m-2 2 2-2 2 2',
  projector:'M4 7h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM5 17v2m9-2v2M5 10.5h2m-2 3h2m5-4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM19 10l3-2m-3 4h3m-3 2 3 2',
  heatedMat:'M4 10h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM5 15h12m-9-7V4m3 4V3m3 5V4m6 12h2v4',
  dryer:'M4 3h16v18H4zM4 7h16m-4-2h.01M8 14a4 4 0 1 1 8 0 4 4 0 0 1-8 0zm1.5 0c1.5-2 3.5 2 5 0',
  speaker:'M6 3h12v18H6zM12 8h.01m0 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z',
  rangeHood:'M9 3h6v7l5 4v3H4v-3l5-4zm-5 11h16m-13 5v2m5-2v2m5-2v2',
  cooktop:'M3 3h18v18H3zM8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm7 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6 17h4m-2-2v4',
  microwave:'M3 6h18v12H3zM6 9h9v6H6zm12 1h.01m0 4h.01',
  kettle:'M7 10l-4-3H2l4 8c.8 2.8 2.8 4 6 4h3c2 0 3-1 3-3v-6h-1m-9-3h8m-4-3v3M7 10h10V7m1 3h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M8 21h10',
  waterDispenser:'M6 3h12v18H6zM6 8h12m-8 0v3h4m-2 2c1 1 2 2 2 3a2 2 0 0 1-4 0c0-1 1-2 2-3z',
  waterTap:'M3 12h10a3 3 0 0 0 3-3V7m-5-5h8m-4 0v3m5 7v2m0 2c1 1 2 2 2 3a2 2 0 0 1-4 0c0-1 1-2 2-3zM4 12v4h8v-4',
  towels:'M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3H5zm0 5h14v7H7a2 2 0 0 1-2-2zm4 3h10',
  down:'m6 9 6 6 6-6', left:'m15 6-6 6 6 6', right:'m9 6 6 6-6 6',
  forward:'M4 12h15m-6-6 6 6-6 6',
  close:'m6 6 12 12M18 6 6 18', copy:'M8 8h12v12H8zM16 4H4v12',
  expand:'M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6',
  search:'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15Zm5.3 12.8L21 21',
  message:'M4 4h16v12h-9l-5 4v-4H4Zm4 5h8m-8 3h5',
};

const navigation = [['home','home'], ['rooms','room'], ['location','pin'], ['guide','guide'], ['local','compass'], ['booking','calendar']];
const facilitiesRoute = 'guide/facilities';
const facilityAreas = new Map(applianceAreas.map((area) => [`${facilitiesRoute}/${area.id}`, area]));
const facilityDeviceRoute = ({ area,id }) => `${facilitiesRoute}/${area}/${id}`;
const heatingSectionId = (section) => `heating-${section.id}`;
const facilityDevices = new Map(applianceItems.flatMap((device) => {
  const detail = facilityDeviceRoute(device);
  const sectionLinks = (device.heatingSections ?? []).slice(1).map((section) =>
    [`${detail}/${section.id}`, {device,sectionTarget:heatingSectionId(section)}]);
  return [[detail, {device}], ...sectionLinks];
}));
const sectionTargets = {
  'location/parking':'parking',
  'location/from-airport':'airport-arrivals',
  'guide/check-in/arrival':'check-in-steps',
  'guide/check-in/checkout':'check-out-steps',
  ...Object.fromEntries(dining.map(({ id }) => [`local/food/${id}`,`place-${id}`])),
  ...Object.fromEntries(courses.map(({ id }) => [`local/tours/${id}`,'local-course-detail'])),
};
const extraRoutes = ['location/airport', 'guide/check-in/parking', 'guide/check-in/location', ...Object.keys(sectionTargets), 'local/food', 'local/tours'];
const main = document.querySelector('#main');
const menu = document.querySelector('#menu');
const lightbox = document.querySelector('#lightbox');
const helpPanel = document.querySelector('#help-panel');
const helpTrigger = document.querySelector('#help-trigger');
const languagePicker = document.querySelector('#language');
const photoById = new Map(photos.map((photo) => [photo.id, photo]));
const deviceSlides = new Map(guides.flatMap(({ items }) => items)
  .flatMap((device) => device.heatingSections
    ? device.heatingSections.map((section) => ({ ...section,id:heatingSectionId(section) }))
    : [device])
  .filter(({ visuals }) => visuals)
  .map(({ id,photo,visuals }) => [id, photo ? [...visuals, photo] : visuals]));
const filters = ['all','bedroom','living','bath','exterior'];
const formatNumber = (number) => String(number).padStart(2, '0');

let storedLanguage;
try { storedLanguage = localStorage.getItem('abode-language'); } catch { /* Storage is optional. */ }
let language = languages.some(({ code }) => code === storedLanguage) ? storedLanguage : 'ko';
let route = 'home';
let slideIndex = 0;
let galleryFilter = 'all';
let galleryRoom = 'all';
let placeFilter = 'all';
let placeQuery = '';
let selectedCourse = null;
const localSelections = new Map();
let lightboxIndex = 0;
let lightboxPhotos = [];
let toastTimeout;

const t = (key) => label(key, language);
const localize = (value) => translate(value, language);
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const deviceSymbol = (name) => `<span class="device-symbol">${icon(name)}</span>`;
const imagePath = (id) => `assets/images/${id}.webp`;
const caption = (id) => localize(photoById.get(id).caption);
const image = (id, className = '', alt = caption(id)) => `<img class="${className}" src="${imagePath(id)}" alt="${alt}" loading="lazy" decoding="async">`;
const brandMark = '<img src="assets/abode-logo.png" width="980" height="236" alt="ABODE">';
const link = (href, text, className = '') => `<a class="${className}" href="${href}">${text}</a>`;
const external = (href, text, className = 'button button-outline') => `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const action = (name, text, className = '', value = '') => `<button type="button" class="${className}" data-action="${name}" data-value="${value}">${text}</button>`;
const iconAction = (name, iconName, accessible, className, value = '') => `<button type="button" class="${className}" data-action="${name}" data-value="${value}" aria-label="${accessible}">${icon(iconName)}</button>`;
const walking = (origin, destination) => `https://www.google.com/maps/dir/?api=1&amp;origin=${encodeURIComponent(origin)}&amp;destination=${encodeURIComponent(destination)}&amp;travelmode=walking`;
const naver = (query) => `https://map.naver.com/p/search/${encodeURIComponent(query)}`;
const google = (query) => `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(query)}`;
const bookingLink = () => `${booking}.${({ ko:'ko', en:'en-gb', ja:'ja', 'zh-Hans':'zh-cn', 'zh-Hant':'zh-tw' })[language]}.html`;

function pageHeading(english, title, description = '') {
  return `<header class="page-heading"><p class="eyebrow">${english}</p><h1>${title}</h1>${description ? `<p class="body-copy">${description}</p>` : ''}</header>`;
}

function sectionHeading(english, title, description = '') {
  return `<p class="eyebrow">${english}</p><h2>${title}</h2>${description ? `<p class="body-copy">${description}</p>` : ''}`;
}

function siteFooter() {
  return `<footer class="footer"><a class="wordmark" href="#home" aria-label="${t('brand')} · ${t('home')}">${brandMark}</a><p>${t('addresses')}</p><p>${t('stayBrand')}</p></footer>`;
}

function bookingBlock(isPage = false) {
  const heading = isPage ? 'h1' : 'h2';
  return `<section class="section booking-section"><p class="eyebrow">RESERVATIONS</p><${heading}>${t('bookTitle')}</${heading}><p class="body-copy">${t('bookText')}</p>
  <nav class="booking-actions" aria-label="${t('booking')}">${external(bookingLink(),t('bookLink'),'button button-light')}</nav>
  <h3>${t('help')}</h3><p class="body-copy">${localize(arrival.help)}</p></section>`;
}

function quickLinks() {
  const items = [
    ['guide/check-in','key',t('checkin'),'16:00'],
    ['guide/check-in/checkout','clock',t('checkout'),'11:00'],
    ['guide/luggage','bag',t('luggage'),t('luggageShort')],
    ['guide/wifi','wifi',t('wifi'),t('wifiShort')],
    ['location','pin',t('location'),t('addressShort')],
    ['location/parking','car',t('parking'),t('parkingShort')],
  ];
  return `<div class="quick-grid">${items.map(([href, symbol, title, detail]) => `<a href="#${href}" class="quick-card">${icon(symbol)}<strong>${title}</strong><span>${detail}</span></a>`).join('')}</div>`;
}

function guideLinks() {
  return `<div class="guide-rows">${guides.map((item) => `<a href="#guide/${item.id}" class="guide-row"><span class="guide-icon">${icon(item.icon)}</span><span class="item-copy"><strong>${localize(item.title)}</strong><small>${localize(item.hint)}</small></span>${icon('right')}</a>`).join('')}</div>`;
}

function parkingDetails({ showMaps = false } = {}) {
  const maps = showMaps ? `<div class="parking-maps" role="group" aria-label="${t('parkingMap')}">
    ${external(naver(parkingInfo.address),t('naver'))}
    ${external(google(parkingInfo.point),t('google'))}
  </div>` : '';
  const fees = showMaps ? `<div class="parking-links">${external(parkingInfo.feesUrl,t('parkingFees'),'text-link')}</div>` : '';
  return `<p class="body-copy">${localize(parkingInfo.onsite)}</p>
    <div class="parking-photos">${parkingInfo.photos.map(({ id,alt },index) =>
      `<button type="button" data-action="parking-photo" data-value="${index}" aria-label="${t('enlarge')} · ${localize(alt)}">${image(id,'',localize(alt))}<span>${icon('expand')}</span></button>`
    ).join('')}</div>
    <div class="parking-street">
      <h3>${t('parkingPublic')}</h3>
      <p class="body-copy">${localize(parkingInfo.fallback)}</p>
      <p class="parking-address" lang="ko">${icon('pin')}${parkingInfo.address}</p>
      ${maps}
      <strong>${localize(parkingInfo.rate)}</strong>
      <p class="body-copy">${localize(parkingInfo.note)}</p>
      ${fees}
    </div>`;
}

function faqBlock() {
  return `<section class="section faq" aria-labelledby="faq-title"><p class="eyebrow">BEFORE YOUR STAY</p><h2 id="faq-title">${t('faq')}</h2><div class="faq-items">${faq.map(({ question,route,answer }) => {
    const body = route === 'location/parking' ? parkingDetails() : `<p class="body-copy">${localize(answer)}</p>`;
    return `<details><summary>${localize(question)}${icon('down')}</summary>${body}${link(`#${route}`,t('guideMore'),'text-link')}</details>`;
  }).join('')}</div></section>`;
}

function helpForm(id) {
  return `<div class="help-widget"><p class="body-copy">${t('helpHint')}</p><form class="search-field" data-help-form role="search" aria-label="${t('helpTitle')}">
    <label class="visually-hidden" for="${id}">${t('helpTitle')}</label><input id="${id}" name="query" type="search" maxlength="110" placeholder="${t('helpPlaceholder')}"><button type="submit" aria-label="${t('search')}">${icon('search')}</button></form>
    <div class="help-chips">${helpTopics.slice(0,6).map(({ id:topic,title }) => action('help-topic',localize(title),'',topic)).join('')}</div>
    <div class="help-results" aria-live="polite"></div></div>`;
}

function showHelp(widget, matches) {
  const results = widget.querySelector('.help-results');
  results.innerHTML = matches.map(({ route:href,title,answer }) => `<article><strong>${localize(title)}</strong><p class="body-copy">${localize(answer)}</p>${link(`#${href}`,t('guideMore'),'text-link')}</article>`).join('') || `<p class="body-copy">${t('helpNoResult')}</p>`;
}

function propertyPhoto(id) {
  return `<figure class="property-photo">${image(id,'','')}<figcaption>${caption(id)}</figcaption></figure>`;
}

function roomsEditorial() {
  const spread = ['dining','room-401','bathroom'];
  return `<section class="section home-rooms" aria-labelledby="home-room-title">
    <header class="room-preview-heading">
      <div><p class="room-preview-headline" lang="en">A warm stay<br>in Seogyo.</p><p class="eyebrow">ROOM PHOTOS</p><h2 id="home-room-title">${t('roomTitle')}</h2></div>
      <a href="#rooms" aria-label="${t('galleryLink')}" class="room-preview-all"><span lang="en">VIEW ALL ↗</span></a>
    </header>
    <div class="room-preview">
      ${spread.map((id) => `<a href="#rooms">${image(id)}</a>`).join('')}
    </div>
  </section>`;
}

function arrivalEditorial() {
  return `<section class="section location-teaser" aria-labelledby="home-location-title">
    <p class="eyebrow" lang="en">GETTING HERE</p><h2 id="home-location-title">${t('location')}</h2>
    <div class="address-card">
      <h3>${t('brand')}</h3>
      <p class="address-card-street">${t('addresses')}</p>
      <p class="address-card-transit">${localize(arrival.subwayShort)}</p>
      <div class="address-card-maps">
        ${external(buildingMaps.naver,`${icon('pin')}<span>${t('naver')}</span>`,'')}
        ${external(buildingMaps.google,`${icon('map')}<span>${t('google')}</span>`,'')}
      </div>
    </div>
    <a class="airport-access-card" href="#location/from-airport">
      <span class="airport-access-illustration" aria-hidden="true">${icon('plane')}</span>
      <span class="airport-access-copy"><small lang="en" aria-hidden="true">AIRPORT ACCESS</small><strong>${t('airportToAbode')}</strong></span>
      ${icon('forward')}
    </a>
    <div class="arrival-photos home-arrival-photos">
      ${propertyPhoto('facade')}
      ${propertyPhoto('entrance')}
    </div>
  </section>`;
}

function home() {
  const first = cover[slideIndex];
  return `<section class="hero" aria-labelledby="home-title" data-swipe="hero">
    <img id="hero-image" class="hero-photo" src="${imagePath(first.id)}" alt="${caption(first.id)}" style="--position:${first.position}" fetchpriority="high">
    <div class="hero-copy"><p class="eyebrow">SEOUL · SEOGYO</p><h1 id="home-title" class="hero-title"><span>STAY</span> <span>ABODE</span></h1><p class="hero-tagline">${t('tagline')}</p></div>
    <div class="slide-buttons">${iconAction('slide','left',t('prev'),'slide-button','-1')}${iconAction('slide','right',t('next'),'slide-button','1')}</div>
    <div class="hero-controls">
      <button type="button" class="discover" data-action="discover" aria-label="${t('scroll')}">SCROLL${icon('down')}</button>
      <div class="slide-indicators">${cover.map((_,i) => `<button type="button" data-action="select-slide" data-value="${i}" aria-label="${formatNumber(i+1)} / ${formatNumber(cover.length)}" aria-pressed="${slideIndex === i}"></button>`).join('')}<span id="slide-count" class="visually-hidden" aria-live="polite">${formatNumber(slideIndex + 1)} / ${formatNumber(cover.length)}</span></div>
    </div>
  </section>
  <section class="section quick-help" id="quick-help">${sectionHeading('STAY HELP',t('quickHelp'))}${helpForm('home-help-query')}</section>
  <section class="section essentials">${sectionHeading('STAY ESSENTIALS',t('essentials'))}${quickLinks()}</section>
  <section class="section local-events" id="localEvents" aria-labelledby="localEventsTitle" tabindex="-1" hidden>
    <header class="events-heading">
      <div><p class="eyebrow" lang="en">WHAT’S ON</p><h2 id="localEventsTitle"></h2></div>
      <div class="events-nav">
        <button type="button">${icon('left')}</button><span class="events-count" aria-live="polite" aria-atomic="true"></span><button type="button">${icon('right')}</button>
      </div>
    </header>
    <div class="events-deck"></div>
  </section>
  <section class="section intro" id="intro">
    <header class="editorial-heading">${sectionHeading('ABODE JOURNAL',t('introTitle'),t('introText'))}</header>
  </section>
  ${roomsEditorial()}
  ${arrivalEditorial()}
  ${faqBlock()}
  <section class="section guide-teaser">${sectionHeading('GUEST GUIDE',t('know'))}${guideLinks()}</section>
  <div class="home-neighborhood">${nearbyPreview('food')}${nearbyPreview('tours')}</div>
  ${bookingBlock()}`;
}

function filterButtons(keys, selected, operation) {
  return `<div class="filters" role="group" aria-label="${t('filter')}">${keys.map((key) => `<button type="button" data-action="${operation}" data-value="${key}" aria-pressed="${key === selected}">${t(key)}</button>`).join('')}</div>`;
}

function visiblePhotos() {
  return photos.filter(({ id,group }) => (galleryRoom === 'all' || photoRooms[id] === galleryRoom) && (galleryFilter === 'all' || group === galleryFilter));
}

function photoCards() {
  return visiblePhotos().map(({ id }, index) => `<button type="button" class="photo-card" data-action="photo" data-value="${id}" aria-label="${t('enlarge')} · ${caption(id)}">
    <span class="photo-thumbnail">${image(id, '', '')}</span><span class="photo-number" aria-hidden="true">${formatNumber(index + 1)}</span>
  </button>`).join('');
}

function galleryFilters() {
  const units = [...new Set(Object.values(photoRooms))].sort();
  const categories = filters.filter((filter) => filter === 'all' || photos.some(({ id,group }) => group === filter && (galleryRoom === 'all' || photoRooms[id] === galleryRoom)));
  return `<label class="room-filter">${t('roomFilter')}<select id="room-filter"><option value="all">${t('allRooms')}</option>${units.map((room) => `<option value="${room}"${room === galleryRoom ? ' selected' : ''}>${room}</option>`).join('')}</select></label>${filterButtons(categories,galleryFilter,'gallery-filter')}`;
}

function roomsPage() {
  return `<section class="section room-types" aria-labelledby="room-types-title">
    <p class="eyebrow" lang="en">ROOM TYPES</p><h1 id="room-types-title">${t('roomTypes')}</h1>
    <ul>${rooms.map(({ count,name,layout }) => `<li><span class="item-copy">${localize(name)}${layout ? `<small>${localize(layout)}</small>` : ''}</span><strong>${t('guests').replace('{n}',count)}</strong></li>`).join('')}</ul>
    <p class="body-copy">${t('roomNote')}</p>
    ${link('#booking',`${t('booking')}${icon('forward')}`,'text-link')}
  </section>
  <section class="section room-gallery" aria-labelledby="room-gallery-title">
    <p class="eyebrow" lang="en">ROOM GALLERY</p><h2 id="room-gallery-title">${t('roomTitle')}</h2>
    <div class="gallery-filters">${galleryFilters()}</div>
    <div class="gallery-grid" id="photo-cards">${photoCards()}</div>
  </section>`;
}

function busLink(night = false) {
  const number = night ? 'N6002' : '6002';
  const title = localize([`${number}번 정류장·시간표`,`${number} stops and timetable`,`${number}番のバス停・時刻表`,`${number} 路站点与时刻表`,`${number} 路站牌與時刻表`]);
  return external(night ? nightBus : airportBus,title);
}

function disclosure(title, hint, body, open = false) {
  return `<details class="guide-disclosure"${open ? ' open' : ''}><summary><span class="item-copy"><strong>${title}</strong>${hint ? `<small>${hint}</small>` : ''}</span>${icon('down')}</summary><div class="disclosure-body">${body}</div></details>`;
}

function transportBody(text, links) {
  return `<p class="body-copy">${localize(text)}</p><div class="map-actions">${links}</div>`;
}

function airportTransport(title, steps, links, note) {
  return `<div class="airport-transport">
    <p class="airport-transport-title"><strong>${localize(title)}</strong></p>
    <ol class="steps">${steps.map((step) => `<li>${localize(step)}</li>`).join('')}</ol>
    ${note ? `<p class="airport-note">${localize(note)}</p>` : ''}
    <div class="map-actions">${links}</div>
  </div>`;
}

function airportDuration([min, max]) {
  const range = `${min}–${max}`;
  return localize([`약 ${range}분`, `~${range} min`, `約${range}分`, `约 ${range} 分钟`, `約 ${range} 分鐘`]);
}

function airportArrivalCard(title, choices, body) {
  return `<details class="guide-disclosure airport-arrival-card">
    <summary>
      <strong class="airport-card-title">${title}</strong>
      <span class="airport-choices">
        ${choices.map(({ when, mode, minutes, best }) => `<span class="airport-choice">
          <span class="airport-choice-copy">
            <small>${localize(when)}</small>
            <strong>${localize(mode)}${best ? ' <span class="airport-best" lang="en">BEST</span>' : ''}</strong>
          </span>
          <span class="airport-duration">${airportDuration(minutes)}</span>
        </span>`).join('')}
      </span>
      <span class="airport-card-more">${localize(airportGuide.directionsLabel)}${icon('down')}</span>
    </summary>
    <div class="disclosure-body">${body}</div>
  </details>`;
}

function airportTaxi(title, stand, abodeMap, minutes) {
  return `<div class="airport-transport">
    <p class="airport-transport-title airport-taxi-title">
      <strong>${localize(title)}</strong>
      ${minutes ? `<span class="airport-duration">${airportDuration(minutes)}</span>` : ''}
    </p>
    <p class="airport-taxi-copy">${localize(airportGuide.taxiInstructions)}</p>
    <div class="map-actions">${external(stand,localize(airportGuide.taxiStandLink))}${abodeMap}</div>
  </div>`;
}

function parkingArticle() {
  return `<article class="information parking-info" id="parking" aria-labelledby="parking-title" tabindex="-1">
    <h2 id="parking-title">${icon('car')}${t('parkingHeading')}</h2>
    ${parkingDetails({ showMaps:true })}
  </article>`;
}

function locationPage(detail, embedded = false) {
  const station = (name) => external(walking(name,address),name === '망원역' ? localize(['망원역 도보 경로','Walk from Mangwon','望遠駅からの徒歩ルート','从望远站步行','從望遠站步行']) : localize(['합정역 도보 경로','Walk from Hapjeong','合井駅からの徒歩ルート','从合井站步行','從合井站步行']));
  const trainLink = external(timetable,t('train'));
  const { incheonHint, trainTitle, dayBusTitle, nightBusTitle } = airportGuide;
  if (detail === 'airport') {
    const toHapjeong = external(walking(address,'합정역'),localize(['합정역까지 도보 경로','Walk to Hapjeong Station','合井駅までの徒歩ルート','步行至合井站','步行至合井站']));
    const busStop = (name) => external(naver(name),t('naver')) + external(google(name),t('google'));
    const incheon = airportTransport(trainTitle,airportGuide.departureIncheonTrain,trainLink + toHapjeong)
      + airportTransport(dayBusTitle,airportGuide.departureDayBus,busLink() + busStop('합정역 공항버스 정류장 6002 인천공항 방면'))
      + airportTransport(nightBusTitle,airportGuide.departureNightBus,busLink(true) + busStop('홍대입구 공항버스 정류장 인천공항 방면'));
    const gimpo = airportTransport(trainTitle,airportGuide.departureGimpoTrain,trainLink + toHapjeong);
    return `${pageHeading('TO THE AIRPORT',t('airportReturn'))}<section class="section content-section airport-guide">
      ${disclosure(t('incheon'),localize(incheonHint),incheon)}
      ${disclosure(t('gimpo'),localize(airportGuide.gimpoDepartureHint),gimpo)}
      ${link('#location',t('location'),'button button-outline')}
    </section>`;
  }
  const railFrom = (station, title) => external(`https://www.airportrailroad.com/train/normal/info/${station}`,title);
  const incheonTrainLinks = railFrom('100',localize(airportGuide.terminalOneTimetable))
    + railFrom('110',localize(airportGuide.terminalTwoTimetable)) + station('합정역');
  const abodeMap = external(buildingMaps.google,localize(airportGuide.abodeMap));
  const incheon = airportTransport(trainTitle,airportGuide.arrivalTrain,incheonTrainLinks,airportGuide.expressTip)
    + airportTransport(airportGuide.arrivalDayBusTitle,airportGuide.arrivalDayBus,busLink() + station('합정역'))
    + airportTransport(airportGuide.arrivalNightBusTitle,airportGuide.arrivalNightBus,busLink(true) + abodeMap)
    + airportTaxi(airportGuide.incheonTaxiTitle,'https://www.airport.kr/ap_ko/987/subview.do',abodeMap,airportGuide.incheonTaxiMinutes);
  const gimpo = airportTransport(trainTitle,airportGuide.arrivalTrain,railFrom('050',t('train')) + station('합정역'))
    + airportTaxi(airportGuide.taxiTitle,'https://www.airport.co.kr/gimpo/cms/frCon/index.do?CONTENTS_NO=5&amp;MENU_ID=1290',abodeMap);
  const maps = `<div class="map-actions">${external(buildingMaps.naver,t('naver'))}${external(buildingMaps.google,t('google'))}${action('copy-address',`${icon('copy')}${t('copy')}`,'button button-cream')}</div>`;
  const heading = `<header class="page-heading location-heading">
    <p class="eyebrow" lang="en">GETTING HERE</p>
    <h1><span class="location-heading-area">${t('locationHeading')}</span> <span class="location-heading-name"><span lang="en">ABODE</span> <small lang="ko">어보드</small></span></h1>
    <p class="body-copy">${t('addresses')}</p>
  </header>`;
  const directions = `<article class="information">
      ${sectionHeading('ENTRANCE',t('entrance'),localize(arrival.entrance))}
      <div class="arrival-photos">${propertyPhoto('facade')}${propertyPhoto('entrance')}</div>
      ${embedded ? '' : link('#guide/check-in',t('checkin'),'text-link')}
    </article>
    ${disclosure(t('subway'),localize(arrival.subwayShort),transportBody(arrival.subway,station('망원역') + station('합정역')),true)}
    <section class="airport-arrivals airport-guide" id="airport-arrivals" aria-labelledby="airport-arrivals-title" tabindex="-1">
      <h2 id="airport-arrivals-title">${localize(airportGuide.arrivalHeading)}</h2>
      <p class="airport-time-basis">${localize(airportGuide.durationBasis)}</p>
      ${airportArrivalCard(t('incheon'),airportGuide.incheonChoices,incheon)}
      ${airportArrivalCard(t('gimpo'),airportGuide.gimpoChoices,gimpo)}
    </section>
    <div class="map-actions">${link('#location/airport',t('airportReturn'),'button button-outline')}</div>`;
  if (embedded) return `<p class="body-copy">${t('addresses')}</p>${maps}${directions}`;
  return `${heading}<section class="section content-section">${maps}${parkingArticle()}${directions}</section>`;
}

function guideArticle({ title,text,steps,image: id,anchor }) {
  const heading = localize(title);
  return `<article class="information guide-detail">
    <h2${anchor ? ` id="${anchor}" tabindex="-1"` : ''}>${heading}</h2>
    ${steps ? `<ol class="steps">${steps.map((step) => `<li>${localize(step)}</li>`).join('')}</ol>` : ''}
    ${id ? `<img class="guide-photo" src="${imagePath(id)}" alt="${heading}" loading="lazy" decoding="async">` : ''}
    ${text ? `<p class="body-copy">${localize(text)}</p>` : ''}
  </article>`;
}

function photoMarkers(marks) {
  return marks.map(([x,y]) => `<span class="device-photo-marker" style="--x:${x}%;--y:${y}%" aria-hidden="true"></span>`).join('');
}

function deviceSlideLabel({ caption:description, kind, source }) {
  return [kind ? t(kind) : '', localize(description), source].filter(Boolean).join(' · ');
}

function deviceFrame(slide, index, primary = false) {
  const label = deviceSlideLabel(slide);
  const description = directPanelLabels[slide.id];
  return `<button type="button" class="device-frame" data-action="device-photo" data-value="${index}" data-caption="${label}" aria-label="${t('enlarge')} · ${label}"${description ? ` aria-description="${description}"` : ''}${index ? ' tabindex="-1"' : ''}>
    <span class="device-image${slide.portrait ? ' device-image-portrait' : ''}"><img src="${imagePath(slide.id)}" alt="" loading="${primary ? 'eager' : 'lazy'}" decoding="async">${photoMarkers(slide.marks ?? [])}</span>
    <span class="device-photo-expand">${icon('expand')}</span>
  </button>`;
}

function deviceCarousel(deviceId, title, eager = false) {
  const slides = deviceSlides.get(deviceId);
  return `<figure class="device-carousel" ${slides.length > 1 ? `data-device-carousel="${deviceId}" ` : ''}data-device-gallery="${deviceId}" role="group" aria-label="${title} · ${t('deviceVisuals')}">
    <div class="device-track">
      ${slides.map((slide,index) => deviceFrame(slide,index,eager && index === 0)).join('')}
    </div>
    ${slides.length > 1 ? `<div class="device-carousel-controls">
      <button type="button" class="device-slide" data-action="device-slide" data-value="-1" aria-disabled="true" aria-label="${t('prev')}">${icon('left')}</button>
      <span><span>${t('swipePhotos')}</span><span class="device-counter" aria-live="polite">1 / ${slides.length}</span></span>
      ${iconAction('device-slide','right',t('next'),'device-slide','1')}
    </div>` : ''}
    <figcaption>${deviceSlideLabel(slides[0])}</figcaption>
  </figure>`;
}

function deviceInstructions({ controls,text,note }) {
  return `${text ? `<p class="body-copy">${localize(text)}</p>` : ''}
    ${controls ? `<ol class="device-steps" role="list">${controls.map(([control,step],index) => `<li>
      <span class="device-step-index" aria-hidden="true">${index + 1}</span>
      <div><span class="device-control">${control}</span><p>${localize(step)}</p></div>
    </li>`).join('')}</ol>` : ''}
    ${note ? `<p class="device-note">${localize(note)}</p>` : ''}`;
}

function deviceArticle(device) {
  const { id,title,model,symbol,manuals } = device;
  const heading = localize(title);
  return `<article class="information guide-detail device-detail">
    <h2 class="device-title" id="device-${id}" tabindex="-1">${deviceSymbol(symbol)}<span>${heading}</span></h2>
    ${model ? `<p class="device-model">${model}</p>` : ''}
    ${deviceCarousel(id,heading)}
    ${deviceInstructions(device)}
    ${deviceManualLinks(manuals)}
  </article>`;
}

const deviceSlideIndex = (track) => Math.round(track.scrollLeft / track.children[1].offsetLeft);

function showDeviceSlide(carousel, offset) {
  const track = carousel.querySelector('.device-track');
  const index = Math.min(track.children.length - 1, Math.max(0, deviceSlideIndex(track) + offset));
  track.scrollTo({ left:track.children[index].offsetLeft, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function updateDeviceSlide(track) {
  const carousel = track.parentElement;
  if (!carousel.hasAttribute('data-device-carousel')) return;
  const focusOnSlide = track.contains(document.activeElement);
  const index = deviceSlideIndex(track);
  const slide = track.children[index];
  const count = track.children.length;
  const counter = carousel.querySelector('.device-counter');
  const counterText = `${index + 1} / ${count}`;
  if (!slide || counter.textContent === counterText) return;
  counter.textContent = counterText;
  carousel.querySelector('figcaption').textContent = slide.dataset.caption;
  carousel.querySelector('[data-action="device-slide"][data-value="-1"]').setAttribute('aria-disabled',index === 0);
  carousel.querySelector('[data-action="device-slide"][data-value="1"]').setAttribute('aria-disabled',index === count - 1);
  for (const frame of track.children) frame.tabIndex = frame === slide ? 0 : -1;
  if (focusOnSlide) slide.focus({ preventScroll:true });
}

function deviceIndex(items) {
  return `<nav class="device-index" aria-label="${t('deviceJump')}">${items.map(({ id,title }) => action('device-jump',`${localize(title)}${icon('down')}`,'',id)).join('')}</nav>`;
}

function facilityHeading({ area,title,model,symbol }) {
  return `<header class="page-heading facility-heading">
    ${link(`#${facilitiesRoute}/${area}`,`${icon('left')}${t('backToFacilities')}`,'facility-back')}
    <h1 class="device-title">${deviceSymbol(symbol)}<span>${localize(title)}</span></h1>
    ${model ? `<p class="device-model">${model}</p>` : ''}
  </header>`;
}

function facilityInstructions(device) {
  return `<section class="facility-instructions" aria-labelledby="device-instructions">
    <h2 id="device-instructions">${t(device.controls ? 'deviceStepsTitle' : 'deviceAccessTitle')}</h2>
    ${deviceInstructions(device)}
  </section>`;
}

function heatingDetail(device) {
  const sections = device.heatingSections.map((section,index) => {
    const id = heatingSectionId(section);
    const title = localize(section.title);
    return `<section class="facility-heat-section" aria-labelledby="${id}">
      <h2 class="device-title" id="${id}" tabindex="-1">${deviceSymbol(section.symbol ?? device.symbol)}<span>${title}</span></h2>
      ${section.manual ? `<div class="facility-heat-tools">
        <p class="device-model">${section.model}</p>
        ${external(section.manual,`<span>${t('deviceOfficialManual')}</span>${icon('forward')}`,'facility-heat-manual')}
      </div>` : ''}
      ${section.visuals ? deviceCarousel(id,title,index === 0) : ''}
      <div class="facility-instructions">${deviceInstructions(section)}</div>
    </section>`;
  }).join('');
  return `${facilityHeading(device)}<div class="section content-section facility-detail">${sections}</div>`;
}

function deviceManualLinks(manuals = []) {
  return manuals.map(([modelName,url]) => external(url,
    `<span>${t('deviceManual')} · ${modelName}</span>${icon('forward')}`, 'facility-manual')).join('');
}

function applianceDetail(device) {
  if (device.heatingSections) return heatingDetail(device);
  const { id,title,manuals } = device;
  return `${facilityHeading(device)}<div class="section content-section facility-detail">
    ${deviceCarousel(id,localize(title),true)}
    ${facilityInstructions(device)}
    ${deviceManualLinks(manuals)}
  </div>`;
}

function appliancePage(guide) {
  const device = facilityDevices.get(route)?.device;
  if (device) return applianceDetail(device);
  const active = (facilityAreas.get(route) ?? applianceAreas[0]).id;
  const tabs = [...facilityAreas].map(([href,{ id,title }]) =>
    `<a href="#${href}" id="facility-tab-${id}"${active === id ? ' aria-current="page"' : ''}>${localize(title)}</a>`).join('');
  const tiles = guide.items.filter(({ area }) => area === active).map(({ id,symbol,title,tileTitle,tileHint }) => {
    return `<li><a class="facility-tile" id="facility-link-${id}" href="#${facilitiesRoute}/${active}/${id}">
      ${deviceSymbol(symbol)}
      <span class="facility-tile-copy"><span class="facility-tile-title">${localize(tileTitle ?? title)}</span>${tileHint ? `<span class="facility-tile-hint">${localize(tileHint)}</span>` : ''}</span>
    </a></li>`;
  }).join('');
  return `${pageHeading('APPLIANCE GUIDE',localize(guide.title))}<div class="section content-section facility-list">
    <nav class="facility-tabs" aria-label="${t('facilityCategories')}">${tabs}</nav>
    <section aria-labelledby="facility-tab-${active}"><ul class="facility-tiles" role="list">${tiles}</ul></section>
  </div>`;
}

function checkinPage(item, section) {
  const tabs = [
    ['stay','key',localize(['입·퇴실 안내','Check-in/out','入退室','入住与退房','入住與退房'])],
    ['parking','car',t('parking')],
    ['location','pin',t('location')],
  ];
  const active = section === 'parking' || section === 'location' ? section : 'stay';
  const title = localize(item.title);
  const content = active === 'parking' ? parkingArticle() : active === 'location' ? locationPage('',true) :
    `<nav class="guide-timing" aria-label="${title}">
      <a href="#guide/check-in/arrival"><span>${t('checkin')}</span><strong>16:00</strong>${icon('down')}</a>
      <a href="#guide/check-in/checkout"><span>${t('checkout')}</span><strong>11:00</strong>${icon('down')}</a>
    </nav>${item.items.map(guideArticle).join('')}`;
  return `<header class="page-heading checkin-heading">
    ${link('#guide',`${icon('left')}${t('backToGuide')}`,'facility-back')}
    <h1>${title}</h1>
  </header>
  <section class="section content-section checkin-guide">
    <div class="checkin-tabs" role="tablist" aria-label="${title}">
      ${tabs.map(([id,symbol,label]) => `<a role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${id === active}" tabindex="${id === active ? 0 : -1}" href="#guide/check-in${id === 'stay' ? '' : '/' + id}">${icon(symbol)}${label}</a>`).join('')}
    </div>
    ${tabs.map(([id]) => `<div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" ${id === active ? 'tabindex="0"' : 'hidden'}>${id === active ? content : ''}</div>`).join('')}
  </section>`;
}

function guidePage(detail) {
  const [guideId] = detail.split('/');
  const item = guides.find(({ id }) => id === guideId);
  if (!item) {
    return `${pageHeading('GUEST GUIDE',t('guide'),t('guideIntro'))}<section class="section content-section">${guideLinks()}<article class="information"><h2>${t('help')}</h2><p class="body-copy">${localize(arrival.help)}</p></article></section>`;
  }
  if (item.id === 'facilities') return appliancePage(item);
  if (item.id === 'check-in') return checkinPage(item,detail.split('/')[1]);
  const networks = `<p class="wifi-password-note"><strong>${localize(wifiPasswordNotice.title)}</strong> ${localize(wifiPasswordNotice.text)}</p>
    <ul class="networks">${wifiNetworks.map((name) => `<li><strong>${name}</strong><button class="button button-cream" type="button" data-action="copy-network" data-value="${name}" aria-label="${t('copyNetwork')} · ${name}">${icon('copy')}${t('copyNetwork')}</button></li>`).join('')}</ul>`;
  return `${pageHeading('GUEST GUIDE',localize(item.title),localize(item.lead))}<section class="section content-section">
    ${item.id === 'wifi' ? networks : ''}
    ${item.id === 'laundry' ? deviceIndex(item.items) + item.items.map(deviceArticle).join('') : item.items.map(guideArticle).join('')}
    ${link('#guide',t('backToGuide'),'button button-outline')}
  </section>`;
}

const sightById = new Map(sights.map((place) => [place.id,place]));
const courseById = new Map(courses.map((course) => [course.id,course]));
const abodePoint = { id:'abode',name:['ABODE'] };
const courseArea = (course) => [...new Set(course.stops.map((id) => localize(sightById.get(id).area)))].join(' · ');
const courseMode = (mode) => t(mode === 'walking' ? 'routeWalk' : 'routeTransit');
const routeMinutes = (range) => t('routeMinutes').replace('{n}',range);

function localDirections(from, to, mode = 'walking') {
  const routePoint = ({ id,name }) => {
    const [latitude,longitude] = routeCoordinates[id];
    return `${longitude},${latitude},${encodeURIComponent(localize(name).replaceAll(',','，'))},,`;
  };
  return `https://map.naver.com/p/directions/${routePoint(from)}/${routePoint(to)}/-/${mode === 'walking' ? 'walk' : 'transit'}`;
}

function localPhoto(key, { zoomable = false, eager = false } = {}) {
  const photo = localPhotos[key];
  const alt = localize(photo.alt);
  if (!zoomable) return `<img src="${imagePath(photo.id)}" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  return `<button type="button" class="local-photo" data-action="local-photo" data-value="${key}" aria-label="${t('enlarge')} · ${alt}">${image(photo.id,'',alt)}<span>${icon('expand')}</span></button>`;
}

function localPhotoCredits() {
  const credits = Object.values(localPhotos).filter(({ terms }) => terms);
  return `<details class="local-photo-credits"><summary>${t('siteInfo')}</summary>
    <h3>${t('photoCredits')}</h3><p>${t('photoEdits')}</p>
    <ul>${credits.map(({ alt,by,url,source,license,terms }) =>
      `<li>${external(url ?? source,`${localize(alt)} · ${by}`,'')} · ${external(terms,license,'')}</li>`
    ).join('')}</ul>
  </details>`;
}

const tourSummary = () => t('homeToursMore').replace('{places}',sights.length).replace('{n}',courses.length);

function nearbyPreview(detail) {
  const tours = detail === 'tours';
  const picks = (tours ? courses : dining).slice(0,2);
  const href = `#local/${detail}`;
  const title = t(tours ? 'homeTours' : 'food');
  const more = tours ? tourSummary() : t('homeFoodMore').replace('{n}',dining.length);
  return `<section class="nearby-preview neighborhood-${detail}" aria-labelledby="home-nearby-${detail}">
    <p class="eyebrow" lang="en">${tours ? 'NEARBY TOURS' : 'NEARBY PICKS'}</p><h2 id="home-nearby-${detail}">${title}</h2>
    <div class="nearby-list">${picks.map((item) => `<a class="nearby-card" href="${href}/${item.id}">
      <span class="nearby-card-media">${localPhoto(item.photo)}</span>
      <span class="nearby-card-copy"><small>${tours ? courseArea(item) : localize(item.area)}</small><strong>${localize(tours ? item.title : item.name)}</strong><span class="nearby-card-description">${tours ? `${courseMode(item.mode)} · ${routeMinutes(item.access)}` : localize(item.menu)}</span></span>
      ${icon('forward')}
    </a>`).join('')}</div>
    ${link(href,`<span>${more}</span>${icon('forward')}`,'nearby-all')}
  </section>`;
}

const diningMarks = {
  all: '<path d="M5 29h38M9 29a15 15 0 0 1 30 0M24 14v-3m-3 0h6M7 33h34l-4 4H11zM14 25q2-5 6-6"/>',
  closeBy: '<path d="M37 18C37 26 24 38 24 38S11 26 11 18a13 13 0 0 1 26 0ZM16.5 18l7.5-6 7.5 6M18.5 16.5V24h11v-7.5M24 24v-4M15 34c-5 .8-8 2.2-8 4 0 2.8 7.6 5 17 5s17-2.2 17-5c0-1.8-3-3.2-8-4"/>',
  cafes: '<path d="M8 17h26v6c0 9-5 13-13 13S8 32 8 23zm26 3h3c8 0 7 11-5 10M5 38h34m-27 3h20M16 12c-3-4 4-4 0-8m9 8c-3-4 4-4 0-8"/>',
  korean: '<path d="M5 23h38c-1 9-8 14-19 14S6 32 5 23zm5 5h28M17 37v3h14v-3M12 20c-2-4 4-4 1-8m6 8c-2-4 4-4 1-8m7 9L41 6m-9 15L44 9"/>',
  noodles: '<path d="M5 25h38c-1.5 8-8 14-19 14S6.5 33 5 25ZM17 39v3h14v-3M12 12l30-7M12 15l31-5M16 15c3 4-3 6 0 10m5-11c3 4-3 7 0 11m5-12c3 5-3 8 0 12M30 25q3-9 10-3M10 30h28"/>',
  different: '<circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="9"/><path d="M4 8v9q3 5 6 0V8M7 8v32m35 0V8q-5 4-4 15l4 2"/>',
};

const tourMarks = {
  all: '<path d="M21 11l-4-2-13 5v29l13-5 12 5 15-5V9l-7 2M17 9v29m12-9v14M37 13c0 6-8 14-8 14s-8-8-8-14a8 8 0 1 1 16 0Z"/><circle cx="29" cy="13" r="3"/>',
  walk: '<circle cx="28" cy="8" r="4"/><path d="m10 27 4-9 9-4 6 2 4 8 7 2m-17-12-5 15-3 8-8 5m20-25-3 11 8 5 4 10M18 29l6-1M8 14h5m-9 5h4"/>',
  scenery: '<circle cx="33" cy="12" r="5"/><path d="M4 32 18 11l14 21M12 20l5 2 4-4 4 3m1 2 5-5 13 14H4m4 5h18m5 0h9m-24 5h17"/>',
  markets: '<path d="M8 19v21h32V19M4 15l5-8h30l5 8v2a5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0zm1 0h38M14 15l2-8m8 0v8m8-8 2 8M8 31h32M14 31v-5h7v5m6 0v-5h7v5"/>',
  history: '<path d="M14 6h20M17 6q-2 6-11 6l4 4h28l4-4q-9 0-11-6M13 16v5m22-5v5M19 16v5m10-5v5M10 21h28q2 3 7 3l-4 4H7l-4-4q5 0 7-3ZM9 28v12m30-12v12M15 28v12m18-12v12M20 40v-5a4 4 0 0 1 8 0v5M5 40h38M2 44h44"/>',
  culture: '<rect x="5" y="8" width="38" height="27" rx="2"/><path d="M10 13h28v17H10zM10 28l8-8 6 6 5-5 9 8M24 35v6m-7 0h14"/><circle cx="25" cy="17" r="2"/>',
};

function matchesCategory(place, key) {
  return key === 'all' || place.category === key || (key === 'closeBy' && place.near);
}

function localFilters(tours) {
  const places = tours ? sights : dining;
  const buttons = Object.entries(tours ? tourMarks : diningMarks).map(([key, drawing]) => {
    const count = places.filter(place => matchesCategory(place,key)).length;
    return `<button type="button" data-action="local-filter" data-value="${key}" aria-pressed="${key === placeFilter}" aria-controls="places">
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>
      <span>${t(key)}</span><small>${count}</small>
    </button>`;
  });
  return `<div class="filters ${tours ? 'tour' : 'dining'}-filters" role="group" aria-label="${t('filter')}">${buttons.join('')}</div>`;
}

function placeResults(tours) {
  const entries = tours ? sights : dining;
  const query = normalize(placeQuery);
  const results = entries.filter((place) => {
    if (!matchesCategory(place,placeFilter)) return false;
    const keywords = [...place.name,...place.area,...(place.menu ?? []),localize(place.about),place.address,t(place.category)];
    return !query || keywords.some((value) => normalize(value).includes(query));
  });
  return { count:`${results.length} / ${entries.length}`, html:results.map(placeCard).join('') || `<p class="body-copy local-empty">${t('placeEmpty')}</p>` };
}

function placeCard(place, index) {
  const secondaryName = place.name[language === 'ko' ? 1 : 0];
  const name = localize(place.name);
  return `<article class="local-place" id="place-${place.id}" tabindex="-1">
    <div class="local-place-overline"><span><span aria-hidden="true">${formatNumber(index + 1)} / </span>${localize(place.area)}</span><span>${t(place.category)}</span></div>
    <h3>${name}</h3>${secondaryName !== name ? `<p class="local-place-subtitle" lang="${language === 'ko' ? 'en' : 'ko'}">${secondaryName}</p>` : ''}
    ${localPhoto(place.photo,{ zoomable:true })}
    ${place.menu ? `<p class="local-place-menu">${localize(place.menu)}</p>` : ''}
    <p class="body-copy">${localize(place.about)}</p>
    <div class="local-map-actions">${external(naver(place.query),t('naver'))}${external(localDirections(abodePoint,place,place.near ? 'walking' : 'transit'),t('fromAbode'))}</div>
    <details class="local-place-details"><summary>${t(place.menu ? 'openingInfo' : 'visitingInfo')}${icon('down')}</summary><div>
      <p>${place.address}</p><p>${place.hours ? `${t('regularHours')} · ${place.hours}` : t('checkMapHours')}</p>
      <div class="local-info-links">${external(google(place.query),t('google'),'text-link')}${place.source ? external(place.source,t('visitInfo'),'text-link') : ''}</div>
    </div></details>
  </article>`;
}

function courseDetail(course) {
  const start = sightById.get(course.stops[0]);
  return `<div class="local-course-body">
    <h3>${localize(course.title)}</h3>
    <div class="local-course-access">
      <div><strong>ABODE → ${localize(start.name)}</strong><p>${courseMode(course.mode)} · ${routeMinutes(course.access)}</p></div>
      ${external(localDirections(abodePoint,start,course.mode),t('fromAbode'))}
    </div>
    <ol class="local-course-stops">${course.stops.map((id,index) => {
      const place = sightById.get(id);
      const previous = sightById.get(course.stops[index - 1]);
      return `<li>${previous ? `<p class="local-course-leg">${external(localDirections(previous,place),`${courseMode('walking')} · ${routeMinutes(course.legs[index - 1])}`,'text-link')}</p>` : ''}
        <div class="local-stop"><span aria-hidden="true">${formatNumber(index+1)}</span><div><h4>${localize(place.name)}</h4>
        ${localPhoto(place.photo,{ zoomable:true })}
        <p>${localize(place.about)}</p>${external(naver(place.query),`${t('naver')}${icon('forward')}`,'text-link')}</div></div></li>`;
    }).join('')}</ol>
    <div class="local-course-actions">${action('local-photo',`${icon('expand')} ${t('coursePhoto')}`,'button button-outline',course.photo)}${action('course-close',t('otherCourse'),'button button-outline',course.id)}</div>
  </div>`;
}

function coursePicker() {
  return `<section class="section local-course-picker" aria-labelledby="course-picker-title">
    <div class="local-course-heading"><p class="eyebrow">${t('homeTours')}</p>${action('course-directory',`${t('allSights').replace('{n}',sights.length)} ${icon('down')}`,'course-directory-link')}</div>
    <h1 id="course-picker-title">${t('coursePicker').replace('{n}',courses.length)}</h1>
    <div class="local-course-choices">${courses.map((course) => `<button type="button" data-action="day-course" data-value="${course.id}" aria-expanded="${selectedCourse === course.id}" aria-controls="local-course-detail">
      ${localPhoto(course.photo,{ eager:true })}<span><strong>${localize(course.title)}</strong><small>${courseArea(course)} · ${courseMode(course.mode)}</small>${icon('down')}</span>
    </button>`).join('')}</div>
    <div id="local-course-detail" class="local-course-detail" tabindex="-1"${selectedCourse ? '' : ' hidden'}>${selectedCourse ? courseDetail(courseById.get(selectedCourse)) : ''}</div>
  </section>`;
}

function localDirectory(tours) {
  const { count,html } = placeResults(tours);
  const searchLabel = t(tours ? 'sightSearch' : 'placeSearch');
  return `<section id="local-directory" class="section local-directory" tabindex="-1" aria-labelledby="local-directory-title">
    <h2 id="local-directory-title">${t(tours ? 'sightsDirectory' : 'foodDirectory')}</h2>
    <form class="place-search" data-place-form role="search" aria-label="${searchLabel}"><label for="place-query">${icon('pin')}<span class="visually-hidden">${searchLabel}</span></label><input id="place-query" type="search" placeholder="${searchLabel}" maxlength="80"></form>
    ${localFilters(tours)}
    <p class="local-directory-count" lang="en"><span id="place-count" role="status">${count}</span> ${tours ? 'PLACES' : 'FOOD & CAFÉS'}</p>
    <div id="places">${html}</div>
    ${link(tours ? '#local/food' : '#local/tours',`<span>${t(tours ? 'food' : 'homeTours')}</span>${icon('forward')}`,'nearby-all local-other-guide')}
  </section>`;
}

function localPage(path) {
  const [detail] = path.split('/');
  const tours = detail === 'tours';
  const tabs = `<nav class="local-tabs" aria-label="${t('local')}">
    <a href="#local/food"${tours ? '' : ' aria-current="page"'}>${t('diningTab')}</a>
    <a href="#local/tours"${tours ? ' aria-current="page"' : ''}>${t('homeTours')}</a>
  </nav>`;
  const header = tours ? coursePicker() : pageHeading('LOCAL NOTES / FOOD & CAFÉS',t('food'),t('localFoodIntro'));
  return tabs + header + localDirectory(tours);
}

function getRoute() {
  const fragment = location.hash.slice(1);
  if (fragment === 'local') return 'local/food';
  if (fragment === 'guide/parking') return 'location/parking';
  if (extraRoutes.includes(fragment) || navigation.some(([name]) => name === fragment) || guides.some(({ id }) => `guide/${id}` === fragment)) return fragment;
  if (facilityAreas.has(fragment) || facilityDevices.has(fragment)) return fragment;
  return 'home';
}

function menuLinks() {
  const tourCount = sights.length;
  const entries = [
    ['home','home',t('home'),localize(['어보드 처음 화면','ABODE home page','ABODEのホーム画面','ABODE 首页','ABODE 首頁'])],
    ['rooms','photos',localize(['객실 둘러보기','Room gallery','客室ギャラリー','浏览客房','瀏覽客房']),localize(['공용 공간·객실·욕실 사진','Shared areas, rooms and bathrooms','共用スペース・客室・浴室の写真','公共空间、客房与浴室照片','公共空間、客房與浴室照片'])],
    ['location','map',t('location'),localize(['공항과 역에서 숙소까지','From the airports and stations','空港・駅から宿まで','从机场及车站前往住宿','從機場及車站前往住宿'])],
    ['location/airport','plane',t('airportReturn'),localize(['숙소에서 인천·김포공항까지','From ABODE to Incheon or Gimpo','宿から仁川・金浦空港まで','从住宿前往仁川或金浦机场','從住宿前往仁川或金浦機場'])],
    ['guide/check-in','entry',localize(['체크인 · 체크아웃 안내','Check-in and check-out','チェックイン・チェックアウト','入住与退房指南','入住與退房指南']),localize(['입실·퇴실 방법과 이용 안내','Arrival and departure instructions','入室・退室の手続きとご案内','入住、退房方式及使用指南','入住、退房方式及使用指南'])],
    ['guide/wifi','wifi','Wi-Fi',localize(['네트워크 정보와 연결 방법','Network details and how to connect','ネットワーク情報と接続方法','网络信息与连接方法','網路資訊與連線方法'])],
    ['guide/facilities','appliances',localize(['냉난방 · 주방기기 · 비품 안내','Appliances and supplies','冷暖房・キッチン家電・備品','冷暖设备、厨房电器与备品','冷暖設備、廚房家電與備品']),localize(['냉난방·주방기기·객실 비품 안내','Heating, kitchen appliances and room supplies','冷暖房・キッチン家電・客室備品のご案内','冷暖设备、厨房电器与客房备品','冷暖設備、廚房家電與客房備品'])],
    ['guide/laundry','laundry',localize(['세탁 안내','Laundry guide','ランドリー案内','洗衣指南','洗衣指南']),localize(['세탁기·건조기 사용법','How to use the washer and dryer','洗濯機・乾燥機の使い方','洗衣机与烘干机用法','洗衣機與烘乾機用法'])],
    ['guide/waste','waste',localize(['쓰레기 배출','Waste disposal','ごみの出し方','垃圾投放','垃圾投放']),localize(['분리수거와 배출 안내','Sorting and disposal instructions','分別とごみ出しのご案内','垃圾分类与投放指南','垃圾分類與投放指南'])],
    ['guide/rules','list',localize(['숙소 이용 규칙','House rules','宿泊ルール','住宿规则','住宿規則']),localize(['함께 지키는 숙소 이용 규칙','House rules for all guests','皆さまにお守りいただくルール','全体住客须遵守的规则','全體住客須遵守的規則'])],
    ['local/food','food',localize(['주변 맛집','Nearby restaurants','周辺の飲食店','周边美食','周邊美食']),localize(['어보드가 고른 주변 맛집','Local dining picked by ABODE','ABODEが選んだ周辺の飲食店','ABODE 精选周边餐厅','ABODE 精選周邊餐廳'])],
    ['local/tours','compass',localize(['추천 근교 투어','Recommended local tours','おすすめ近郊ツアー','推荐周边游','推薦周邊遊']),localize([`서울에서 만나는 추천 ${tourCount}곳`,`${tourCount} places to explore in Seoul`,`ソウルのおすすめ ${tourCount} か所`,`首尔 ${tourCount} 个推荐去处`,`首爾 ${tourCount} 個推薦去處`])],
  ];
  const active = route.startsWith('location/') && sectionTargets[route] ? 'location' : route.split('/').slice(0,2).join('/');
  return entries.map(([href,symbol,title,hint]) => `<a href="#${href}"${active === href ? ' aria-current="page"' : ''}><span class="drawer-icon">${icon(symbol)}</span><span class="drawer-copy"><strong>${title}</strong><small>${hint}</small></span>${icon('right')}</a>`).join('');
}

function renderChrome() {
  const active = route.split('/')[0];
  const bottom = document.querySelector('#bottom');
  document.documentElement.lang = language;
  document.querySelector('.skip').textContent = t('skip');
  document.querySelector('.topbar .wordmark').setAttribute('aria-label', `${t('brand')} · ${t('home')}`);
  document.querySelector('.menu-trigger').setAttribute('aria-label', t('menuOpen'));
  languagePicker.querySelector('summary').setAttribute('aria-label', t('language'));
  document.querySelector('#active-language').textContent = languages.find(({ code }) => code === language).short;
  document.querySelector('#language-options').innerHTML = languages.map(({ code, name }) => `<button type="button" lang="${code}" data-action="language" data-value="${code}" aria-pressed="${code === language}">${name}</button>`).join('');
  bottom.setAttribute('aria-label',t('quick'));
  bottom.innerHTML = navigation.filter(([name]) => name !== 'location').map(([name, symbol]) => {
    const target = name === 'local' ? 'local/food' : name;
    return `<a href="#${target}"${active === name ? ' aria-current="page"' : ''}>${icon(symbol)}<span>${t(name)}</span></a>`;
  }).join('');
  bottom.hidden = false;
  menu.innerHTML = `<div class="drawer-inner"><div class="drawer-header"><h2 id="menu-label" class="visually-hidden">${t('menu')}</h2><div class="drawer-brand">${brandMark}</div>${iconAction('close-menu','close',t('menuClose'),'icon-button drawer-close')}</div><nav aria-label="${t('menu')}">${menuLinks()}</nav><div class="drawer-footer"><strong>STAY ABODE</strong><small>SEOUL · SEOGYO</small></div></div>`;
  helpTrigger.innerHTML = `${icon('message')}<span>${t('helpTitle')}</span>`;
  helpTrigger.hidden = false;
  const credits = route === 'home' || route.startsWith('local') ? localPhotoCredits() : '';
  helpPanel.innerHTML = `<div class="help-panel-inner"><div class="help-panel-head"><h2 id="help-title">${t('helpTitle')}</h2>${iconAction('close-help','close',t('close'),'icon-button')}</div>${helpForm('dialog-help-query')}${credits}</div>`;
  lightbox.setAttribute('aria-label',t('enlarge'));
}

function updateTopbar() {
  const isHome = route === 'home';
  document.querySelector('#topbar').classList.toggle('over-photo',isHome && window.scrollY < 44);
  document.querySelector('#bottom').classList.toggle('over-cover',isHome && window.scrollY < 120);
  helpTrigger.classList.toggle('over-cover',isHome && window.scrollY < 120);
}

function jumpToSection(target, focus = false) {
  target.scrollIntoView({ block:'start', behavior:'instant' });
  if (focus) target.focus({ preventScroll:true });
}

function render({ resetScroll = false, focus = false } = {}) {
  const before = route;
  route = getRoute();
  if (route !== before) {
    if (before.startsWith('local/') && route.startsWith('local/')) {
      const tab = before.split('/').slice(0,2).join('/');
      localSelections.set(tab, { placeQuery, placeFilter, selectedCourse });
    } else {
      localSelections.clear();
    }
    const saved = localSelections.get(route);
    placeQuery = saved?.placeQuery ?? '';
    placeFilter = saved?.placeFilter ?? 'all';
    selectedCourse = route.startsWith('local/tours/') ? route.split('/')[2] : saved?.selectedCourse ?? null;
  }
  const homeTitle = language === 'ko' ? '스테이 어보드 · STAY ABODE | 서울 서교동 숙소' : 'STAY ABODE | A stay in Seogyo, Seoul';
  renderChrome();
  const pages = { home, rooms:roomsPage, location:locationPage, guide:guidePage, local:localPage, booking:() => bookingBlock(true) + faqBlock() };
  const [key,...segments] = route.split('/');
  main.dataset.page = route;
  const selectedEvent = main.querySelector('.event-card[aria-current="true"]')?.dataset.event;
  main.innerHTML = pages[key](segments.join('/')) + siteFooter();
  if (key === 'home') renderLocalEvents(language, icon, selectedEvent);
  document.title = route === 'home' ? homeTitle : `${main.querySelector('h1').textContent.replace(/\s+/g,' ')} · STAY ABODE`;
  const search = document.querySelector('#place-query');
  if (search) search.value = placeQuery;
  main.classList.toggle('internal', key !== 'home');
  const sectionId = route === 'home' && location.hash === '#localEvents' ? 'localEvents' :
    sectionTargets[route] ?? facilityDevices.get(route)?.sectionTarget;
  const target = sectionId ? document.getElementById(sectionId) : null;
  if (target && !target.hidden) jumpToSection(target,focus);
  else {
    if (resetScroll) window.scrollTo({ top:0, behavior:'instant' });
    if (focus) {
      const returnDevice = facilityDevices.get(before)?.device;
      const returnTile = returnDevice ? document.getElementById(`facility-link-${returnDevice.id}`) : null;
      const activeArea = main.querySelector('.facility-tabs [aria-current="page"], .local-tabs [aria-current="page"]');
      const activeTab = main.querySelector('.checkin-tabs [aria-selected="true"]');
      (returnTile ?? activeArea ?? activeTab ?? main).focus({ preventScroll:true });
    }
  }
  updateTopbar();
}

function showSlide(index) {
  slideIndex = (index + cover.length) % cover.length;
  const { id, position } = cover[slideIndex];
  const coverImage = document.querySelector('#hero-image');
  coverImage.src = imagePath(id);
  coverImage.alt = caption(id);
  coverImage.style.setProperty('--position', position);
  document.querySelectorAll('.slide-indicators button').forEach((button, i) => button.setAttribute('aria-pressed', i === slideIndex));
  document.querySelector('#slide-count').textContent = `${formatNumber(slideIndex + 1)} / ${formatNumber(cover.length)}`;
}

function displayPhoto(index) {
  lightboxIndex = (index + lightboxPhotos.length) % lightboxPhotos.length;
  const photo = lightboxPhotos[lightboxIndex];
  lightbox.querySelector('img').src = imagePath(photo.id);
  lightbox.querySelector('img').alt = [photo.alt ?? caption(photo.id), directPanelLabels[photo.id]].filter(Boolean).join(' · ');
  lightbox.querySelector('.lightbox-markers').innerHTML = photoMarkers(photo.marks ?? []);
  const description = lightbox.querySelector('.lightbox-description');
  description.hidden = !photo.description;
  description.textContent = photo.description ?? '';
  lightbox.querySelector('#photo-count').textContent = `${formatNumber(lightboxIndex + 1)} / ${formatNumber(lightboxPhotos.length)}`;
}

function openPhotoViewer(items, selectedIndex = 0) {
  lightboxPhotos = items;
  lightbox.innerHTML = `<div class="lightbox-inner" data-swipe="lightbox"><div class="lightbox-head">${iconAction('close-photo','close',t('close'),'icon-button')}</div>
    <figure><div class="lightbox-image"><img alt=""><div class="lightbox-markers" aria-hidden="true"></div></div>
      <figcaption><span class="lightbox-description" hidden></span><span id="photo-count" aria-live="polite"></span></figcaption></figure>
    <div class="lightbox-controls"${lightboxPhotos.length === 1 ? ' hidden' : ''}>${iconAction('photo-step','left',t('prev'),'icon-button','-1')}${iconAction('photo-step','right',t('next'),'icon-button','1')}</div></div>`;
  displayPhoto(selectedIndex);
  lightbox.showModal();
}

function updateFilter(button, update) {
  button.closest('.filters').querySelectorAll('button').forEach((node) => node.setAttribute('aria-pressed', node === button));
  update();
}

function updatePlaceSearch(value) {
  placeQuery = value;
  const { count, html } = placeResults(route.startsWith('local/tours'));
  document.querySelector('#place-count').textContent = count;
  document.querySelector('#places').innerHTML = html;
}

function selectCourse(id, returnFocus = null) {
  selectedCourse = id;
  main.querySelectorAll('[data-action="day-course"]').forEach((button) =>
    button.setAttribute('aria-expanded',button.dataset.value === id));
  const panel = document.getElementById('local-course-detail');
  panel.hidden = !id;
  panel.innerHTML = id ? courseDetail(courseById.get(id)) : '';
  const target = id ? panel : main.querySelector(`[data-action="day-course"][data-value="${returnFocus}"]`);
  jumpToSection(target,true);
}

async function copyText(value, success, failure) {
  const toast = document.querySelector('#toast');
  try {
    await navigator.clipboard.writeText(value);
    toast.textContent = t(success);
  } catch {
    toast.textContent = t(failure);
  }
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2500);
}

document.addEventListener('click', (event) => {
  if (languagePicker.open && !event.target.closest('#language')) languagePicker.open = false;
  if (event.target.closest('.skip')) {
    event.preventDefault();
    main.focus();
    return;
  }
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) {
    if (menu.open) menu.close();
    if (helpPanel.open) helpPanel.close();
    if (anchor.hash === location.hash && ['#home','#local/food','#local/tours'].includes(anchor.hash)) {
      event.preventDefault();
      window.scrollTo({ top:0, behavior:'instant' });
    }
    if (anchor.hash === location.hash && sectionTargets[route]) {
      const target = document.getElementById(sectionTargets[route]);
      if (target) {
        event.preventDefault();
        jumpToSection(target,true);
      }
    }
  }
  if (event.target === menu) menu.close();
  if (event.target === lightbox) lightbox.close();
  if (event.target === helpPanel) helpPanel.close();
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const value = button.dataset.value;
  switch (button.dataset.action) {
    case 'menu':
      menu.showModal();
      button.setAttribute('aria-expanded', 'true');
      break;
    case 'close-menu': menu.close(); break;
    case 'open-help': helpPanel.showModal(); break;
    case 'close-help': helpPanel.close(); break;
    case 'help-topic':
      showHelp(button.closest('.help-widget'),helpTopics.filter((topic) => topic.id === value));
      break;
    case 'language':
      language = value;
      try { localStorage.setItem('abode-language', language); } catch { /* Storage is optional. */ }
      languagePicker.open = false;
      render();
      languagePicker.querySelector('summary').focus({ preventScroll:true });
      break;
    case 'discover': document.querySelector('#quick-help').scrollIntoView({ block:'start' }); break;
    case 'slide': showSlide(slideIndex + Number(value)); break;
    case 'select-slide': showSlide(Number(value)); break;
    case 'copy-address': void copyText(address,'copied','copyError'); break;
    case 'copy-network': void copyText(value,'networkCopied','networkCopyError'); break;
    case 'gallery-filter':
      galleryFilter = value;
      updateFilter(button, () => { document.querySelector('#photo-cards').innerHTML = photoCards(); });
      break;
    case 'local-filter':
      placeFilter = value;
      updateFilter(button, () => updatePlaceSearch(placeQuery));
      break;
    case 'day-course': selectCourse(selectedCourse === value ? null : value,value); break;
    case 'course-close': selectCourse(null,value); break;
    case 'course-directory': jumpToSection(document.getElementById('local-directory'),true); break;
    case 'parking-photo':
      openPhotoViewer(parkingInfo.photos.map(({ id,alt }) => ({ id,alt:localize(alt),description:localize(alt) })),Number(value));
      break;
    case 'local-photo': {
      const photo = localPhotos[value];
      const alt = localize(photo.alt);
      openPhotoViewer([{ id:photo.id,alt,description:alt }]);
      break;
    }
    case 'photo': {
      const items = visiblePhotos();
      openPhotoViewer(items,items.findIndex(({ id }) => id === value));
      break;
    }
    case 'device-photo': {
      const gallery = button.closest('[data-device-gallery]');
      const items = deviceSlides.get(gallery.dataset.deviceGallery).map((slide) => ({
        ...slide, alt:localize(slide.caption) ?? '', description:deviceSlideLabel(slide),
      }));
      openPhotoViewer(items,Number(value));
      break;
    }
    case 'device-slide':
      if (button.getAttribute('aria-disabled') !== 'true') showDeviceSlide(button.closest('[data-device-carousel]'),Number(value));
      break;
    case 'device-jump': jumpToSection(document.getElementById(`device-${value}`),true); break;
    case 'photo-step': displayPhoto(lightboxIndex + Number(value)); break;
    case 'close-photo': lightbox.close(); break;
  }
});

document.addEventListener('submit', (event) => {
  if (event.target.matches('[data-help-form]')) {
    event.preventDefault();
    const widget = event.target.closest('.help-widget');
    const value = event.target.elements.query.value;
    if (normalize(value)) showHelp(widget,matchHelp(value));
    else widget.querySelector('.help-results').replaceChildren();
  }
  if (event.target.matches('[data-place-form]')) {
    event.preventDefault();
    updatePlaceSearch(event.target.querySelector('input').value);
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'place-query') updatePlaceSearch(event.target.value);
});

document.addEventListener('change', (event) => {
  if (event.target.id !== 'room-filter') return;
  galleryRoom = event.target.value;
  galleryFilter = 'all';
  document.querySelector('.gallery-filters').innerHTML = galleryFilters();
  document.querySelector('#photo-cards').innerHTML = photoCards();
  document.querySelector('#room-filter').focus({ preventScroll:true });
});

menu.addEventListener('close', () => document.querySelector('.menu-trigger').setAttribute('aria-expanded','false'));

document.addEventListener('keydown', (event) => {
  const tab = event.target.closest('.checkin-tabs [role="tab"]');
  if (tab && ['ArrowLeft','ArrowRight','Home','End',' '].includes(event.key)) {
    event.preventDefault();
    const tabs = [...tab.parentElement.children];
    const next = { ArrowLeft:-1, ArrowRight:1, ' ':0 }[event.key];
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (tabs.indexOf(tab) + next + tabs.length) % tabs.length;
    tabs[index].click();
    return;
  }
  if (event.key === 'Escape' && languagePicker.open) {
    languagePicker.open = false;
    languagePicker.querySelector('summary').focus();
  }
  if (lightbox.open && ['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault();
    displayPhoto(lightboxIndex + (event.key === 'ArrowRight' ? 1 : -1));
  } else if (['ArrowLeft','ArrowRight'].includes(event.key)) {
    const carousel = event.target.closest('[data-device-carousel]');
    if (carousel) {
      event.preventDefault();
      showDeviceSlide(carousel,event.key === 'ArrowRight' ? 1 : -1);
    }
  }
});

main.addEventListener('scroll', (event) => {
  if (event.target.matches('.device-track')) updateDeviceSlide(event.target);
}, { capture:true, passive:true });

let touchStart;
document.addEventListener('touchstart', (event) => {
  const surface = event.target.closest('[data-swipe]');
  if (!surface || event.touches.length !== 1) return;
  const { clientX, clientY } = event.touches[0];
  touchStart = { clientX, clientY, surface:surface.dataset.swipe };
}, { passive:true });
document.addEventListener('touchend', (event) => {
  if (!touchStart) return;
  const { clientX, clientY, surface } = touchStart;
  touchStart = undefined;
  const x = event.changedTouches[0].clientX - clientX;
  const y = event.changedTouches[0].clientY - clientY;
  if (Math.abs(x) < 45 || Math.abs(x) <= Math.abs(y)) return;
  const offset = x < 0 ? 1 : -1;
  if (surface === 'hero' && route === 'home') showSlide(slideIndex + offset);
  if (surface === 'lightbox' && lightbox.open) displayPhoto(lightboxIndex + offset);
}, { passive:true });
document.addEventListener('touchcancel', () => { touchStart = undefined; }, { passive:true });

window.addEventListener('scroll', updateTopbar, { passive:true });
function refreshEventTimes() {
  if (!document.hidden && route === 'home') renderLocalEvents(language, icon);
}
window.addEventListener('pageshow', refreshEventTimes);
document.addEventListener('visibilitychange', refreshEventTimes);
setInterval(refreshEventTimes, 60000);
window.addEventListener('hashchange', () => {
  if (menu.open) menu.close();
  if (lightbox.open) lightbox.close();
  if (helpPanel.open) helpPanel.close();
  render({ resetScroll:true, focus:true });
});
render();
