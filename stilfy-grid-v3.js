/* ============================================================
   STILFY — РАСКЛАДКА КАТАЛОГА
   Версия: grid-2026-12-16c
   Файл: stilfy-grid-v3.js

   ЧТО ИСПРАВЛЕНО В ВЕРСИИ b (по скриншоту: одна карточка в ряд).
   Скрипт ставил сетку на контейнер .js-store-grid-cont, но Tilda кладёт
   карточки не прямо в него, а внутрь одного вложенного обёрточного блока.
   В контейнере оказывался ровно один ребёнок — сетка честно строила
   четыре колонки, и весь этот единственный блок попадал в первую,
   а карточки внутри него шли друг под другом.
   Теперь скрипт находит все карточки, вычисляет их ОБЩЕГО родителя и
   ставит сетку именно на него. Работает и когда карточки лежат прямо
   в контейнере, и когда они завёрнуты на любую глубину.

   ЧТО ИСПРАВЛЕНО В ВЕРСИИ c:
   Наблюдатель за перерисовкой следил за ВСЕМИ вложенными изменениями
   (subtree: true). Когда stilfy-v47.js переносил карточки, объединяя
   размеры в группы, наблюдатель считал это перестройкой и тут же
   пересчитывал сетку. Получалась гонка: группировка не успевала
   завершиться, часть карточек оставалась необработанной и выглядела
   как дубли без размеров. Теперь наблюдатель отключён, а пересчёт идёт
   по расписанию и по кликам. Скрипт также не трогает контейнер
   предзагрузки и скрытые карточки.

   Подключение — сразу после стилей темы:
     <script src="https://cdn.jsdelivr.net/gh/stereodef-ozon/stilfy@main/stilfy-grid-v3.js"></script>

   Настройки ниже. Меняйте только числа.
   ============================================================ */

