/* ==========================================================================
   STILFY — ПЕРЕКЛЮЧАТЕЛЬ «ТЕХНИЧЕСКИЕ РАБОТЫ»
   --------------------------------------------------------------------------
   Подключается в Tilda: Настройки сайта → Ещё → HTML-код для вставки внутрь HEAD.

   Перед этим скриптом в HEAD стоит одна строка-флаг:
       <script>window.STILFY_MAINT = true;</script>    → техработы ВКЛЮЧЕНЫ
       <script>window.STILFY_MAINT = false;</script>   → выключены (сайт как обычно)
   Если флага нет совсем — скрипт ничего не делает.

   Когда флаг true — все посетители со всех страниц уводятся на /tech-raboty
   (страница сделана блоком из tech-raboty.html).

   Себя пустить на сайт во время работ (нужен секретный ключ, без него ?maint=off не работает):
       https://stilfy.ru/?maint=off&key=КЛЮЧ   — пропуск на 12 часов (запоминается в этом браузере)
       https://stilfy.ru/?maint=on             — снять пропуск
   Ключ хранится ниже в переменной BYPASS_SECRET — меняйте его, если ссылка куда-то утекла.

   Поисковые роботы не перебрасываются (видят сайт как обычно).
   Превью в редакторе Tilda (домен *.tilda.ws) не трогаем.
   ========================================================================== */
(function () {
  'use strict';

  var MAINT_URL = 'https://stilfy.ru/tech-raboty';
  var MAINT_PATH = '/tech-raboty';
  var BYPASS_KEY = 'stilfy_maint_bypass';
  var BYPASS_TTL = 12 * 60 * 60 * 1000;   /* 12 часов */
  var BYPASS_SECRET = 'sfm-5d4d9968';   /* секретный ключ для ?maint=off&key=... */
  var BOT_RE = /bot|google|yandex|baidu|bing|msn|duckduckbot|teoma|slurp|crawler|spider|crawling|facebook|lighthouse/i;

  function readBypass() {
    try {
      var ts = parseInt(localStorage.getItem(BYPASS_KEY) || '0', 10);
      if (!ts) return false;
      if (ts < Date.now()) { localStorage.removeItem(BYPASS_KEY); return false; }
      return true;
    } catch (e) { return false; }
  }
  function writeBypass() { try { localStorage.setItem(BYPASS_KEY, String(Date.now() + BYPASS_TTL)); } catch (e) {} }
  function clearBypass() { try { localStorage.removeItem(BYPASS_KEY); } catch (e) {} }

  /* ?maint=off&key=КЛЮЧ / ?maint=on — пропуск для себя.
     Без правильного ключа ?maint=off ничего не даёт: посторонний по ссылке не пройдёт. */
  var mode = '';
  try {
    var mm = /[?&]maint=(off|on)\b/i.exec(location.search);
    if (mm) mode = mm[1].toLowerCase();
  } catch (e) {}
  if (mode === 'on') {
    clearBypass();
  } else if (mode === 'off') {
    var k = '';
    try { var km = /[?&]key=([^&#]+)/.exec(location.search); if (km) k = decodeURIComponent(km[1]); } catch (e) {}
    if (k && k === BYPASS_SECRET) writeBypass();
  }
  if (mode) {
    try {
      var qs = location.search
        .replace(/([?&])maint=(off|on)\b/i, '$1')
        .replace(/([?&])key=[^&#]*/i, '$1')
        .replace(/[?&](?=&|$)/g, '').replace(/[?&]+$/, '').replace(/\?&/, '?').replace(/&&+/g, '&');
      if (qs === '?') qs = '';
      history.replaceState(null, '', location.pathname + qs + location.hash);
    } catch (e) {}
  }

  /* превью в редакторе Тильды не трогаем */
  try { if (/(^|\.)tilda\.ws$/i.test(location.hostname)) return; } catch (e) {}

  /* саму страницу техработ не перебрасываем (иначе зациклится) */
  var path = location.pathname.replace(/\/+$/, '');
  if (path === MAINT_PATH) return;

  if (window.STILFY_MAINT !== true) return;              /* выключатель */
  if (readBypass()) return;                               /* пропуск для себя */
  if (BOT_RE.test(navigator.userAgent || '')) return;     /* роботы видят сайт */

  try { sessionStorage.setItem('stilfy_maint_from', location.pathname + location.search); } catch (e) {}
  location.replace(MAINT_URL);
})();
