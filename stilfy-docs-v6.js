/*!
 * STILFY — страница документов: вкладки «Правовые документы» / «Клиентам»
 * и разделы внутри них.
 *
 * КАК ПОДКЛЮЧИТЬ НА TILDA
 * -------------------------
 * 1) Загрузите этот файл в репозиторий stereodef-ozon/stilfy (ветка main),
 *    как вы делали со stilfy-v132.js.
 * 2) На странице /documents откройте «Настройки страницы» → «Ещё» →
 *    «HTML-код для HEAD» и добавьте одну строку:
 *
 *    <script src="https://cdn.jsdelivr.net/gh/stereodef-ozon/stilfy@main/stilfy-docs-v3.js?v=1"></script>
 *
 *    (либо вставьте эту же строку в блок T123 на странице — блок появится
 *     на месте этого T123-блока, если внутри него есть <div id="stilfy-docs"></div>)
 *
 * 3) Опубликуйте страницу.
 *
 * ГДЕ ПОЯВИТСЯ БЛОК
 * ------------------
 * - Если на странице есть <div id="stilfy-docs"></div> — блок встанет туда.
 * - Иначе — скрипт сам добавит блок сразу под шапкой, но ТОЛЬКО на страницах
 *   из списка CONFIG.paths (по умолчанию — /documents).
 *
 * КАК РЕДАКТИРОВАТЬ
 * ------------------
 * Всё, что нужно менять — в объекте CONFIG ниже.
 * - Чтобы добавить раздел: скопируйте блок { id: '...', title: '...', blocks: [...] }
 *   и поменяйте id, title и текст.
 * - id должен быть уникальным, латиницей, без пробелов (используется в ссылке #doc-...).
 * - Текст раздела — это HTML. Можно использовать <p>, <h2>, <h3>, <ul>, <li>,
 *   <strong>, <a href="...">, <table> и т.д.
 * - blocks — массив HTML-кусков текста. Всё содержимое раздела выводится в ОДНОМ
 *   общем белом блоке с тенью, текст выровнен по центру. Можно также писать html: '...'.
 */