(function () {
  'use strict';

  /* --- настройки ------------------------------------------------ */
  var GRID_SELECTOR = '.js-store-grid-cont'; /* контейнер сетки каталога  */
  var CARD_SELECTOR = '.t-store__card';      /* сама карточка             */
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

  /* Снимаем инлайновые размеры, которые ставит магазин Tilda.
     Без этого наши правила проигрывают: инлайн-стиль сильнее CSS. */
  function resetInline(el) {
    if (!el || !el.style) return;
    el.style.setProperty('width', 'auto', 'important');
    el.style.setProperty('max-width', 'none', 'important');
    el.style.setProperty('min-width', '0', 'important');
    el.style.setProperty('flex', 'none', 'important');
    el.style.setProperty('float', 'none', 'important');
    el.style.setProperty('margin', '0', 'important');
    el.style.setProperty('padding', '0', 'important');
  }

  /* Ищем элемент, в котором лежат сами карточки — общий родитель.
     Это ключевой момент: он может быть вложен в контейнер на любую
     глубину, поэтому ориентируемся на карточки, а не на контейнер. */
  function findGridTarget(grid) {
    var cards = [];
    try {
      cards = Array.prototype.slice.call(grid.querySelectorAll(CARD_SELECTOR));
    } catch (e) {
      return { target: grid, cards: [] };
    }

    if (!cards.length) return { target: grid, cards: [] };

    /* общий родитель всех карточек */
    var parent = cards[0].parentElement;
    for (var i = 1; i < cards.length; i++) {
      if (cards[i].parentElement !== parent) { parent = null; break; }
    }

    /* Если карточки лежат в разных обёртках — берём контейнер,
       а точнее его ближайшего потомка, у которого детей больше одного. */
    if (!parent) {
      parent = grid;
      while (parent.children.length === 1 && parent.children[0].children.length > 1) {
        parent = parent.children[0];
      }
    }

    return { target: parent || grid, cards: cards };
  }

  function isPreloader(el) {
    var c = (el && el.className) || '';
    return String(c).indexOf('preloader') !== -1;
  }

  function apply() {
    var grid = document.querySelector(GRID_SELECTOR);
    if (!grid) return;
    /* Контейнер предзагрузки содержит карточки-заглушки.
       Их раскладывать не нужно — иначе они попадают в общий поток
       и выглядят как дубли товаров. */
    if (isPreloader(grid) || grid.closest('.js-store-grid-cont-preloader')) return;

    var found = findGridTarget(grid);
    var target = found.target;
    var cards = found.cards;
    if (!cards.length) return;

    /* 1. Снимаем инлайновые ширины: у контейнера, у цели и у ячеек. */
    resetInline(grid);
    Array.prototype.forEach.call(grid.children, resetInline);
    resetInline(target);
    Array.prototype.forEach.call(target.children, resetInline);

    /* 2. Контейнер должен занимать всю ширину и не мешать. */
    grid.style.setProperty('display', 'block', 'important');
    grid.style.setProperty('width', '100%', 'important');
    grid.style.setProperty('max-width', 'none', 'important');
    grid.style.setProperty('float', 'none', 'important');

    /* 3. Сетка — на общем родителе карточек. */
    var cols = colsForWidth(window.innerWidth);
    target.style.setProperty('display', 'grid', 'important');
    target.style.setProperty('grid-template-columns', 'repeat(' + cols + ', minmax(0, 1fr))', 'important');
    target.style.setProperty('gap', ROW_GAP + 'px ' + COL_GAP + 'px', 'important');
    target.style.setProperty('width', '100%', 'important');
    target.style.setProperty('max-width', 'none', 'important');
    target.style.setProperty('padding-left', SIDE_PADDING + 'px', 'important');
    target.style.setProperty('padding-right', SIDE_PADDING + 'px', 'important');
    target.style.setProperty('box-sizing', 'border-box', 'important');
    target.style.setProperty('align-items', 'start', 'important');
    target.style.setProperty('font-size', '14px', 'important');

    /* 4. Каждая карточка — ровно в свою ячейку, 100% ширины. */
    cards.forEach(function (card) {
      /* скрытые карточки (их прячет stilfy-v47.js при группировке)
         не трогаем, иначе они могут проявиться в сетке */
      if (card.style.display === 'none') return;
      card.style.setProperty('width', '100%', 'important');
      card.style.setProperty('max-width', '100%', 'important');
      card.style.setProperty('min-width', '0', 'important');
      card.style.setProperty('float', 'none', 'important');
      card.style.setProperty('margin', '0', 'important');
      card.style.removeProperty('height');
    });

    /* 5. Промежуточные обёртки вокруг карточки не должны мешать. */
    cards.forEach(function (card) {
      var p = card.parentElement;
      var guard = 0;
      while (p && p !== target && guard < 4) {
        p.style.setProperty('width', '100%', 'important');
        p.style.setProperty('max-width', '100%', 'important');
        p.style.setProperty('float', 'none', 'important');
        p = p.parentElement;
        guard++;
      }
    });

    grid.setAttribute('data-stilfy-grid', cols + 'col');
    target.setAttribute('data-stilfy-grid-target', '1');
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
    [120, 300, 600, 1000, 1600, 2400, 3500, 5000].forEach(function (t) {
      setTimeout(apply, t);
    });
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

  /* Наблюдатель за перерисовкой ОТКЛЮЧЁН намеренно.
     Раньше он следил за всеми вложенными изменениями (subtree: true).
     Когда stilfy-v47.js переносил карточки, объединяя варианты в группы,
     наблюдатель принимал это за перестройку сетки и пересчитывал её
     в тот же момент. Группировка не успевала закончиться — часть карточек
     оставалась без размеров и выглядела как дубли.
     Теперь раскладка применяется по расписанию (см. boot) и по кликам. */
  document.addEventListener('DOMContentLoaded', watch);
  if (document.readyState !== 'loading') watch();

  /* Клик по категории, фильтру, «показать ещё» или корзине —
     сетка перестраивается, повторяем раскладку. */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.t-store__parts-switch-btn') ||
        t.closest('.js-store-parts-switch') ||
        t.closest('.t-store__load-more-btn') ||
        t.closest('.t706')) {
      schedule(250);
      setTimeout(apply, 700);
    }
  }, true);

  /* Публичный пересчёт и диагностика для консоли:
       stilfyGridApply()  — применить заново
       stilfyGridDebug()  — показать структуру, если что-то не так   */
  window.stilfyGridApply = apply;
  window.stilfyGridDebug = function () {
    var grid = document.querySelector(GRID_SELECTOR);
    if (!grid) return 'Контейнер .js-store-grid-cont не найден';
    var found = findGridTarget(grid);
    return {
      контейнер: grid.className,
      детейВКонтейнере: grid.children.length,
      кудаСтавимСетку: found.target === grid ? 'сам контейнер' : found.target.className,
      карточек: found.cards.length,
      родительКарточек: found.cards[0] ? found.cards[0].parentElement.className : '—',
      колонокСейчас: getComputedStyle(found.target).gridTemplateColumns,
      ширинаКарточки: found.cards[0] ? Math.round(found.cards[0].getBoundingClientRect().width) : 0
    };
  };
})();
