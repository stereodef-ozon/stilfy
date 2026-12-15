/* ============================================================
   STILFY — РАСКЛАДКА КАТАЛОГА
   Версия: grid-2026-12-16a
   Файл: stilfy-grid.js

   Зачем этот файл существует.
   Магазин Tilda сам проставляет карточкам ширину инлайновым стилем
   сразу после отрисовки — и пересчитывает её при добавлении в корзину,
   смене фильтра, ресайзе. CSS с этим спорить не может: либо проигрывает
   инлайну, либо, если ставить !important на два уровня вложенности,
   перемножает проценты (25% от 25% = 6%) и карточки схлопываются —
   именно это случилось в предыдущей версии.

   Здесь задача решается на уровне DOM: скрипт дожидается отрисовки,
   снимает инлайновые ширины с ячеек и ставит свою сетку. Конфликта нет,
   потому что мы работаем с теми же элементами, но в реальном времени.

   Подключение — сразу после стилей темы:
     <script src="https://cdn.jsdelivr.net/gh/stereodef-ozon/stilfy@main/stilfy-grid.js"></script>

   Настройки ниже. Меняйте только числа.
   ============================================================ */

(function () {
  'use strict';

  /* --- настройки ------------------------------------------------ */
  var GRID_SELECTOR = '.js-store-grid-cont'; /* контейнер сетки каталога */
  var CARD_SELECTOR = '.t-store__card';      /* сама карточка            */
  var COL_GAP = 20;                          /* зазор между колонками, px */
  var ROW_GAP = 30;                          /* зазор между рядами, px    */
  var COLS_DESKTOP = 4;                      /* 4 в ряд на широком экране */
  var COLS_LAPTOP = 3;                       /* 1200px и уже              */
  var COLS_MOBILE = 2;                       /* 900px и уже               */
  var SIDE_PADDING = 24;                     /* отступ от краёв экрана, px */
  /* -------------------------------------------------------------- */

  function colsForWidth(w) {
    if (w < 900) return COLS_MOBILE;
    if (w < 1200) return COLS_LAPTOP;
    return COLS_DESKTOP;
  }

  function isVisible(el) {
    return el.getClientRects().length > 0;
  }

  function apply() {
    var grid = document.querySelector(GRID_SELECTOR);
    if (!grid) return;

    var kids = Array.prototype.slice.call(grid.children);
    if (!kids.length) return;

    /* 1. Снимаем инлайновые ширины и обнуляем старые правила раскладки.
          Именно из-за них карточки уезжали то в 5 в ряд, то в одну колонку. */
    kids.forEach(function (cell) {
      cell.style.setProperty('width', 'auto', 'important');
      cell.style.setProperty('max-width', 'none', 'important');
      cell.style.setProperty('min-width', '0', 'important');
      cell.style.setProperty('flex', 'none', 'important');
      cell.style.setProperty('float', 'none', 'important');
      cell.style.setProperty('margin', '0', 'important');
      cell.style.setProperty('padding', '0', 'important');
      cell.style.setProperty('display', 'block', 'important');
    });

    /* 2. Своя сетка: равные колонки на всю ширину экрана. */
    var cols = colsForWidth(window.innerWidth);
    grid.style.setProperty('display', 'grid', 'important');
    grid.style.setProperty('grid-template-columns', 'repeat(' + cols + ', minmax(0, 1fr))', 'important');
    grid.style.setProperty('gap', ROW_GAP + 'px ' + COL_GAP + 'px', 'important');
    grid.style.setProperty('width', '100%', 'important');
    grid.style.setProperty('max-width', 'none', 'important');
    grid.style.setProperty('padding-left', SIDE_PADDING + 'px', 'important');
    grid.style.setProperty('padding-right', SIDE_PADDING + 'px', 'important');
    grid.style.setProperty('box-sizing', 'border-box', 'important');
    grid.style.setProperty('align-items', 'start', 'important');

    /* 3. Карточка занимает всю ячейку — ровно 100%, без процентов внутри процентов. */
    Array.prototype.forEach.call(grid.querySelectorAll(CARD_SELECTOR), function (card) {
      card.style.setProperty('width', '100%', 'important');
      card.style.setProperty('max-width', '100%', 'important');
      card.style.removeProperty('height');
    });
  }

  /* --- запуск и повторные вызовы -------------------------------- */

  var timer = null;
  function schedule(delay) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(apply, typeof delay === 'number' ? delay : 60);
  }

  function boot() {
    schedule(0);
    /* Магазин дорисовывает карточки не сразу — добиваем через паузы. */
    [150, 400, 900, 1800, 3000].forEach(function (t) { setTimeout(apply, t); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('load', function () { schedule(0); });

  /* Ресайз — пересчитать число колонок */
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(apply, 150);
  });

  /* Следим за перерисовкой: фильтры, категории, пагинация, корзина */
  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.querySelector(GRID_SELECTOR);
    if (!grid || typeof MutationObserver === 'undefined') return;
    var mo = new MutationObserver(function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(apply, 80);
    });
    mo.observe(grid, { childList: true });
  });

  /* Клик по категории или фильтру — сетка перестраивается заново */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.t-store__parts-switch-btn') ||
        t.closest('.js-store-parts-switch') ||
        t.closest('.t-store__load-more-btn') ||
        t.closest('.t706')) {
      schedule(250);
    }
  }, true);

  /* Публичный пересчёт — если понадобится вызвать вручную из консоли:
     window.stilfyGridApply() */
  window.stilfyGridApply = apply;
})();
