(() => {
  'use strict';
  const configs = [
    {id:'tr',country:'Türkiye',flag:'🇹🇷',accent:'#d51d32',events:[
      {label:'Nevruz Bayramı',date:'21 Mart'},{label:'Ramazan Bayramı',date:'9–11 Mart'},{label:'Kurban Bayramı',date:'16–19 Mayıs'},
      {label:'Ulusal Egemenlik ve Çocuk Bayramı',date:'23 Nisan'},{label:'Cumhuriyet Bayramı',date:'29 Ekim'},{label:'Zafer Bayramı',date:'30 Ağustos'}]},
    {id:'az',country:'Azərbaycan',flag:'🇦🇿',accent:'#168acb',events:[
      {label:'Novruz Bayramı',date:'20–24 Mart'},{label:'Ramazan Bayramı',date:'9–10 Mart'},{label:'Qurban Bayramı',date:'16–17 May'},
      {label:'Uşaqlar Günü',date:'1 İyun'},{label:'Müstəqillik Günü',date:'28 May'},{label:'Zəfər Günü',date:'8 Noyabr'}]},
    {id:'gb',country:'United Kingdom',flag:'🇬🇧',accent:'#3544a1',events:[
      {label:'Christmas',date:'25 December'},{label:'Halloween',date:'31 October'},{label:'Bonfire Night',date:'5 November'},{label:'May Day',date:'3 May'}]},
    {id:'ru',country:'Россия',flag:'🇷🇺',accent:'#315aa7',events:[
      {label:'Новый год',date:'1 января'},{label:'Масленица',date:'8–14 марта'},{label:'Пасха',date:'2 мая'},{label:'День России',date:'12 июня'}]},
    {id:'de',country:'Deutschland',flag:'🇩🇪',accent:'#b77a2c',events:[
      {label:'Oktoberfest',date:'24 September – 10 October'},{label:'Weihnachten',date:'25 Dezember'},{label:'Ostern',date:'28 März'},
      {label:'Karneval',date:'8 Februar'},{label:'Erntedankfest',date:'3 Oktober'}]},
    {id:'pk',country:'Pakistan',flag:'🇵🇰',accent:'#17864b',events:[
      {label:'Ramazan Bayramı',date:'9 Mart'},{label:'Kurban Bayramı',date:'16 May'},{label:'Pakistan Independence Day',date:'14 August'},{label:'Basant Festival',date:'Şubat'}]},
    {id:'cn',country:'中国',flag:'🇨🇳',accent:'#d72a26',events:[
      {label:'Çin Yeni Yılı',date:'6 Şubat'},{label:'Fener Festivali',date:'20 Şubat'},{label:'Sonbahar Ortası Festivali',date:'15 Eylül'},{label:'Çin Ulusal Günü',date:'1 Ekim'}]},
    {id:'pl',country:'Polska',flag:'🇵🇱',accent:'#b52b4b',events:[
      {label:'Boże Narodzenie',date:'25 Grudnia'},{label:'Wielkanoc',date:'28 Marca'},{label:'Andrzejki',date:'29 Listopada'},{label:'Wianki',date:'21–26 Czerwca'}]},
    {id:'br',country:'Brasil',flag:'🇧🇷',accent:'#168b4a',events:[
      {label:'Rio Carnival',date:'8–9 Fevereiro'},{label:'Festa Junina',date:'24 Junho'},{label:'Páscoa',date:'28 Março'},{label:'Véspera de Ano Novo',date:'31 Dezembro'}]},
    {id:'ar',country:'Argentina',flag:'🇦🇷',accent:'#398fc4',events:[
      {label:'Pascua',date:'28 Marzo'},{label:'Día de la Independencia',date:'9 Julio'},{label:'Día de la Bandera',date:'20 Junio'},{label:'Navidad',date:'25 Diciembre'}]},
    {id:'es',country:'España',flag:'🇪🇸',accent:'#d23a28',events:[
      {label:'Semana Santa',date:'21–28 Marzo'},{label:'San Fermín',date:'6–14 Julio'},{label:'Las Fallas',date:'15–19 Marzo'},{label:'Navidad',date:'25 Diciembre'}]}
  ];
  const map = Object.fromEntries(configs.map(item => [item.id,item]));
  const STORE = 'am_manual_theme_v1';
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function removeHero() { document.getElementById('amHolidayHero')?.remove(); }
  function reset() {
    try { localStorage.removeItem(STORE); } catch (_) {}
    document.documentElement.removeAttribute('data-am-country');
    document.documentElement.style.removeProperty('--am-accent');
    document.documentElement.style.removeProperty('--am-wallpaper');
    document.getElementById('app')?.classList.remove('amThemeActive');
    document.title = 'AykhaannMusic';
    removeHero();
  }
  function apply(countryId, event) {
    if (!map[countryId] || !event) return;
    const data = {countryId,event};
    try { localStorage.setItem(STORE, JSON.stringify(data)); } catch (_) {}
    render(data);
  }
  function render(data) {
    const country = map[data.countryId];
    const app = document.getElementById('app');
    const home = document.getElementById('home');
    if (!country || !app || !home) return;
    app.classList.add('amThemeActive');
    document.documentElement.dataset.amCountry = country.id;
    document.documentElement.style.setProperty('--am-accent', country.accent);
    document.documentElement.style.setProperty('--am-wallpaper', `url("holiday-themes/${country.id}.webp")`);
    document.title = `${country.country} • ${data.event.label} | AykhaannMusic`;
    let hero = document.getElementById('amHolidayHero');
    if (!hero) { hero = document.createElement('section'); hero.id = 'amHolidayHero'; home.insertBefore(hero, home.firstChild); }
    hero.className = 'amHolidayHero';
    hero.setAttribute('aria-label', `${country.country} — ${data.event.label}`);
    hero.innerHTML = `<img class="amHolidayArtwork" src="holiday-themes/${country.id}.webp" alt="${escapeHTML(country.country)} bayram arayüzü"><div class="amHolidayOverlay"><span>${country.flag} ${escapeHTML(country.country)}</span><strong>${escapeHTML(data.event.label)}</strong><small>${escapeHTML(data.event.date)}</small></div><button type="button" class="amHolidayExit" aria-label="Normal görünüşə qayıt">✕ Normal görünüş</button>`;
    hero.querySelector('.amHolidayExit').addEventListener('click', () => {
      reset();
      document.querySelectorAll('.amThemeCard').forEach(card => card.classList.remove('selected'));
    });
  }
  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (data && map[data.countryId] && data.event && typeof data.event.label === 'string') render(data);
    } catch (_) { reset(); }
  }
  window.AMThemePicker = {configs,apply,reset};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', restore, {once:true});
  else restore();
})();