(function () {
  'use strict';

  /* ============================================================
     НАСТРОЙКИ — меняйте здесь
     ============================================================ */

  var CONFIG = {

    // На каких страницах блок появляется сам (если нет <div id="stilfy-docs">).
    // Пути без домена. Пример: ['/oferta', '/dostavka']
    paths: ['/documents'],

    // Где блок выводить НЕЛЬЗЯ (даже если скрипт подключён в шапке сайта)
    excludePaths: ['/oferta'],

    // Необязательно: id старых Tilda-блоков, которые нужно скрыть на этих страницах.
    // Например, старый текст оферты: ['rec6305955601']
    hideRecords: [],

    // Вкладки верхнего уровня и разделы внутри них
    groups: [
      {
        id: 'legal',
        title: 'Правовые документы',
        sections: [
          {
            id: 'offer',
            title: 'Публичная оферта',
            blocks: [
              '<h2>Публичная оферта</h2>' +
              '<p>Здесь будет вступительный текст документа. Замените этот текст на свой.</p>',
              '<h3>1. Общие положения</h3>' +
              '<p>Текст пункта. Замените на свой.</p>' +
              '<h3>2. Предмет договора</h3>' +
              '<p>Текст пункта. Замените на свой.</p>'
            ]
          },
          {
            id: 'privacy',
            title: 'Политика конфиденциальности',
            blocks: [
              '<h2>Политика конфиденциальности</h2>' +
              '<p>Здесь будет текст раздела «Политика конфиденциальности».</p>'
            ]
          },
          {
            id: 'consent',
            title: 'Согласие на обработку данных',
            blocks: [
              '<h2>Согласие на обработку персональных данных</h2>' +
              '<p>Здесь будет текст раздела «Согласие на обработку данных».</p>'
            ]
          },
          {
            id: 'terms',
            title: 'Условия использования сайта',
            blocks: [
              '<h2>Условия использования сайта</h2>' +
              '<p>Здесь будет текст раздела «Условия использования сайта».</p>'
            ]
          }
        ]
      },
      {
        id: 'clients',
        title: 'Клиентам',
        sections: [
          {
            id: 'delivery',
            title: 'Оплата и доставка',
            blocks: [
              '<h2>Оплата и доставка</h2>' +
              '<p>Здесь будет текст раздела «Оплата и доставка».</p>'
            ]
          },
          {
            id: 'return',
            title: 'Возврат и обмен',
            blocks: [
              '<h2>Возврат и обмен</h2>' +
              '<p>Здесь будет текст раздела «Возврат и обмен».</p>'
            ]
          },
          {
            id: 'warranty',
            title: 'Гарантия',
            blocks: [
              '<h2>Гарантия</h2>' +
              '<p>Здесь будет текст раздела «Гарантия».</p>'
            ]
          },
          {
            id: 'faq',
            title: 'Частые вопросы',
            blocks: [
              '<h2>Частые вопросы</h2>' +
              '<p>Здесь будет текст раздела «Частые вопросы».</p>'
            ]
          }
        ]
      }
    ]
  };

  /* ============================================================
     ДАЛЬШЕ — КОД. Менять ничего не нужно.
     ============================================================ */

  if (window.__stilfyDocsBooted) return;
  window.__stilfyDocsBooted = true;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* ---------- СТИЛИ ---------- */

  var CSS = [
    /* Запись-обёртка Tilda */
    '.sfd-rec { padding: 0 !important; background: transparent !important; }',

    /* Корень блока */
    '.sfd {',
    '  box-sizing: border-box;',
    '  width: 100%;',
    '  margin: 0 auto;',
    '  padding: 14px 0 64px;',
    '  font-family: "Montserrat", Arial, sans-serif !important;',
    '  color: #111111;',
    '  -webkit-font-smoothing: antialiased;',
    '}',
    '.sfd *, .sfd *::before, .sfd *::after { box-sizing: border-box; }',

    /* Общий блок выбора разделов: белый фон + тень */
    '.sfd .sfd-chooser {',
    '  background: #ffffff;',
    '  border-radius: 20px;',
    '  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.10), 0 2px 6px rgba(0, 0, 0, 0.05);',
    '  padding: 18px;',
    '}',

    /* Кнопки: по умолчанию — белые, чёрный текст, серая обводка 2px */
    '.sfd .sfd-btn {',
    '  -webkit-appearance: none !important;',
    '  appearance: none !important;',
    '  display: inline-flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  margin: 0;',
    '  font-family: inherit !important;',
    '  font-weight: 600 !important;',
    '  font-size: 14px !important;',
    '  line-height: 1.2 !important;',
    '  letter-spacing: 0 !important;',
    '  text-transform: none !important;',
    '  text-decoration: none !important;',
    '  color: #111111 !important;',
    '  background: #ffffff !important;',
    '  border: 2px solid #c9c9c9 !important;',
    '  border-radius: 10px !important;',
    '  padding: 9px 18px !important;',
    '  cursor: pointer;',
    '  white-space: nowrap;',
    '  box-shadow: none !important;',
    '  min-height: 0 !important;',
    '  width: auto !important;',
    '  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;',
    '}',

    /* Наведение (только устройства с мышью) — обводка становится чёрной */
    '@media (hover: hover) {',
    '  .sfd .sfd-btn:hover {',
    '    border-color: #111111 !important;',
    '    color: #111111 !important;',
    '    background: #ffffff !important;',
    '  }',
    '}',

    /* Нажатие и выбранная кнопка — чёрная с белыми буквами */
    '.sfd .sfd-btn:active,',
    '.sfd .sfd-btn.is-active {',
    '  background: #111111 !important;',
    '  border-color: #111111 !important;',
    '  color: #ffffff !important;',
    '}',

    '.sfd .sfd-btn:focus { outline: none !important; }',
    '.sfd .sfd-btn:focus-visible { outline: 2px solid #111111 !important; outline-offset: 3px; }',

    /* Все кнопки (верхние и нижние) одного размера — размеры заданы в .sfd-btn выше */

    /* Ряды кнопок — по центру */
    '.sfd .sfd-tabs { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }',
    '.sfd .sfd-subs {',
    '  display: flex;',
    '  flex-wrap: wrap;',
    '  justify-content: center;',
    '  gap: 10px;',
    '  margin-top: 14px;',
    '  padding-top: 14px;',
    '  border-top: 1px solid #eeeeee;',
    '}',
    '.sfd .sfd-subs-group { display: none; flex-wrap: wrap; justify-content: center; gap: 10px; }',
    '.sfd .sfd-subs-group.is-active { display: flex; }',

    /* Текстовый блок под выбором разделов: отступ = отступу от шапки (.sfd padding-top) */
    '.sfd .sfd-content { margin-top: 14px; }',
    '.sfd .sfd-doc { display: none; flex-direction: column; gap: 16px; }',
    '.sfd .sfd-doc.is-active { display: flex; }',

    '.sfd .sfd-block {',
    '  background: #ffffff;',
    '  border-radius: 20px;',
    '  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04);',
    '  padding: 34px 38px;',
    '  font-size: 15px;',
    '  line-height: 1.65;',
    '  color: #222222;',
    '  text-align: left;',
    '  overflow-wrap: break-word;',
    '}',
    '.sfd .sfd-block > *:first-child { margin-top: 0 !important; }',
    '.sfd .sfd-block > *:last-child { margin-bottom: 0 !important; }',
    /* всё, что ниже заголовка — в центральной колонке, но текст по левому краю */
    '.sfd .sfd-block-inner { max-width: 960px; margin: 0 auto; text-align: left; }',
    '.sfd .sfd-block h1,',
    '.sfd .sfd-block h2 {',
    '  text-align: center !important;',
    '  margin: 0 0 18px !important;',
    '  font-family: inherit !important;',
    '  font-size: 26px !important;',
    '  line-height: 1.25 !important;',
    '  font-weight: 700 !important;',
    '  color: #111111 !important;',
    '  letter-spacing: -0.01em;',
    '}',
    '.sfd .sfd-block h3 {',
    '  margin: 26px 0 10px !important;',
    '  font-family: inherit !important;',
    '  font-size: 18px !important;',
    '  line-height: 1.35 !important;',
    '  font-weight: 600 !important;',
    '  color: #111111 !important;',
    '}',
    '.sfd .sfd-block h4 {',
    '  margin: 20px 0 8px !important;',
    '  font-family: inherit !important;',
    '  font-size: 16px !important;',
    '  font-weight: 600 !important;',
    '  color: #111111 !important;',
    '}',
    '.sfd .sfd-block p {',
    '  margin: 0 0 14px !important;',
    '  font-family: inherit !important;',
    '  font-size: 15px !important;',
    '  line-height: 1.7 !important;',
    '  color: #222222 !important;',
    '}',
    '.sfd .sfd-block ul,',
    '.sfd .sfd-block ol { margin: 0 0 14px !important; padding-left: 22px !important; }',
    '.sfd .sfd-block li {',
    '  margin: 0 0 6px !important;',
    '  font-family: inherit !important;',
    '  font-size: 15px !important;',
    '  line-height: 1.65 !important;',
    '}',
    '.sfd .sfd-block a { color: #111111 !important; text-decoration: underline !important; }',
    '.sfd .sfd-block strong, .sfd .sfd-block b { font-weight: 600 !important; color: #111111 !important; }',
    '.sfd .sfd-block img { max-width: 100%; height: auto; display: block; }',
    '.sfd .sfd-block table { width: 100%; border-collapse: collapse; margin: 0 0 14px; font-size: 14px; }',
    '.sfd .sfd-block th, .sfd .sfd-block td { border: 1px solid #e5e5e5; padding: 8px 10px; text-align: left; vertical-align: top; }',

    /* Мобильная версия */
    '@media (max-width: 640px) {',
    '  .sfd { padding: 18px 0 44px; }',
    '  .sfd .sfd-chooser { padding: 12px; border-radius: 16px; }',
    '  .sfd .sfd-tabs { gap: 8px; }',
    '  .sfd .sfd-btn { font-size: 13px !important; padding: 8px 14px !important; }',
    '  .sfd .sfd-subs { margin-top: 12px; padding-top: 12px; gap: 8px; }',
    '  .sfd .sfd-subs-group { gap: 8px; }',
    '  .sfd .sfd-content { margin-top: 18px; }',
    '  .sfd .sfd-doc { gap: 12px; }',
    '  .sfd .sfd-block { padding: 22px 18px; border-radius: 16px; }',
    '  .sfd .sfd-block h1, .sfd .sfd-block h2 { font-size: 21px !important; margin-bottom: 14px !important; }',
    '  .sfd .sfd-block h3 { font-size: 16px !important; margin-top: 22px !important; }',
    '  .sfd .sfd-block p, .sfd .sfd-block li { font-size: 14px !important; }',
    '}'
  ].join('\n');

  function injectStyles() {
    if (document.getElementById('sfd-style')) return;
    var st = document.createElement('style');
    st.id = 'sfd-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- ШИРИНА ПО ШАПКЕ ---------- */

  function measureHeaderWidth() {
    var vw = document.documentElement.clientWidth || window.innerWidth || 1200;

    // мобильное меню Tilda (T1272 и подобные): .tmenu-mobile__container
    var mob = document.querySelector('.tmenu-mobile__container');
    if (mob) {
      var mr = mob.getBoundingClientRect();
      if (mr.width > 100) {
        return Math.round(mr.width);
      }
    }

    // десктопное меню T1272: .t-menu-base__maincontainer
    var main = document.querySelector('.t-menu-base__maincontainer');
    if (main) {
      var r = main.getBoundingClientRect();
      if (r.width > 100) {
        // внешняя ширина плашки шапки (как на мобильном), без вычета её полей
        return Math.round(r.width);
      }
    }

    // обычная шапка Tilda (.t-header / .js-block-header)
    var hdr = document.querySelector('.t-header .t-container, .js-block-header');
    if (hdr) {
      var hr = hdr.getBoundingClientRect();
      if (hr.width > 100) return Math.round(hr.width);
    }

    // запасной вариант
    return Math.min(1320, vw - 40);
  }

  /* ---------- СБОРКА РАЗМЕТКИ ---------- */

  function buildHtml() {
    var groups = CONFIG.groups || [];
    var out = [];
    var i, j, k;

    // блок выбора разделов
    out.push('<div class="sfd-chooser">');
    out.push('<div class="sfd-tabs" role="tablist" aria-label="Разделы">');
    for (i = 0; i < groups.length; i++) {
      out.push(
        '<button type="button" class="sfd-btn sfd-tab" role="tab" data-group="' +
        esc(groups[i].id) + '">' + esc(groups[i].title) + '</button>'
      );
    }
    out.push('</div>');

    out.push('<div class="sfd-subs">');
    for (i = 0; i < groups.length; i++) {
      out.push('<div class="sfd-subs-group" data-group="' + esc(groups[i].id) + '">');
      var secs = groups[i].sections || [];
      for (j = 0; j < secs.length; j++) {
        out.push(
          '<button type="button" class="sfd-btn sfd-sub" data-group="' + esc(groups[i].id) +
          '" data-doc="' + esc(secs[j].id) + '">' + esc(secs[j].title) + '</button>'
        );
      }
      out.push('</div>');
    }
    out.push('</div>');
    out.push('</div>');

    // текстовые блоки
    out.push('<div class="sfd-content">');
    for (i = 0; i < groups.length; i++) {
      var secs2 = groups[i].sections || [];
      for (j = 0; j < secs2.length; j++) {
        var doc = secs2[j];
        var blocks = (doc.blocks && doc.blocks.length) ? doc.blocks : (doc.html ? [doc.html] : []);
        out.push('<div class="sfd-doc" data-doc="' + esc(doc.id) + '">');
        // все абзацы раздела — в одном общем белом блоке
        out.push('<div class="sfd-block"><div class="sfd-block-inner">' + blocks.join('') + '</div></div>');
        out.push('</div>');
      }
    }
    out.push('</div>');

    return out.join('');
  }

  /* ---------- ЛОГИКА ---------- */

  function init(root) {
    root.innerHTML = buildHtml();

    var tabs = qsa('.sfd-tab', root);
    var groupEls = qsa('.sfd-subs-group', root);
    var subs = qsa('.sfd-sub', root);
    var docs = qsa('.sfd-doc', root);

    function findSubByDoc(docId) {
      for (var i = 0; i < subs.length; i++) {
        if (subs[i].getAttribute('data-doc') === docId) return subs[i];
      }
      return null;
    }

    function firstDocOfGroup(groupId) {
      for (var i = 0; i < subs.length; i++) {
        if (subs[i].getAttribute('data-group') === groupId) {
          return subs[i].getAttribute('data-doc');
        }
      }
      return null;
    }

    function showDoc(docId, writeHash) {
      var sub = findSubByDoc(docId);
      if (!sub) return false;
      var g = sub.getAttribute('data-group');
      var i;

      for (i = 0; i < tabs.length; i++) {
        var onTab = tabs[i].getAttribute('data-group') === g;
        tabs[i].classList.toggle('is-active', onTab);
        tabs[i].setAttribute('aria-selected', onTab ? 'true' : 'false');
      }
      for (i = 0; i < groupEls.length; i++) {
        groupEls[i].classList.toggle('is-active', groupEls[i].getAttribute('data-group') === g);
      }
      for (i = 0; i < subs.length; i++) {
        subs[i].classList.toggle('is-active', subs[i] === sub);
      }
      for (i = 0; i < docs.length; i++) {
        docs[i].classList.toggle('is-active', docs[i].getAttribute('data-doc') === docId);
      }

      if (writeHash) {
        try {
          if (history.replaceState) history.replaceState(null, '', '#doc-' + docId);
        } catch (e) {}
      }
      return true;
    }

    function scrollToContent() {
      var content = root.querySelector('.sfd-content');
      if (!content) return;
      var r = content.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top > vh - 80 || r.top < 0) {
        var y = window.pageYOffset + r.top - 16;
        try {
          window.scrollTo({ top: y, behavior: 'smooth' });
        } catch (e) {
          window.scrollTo(0, y);
        }
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var g = tab.getAttribute('data-group');
        var first = firstDocOfGroup(g);
        if (first) {
          showDoc(first, true);
          scrollToContent();
        }
      });
    });

    subs.forEach(function (sub) {
      sub.addEventListener('click', function () {
        showDoc(sub.getAttribute('data-doc'), true);
        scrollToContent();
      });
    });

    // открытие по ссылке вида #doc-offer
    var hash = (location.hash || '').replace(/^#/, '');
    var startId = null;
    if (hash.indexOf('doc-') === 0) {
      var candidate = hash.slice(4);
      if (findSubByDoc(candidate)) startId = candidate;
    }
    if (!startId) {
      for (var i = 0; i < subs.length && !startId; i++) {
        startId = subs[i].getAttribute('data-doc');
      }
    }
    if (startId) showDoc(startId, false);

    // ширина блоков = ширина шапки
    function applyWidth() {
      root.style.maxWidth = measureHeaderWidth() + 'px';
    }
    applyWidth();
    window.addEventListener('load', applyWidth);
    setTimeout(applyWidth, 500);
    setTimeout(applyWidth, 1500);

    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(applyWidth, 150);
    });
  }

  /* ---------- МОНТИРОВАНИЕ НА СТРАНИЦУ ---------- */

  function pathMatches() {
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    var list = CONFIG.paths || [];
    for (var i = 0; i < list.length; i++) {
      var q = String(list[i]).replace(/\/+$/, '') || '/';
      if (p === q) return true;
    }
    return false;
  }

  function isExcluded() {
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    var list = CONFIG.excludePaths || [];
    for (var i = 0; i < list.length; i++) {
      var q = String(list[i]).replace(/\/+$/, '') || '/';
      if (p === q) return true;
    }
    return false;
  }

  function ensureRoot() {
    var root = document.getElementById('stilfy-docs');
    if (isExcluded()) {
      if (root) root.style.display = 'none';
      return null;
    }
    if (root) return root;

    if (!pathMatches()) return null;

    root = document.createElement('div');
    root.id = 'stilfy-docs';
    root.className = 'sfd';

    var rec = document.createElement('div');
    rec.className = 't-rec sfd-rec';
    rec.id = 'sfd-rec';
    rec.appendChild(root);

    var header = document.querySelector('.t1272, .t-header');
    var headerRec = header && header.closest ? header.closest('.t-rec') : null;

    if (headerRec && headerRec.parentNode) {
      headerRec.parentNode.insertBefore(rec, headerRec.nextSibling);
    } else {
      var all = document.getElementById('allrecords') || document.body;
      all.insertBefore(rec, all.firstChild);
    }
    return root;
  }

  function hideOldRecords() {
    var ids = CONFIG.hideRecords || [];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) el.style.display = 'none';
    }
  }

  function boot() {
    injectStyles();
    var root = ensureRoot();
    if (!root) return;
    if (root.getAttribute('data-sfd-ready') === '1') return;
    root.setAttribute('data-sfd-ready', '1');
    root.classList.add('sfd');
    hideOldRecords();
    init(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
