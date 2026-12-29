/* v132: защита от повторной загрузки.
   Скрипт теперь нужен и на служебных страницах Tilda Members (/members/*):
   там шапка вставляется из страницы /header (блок HTML-кода T123), а не из
   HEAD страницы. На обычных страницах скрипт остаётся в HEAD, поэтому
   при добавлении тега в шапку он может загрузиться дважды — второй запуск
   должен быть пустым. */
(function () {
  if (window.__stilfyBundleLoaded) return;
  window.__stilfyBundleLoaded = true;
/* ============================================================
   ВЕРСИЯ: fs-2026-12-17e (v118) (три группы: OZON / STILFY / ПРЕДЗАКАЗ; поле «рост» убрано)
   v142: связка цветов/размеров в карточке товара учитывает ВИДИМОСТЬ товаров в Тильде: в связку попадают только товары,
   которые Tilda реально показывает (ответ API getproductslist + карточки каталога/главной + открытый товар).
   Скрытый в Тильде товар (выключена «Видимость») в связку не попадает и вычищается из localStorage-кэша,
   даже если остался там с прошлых визитов. После ответа API связка в попапе перерисовывается.
   v143: блок «ЦВЕТ» в карточке товара выводится, даже если остался один цвет;
   метка группы («СО СКЛАДА OZON» и т.п.) дублируется в карточке сразу после названия товара
   (и на ПК, и на мобильном), а на мобильном обе метки стали мельче.
   v155: корзина при оформлении: строка «Сумма» убрана из итогов,
   строка «Ozon доставка до ПВЗ» (с адресом ПВЗ) — в таком же белом контейнере,
   как карточка товара (фон #fff, скругление, тень).
   v154: убраны ВСЕ правки формата цены в коде — формат задаётся в настройках Tilda
   (Валюта без точки, копейки, разделитель). Удалены свои форматтеры
   (normalizePriceText, formatApiPriceText) и модуль «валюта без точки».
   Цену из API форматирует функция самой Tilda (t_store__getFormattedPrice)
   по настройкам магазина; текст цены из DOM берётся как есть.
   v152: цена и зачёркнутая цена в карточке каталога следуют за выбранным
   размером (как в tproduct): выбрали -PRE — цена предзаказа, вернулись на OZON/STILFY —
   его цена. Зачёркнутая цена тоже меняется (и прячется, если у размера её нет).
   v151: предзаказ (-PRE) включается ТОЛЬКО когда у обычной карточки того же
   размера остаток 0: пока есть остаток на OZON/STILFY — продаётся она,
   а -PRE подменяет размер только когда у неё 0 шт.
   v150: метка группы в карточке товара (tproduct / попап) следует за выбранным
   размером: выбрали размер-предзаказ (-PRE) — метка «ПРЕДЗАКАЗ», вернулись на
   обычный размер — метка снова «СО СКЛАДА OZON» / «СО СКЛАДА STILFY».
   v149: ПРЕДЗАКАЗ. Карточки с суффиксом -PRE: список PRE_SKUS в скрипте, в каталоге
   они никогда не выводятся отдельными карточками, а включённая (видимая в Tilda)
   карточка -PRE подменяет обычную карточку того же размера (без -PRE).
   v148: цена жирная (700) ещё и в tproduct (страница/попап товара) и в корзине
   (сумма позиции, «Сумма», «Итого»).
   v147: в карточке каталога цена и зачёркнутая цена — одного размера: 17px / 700 на ПК,
   14px на телефоне (размер цены взят из v146; название товара — как в v145).
   v145: на мобильном метка группы на фото в карточке КАТАЛОГА стала того же размера,
   что и метка в tproduct (17px / 9.5px / padding 0 8px).
   v144: метка группы дублируется НЕ в сетке каталога, а в карточке ТОВАРА (tproduct / попап) —
   сразу под названием товара (и на ПК, и на мобильном); на мобильном метка на фото
   в карточке каталога стала мельче (14px / 8.5px).
   v118: корзина — карточка товара без рамки (только тень), миниатюра без обводки и резкая
   (/resize/210x/ вместо resizeb-заглушки), строка товара — сетка (название до цены, кол-во
   под бейджем, цена на уровне количества), подписи «КОРЗИНА»/«ИТОГО», чёрные линии 1px
   на всю ширину, итог и кнопка прижаты к низу корзины; у кнопки промокода ховер-обводка 2px.
   v117: строка товара в корзине — белая карточка с тенью каталога, название товара мельче (13px);
   кнопка «Активировать» у промокода — как все кнопки магазина, с зазором от поля; миниатюра фото
   в корзине берётся с Tilda CDN уменьшенной (-/resizeb/140x/), а не оригинал 1500x2000.
   v116: фото в корзине с обводкой 2px; в каталоге на телефоне зазор между рядами стал равен зазору
   между колонками (было 60px против 12px); на странице товара (телефон) отступ от шапки до фото 8px
   вместо 16px; корзина при открытии больше не дёргается — подписи групп рисуются в одном кадре со
   строками; кнопка «Оформить заказ» на мобильной полной корзине получила тот же вид, что в боковой;
   в форме оформления поля — скругление 10px и обводка 2px, кнопка «Оформить заказ» — высотой с поле.
   v115: в корзине у каждой позиции всегда видна подпись группы («СО СКЛАДА OZON» /
   «СО СКЛАДА STILFY» / «ПРЕДЗАКАЗ»), а не только при смешанной корзине; миниатюра в корзине —
   рамка 3:4 (70x93), фото 3:4 заполняет её целиком, без серых полей по бокам; цена в корзине
   больше не мигает «р.» — точка в валюте убрана в источнике (атрибут .t706, window.tcart, localStorage).
   v104: страница товара на телефоне (до 640px) — фото, карточки (название / выбор / описание) и кнопка «Назад» по краям шапки; отступы шапка → «Назад» и «Назад» → фото одинаковые (16px)
   v105: на телефоне подсветка кнопок «Оформить» и «В корзину» срабатывала при простом скролле — теперь на тач-устройствах подсвечивается только реально нажатая кнопка
   v114: убрана кнопка «Назад» на странице товара; открытие корзины больше не сужает страницу
   (15px padding Tilda + постоянная полоса прокрутки); миниатюры в корзине — фото целиком
   со скруглением 10px; в мобильной корзине у блока-предупреждения появился отступ сверху.
   v113: прелоадер карточек и рамка «Ничего не найдено» поставлены на сетку реальных карточек
   (те же 4/3/2 колонки, gap и поля --cat-gap, без старых t-col 1160/260px).
   v112: каталог (ПК) — смена фото при наведении мгновенная, без белой вспышки и мерцания
   (убран transition кроссфейда слоёв bgimg/bgimg_second).
   v111: нажатие на кнопки на телефоне — через JS-класс .stilfy-pressed (белый фон, чёрный текст,
   чёрное кольцо 2px, без transition). Работает на iOS и Android, где :active/:hover на этих кнопках не срабатывают.
   v110: при клике на четыре кнопки («Оформить», «В корзину», «Назад», «Оформить заказ») —
   активный вид как при касании: чёрный текст, белый фон, чёрная обводка (на мобильном держится после тапа).
   v107: в мобильной версии у четырёх кнопок («Оформить», «В корзину», «Назад», «Оформить заказ»)
   те же правила состояний, что у пункта меню «Каталог» в шапке: :hover, :active, :focus-visible
   без @media (hover: hover) — подсветка включается тапом и держится до тапа в другом месте.
   v106: единые правила подсветки кнопок «Перейти в весь каталог» (главная), «Оформить» (карточки), «В корзину» и «Назад» (tproduct), «Оформить заказ» (корзина): подсветка только по :active и по :hover там, где есть мышь (@media (hover: hover)); :focus и «голый» :hover убраны (на телефоне залипали после тапа и при скролле); кольцо 2px — через ::after; инлайновая покраска кнопок из JS убрана, модуль stfButtonSkin удалён
   v103: активная вкладка шапки («Каталог» / «Доставка и возврат» / «Поддержка») держит белую обводку постоянно
   v102: меню/кнопки шапки — белая обводка и чёрный фон на ховере; «Оформить заказ» в корзине и на оформлении — рабочая обводка; «Добавлено» — без чёрной вспышки
   STILFY — скрипт товара (связанные размеры, остатки, овалы)
   Файл для внешней загрузки. Подключать так:
   <script src="https://ВАШ-АДРЕС/stilfy.js?v=1"></script>
   ============================================================ */
(function () {
  'use strict';
  /* --- Овальные подписи «Цвет» / «Размер» --- */
  var STILFY_PILL_CSS = [
  "/* ---- Плашки «Цвет» / «Размер»: овал на всю ширину, 10px до кнопок ---- */",
  ".stilfy-group-label {",
  "  display: flex !important;",
  "  align-items: center !important;",
  "  justify-content: center !important;",
  "  box-sizing: border-box !important;",
  "  flex: 0 0 100% !important;",
  "  width: 100% !important;",
  "  height: 16px !important;",
  "  min-height: 16px !important;",
  "  max-width: 100% !important;",
  "  margin: 0 0 10px 0 !important;",
  "  padding: 0 10px !important;",
  "  background-color: #eeeeee !important;",
  "  border-radius: 999px !important;",
  "  color: #111111 !important;",
  "  font-family: \"Montserrat\", sans-serif !important;",
  "  font-size: 9px !important;",
  "  font-weight: 600 !important;",
  "  line-height: 1 !important;",
  "  letter-spacing: 0.1em !important;",
  "  text-transform: uppercase !important;",
  "  white-space: nowrap !important;",
  "}",
  ".stilfy-group-label::before { content: none !important; }",
  "",
  "/* ---- 20px после списка цветов (СТАР -> РАЗМЕР) ---- */",
  ".t-store__prod-popup .stilfy-colors-section, .t-store__product-popup .stilfy-colors-section, .t-store__product-snippet .stilfy-colors-section {",
  "  margin: 20px 0 20px !important;",
  "}",
  ".t-store__prod-popup .stilfy-colors-wrap, .t-store__product-popup .stilfy-colors-wrap, .t-store__product-snippet .stilfy-colors-wrap {",
  "  margin: 0 !important;",
  "}",
  "",
  "/* ---- ЦЕНА: ровно 20px сверху и 20px снизу на всех товарах ---- */",
  ".t-store__prod-popup__price-wrapper, .t-store__product-popup__price-wrapper,",
  ".t-store__prod-popup .js-store-price-wrapper, .t-store__product-popup .js-store-price-wrapper {",
  "  margin: 20px 0 20px !important;",
  "}",
  ".t-store__prod-popup__price-wrapper .t-store__prod-popup__price,",
  ".t-store__product-popup__price-wrapper .t-store__product-popup__price,",
  ".t-store__prod-popup .js-store-price-wrapper .js-store-prod-price,",
  ".t-store__product-popup .js-store-price-wrapper .js-store-prod-price {",
  "  margin: 0 !important;",
  "}",
  "/* если блока цветов нет, размеры идут сразу после цены — держим те же 20px */",
  ".t-store__prod-popup__price-wrapper + .stilfy-sizes-wrap,",
  ".t-store__product-popup__price-wrapper + .stilfy-sizes-wrap,",
  ".t-store__prod-popup .stilfy-sizes-wrap.stilfy-after-price,",
  ".t-store__product-popup .stilfy-sizes-wrap.stilfy-after-price {",
  "  margin-top: 0 !important;",
  "}",
  "",
  "/* ---- 20px после кнопок размера (S M L -> ВАШ РОСТ) ---- */",
  ".t-store__prod-popup .stilfy-sizes-wrap, .t-store__product-popup .stilfy-sizes-wrap, .t-store__product-snippet .stilfy-sizes-wrap {",
  "  margin: 0 0 20px !important;",
  "}",
  "",
  "/* в карточках каталога подписи не нужны */",
  ".t-store__card .stilfy-group-label { display: none !important; }",
    "",
    "/* ================= ПОЛНОЭКРАННЫЙ ПОПАП + ФОТО ВО ВСЮ ШИРИНУ ================= */",
    "@media (max-width: 960px) {",
    "  /* .t-popup у Tilda имеет padding 0 20px, а .t-popup__container центрируется по высоте.",
    "     из-за этого фото было с полями по краям, а под попапом просвечивал каталог */",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup {",
    "    position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important;",
    "    width: 100% !important; max-width: 100% !important; height: 100vh !important; height: 100dvh !important;",
    "    max-height: none !important; margin: 0 !important; padding: 0 !important; transform: none !important;",
    "    background: #ffffff !important; display: block !important; opacity: 1 !important; cursor: default !important;",
    "    overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; z-index: 10000001 !important;",
    "    overflow-anchor: none !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup .t-popup__container {",
    "    position: relative !important; top: auto !important; left: 0 !important; right: 0 !important;",
    "    transform: none !important; margin: 0 !important; width: 100% !important; max-width: 100% !important;",
    "    min-height: 100% !important; height: auto !important; max-height: none !important;",
    "    background: #ffffff !important; box-sizing: border-box !important;",
    "    /* белая полоса под «В каталог» и крестиком: фото начинается НИЖЕ неё, */",
    "    /* иначе верх снимка уходит под навигацию и кажется обрезанным */",
    "    padding: calc(45px + env(safe-area-inset-top, 0px)) 0 0 0 !important;",
    "  }",
    "  /* навигация «В каталог» + крестик держатся в этой полосе */",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup .t-store__prod-popup__back,",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup .t-store__product-popup__back {",
    "    position: fixed !important; top: 0 !important; left: 0 !important;",
    "    height: calc(45px + env(safe-area-inset-top, 0px)) !important;",
    "    display: flex !important; align-items: center !important;",
    "    margin: 0 !important; padding: 0 0 0 16px !important;",
    "    background: #ffffff !important; z-index: 12 !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup .t-popup__close {",
    "    position: fixed !important;",
    "    top: calc(11px + env(safe-area-inset-top, 0px)) !important;",
    "    z-index: 13 !important;",
    "  }",
    "  /* белая полоса сверху: position: fixed — при прокрутке остаётся на месте, фото уезжает под неё. */",
    "  /* z-index: полоса 11 → «В каталог» 12 → крестик 13 */",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup::before {",
    "    content: '' !important; position: fixed !important;",
    "    top: 0 !important; left: 0 !important; right: 0 !important;",
    "    height: calc(45px + env(safe-area-inset-top, 0px)) !important;",
    "    background: #ffffff !important; z-index: 11 !important; pointer-events: none !important;",
    "  }",
    "  /* ---- то же самое для состояния «поп-ап уже показан»:",
    "     Тильда показывает поп-ап раньше, чем скрипт вешает .stilfy-fs-popup",
    "     (перезагрузка или повторное открытие) ---- */",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__prod-popup)::before,",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__product-popup)::before {",
    "    content: '' !important; position: fixed !important;",
    "    top: 0 !important; left: 0 !important; right: 0 !important;",
    "    height: calc(45px + env(safe-area-inset-top, 0px)) !important;",
    "    background: #ffffff !important; z-index: 11 !important; pointer-events: none !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__prod-popup) .t-popup__container,",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__product-popup) .t-popup__container {",
    "    padding: calc(45px + env(safe-area-inset-top, 0px)) 0 0 0 !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__prod-popup) .t-store__prod-popup__back,",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__prod-popup) .t-store__product-popup__back,",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__product-popup) .t-store__prod-popup__back,",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__product-popup) .t-store__product-popup__back {",
    "    position: fixed !important; top: 0 !important; left: 0 !important;",
    "    height: calc(45px + env(safe-area-inset-top, 0px)) !important;",
    "    display: flex !important; align-items: center !important;",
    "    margin: 0 !important; padding: 0 0 0 16px !important;",
    "    background: #ffffff !important; z-index: 12 !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__prod-popup) .t-popup__close,",
    "  html.stilfy-is-product-page .t-popup.t-popup_show:has(.t-store__product-popup) .t-popup__close {",
    "    position: fixed !important;",
    "    top: calc(11px + env(safe-area-inset-top, 0px)) !important;",
    "    z-index: 13 !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup .t-store__prod-popup {",
    "    min-height: 100% !important; height: auto !important; max-height: none !important;",
    "    overflow: visible !important; padding-top: 0 !important; margin-top: 0 !important;",
    "  }",
    "  html.stilfy-is-product-page .t-popup.stilfy-fs-popup .t-store__prod-popup__wrapper { padding-top: 0 !important; margin-top: 0 !important; }",
    "",
    "  /* колонка галереи на всю ширину, без полей сетки */",
    "  html.stilfy-is-product-page .t-store__prod-popup__col-left,",
    "  html.stilfy-is-product-page .t-store__product-popup__col-left,",
    "  html.stilfy-is-product-page .js-store-prod-slider {",
    "    width: 100% !important; max-width: 100% !important; min-width: 0 !important; float: none !important;",
    "    padding-left: 0 !important; padding-right: 0 !important;",
    "    margin-left: 0 !important; margin-right: 0 !important;",
    "  }",
    "  /* само фото — от края до края экрана */",
    "  html.stilfy-is-product-page .stilfy-mob-gallery {",
    "    width: 100vw !important; max-width: 100vw !important;",
    "    margin-left: calc(50% - 50vw) !important; margin-right: 0 !important;",
    "    margin-bottom: 14px !important; box-sizing: border-box !important;",
    "  }",
    "  html.stilfy-is-product-page .stilfy-mob-gallery img { max-width: 100% !important; display: block !important; }",
    "  html.stilfy-is-product-page .stilfy-mob-gallery > div:first-child { width: 100vw !important; }",
    "",
    "  /* ВАЖНО: НЕ ставим overflow:hidden на <html> при открытом попапе.",
    "     Именно это на iOS Safari схлопывает скролл документа в 0, и после закрытия",
    "     страница остаётся наверху («прыжок в начало»). Попап и так занимает весь",
    "     экран, у него свой скролл и overscroll-behavior: contain — фон не листается. */",
    "  html.stilfy-is-product-page body { overflow-x: clip !important; }",
    "}"
  ].join('\n');

  if (!document.getElementById('stilfy-pills-css')) {
    var st = document.createElement('style');
    st.id = 'stilfy-pills-css';
    st.textContent = STILFY_PILL_CSS;
    (document.head || document.documentElement).appendChild(st);
  }
})();

(function () {
  /* Скрываем штатный мобильный слайдер Tilda на странице товара сразу, до отрисовки галереи скриптом */
  var __isTp = window.location.pathname.indexOf('/tproduct/') !== -1;
  if (__isTp) {
    document.documentElement.classList.add('stilfy-tproduct');
    var __early = document.createElement('style');
    __early.id = 'stilfy-early-styles';
    __early.textContent = '@media (max-width: 960px) { html.stilfy-tproduct .js-store-prod-slider .t-slds { display: none !important; } }';
    (document.head || document.documentElement).appendChild(__early);
  }
  /* =====================================================================
     1. НАСТРОЙКА ГРУПП ЦВЕТОВ (заполняйте свои базовые артикулы здесь)
     ===================================================================== */
  var COLOR_GROUPS = [
    {
      id: 't-shirt-1',
      variants: [
        { base: 't-shirt_black', label: 'ЧЁРНЫЙ' },
        { base: 't-shirt_white', label: 'БЕЛЫЙ' },
        { base: 't-shirt_beige', label: 'БЕЖЕВЫЙ' },
        { base: 't-shirt_brown', label: 'КОРИЧНЕВЫЙ' },
        { base: 't-shirt_ivory', label: 'СЛОНОВАЯ КОСТЬ' },
        { base: 't-shirt_grey', label: 'СЕРЫЙ' },
        { base: 't-shirt_graphite', label: 'ГРАФИТ' }
      ]
    },
    {
      id: 'longsleeve-2',
      variants: [
        { base: 'longsleeve_black',    label: 'ЧЁРНЫЙ' },
        { base: 'longsleeve_white',    label: 'БЕЛЫЙ' },
        { base: 'longsleeve_beige',    label: 'БЕЖЕВЫЙ' },
        { base: 'longsleeve_brown',    label: 'КОРИЧНЕВЫЙ' },
        { base: 'longsleeve_ivory',    label: 'СЛОНОВАЯ КОСТЬ' },
        { base: 'longsleeve_grey',     label: 'СЕРЫЙ' },
        { base: 'longsleeve_graphite', label: 'ГРАФИТ' },
        { base: 'longsleeve_reglan_milky-beige',    label: 'МОЛОЧНЫЙ-БЕЖЕВЫЙ' },
        { base: 'longsleeve_reglan_milky-grey',    label: 'МОЛОЧНЫЙ-СЕРЫЙ' },
        { base: 'longsleeve_reglan_milky-graphite',    label: 'МОЛОЧНЫЙ-ГРАФИТ' },
        { base: 'longsleeve_reglan_beige-brown',    label: 'БЕЖЕВЫЙ-КОРИЧНЕВЫЙ' },
        { base: 'longsleeve_reglan_grey-graphite',    label: 'СЕРЫЙ-ГРАФИТ' }
      ]
    }
  ];

  /* =====================================================================
     2. ЗАЩИТА ФУНКЦИЙ TILDA ОТ ПАДЕНИЯ НА null.style
     ===================================================================== */
  var suppressReopenUntil = 0;
var lastFsShownState = false;

  /* Одна запись истории на попап: закрытие не должно оставлять позади
     адрес /tproduct/..., иначе свайп назад открывает попап заново. */
  function patchHistoryForPopupClose() {
    if (window.__stilfyHistoryPatched) return;
    window.__stilfyHistoryPatched = true;
    var origPush = window.history.pushState;
    if (typeof origPush !== 'function') return;
    window.history.pushState = function (state, title, url) {
      try {
        var cur = String(window.location.href);
        var next = url === undefined || url === null ? cur : String(url);
        var curProd = cur.indexOf('/tproduct/') !== -1 || cur.indexOf('%2Ftproduct%2F') !== -1;
        var nextProd = next.indexOf('/tproduct/') !== -1 || next.indexOf('%2Ftproduct%2F') !== -1;
        var curHasProductState = !!(window.history.state && window.history.state.productData);
        var sameUrl = next.split('#')[0] === cur.split('#')[0];
        if ((curProd && !nextProd && curHasProductState) || sameUrl) {
          return window.history.replaceState(state, title, url);
        }
      } catch (e) {}
      return origPush.call(window.history, state, title, url);
    };
  }

  function patchTildaCatalogFunctions() {
    if (typeof window.t_store_product_updateEdition === 'function' && !window.t_store_product_updateEdition.__stilfyPatched) {
      var origUpdateEdition = window.t_store_product_updateEdition;
      window.t_store_product_updateEdition = function () {
        try {
          return origUpdateEdition.apply(this, arguments);
        } catch (err) {}
      };
      window.t_store_product_updateEdition.__stilfyPatched = true;
    }
    patchHistoryForPopupClose();
    guardPopupDoubleOpen();
  }

  /* ---------------------------------------------------------------------
     ЗАЩИТА ОТ ДВОЙНОГО ОТКРЫТИЯ ПОПАПА.
     Tilda может вызвать t_store_openProductPopup дважды на один тап:
     из обработчика карточки и из t_store_checkUrl (он срабатывает через
     300мс после инициализации и видит уже подменённый URL /tproduct/...).
     Второй вызов перерисовывает попап поверх первого — визуально
     «открывается два раза». Гасим только явный дубль того же товара.
     --------------------------------------------------------------------- */
  function isProductPopupVisibleNow() {
    var nodes = document.querySelectorAll('.t-popup, .t-store__prod-popup, .t-store__product-popup');
    for (var i = 0; i < nodes.length; i++) {
      var pop = nodes[i];
      if (pop.closest('.t-store__card')) continue;
      var cs = window.getComputedStyle(pop);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (pop.getBoundingClientRect().height > 0) return true;
    }
    return false;
  }

  function guardPopupDoubleOpen() {
    if (typeof window.t_store_openProductPopup !== 'function') return;
    if (window.t_store_openProductPopup.__stilfyLatch) return;
    var origOpen = window.t_store_openProductPopup;
    var lastUid = '';
    var lastTs = 0;
    window.t_store_openProductPopup = function (recid, conf, product) {
      try {
        /* сразу после «назад» Tilda может попытаться открыть тот же товар заново */
        if (Date.now() < suppressReopenUntil) return;
        var uid = product ? String(product.uid || product.id || '') : '';
        var now = Date.now();
        var gap = now - lastTs;
        if (uid && uid === lastUid && (gap < 400 || (gap < 700 && isProductPopupVisibleNow()))) {
          return;
        }
        lastUid = uid;
        lastTs = now;
      } catch (err) {}
      return origOpen.apply(this, arguments);
    };
    window.t_store_openProductPopup.__stilfyLatch = true;
  }
  patchTildaCatalogFunctions();
  setInterval(patchTildaCatalogFunctions, 300);

  /* Тилда может перерисовать кнопку и вернуть своё «Нет в наличии» уже после
     нашего рендера — раз в секунду мягко сверяем состояние с выбранным вариантом. */
  setInterval(function () {
    try {
      document.querySelectorAll('[data-stilfy-popup-sku]').forEach(function (box) {
        if (box.classList.contains('t-store__card')) return;
        if (!isBoxVisible(box)) return;
        var sku = box.getAttribute('data-stilfy-popup-sku');
        var it = sku ? itemsBySku.get(sku.toLowerCase()) : null;
        if (!it) return;
        /* Остаток мог приехать из API уже после первого рендера — подтягиваем плашку,
           чтобы «ОСТАЛОСЬ 0 шт» не висело при доступном к оформлению товаре. */
        var q = it.qty;
        if (q !== null && q !== undefined && q !== '' && !isNaN(Number(q))) {
          var grp = getItemsForBase(it.base, null);
          renderOrUpdateStockBar(box, q, getGroupMaxStock(grp.length ? grp : [it]));
        }
        syncBuyButton(box, it);
      });
    } catch (eSync) {}
  }, 900);

  /* =====================================================================
     3. ИНЖЕКТ CSS-СТИЛЕЙ НАПРЯМУЮ В HEAD
     ===================================================================== */
  var STYLE_ID = 'stilfy-main-styles';
  var oldStyle = document.getElementById(STYLE_ID);
  if (oldStyle) oldStyle.remove();

  var styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = [
    '.stilfy-sku-stub { display: none !important; visibility: hidden !important; position: absolute !important; left: -9999px !important; }',
    '.stilfy-slide-hidden, .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper.stilfy-slide-hidden { display: none !important; visibility: hidden !important; height: 0 !important; overflow: hidden !important; }',
    '@media (min-width: 961px) {',
    '  .js-store-desktop-custom-gallery { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 6px !important; }',
    '  .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper { width: 100% !important; max-width: 100% !important; margin: 0 !important; padding: 0 !important; box-sizing: border-box !important; }',
    '  .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper img { width: 100% !important; height: auto !important; display: block !important; }',
    '}',
    '@media (max-width: 960px) {',
    '  .t-store__prod-popup .js-store-prod-slider .t-slds, .t-store__product-popup .js-store-prod-slider .t-slds { display: none !important; }',
    '  .t-store__prod-popup .js-store-prod-slider, .t-store__product-popup .js-store-prod-slider { padding: 0 !important; margin: 0 !important; width: 100% !important; }',
    '}',
    'html.stilfy-is-product-page, html.stilfy-is-product-page body { overflow-anchor: none !important; }',
    '.t-popup.stilfy-fs-popup { overscroll-behavior: contain !important; }',
    '.stilfy-color-btn, .stilfy-size-btn { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }',
    '.stilfy-mob-gallery { transition: none !important; }',
    '.stilfy-colors-section { margin: 10px 0 6px; font-family: "Montserrat", sans-serif !important; }',
    '.stilfy-colors-wrap { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 6px; position: relative; z-index: 10; }',
    '.stilfy-color-btn { height: 32px; padding: 0 12px; border: 1px solid #d4d4d4; background: #ffffff; color: #111111; font-family: "Montserrat", sans-serif !important; font-size: 13px !important; font-weight: 400 !important; letter-spacing: 0.01em; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; transition: all 0.15s ease; }',
    '.stilfy-color-btn:hover { border-color: #111111; }',
    '.stilfy-color-btn.active { background: #111111; color: #ffffff; border-color: #111111; font-weight: 500 !important; }',
    '.stilfy-sizes-wrap { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 10px 0 12px; position: relative; z-index: 10; font-family: "Montserrat", sans-serif !important; }',
    '.t-store__prod-popup .stilfy-sizes-wrap, .t-store__product-popup .stilfy-sizes-wrap, .t-store__product-snippet .stilfy-sizes-wrap { justify-content: flex-start; }',
    '.stilfy-size-btn { min-width: 38px; height: 32px; padding: 0 10px; border: 1px solid #d4d4d4; background: #ffffff; color: #111111; font-family: "Montserrat", sans-serif !important; font-size: 13px !important; font-weight: 400 !important; letter-spacing: 0.01em; cursor: pointer; border-radius: 4px; transition: all 0.15s ease; }',
    '.stilfy-size-btn:hover { border-color: #111111; }',
    '.stilfy-size-btn.active { background: #111111; color: #ffffff; border-color: #111111; font-weight: 500 !important; }',
    '.stilfy-size-btn.out-of-stock, .stilfy-color-btn.out-of-stock { background: #8e8e8e !important; border-color: #8e8e8e !important; color: #ffffff !important; text-decoration: none !important; opacity: 1 !important; font-weight: 500 !important; }',
    '.stilfy-size-btn.out-of-stock:hover, .stilfy-color-btn.out-of-stock:hover { background: #7d7d7d !important; border-color: #7d7d7d !important; }',
    '.stilfy-color-btn.out-of-stock.active { background: #8e8e8e !important; border-color: #111111 !important; color: #ffffff !important; }',
    '.stilfy-card-hidden { display: none !important; }',
    '.stilfy-group-label { flex: 0 0 100%; width: 100%; text-align: left; font-family: "Montserrat", sans-serif !important; font-size: 13px; color: #111111; margin: 0 0 10px; letter-spacing: 0.01em; }',
    '.stilfy-sizes-wrap .stilfy-group-label { margin-bottom: 4px !important; }',
    '.stilfy-btn-disabled { opacity: 0.45 !important; pointer-events: none !important; }',
    '.stilfy-stock-bar-wrap { margin: 14px 0 18px; width: 100%; max-width: 100%; font-family: "Montserrat", sans-serif !important; box-sizing: border-box; }',
    '.t-store__card .stilfy-stock-bar-wrap { margin: 10px 0 4px; }',
    '.stilfy-stock-track { width: 100%; height: 16px; background-color: #eeeeee; border-radius: 999px; overflow: hidden; position: relative; }',
    '.stilfy-stock-fill { height: 100%; min-width: 44px; background-color: #000000; border-radius: 999px; display: flex; align-items: center; justify-content: flex-end; padding: 1.5px; box-sizing: border-box; transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease; }',
    '.stilfy-stock-fill.is-zero { background-color: #9e9e9e; }',
    '.stilfy-stock-pill { height: 100%; background-color: #222222; color: #ffffff; font-family: "Montserrat", sans-serif !important; font-variant-numeric: tabular-nums; font-size: 9px; font-weight: 600; line-height: 1; padding: 0 7px; border-radius: 999px; display: flex; align-items: center; justify-content: center; white-space: nowrap; }',
    '.stilfy-stock-fill.is-zero .stilfy-stock-pill { background-color: #757575; }',
    /* невидимый дубль плашки: нужен, чтобы точно измерить ширину текста «ОСТАЛОСЬ N шт» */
    '.stilfy-stock-probe { position: fixed !important; left: -9999px !important; top: 0 !important; height: 16px !important; visibility: hidden !important; pointer-events: none !important; }',
    '/* Миниатюры и стрелки под фото (мобильная версия, страница товара) */',
    '.stilfy-mob-gallery > div:nth-child(2) { gap: 8px !important; padding: 0 14px !important; margin-top: 10px !important; }',
    '.stilfy-mob-gallery > div:nth-child(2) > button { width: 44px !important; height: 58px !important; min-width: 44px !important; border-radius: 4px !important; border-width: 1.5px !important; background: #f5f5f5 !important; }',
    '.stilfy-mob-gallery > div:first-child > button { display: none !important; }',
    /* v84: .tlk-open-userbar-btn отсюда убран. Tilda Members вешает этот класс на <li> иконки
       «Личный кабинет» в шапке (.t-menuwidgeticons__icon_members), когда покупатель авторизован.
       Из-за него на tproduct иконка пропадала целиком, а в каталоге мигала на каждый тап по
       размеру (pointerdown добавлял html.stilfy-is-product-page на ~120 мс). Плавающий кружок
       .tlk-userbar и #tlk-userbar скрываем как раньше. */
    'html.stilfy-is-product-page body .t706__carticon, html.stilfy-is-product-page body .tlk-userbar, html.stilfy-is-product-page body #tlk-userbar { display: none !important; visibility: hidden !important; opacity: 0 !important; pointer-events: none !important; }',
    /* ===== КАТАЛОГ: сетка, рамка, тень (поверх v47) ===== */
    '/* ==========================================================================',
    '   КАТАЛОГ: СЕТКА, РАМКА, ТЕНЬ — поверх stilfy-v47.js',
    '   ==========================================================================',
    '   База — stilfy-v47.js без единого изменения в логике. Здесь только CSS,',
    '   дописанный в конец его же таблицы стилей, поэтому правило ниже по',
    '   порядку перекрывает всё, что Tilda отдаёт из своих файлов.',
    '',
    '   НАСТОЯЩАЯ РАЗМЕТКА (снята с stilfy.ru, headless-браузер):',
    '',
    '     .js-store-grid-cont.t-store__grid-cont.t-container',
    '       └─ .t-store__card-list                       <- display: flex',
    '            ├─ .t-store__card .t-col .t-col_3       <- 66 штук, width 475px',
    '            └─ ...',
    '',
    '     .js-store-grid-cont-preloader                  <- СОСЕД, не внутри',
    '                                                        (style="display:none")',
    '',
    '   Отсюда два вывода, на которых я ошибался раньше:',
    '',
    '   1. Сетку надо вешать на .t-store__card-list, а НЕ на .t-store__grid-cont.',
    '      У контейнера единственный ребёнок — .t-store__card-list; правила,',
    '      написанные для контейнера, до карточек не доходили.',
    '',
    '   2. Прелоадеры — соседи контейнера, а не его потомки. Правила вида',
    '      display: contents на .t-col попадали в них и оживляли серые заглушки.',
    '',
    '   ЗДЕСЬ НИЧЕГО ЭТОГО НЕТ: только grid на списке карточек, полная ширина,',
    '   рамка и тень. Плашки, размеры, полоска остатков и цены не тронуты —',
    '   они остаются на своих стилях из v47 и из Tilda.',
    '',
    '   ПОЧЕМУ grid, А НЕ ПРОЦЕНТЫ',
    '   grid-template-columns: repeat(4, minmax(0, 1fr)) задаёт ровно четыре',
    '   колонки числом. gap сам считает зазоры. Проценты здесь не нужны вообще,',
    '   а именно на процентах всё и разъезжалось: ширина считалась от',
    '   промежуточного блока, отсюда то одна карточка на экран, то шесть.',
    '',
    '   РАМКА И ТЕНЬ',
    '   Висят на .t-store__card__wrap_all — это и есть белая карточка внутри',
    '   внешнего .t-store__card. Если вешать на внешний, тень уходит в зазор',
    '   и становится незаметной. У Tilda на wrap_all стоит инлайновый',
    '   box-shadow: 0 0 0 — перебивается только через !important.',
    '   ========================================================================== */',
    '',
    ':root {',
    '  --cat-gap:    20px;',
    '  --cat-radius: 14px;',
    '  --cat-line:   #e5e5e5;',
    '  --cat-shadow: 0 0 0 1px rgba(0, 0, 0, .05), 0 0 18px rgba(0, 0, 0, .13);',
    '  --cat-shadow-hover: 0 0 0 1px rgba(0, 0, 0, .07), 0 0 26px rgba(0, 0, 0, .19);',
    '}',
    '',
    '/* ---- контейнер: во всю ширину, поле по краям --------------------------- */',
    'html body .t-store__grid-cont,',
    'html body .js-store-grid-cont {',
    '  max-width: none !important;',
    '  width: 100% !important;',
    '  margin: 0 !important;',
    '  padding-left: var(--cat-gap) !important;',
    '  padding-right: var(--cat-gap) !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '/* ---- СЕТКА: четыре колонки, зазор --cat-gap ---------------------------',
    '   Вешается на .t-store__card-list — непосредственный родитель карточек. */',
    'html body .t-store__card-list {',
    '  display: grid !important;',
    '  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;',
    '  gap: var(--cat-gap) !important;',
    '  align-items: stretch !important;',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '/* ---- карточка как ячейка сетки ---------------------------------------',
    '   Ширину не задаём: её определяет колонка. У Tilda на карточке',
    '   t-col_3 с width: 475px и float: left — в grid это лишнее и ломает ряд. */',
    'html body .t-store__card-list > .t-store__card {',
    '  display: flex !important;',
    '  flex-direction: column !important;',
    '  position: relative !important;',
    '  box-sizing: border-box !important;',
    '',
    '  width: auto !important;',
    '  max-width: none !important;',
    '  min-width: 0 !important;',
    '  height: 100% !important;',
    '',
    '  float: none !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '',
    '  background: transparent !important;',
    '  border: 0 !important;',
    '  box-shadow: none !important;',
    '}',
    '',
    '/* ---- СКРЫТЫЕ КАРТОЧКИ: дубликаты после склейки вариантов ------------',
    '   Скрипт сводит варианты одного товара в одну карточку, а на всех',
    '   остальных ставит класс stilfy-card-hidden. В его таблице стилей это',
    '   display: none !important со специфичностью (0,1,0).',
    '',
    '   Правило карточки чуть выше записано как',
    '   html body .t-store__card-list > .t-store__card — специфичность',
    '   (0,2,2), тоже с !important. При равной важности сравниваются',
    '   специфичности, и побеждало правило карточки: класс навешивался,',
    '   а карточка оставалась видимой. Отсюда дубликаты в сетке.',
    '',
    '   Это правило идёт ПОСЛЕ правила карточки и добавляет класс к',
    '   селектору — специфичность (0,3,2). Дубликаты снова скрываются. */',
    'html body .t-store__card-list > .t-store__card.stilfy-card-hidden {',
    '  display: none !important;',
    '}',
    '',
    '/* ---- РАМКА И ТЕНЬ ------------------------------------------------------ */',
    'html body .t-store__card-list > .t-store__card > .t-store__card__wrap_all {',
    '  display: flex !important;',
    '  flex-direction: column !important;',
    '  width: 100% !important;',
    '  height: 100% !important;',
    '  min-height: 0 !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '',
    '  background-color: #ffffff !important;',
    '  border: 1px solid var(--cat-line) !important;',
    '  border-radius: var(--cat-radius) !important;',
    '  box-shadow: var(--cat-shadow) !important;',
    '  overflow: hidden !important;',
    '',
    '  transition: box-shadow .2s ease !important;',
    '}',
    'html body .t-store__card-list > .t-store__card:hover > .t-store__card__wrap_all {',
    '  box-shadow: var(--cat-shadow-hover) !important;',
    '}',
    '',
    '/* ---- фото прижато к верхним скруглениям ------------------------------- */',
    'html body .t-store__card-list .t-store__card__imgwrapper {',
    '  position: relative !important;',
    '  display: block !important;',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  margin: 0 !important;',
    '  overflow: hidden !important;',
    '  flex: 0 0 auto !important;',
    '  border-radius: calc(var(--cat-radius) - 1px) calc(var(--cat-radius) - 1px) 0 0 !important;',
    '  background-size: cover !important;',
    '  background-position: center center !important;',
    '  background-repeat: no-repeat !important;',
    '}',
    '',
    '/* ---- текст и кнопки: тянутся вниз, кнопка у нижнего края --------------',
    '   В grid свойство vertical-align из класса',
    '   .t-store__card-list__vertical-align-buttons уже не работает,',
    '   поэтому цепочка flex повторена здесь вручную. */',
    'html body .t-store__card-list .t-store__card__wrap_txt-and-btns,',
    'html body .t-store__card-list .store__card__wrap_txt-and-opts {',
    '  display: flex !important;',
    '  flex-direction: column !important;',
    '  flex: 1 1 auto !important;',
    '  min-height: 0 !important;',
    '}',
    'html body .t-store__card-list .t-store__card__wrap_txt-and-btns > a,',
    'html body .t-store__card-list .store__card__wrap_txt-and-opts > a {',
    '  display: block !important;',
    '  flex: 0 1 auto !important;',
    '}',
    '',
    '/* ---- КОЛИЧЕСТВО КОЛОНОК -------------------------------------------------',
    '   Только число колонок и зазор. Ширины по-прежнему задаёт grid. */',
    '@media (max-width: 1439.98px) {',
    '  :root { --cat-gap: 18px; }',
    '}',
    '@media (max-width: 1023.98px) {',
    '  :root { --cat-gap: 16px; }',
    '  html body .t-store__card-list {',
    '    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;',
    '  }',
    '}',
    '@media (max-width: 639.98px) {',
    '  :root { --cat-gap: 12px; --cat-radius: 12px; }',
    '  html body .t-store__card-list {',
    '    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;',
    '  }',
    '}',
    '',
    '/* ==========================================================================',
    '   ПЕРЕКЛЮЧАТЕЛЬ КАТЕГОРИЙ: белый текст на чёрной плашке',
    '   ==========================================================================',
    '   РАЗМЕТКА (снята с сайта):',
    '',
    '     .js-store-parts-select-container.t-store__grid-cont.t-container',
    '       └─ .t-store__parts-switch-wrapper.t-align_center',
    '            └─ .t-store__parts-item          (inline-block, обёртка)',
    '                 └─ .js-store-parts-switcher (display: flex, тут текст)',
    '',
    '   Текст берём на самом switcher: у «Все» он лежит прямым текстовым узлом,',
    '   у остальных — внутри span.t-store__parts-item-title. color наследуется',
    '   в обоих случаях, поэтому дочерние элементы трогать не нужно.',
    '',
    '   ПОЧЕМУ ОБЁРТКА СТАНОВИТСЯ FLEX',
    '   У switcher сейчас margin: 0 15px 10px — отступы на самой плашке. При',
    '   добавлении padding плашки начнут вылезать за край на узких экранах.',
    '   Поэтому margin обнуляем, а зазор задаём через gap на обёртке: flex-wrap',
    '   сам перенесёт плашки на новую строку, когда места не хватит.',
    '',
    '   ВЫРАВНИВАНИЕ ПО ЛЕВОМУ КРАЮ',
    '   Контейнер плашек и контейнер сетки — это один и тот же класс',
    '   .t-store__grid-cont, и поле у них общее: --cat-gap (20/18/16/12 по',
    '   брейкпоинтам). Достаточно прижать плашки к началу строки',
    '   (justify-content: flex-start), и левый край первой плашки встанет',
    '   ровно на левый край первой карточки — без отдельных отступов и без',
    '   магических чисел. На узких экранах ряды при переносе тоже',
    '   выравниваются по левому краю, а не по центру.',
    '',
    '   АКТИВНАЯ ВКЛАДКА',
    '   Tilda помечает её классом t-active и гасит через opacity: 0.7.',
    '   Теперь признак другой: у активной заливки нет, есть чёрная обводка и',
    '   чёрный текст; у остальных — чёрная заливка и белый текст. opacity',
    '   снимаем, иначе чёрный текст ушёл бы в серый.',
    '',
    '   Наведение даёт ровно тот же вид, что и активное состояние. */',
    '',
    ':root {',
    '  --cat-pill-radius: 8px;',
    '  --cat-pill-bg: #111111;',
    '  --cat-pill-border: 2px;',
    '}',
    '',
    'html body .js-store-parts-select-container .t-store__parts-switch-wrapper {',
    '  display: flex !important;',
    '  flex-wrap: wrap !important;',
    '  justify-content: flex-start !important;',
    '  align-items: center !important;',
    '  gap: 10px !important;',
    '}',
    '',
    'html body .js-store-parts-select-container .t-store__parts-item {',
    '  display: inline-flex !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '}',
    '',
    'html body .js-store-parts-select-container .js-store-parts-switcher {',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '',
    '  margin: 0 !important;',
    '  padding: 5px 14px !important;',
    '',
    '  background-color: var(--cat-pill-bg) !important;',
    '  color: #ffffff !important;',
    '',
    '  /* рамка есть всегда, у обычных вкладок прозрачная: ширина плашки',
    '     не меняется, когда вкладка становится активной */',
    '  border: var(--cat-pill-border) solid transparent !important;',
    '  border-radius: var(--cat-pill-radius) !important;',
    '',
    '  opacity: 1 !important;',
    '  white-space: nowrap !important;',
    '  line-height: 1.2 !important;',
    '  box-sizing: border-box !important;',
    '  cursor: pointer !important;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease !important;',
    '}',
    '',
    '/* активная: без фона, чёрная обводка и чёрный текст */',
    'html body .js-store-parts-select-container .js-store-parts-switcher.t-active {',
    '  background-color: transparent !important;',
    '  color: #000000 !important;',
    '  border-color: #000000 !important;',
    '  box-shadow: none !important;',
    '  opacity: 1 !important;',
    '}',
    '',
    '/* при наведении вкладка выглядит как активная: заливки нет, чёрная',
    '   обводка и чёрный текст. Правило одно на все вкладки — рамка у каждой',
    '   уже есть (прозрачная), поэтому ширина при наведении не меняется. */',
    'html body .js-store-parts-select-container .js-store-parts-switcher:hover {',
    '  background-color: transparent !important;',
    '  color: #000000 !important;',
    '  border-color: #000000 !important;',
    '}',
    '',
    '@media (max-width: 767.98px) {',
    '  html body .js-store-parts-select-container .t-store__parts-switch-wrapper {',
    '    gap: 8px !important;',
    '  }',
    '  html body .js-store-parts-select-container .js-store-parts-switcher {',
    '    padding: 4px 9px !important;',
    '    border-radius: 7px !important;',
    '  }',
    '}',
    '',
    '/* ==========================================================================',
    '   КАТАЛОГ: ТЕКСТ СЛЕВА, РАЗМЕРЫ И КНОПКА НА ВСЮ ШИРИНУ',
    '   ==========================================================================',
    '   ИЗМЕРЕННАЯ ГЕОМЕТРИЯ КАРТОЧКИ (ширина 375, снято с сайта):',
    '',
    '     .t-store__card__textwrapper        x=21   w=335   <- поле текста',
    '     .t-store__card__title              x=21   w=335   text-align: center',
    '     .t-store__card__price-wrapper      x=21   w=335   text-align: center',
    '     .stilfy-sizes-wrap                 x=21   w=335   justify-content: center',
    '     .stilfy-stock-bar-wrap             x=21   w=335   <- полоска остатков',
    '     .t-store__card__btns-wrapper       x=21   w=375   padding: 0 20px 14px',
    '       └─ a.t-btn                       x=158  w=102   заливка по центру',
    '',
    '   Отсюда задача: тексты прижать к x=21, а кнопки размеров и кнопку',
    '   оформления растянуть на 335 — ровно столько же, сколько у полоски',
    '   остатков. Все элементы встают в одну вертикаль по левому краю.',
    '',
    '   ПОЧЕМУ text-align, А НЕ justify-content',
    '   Заголовок и цена — блочные div с текстом внутри, их положение задаёт',
    '   text-align родителя. А вот цена собрана из inline-block кусков (сумма,',
    '   валюта, «/1 шт», зачёркнутая старая цена), и у каждого из них свой',
    '   text-align: center — поэтому выравнивание ставится и на контейнер, и',
    '   на сами куски. */',
    '',
    'html body .t-store__card-list > .t-store__card .t-store__card__title,',
    'html body .t-store__card-list > .t-store__card .js-store-prod-name,',
    'html body .t-store__card-list > .t-store__card .t-store__card__textwrapper,',
    'html body .t-store__card-list > .t-store__card .t-store__card__wrap_txt-and-btns,',
    'html body .t-store__card-list > .t-store__card .store__card__wrap_txt-and-opts {',
    '  text-align: left !important;',
    '  justify-content: flex-start !important;',
    '}',
    '',
    '/* цена: контейнер и каждый кусок по отдельности */',
    'html body .t-store__card-list > .t-store__card .t-store__card__price-wrapper,',
    'html body .t-store__card-list > .t-store__card .js-store-price-wrapper,',
    'html body .t-store__card-list > .t-store__card .t-store__card__price,',
    'html body .t-store__card-list > .t-store__card .t-store__card__price_old,',
    'html body .t-store__card-list > .t-store__card .t-store__card__price-value,',
    'html body .t-store__card-list > .t-store__card .t-store__card__price-currency,',
    'html body .t-store__card-list > .t-store__card .t-store__prod__price-portion {',
    '  text-align: left !important;',
    '}',
    '',
    '/* ---- размеры: растягиваем на всю ширину полоски остатков ---- */',
    'html body .t-store__card-list > .t-store__card .stilfy-sizes-wrap {',
    '  display: flex !important;',
    '  flex-wrap: nowrap !important;',
    '  justify-content: stretch !important;',
    '  align-items: stretch !important;',
    '  gap: 6px !important;',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  margin: 10px 0 12px !important;',
    '}',
    '',
    '/* flex: 1 1 0 — все кнопки делят ширину поровну, сколько бы размеров',
    '   ни было. min-width: 0 разрешает сжиматься уже своего минимума,',
    '   иначе при пяти-шести размерах ряд вылез бы за край. */',
    'html body .t-store__card-list > .t-store__card .stilfy-sizes-wrap .stilfy-size-btn {',
    '  flex: 1 1 0 !important;',
    '  width: auto !important;',
    '  min-width: 0 !important;',
    '  height: 32px !important;',
    '  padding: 0 6px !important;',
    '  white-space: nowrap !important;',
    '  overflow: hidden !important;',
    '  text-overflow: ellipsis !important;',
    '}',
    '',
    '/* ---- кнопка оформления: та же ширина и скругление ---- */',
    'html body .t-store__card-list > .t-store__card .t-store__card__btns-wrapper {',
    '  display: flex !important;',
    '  justify-content: stretch !important;',
    '  align-items: stretch !important;',
    '  width: 100% !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    'html body .t-store__card-list > .t-store__card .t-store__card__btns-wrapper .t-btn,',
    'html body .t-store__card-list > .t-store__card .t-store__card__btns-wrapper .t-store__card__btn {',
    '  flex: 1 1 auto !important;',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  min-width: 0 !important;',
    '  margin: 0 !important;',
    '  justify-content: center !important;',
    '  border-radius: 8px !important;',
    '  overflow: hidden !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   ТЕНИ В КАРТОЧКЕ ТОВАРА (tproduct) И ЕДИНЫЙ СТИЛЬ ПЛАШЕК',
    '',
    '   --ui-shadow симметричная: нулевое смещение по Y, поэтому тень расходится',
    '   во все четыре стороны одинаково и читается как «фото в рамке», а не как',
    '   «подложка снизу». Именно поэтому в каталоге --cat-shadow переписан на ту же',
    '   схему: с offset\'ом 0 4px тень снизу была заметна, а сверху и по бокам почти',
    '   растворялась в белом фоне.',
    '',
    '   Блоки: фото (desktop — две фотографии, mobile — свайп), карточка покупки',
    '   от названия до кнопки, карточка описания.',
    '   ========================================================================== */',
    '',
    ':root {',
    '  --ui-radius: 14px;',
    '  --ui-shadow: 0 0 0 1px rgba(0, 0, 0, .05), 0 0 18px rgba(0, 0, 0, .13);',
    '  --ui-shadow-hover: 0 0 0 1px rgba(0, 0, 0, .07), 0 0 26px rgba(0, 0, 0, .19);',
    '}',
    '',
    '/* ---- ФОТО ТОВАРА, ДЕСКТОП: две фотографии рядом -------------------------',
    '   Обёртка .t-store__prod-popup__wrapper по размеру совпадает с картинкой,',
    '   поэтому радиус и тень вешаем на неё, а картинке даём тот же радиус, чтобы',
    '   углы не вылезали за скругление. */',
    'html body .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper,',
    'html body .js-store-desktop-custom-gallery .stilfy-cloned-slide {',
    '  border-radius: var(--ui-radius) !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '  overflow: hidden !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    'html body .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper img,',
    'html body .js-store-desktop-custom-gallery .stilfy-cloned-slide img {',
    '  border-radius: var(--ui-radius) !important;',
    '  display: block !important;',
    '}',
    '',
    '/* Зазор между фотографиями: при 6px тени двух соседних снимков сливались',
    '   в тёмную полосу. 18px хватает, чтобы они читались раздельно. */',
    'html body .js-store-desktop-custom-gallery {',
    '  gap: 18px !important;',
    '  justify-content: flex-start !important;',
    '}',
    '',
    '/* ---- ФОТО ТОВАРА, МОБИЛЬНЫЙ: свайп во всю ширину ------------------------',
    '   Галерея прижата к краям экрана, тень по бокам обрезалась бы вьюпортом.',
    '   Даём внутренний отступ, чтобы снимок стал плашкой с полями. */',
    'html.stilfy-is-product-page .stilfy-mob-gallery > div:first-child {',
    '  padding: 0 !important;',
    '}',
    '',
    'html.stilfy-is-product-page .stilfy-mob-gallery > div:first-child > div {',
    '  padding: 20px 16px !important;',
    '  gap: 16px !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    'html.stilfy-is-product-page .stilfy-mob-gallery img {',
    '  border-radius: var(--ui-radius) !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '}',
    '',
    '/* ---- КАРТОЧКА ПОКУПКИ: от названия до кнопки ----------------------------',
    '   Обёртку .stilfy-prod-buy-card строит JS (wrapProductCards): переносит в неё',
    '   все блоки правой колонки, кроме описания. Так название, бренд, артикул,',
    '   цена, цвета, размеры, остаток и кнопка оказываются в одной белой плашке,',
    '   а описание остаётся отдельным блоком. */',
    'html body .stilfy-prod-buy-card {',
    '  background-color: #ffffff !important;',
    '  border-radius: var(--ui-radius) !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '  padding: 20px !important;',
    '  margin: 0 !important;',
    '  box-sizing: border-box !important;',
    '  width: 100% !important;',
    '}',
    '',
    '/* Внутри плашки убираем внешние отступы у крайних блоков, иначе появляется',
    '   лишняя полоса над заголовком и под кнопкой. */',
    'html body .stilfy-prod-buy-card > *:first-child { margin-top: 0 !important; }',
    'html body .stilfy-prod-buy-card > *:last-child { margin-bottom: 0 !important; }',
    '',
    '/* ---- ВТОРАЯ КАРТОЧКА: ЦВЕТ, РАЗМЕР, ОСТАТОК, КНОПКА --------------------',
    '   Раньше всё лежало в одной плашке. Теперь две: в первой только',
    '   название, артикул и цена, во второй — выбор цвета и размера,',
    '   полоска остатка и кнопка. Оформление то #6е, что у первой,',
    '   плюс 16px отступа сверху — как у карточки описания. */',
    'html body .stilfy-prod-choice-card {',
    '  background-color: #ffffff !important;',
    '  border-radius: var(--ui-radius) !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '  padding: 20px !important;',
    '  margin: 16px 0 0 !important;',
    '  box-sizing: border-box !important;',
    '  width: 100% !important;',
    '}',
    'html body .stilfy-prod-choice-card > *:first-child { margin-top: 0 !important; }',
    'html body .stilfy-prod-choice-card > *:last-child { margin-bottom: 0 !important; }',
    '',
    '/* ---- КАРТОЧКА ОПИСАНИЯ -------------------------------------------------- */',
    'html body .js-store-prod-text.stilfy-prod-desc-card {',
    '  background-color: #ffffff !important;',
    '  border-radius: var(--ui-radius) !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '  padding: 20px !important;',
    '  margin: 16px 0 0 !important;',
    '  box-sizing: border-box !important;',
    '  width: 100% !important;',
    '}',
    '',
    '/* ---- КНОПКА «В КОРЗИНУ» -------------------------------------------------',
    '   Фон задаём явно: Tilda берёт его из настроек блока, и при их отсутствии',
    '   кнопка остаётся прозрачной с белым текстом — то есть невидимой. */',
    'html body .t-store__prod-popup__btn-wrapper .t-store__prod-popup__btn,',
    'html body .t-store__prod-popup__btn-wrapper .t-store__product-popup__btn,',
    'html body .t-store__product-popup__btn-wrapper .t-store__prod-popup__btn,',
    'html body .t-store__product-popup__btn-wrapper .t-store__product-popup__btn {',
    '  background-color: #000000 !important;',
    '  color: #ffffff !important;',
    '  border: 0 !important;',
    '  border-radius: 8px !important;',
    '  opacity: 1 !important;',
    '  visibility: visible !important;',
    '}',
    '',
    'html body .t-store__prod-popup__btn-wrapper .t-store__prod-popup__btn td,',
    'html body .t-store__prod-popup__btn-wrapper .t-store__prod-popup__btn .t-btnflex__text,',
    'html body .t-store__prod-popup__btn-wrapper .t-store__prod-popup__btn .js-store-prod-popup-buy-btn-txt,',
    'html body .t-store__product-popup__btn-wrapper .t-store__product-popup__btn td,',
    'html body .t-store__product-popup__btn-wrapper .t-store__product-popup__btn .t-btnflex__text {',
    '  color: #ffffff !important;',
    '}',
    '',
    '',
    '/* Распроданный товар: тот же фон, но приглушённый, чтобы состояние читалось. */',
    'html body .t-store__prod-popup__btn-wrapper .t-store__prod-popup__btn.t-store__prod-popup__btn_disabled,',
    'html body .t-store__prod-popup__btn-wrapper .t-store__prod-popup__btn.stilfy-btn-disabled {',
    '  background-color: #9a9a9a !important;',
    '  cursor: not-allowed !important;',
    '}',
    '',
    '@media (max-width: 960px) {',
    '  html body .stilfy-prod-buy-card,',
    '  html body .stilfy-prod-choice-card,',
    '  html body .js-store-prod-text.stilfy-prod-desc-card {',
    '    padding: 16px !important;',
    '    border-radius: 12px !important;',
    '  }',
    '  html body .js-store-desktop-custom-gallery { gap: 12px !important; }',
    '}',
    '/* ==========================================================================',
    '   ПРАВКИ ПОВЕРХ БАЗОВЫХ СТИЛЕЙ (v76)',
    '',
    '   Блок перекрывает правила выше по той же таблице, а не заменяет их:',
    '   раскладка из v47+ остаётся проверенной, меняется только нужное.',
    '',
    '   1. Одна тень на всё, что имеет фон; у карточек каталога убрана рамка.',
    '   2. Страница товара: широкий контейнер, описание шире, фото левее.',
    '   3. Элементы блока покупки тянутся на всю его ширину.',
    '   4. Срезан отступ под шапкой; починена центровка фото на мобильном.',
    '   5. Миниатюры со скруглением.',
    '   6. Кнопка «В корзину» видна всегда, включая обёртку.',
    '   7. Плашка «добавлено в корзину» — внизу по центру, выезд снизу.',
    '   8. Контейнер товара 1480, колонка справа вровень с краем.',
    '   9. Иконки шапки не смещаются, каталог без мерцания при наведении.',
    '  10. Ширина по шапке, колонка не прилипает, две карточки, цены «2 300р».',
    '   ========================================================================== */',
    '',
    '/* ---- ЕДИНАЯ ТЕНЬ -------------------------------------------------------',
    '   Одна величина для всего, у чего есть фон: карточки каталога, блок покупки,',
    '   описание, фотографии. Переменные ниже — псевдонимы, чтобы правка в одном',
    '   месте меняла вид везде.',
    '',
    '   Значение взято с карточки товара на zagonbrand.com (xudi-utopiia):',
    '   у неё box-shadow: rgba(0, 0, 0, 0.16) 0 4px 24px 0. Порядок величин',
    '   прежний — смещение вниз, размытие, прозрачность; изменились числа:',
    '   было 0 0 16px при 12%, стало 4px 24px при 16%.',
    '',
    '   Нулевое смещение давало тень, расходящуюся по кругу одинаково. С 4px',
    '   вниз карточка читается как мягкая опора: сверху тень почти не видна,',
    '   снизу даёт объём. */',
    ':root {',
    '  --ui-shadow: 0 4px 24px rgba(0, 0, 0, .16);',
    '  --ui-shadow-hover: 0 8px 24px rgba(0, 0, 0, .18);',
    '',
    '  --ui-shadow-photo: var(--ui-shadow);',
    '  --cat-shadow: var(--ui-shadow);',
    '  --cat-shadow-hover: var(--ui-shadow-hover);',
    '}',
    '',
    '/* ---- КАТАЛОГ: ТОЛЬКО ТЕНЬ, БЕЗ РАМКИ -----------------------------------',
    '   У карточки была рамка в 1px (#e5e5e5) поверх белого фона. На фото она',
    '   читалась как обводка вокруг снимка: карточка с overflow:hidden и',
    '   скруглением 14px повторяет контур картинки, и рамка ложится ровно по',
    '   нему. Оставляем тень — она и отделяет карточку от фона. */',
    'html body .t-store__card-list > .t-store__card > .t-store__card__wrap_all {',
    '  border: 0 !important;',
    '}',
    '',
    '/* Фото товара, десктоп */',
    'html body .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper,',
    'html body .js-store-desktop-custom-gallery .stilfy-cloned-slide {',
    '  box-shadow: var(--ui-shadow) !important;',
    '}',
    '',
    '/* Фото товара, мобильный */',
    'html.stilfy-is-product-page .stilfy-mob-gallery img {',
    '  box-shadow: var(--ui-shadow) !important;',
    '}',
    '',
    '/* Зазор между снимками: при 16px тени хватает 16px просвета. */',
    'html body .js-store-desktop-custom-gallery {',
    '  gap: 16px !important;',
    '}',
    '',
    '/* ---- МИНИАТЮРЫ: СКРУГЛЕНИЕ -----------------------------------------------',
    '   Скругляем и рамку, и снимок внутри. Радиус снимка на 1px меньше радиуса',
    '   рамки, чтобы не выглядывать из-под неё на углах. */',
    'html.stilfy-is-product-page .stilfy-mob-gallery > div:nth-child(2) > button {',
    '  border-radius: 6px !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-mob-gallery > div:nth-child(2) > button img {',
    '  border-radius: 5px !important;',
    '}',
    '',
    '/* ---- СТРАНИЦА ТОВАРА: ШИРИНА КОЛОНОК ------------------------------------',
    '   Раскладка Tilda: внутри .t-container лежит блок, а в нём две колонки',
    '   float:left — .t-store__prod-popup__slider (760px) и',
    '   .t-store__prod-popup__info (360px), обе с margin по 20px.',
    '   20+760+20+20+360+20 = 1200 — вся ширина контейнера.',
    '',
    '   Класс stilfy-prod-cols вешает скрипт на общего родителя колонок',
    '   (markProductColumns). Без него пришлось бы опираться на :has(), а он не',
    '   везде есть. Переводим родителя во flex и задаём ширины явно.',
    '',
    '   Ширина — ровно по шапке. У неё (t-menu-base) margin: 10px 20px 0, а сама',
    '   тёмная плашка занимает всю ширину за вычетом этих 20px и имеет скругление',
    '   10px — замерено на 2560, 1920 и 1440.',
    '',
    '   Значит контейнеру нужны те же поля: width: calc(100% - 40px) и margin',
    '   по 20px. max-width снят совсем: шапка тянется вместе с окном,',
    '   и контейнер должен тянуться так же, иначе на широком экране',
    '   онять разъедется. Левый край фотографий совпадает с левым краем шапки.',
    '',
    '   На телефоне шапка во всю ширину без полей, поэтому правило',
    '   ограничено десктопом. */',
    '@media (min-width: 1024px) {',
    '  html.stilfy-is-product-page .t-store__prod-snippet__container .t-container {',
    '    max-width: none !important;',
    '    width: calc(100% - 40px) !important;',
    '    margin-left: 20px !important;',
    '    margin-right: 20px !important;',
    '  }',
    '',
    '  html.stilfy-is-product-page .stilfy-prod-cols {',
    '    display: flex !important;',
    '    align-items: flex-start !important;',
    '    gap: 0 !important;',
    '    width: 100% !important;',
    '  }',
    '',
    '  /* Галерея забирает всё оставшееся место */',
    '  html.stilfy-is-product-page .stilfy-prod-cols > .t-store__prod-popup__slider,',
    '  html.stilfy-is-product-page .stilfy-prod-cols > .t-store__product-popup__slider {',
    '    float: none !important;',
    '    width: auto !important;',
    '    max-width: none !important;',
    '    margin: 0 40px 0 0 !important;',
    '    flex: 1 1 auto !important;',
    '    min-width: 0 !important;',
    '  }',
    '',
    '  /* Колонка товара — 38% контейнера, но не уже 400 и не шире 600.',
    '     Было ровно 360px при любом экране. Процент вместо фиксированного',
    '     значения даёт плавный рост: на стыке медиазапросов не бывает скачка,',
    '     когда колонка прыгает на 100px, а фотографии разом худеют.',
    '',
    '     Контейнер поднят до 1480, колонка — до 600.',
    '',
    '     Про отступы. Раньше у ряда стоял gap: 40px, и он съедал место справа от',
    '     колонки: фотографии прижимались к левому краю контейнера, а колонка',
    '     заканчивалась за 40px до правого. Замерено: контейнер 260..1660, колонка',
    '     1100..1620 — справа пустые 40px, слева ноль. Теперь gap снят, а те же 40px',
    '     стали margin-right галереи: фотографии по-прежнему начинаются от левого',
    '     края, колонка заканчивается ровно на правом. Отступы совпадают. */',
    '  html.stilfy-is-product-page .stilfy-prod-cols > .t-store__prod-popup__info,',
    '  html.stilfy-is-product-page .stilfy-prod-cols > .t-store__product-popup__info {',
    '    float: none !important;',
    '    width: clamp(400px, 38%, 600px) !important;',
    '    max-width: clamp(400px, 38%, 600px) !important;',
    '    margin: 0 !important;',
    '    flex: 0 0 clamp(400px, 38%, 600px) !important;',
    '  }',
    '}',
    '',
    '/* ---- ОТМЕНА ПРИЛИПАНИЯ КОЛОНКИ ------------------------------------------',
    '   У колонки товара Tilda ставит position: sticky; top: 80px. Из-за',
    '   этого при прокрутке карточка не уезжает вместе со страницей,',
    '   а зависает внизу и ползёт вниз относительно остального',
    '   содержимого — что и видно глазом. В документе это',
    '   выглядело так: на скролле 0 карточка на 112, на 100 — на 180,',
    '   на 300 — уже на 380.',
    '',
    '   Возвращаем в обычный поток: карточка едет вместе со страницей',
    '   и сама никуда не смещается. */',
    'html.stilfy-is-product-page .t-store__prod-popup__info,',
    'html.stilfy-is-product-page .t-store__product-popup__info {',
    '  position: static !important;',
    '  top: auto !important;',
    '  bottom: auto !important;',
    '}',
    '',
    '/* Сетка галереи тянется вместе с колонкой: у Tilda там фиксированные',
    '   372px на колонку, и при смене ширины снимки остались бы прежними. */',
    'html.stilfy-is-product-page .t-store__prod-popup__gallery-column {',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;',
    '}',
    '',
    '/* ---- ЭЛЕМЕНТЫ БЛОКА ПОКУПКИ НА ВСЮ ШИРИНУ ------------------------------',
    '   Кнопки размеров и цветов по умолчанию жмутся по тексту, кнопка «В',
    '   корзину» — по содержимому. Тянем их на всю ширину колонки: строки',
    '   выглядят как единая сетка, а не как разнокалиберные плашки.',
    '',
    '   Цвета лежат не в .stilfy-sizes-wrap, а в .stilfy-colors-wrap — это',
    '   отдельная секция, поэтому в селекторах обе. */',
    '/* flex: 1 1 0 + min-width: 0 заставлял каждую кнопку сжиматься до 1/N строки,',
    '   а текст из неё вылезал — на длинных названиях цветов получалась каша.',
    '   Теперь размеры делят строку поровну, но не сжимаются ниже текста,',
    '   а цвета идут по содержимому и переносятся на вторую строку. */',
    'html.stilfy-is-product-page .stilfy-sizes-wrap > .stilfy-size-btn {',
    '  flex: 1 1 auto !important;',
    '  min-width: 44px !important;',
    '  max-width: 100% !important;',
    '  width: auto !important;',
    '  white-space: nowrap !important;',
    '}',

    '/* ЦВЕТА: растягиваем по ширине, но не сжимаем ниже текста.',
    '   flex-grow = 1 — свободное место в строке делится между кнопками, поэтому',
    '   даже один цвет займёт всю ширину. min-width: min(max-content, 100%) —',
    '   нижняя граница ровно по ширине надписи; как только сумма перестаёт',
    '   влезать, кнопка не сплющивается, а переносится на следующую строку',
    '   (flex-wrap у контейнера) и там растягивается уже та строка. */',
    'html.stilfy-is-product-page .stilfy-sizes-wrap > .stilfy-color-btn,',
    'html.stilfy-is-product-page .stilfy-colors-wrap > .stilfy-color-btn {',
    '  flex: 1 1 auto !important;',
    '  min-width: min(max-content, 100%) !important;',
    '  max-width: 100% !important;',
    '  width: auto !important;',
    '  white-space: nowrap !important;',
    '  overflow: visible !important;',
    '  text-overflow: clip !important;',
    '}',
    '',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__prod-popup__btn-wrapper,',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__product-popup__btn-wrapper {',
    '  width: 100% !important;',
    '  display: flex !important;',
    '}',
    '',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__prod-popup__btn-wrapper > a,',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__product-popup__btn-wrapper > a {',
    '  flex: 1 1 auto !important;',
    '  width: 100% !important;',
    '}',
    '',
    '/* ---- ОТСТУП МЕЖДУ ШАПКОЙ И ФОТО ----------------------------------------',
    '   Белая полоса под шапкой — padding-top контейнера товара: Tilda держит',
    '   там 120px из настроек блока (50px на мобильном). Контент и так',
    '   начинается с фотографии, лишнее поле только отрывает её от шапки. */',
    'html.stilfy-tproduct .t-store__prod-snippet__container,',
    'html.stilfy-is-product-page .t-store__prod-snippet__container {',
    '  padding-top: 32px !important;',
    '  padding-bottom: 48px !important;',
    '}',
    '',
    '/* ---- МОБИЛЬНАЯ ГАЛЕРЕЯ: ЦЕНТРОВКА --------------------------------------',
    '   У скроллера scroll-snap-type: x mandatory. Без scroll-padding браузер',
    '   считает точкой привязки край скроллпорта, а не край padding-box, и при',
    '   первой привязке выставляет scrollLeft = 18 — фото съезжает влево ровно',
    '   на эту величину (центр 177 вместо 195 при экране 390px).',
    '   Со scroll-padding привязка идёт по контенту, scrollLeft остаётся нулём. */',
    'html.stilfy-is-product-page .stilfy-mob-gallery > div:first-child > div {',
    '  padding: 18px !important;',
    '  gap: 18px !important;',
    '  scroll-padding: 0 18px !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '/* ---- КНОПКА «В КОРЗИНУ» ------------------------------------------------',
    '   У ссылки внутри лежит таблица на всю площадь. Если у неё или у ячейки',
    '   останется свой фон, он закроет чёрную заливку — поэтому гасим и её.',
    '   Селекторы не завязаны на класс родителя: Tilda иногда кладёт ссылку не',
    '   в btn-wrapper, и привязка к нему ломала покраску. */',
    'html body a.t-store__prod-popup__btn,',
    'html body a.t-store__product-popup__btn,',
    'html body .t-store__prod-popup__btn-wrapper a[href="#order"],',
    'html body .t-store__product-popup__btn-wrapper a[href="#order"] {',
    '  background-color: #000000 !important;',
    '  background-image: none !important;',
    '  color: #ffffff !important;',
    '  border: 0 !important;',
    '  border-radius: 8px !important;',
    '  opacity: 1 !important;',
    '  visibility: visible !important;',
    '  text-shadow: none !important;',
    '}',
    '',
    'html body a.t-store__prod-popup__btn table,',
    'html body a.t-store__prod-popup__btn tbody,',
    'html body a.t-store__prod-popup__btn tr,',
    'html body a.t-store__prod-popup__btn td,',
    'html body a.t-store__product-popup__btn table,',
    'html body a.t-store__product-popup__btn tbody,',
    'html body a.t-store__product-popup__btn tr,',
    'html body a.t-store__product-popup__btn td {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: #ffffff !important;',
    '  -webkit-text-fill-color: #ffffff !important;',
    '}',
    '',
    '}',
    '',
    '/* ---- ОБЁРТКА КНОПКИ: ВСЕГДА НЕПРОЗРАЧНАЯ -------------------------------',
    '   Tilda делает обёртку кнопки прозрачной (opacity: 0) и снимает это',
    '   отдельным вызовом после отрисовки товара. Наш код переносит обёртку в',
    '   блок покупки; если перенос случился между этими событиями, снятие',
    '   прозрачности достаётся уже другой, пересозданной обёртке — и кнопка',
    '   остаётся невидимой. Клик при opacity: 0 работает, поэтому кнопка',
    '   «то есть, то нет»: её не видно, но нажатие срабатывает.',
    '',
    '   !important в таблице стилей бьёт обычный инлайн, поэтому дальнейшие',
    '   записи opacity: 0 от Tilda уже не действуют. */',
    'html body .t-store__prod-popup__btn-wrapper,',
    'html body .t-store__product-popup__btn-wrapper,',
    'html body .t-store__prod-popup__links-wrapper,',
    'html body .t-store__product-popup__links-wrapper {',
    '  opacity: 1 !important;',
    '  visibility: visible !important;',
    '}',
    '',
    '/* ---- МОБИЛЬНЫЕ ОТСТУПЫ -------------------------------------------------- */',
    '@media (max-width: 960px) {',
    '  html.stilfy-tproduct .t-store__prod-snippet__container,',
    '  html.stilfy-is-product-page .t-store__prod-snippet__container {',
    '    padding-top: 5px !important;',   /* v124: 5px — отступ от шапки до фото */
    '    padding-bottom: 32px !important;',
    '  }',
    '}',
    '',
    '/* ---- ПЛАШКА «ДОБАВЛЕНО В КОРЗИНУ» ------------------------------------',
    '   Tilda вешает её в .t706__bubble-container: position: fixed, right: 20px,',
    '   bottom: 20px, ширина 350, display: flex. Отсюда и вид в правом нижнем',
    '   углу. Переносим вниз по центру.',
    '',
    '   Центрируем растягиванием контейнера и выравниванием по центру, а не',
    '   через transform: translateX(-50%). Причина в анимации: Tilda показывает',
    '   и прячет плашку через transform у вложенного .t706__bubble — если бы',
    '   собственный transform был занят центровкой у контейнера, правила',
    '   показа/скрытия пришлось бы перебивать !important пачкой, и плашка',
    '   переставала бы выезжать. Кроме того translateX(-50%) при ширине 100%',
    '   увёл бы её влево за край экрана.',
    '',
    '   Важная деталь: у контейнера flex-direction: column-reverse, поэтому',
    '   главная ось вертикальная и justify-content выравнивает по ней. Поперёк',
    '   работает align-items — у Tilda там flow-end, то есть вправо. Именно',
    '   поэтому одного justify-content: center было мало и плашка оставалась',
    '   у правого края.',
    '',
    '   pointer-events: none на контейнере: он теперь во всю ширину экрана, и',
    '   без этого прозрачная полоса внизу перехватывала бы клики по странице.',
    '   Сама плашка и крестик остаются кликабельными. */',
    'html body .t706__bubble-container {',
    '  left: 0 !important;',
    '  right: 0 !important;',
    '  bottom: 24px !important;',
    '  top: auto !important;',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  justify-content: center !important;',
    '  align-items: center !important;',
    '  padding: 0 16px !important;',
    '  box-sizing: border-box !important;',
    '  pointer-events: none !important;',
    '}',
    '',
    'html body .t706__bubble {',
    '  pointer-events: auto !important;',
    '  width: 350px !important;',
    '  max-width: 100% !important;',
    '  box-sizing: border-box !important;',
    '  font-family: "Montserrat", sans-serif !important;',
    '}',
    '',
    '/* Шрифт: у Tilda здесь Arial, Helvetica, sans-serif. Ставим Montserrat —',
    '   тот же, что у кнопок размеров, плашек и полоски остатков. Вес 400, а не',
    '   унаследованный 300: у Arial начертания 300 нет, браузер рисовал текст',
    '   как 400, и Montserrat того же веса сохраняет плотность, а не делает',
    '   строки тоньше. */',
    'html body .t706__bubble-text,',
    'html body .t706__bubble-text a {',
    '  font-family: "Montserrat", sans-serif !important;',
    '  font-size: 15px !important;',
    '  font-weight: 400 !important;',
    '  line-height: 1.4 !important;',
    '  letter-spacing: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '/* ---- ВЫЕЗД СНИЗУ --------------------------------------------------',
    '   Tilda анимирует появление сдвигом вправо: в скрытом состоянии у .t706__bubble',
    '   transform: translateX(350px), в видимом — translateX(0). Замер по кадрам',
    '   это подтвердил: 350 -> 287 -> 204 -> 131 -> 71 -> 26 -> 1 -> 0 примерно за',
    '   350 мс. Отсюда и выезд сбоку.',
    '',
    '   Меняем ось на вертикальную. Проценты в translateY считаются от высоты самой',
    '   плашки (82px), а она стоит на 24px выше нижнего края экрана, поэтому одного',
    '   100% не хватит — нижние 24px остались бы торчать. Отсюда +30px запаса:',
    '   82 + 30 = 112 > 82 + 24, плашка уходит за край полностью.',
    '',
    '   Двигает её не transition, а keyframes-анимация: в кадрах видно',
    '   animationName: cart-fadeInRight при transition: all. Поэтому одного',
    '   !important на transform мало — он ещё и вреден. По спецификации важные',
    '   объявления сильнее анимаций, так что плашка замирает на месте и теряет',
    '   выезд совсем. Именно это и вышло в первой попытке: в замере все кадры',
    '   подряд показывали x=0 y=0, то есть движения не было вообще.',
    '',
    '   Значит, чужую анимацию гасим и подставляем свою — по вертикали. Важность',
    '   на transform в базовом правиле не ставим, иначе наша же анимация его не',
    '   перебьёт; хватает специфичности html body.',
    '',
    '   Скрытие: Tilda снимает класс t706__bubble_visible, анимация исчезает и',
    '   работает transform из базового правила. Чтобы плашка не проваливалась',
    '   вниз мгновенно, базовому правилу нужен свой transition — он же сгладит',
    '   и удаление из DOM через 350 мс. */',
    'html body .t706__bubble {',
    '  animation: stilfy-bubble-down 0.3s cubic-bezier(0.22, 0.61, 0.36, 1) both !important;',
    '  transform: translateY(calc(100% + 30px));',
    '  transition: transform 0.34s cubic-bezier(0.22, 0.61, 0.36, 1) !important;',
    '}',
    'html body .t706__bubble.t706__bubble_visible {',
    '  animation: stilfy-bubble-up 0.34s cubic-bezier(0.22, 0.61, 0.36, 1) both !important;',
    '  transform: translateY(0);',
    '}',
    '@keyframes stilfy-bubble-up {',
    '  from { transform: translateY(calc(100% + 30px)); }',
    '  to   { transform: translateY(0); }',
    '}',
    '',
    '/* Обратная сторона. Класс t706__bubble_visible снимается при закрытии,',
    '   элемент живёт ещё около 350 мс — этого хватает, чтобы уехать вниз,',
    '   а не пропасть рывком. Анимация висит на базовом правиле, но при',
    '   показе её перебивает более точное правило с классом, поэтому стартует',
    '   она только в момент закрытия. */',
    '@keyframes stilfy-bubble-down {',
    '  from { transform: translateY(0); }',
    '  to   { transform: translateY(calc(100% + 30px)); }',
    '}',
    '',
    '/* Крестик закрытия: 24px вправо-вверх от текста, палец должен попадать */',
    'html body .t706__bubble-close {',
    '  pointer-events: auto !important;',
    '  font-family: "Montserrat", sans-serif !important;',
    '}',
    '',
    '/* ---- ЦЕНЫ: «2 300р» без «/1 шт» ------------------------------------------------',
    '   Tilda собирает цену из трёх узлов: сумма, валюта и хвост',
    '   «/1 шт». Хвост убираем здесь. Класс один и тот же на странице',
    '   товара и в карточках каталога, так что правило накрывает оба',
    '   случая сразу. Точку в «р.» убирает JS — стилями текст не поменять. */',
    'html body .t-store__prod__price-portion {',
    '  display: none !important;',
    '}',
    '',
    '/* Старая цена — зачёркнутая, как и была */',
    'html body .t-store__prod-popup__price_old,',
    'html body .t-store__card__price_old,',
    'html body .t-store__card__price_old .js-store-prod-price-old-val {',
    '  text-decoration: line-through !important;',
    '}',
    '',
    '/* Зазор до старой цены. Раньше цены разделял хвост «/1 шт»,',
    '   теперь его нет и без отступа цифры слипаются: «2 300р3 500р». В',
    '   карточке каталога у Tilda здесь всего 3px, поэтому задаём свой. */',
    'html body .t-store__card__price_old {',
    '  margin-left: 10px !important;',
    '}',
    '',
    '/* ---- СТАБИЛЬНАЯ ШАПКА ---------------------------------------------',
    '   Иконки в шапке — это .t-menuwidgeticons: строка из двух li по 24px,',
    '   прижатая к правому краю. Профиль ведёт на #openmembersbar, корзина на',
    '   #opencart (проверено по href).',
    '',
    '   Почему дёргалась. Позиция строки считается от ширины окна за вычетом',
    '   полосы прокрутки. Стоит странице чуть измениться по высоте — а при выборе',
    '   размера карточка перерисовывается — и полоса появляется или исчезает.',
    '   Ширина меняется на 15px, строка уезжает, иконки прыгают.',
    '',
    '   Лечим двумя способами сразу. Первый — держим полосу прокрутки постоянно:',
    '   тогда clientWidth не меняется никогда. Только на десктопе: на телефоне',
    '   постоянная полоса — лишняя серая полоска у края.',
    '',
    '   Второй — фиксируем слот каждой иконки в 24px. Если Tilda по какой-то',
    '   причине не дорисует один значок, li схлопнется в ноль и вторая иконка',
    '   переедет на его место — ровно то, что видно на скриншоте: корзина стоит',
    '   там, где должен быть профиль. С flex-basis слот остаётся на месте. */',
    '@media (min-width: 961px) {',
    '  html { overflow-y: scroll !important; }',
    '}',
    'html body .t-menuwidgeticons__wrapper {',
    '  align-items: center !important;',
    '}',
    'html body .t-menuwidgeticons__icon {',
    '  flex: 0 0 24px !important;',
    '  width: 24px !important;',
    '  min-width: 24px !important;',
    '  height: 26px !important;',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '}',
    'html body .t-menuwidgeticons__link {',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  width: 24px !important;',
    '  height: 24px !important;',
    '}',
    'html body .t-menuwidgeticons__link svg,',
    'html body .t-menuwidgeticons__img svg {',
    '  width: 24px !important;',
    '  height: 24px !important;',
    '  display: block !important;',
    '}',
    '',
    '/* ---- АНТИ-МЕРЦАНИЕ В КАТАЛОГЕ ---------------------------------------',
    '   У карточки каталога Tilda держит transition: opacity .2s ease-out.',
    '   Скрипт перерисовывает карточки по MutationObserver — и любой пересчёт,',
    '   в том числе от наведения, запускает эту анимацию заново. Карточка на миг',
    '   уходит в opacity 0 и возвращается: видно как мерцание.',
    '',
    '   Гасим переход именно у карточки. Появление при прокрутке перестаёт быть',
    '   плавным, зато пропадает вспышка — для каталога это меньшая потеря.',
    '',
    '   Второе — тень при наведении. Переход оставляем только на box-shadow:',
    '   transition: all перерисовывал заодно и фотографии. backface-visibility',
    '   убирает дрожание при перерисовке слоя с картинкой. */',
    'html body .t-store__card-list > .t-store__card {',
    '  transition: none !important;',
    '}',
    'html body .t-store__card-list > .t-store__card > .t-store__card__wrap_all {',
    '  transition: box-shadow .18s ease, border-color .18s ease !important;',
    '  will-change: box-shadow;',
    '}',
    'html body .t-store__card-list .t-store__card__imgwrapper,',
    'html body .t-store__card-list .t-store__card__imgwrapper img {',
    '  backface-visibility: hidden !important;',
    '  -webkit-backface-visibility: hidden !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v77: ЕДИНЫЙ ВЕРТИКАЛЬНЫЙ РИТМ 15px И КНОПКА НА ВСЮ ШИРИНУ',
    '',
    '   1. Внешние отступы сверху/снизу у всех контейнеров колонки — ровно 15px:',
    '      верх и низ контейнера товара, зазоры между карточками. Раньше зазор',
    '      между первой и второй карточкой раздувался до 32px из-за схлопывания',
    '      чужих margin, а между второй и третьей был 16px.',
    '   2. Кнопка «В корзину» на ПК снова на всю ширину. Правило ширины висело на',
    '      .stilfy-prod-buy-card, а кнопка с v76 живёт во второй карточке',
    '      (.stilfy-prod-choice-card) — селектор её просто не находил.',
    '   3. Внутри второй карточки расстояния «РАЗМЕР -> S/M/L -> ОСТАЛОСЬ шт ->',
    '      кнопка» выровнены по 10px. У плашки-лейбла margin обнулён: он сидит',
    '      во flex-строке, где зазор задаёт row-gap, и margin давал двойной шаг. */',

    '/* ---- 1. ОТСТУПЫ КОНТЕЙНЕРОВ: 15px СВЕРХУ И 15px СНИЗУ ------------------ */',
    'html.stilfy-is-product-page .t-store__prod-snippet__container,',
    'html.stilfy-tproduct .t-store__prod-snippet__container {',
    '  padding-top: 15px !important;',
    '  padding-bottom: 15px !important;',
    '}',

    'html body .stilfy-prod-buy-card {',
    '  margin: 0 0 15px !important;',
    '}',
    'html body .stilfy-prod-choice-card {',
    '  margin: 0 0 15px !important;',
    '}',
    'html body .js-store-prod-text.stilfy-prod-desc-card {',
    '  margin: 0 !important;',
    '}',
    '/* Последняя карточка не добавляет хвост: низ страницы держит padding контейнера */',
    'html.stilfy-is-product-page .stilfy-prod-info > *:last-child,',
    'html.stilfy-is-product-page .stilfy-prod-cols > *:last-child {',
    '  margin-bottom: 0 !important;',
    '}',

    '/* ---- 2. КНОПКА «В КОРЗИНУ» НА ВСЮ ШИРИНУ ------------------------------- */',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__prod-popup__btn-wrapper,',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__product-popup__btn-wrapper,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__prod-popup__btn-wrapper,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__product-popup__btn-wrapper {',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  display: flex !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__prod-popup__btn-wrapper > a,',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__product-popup__btn-wrapper > a,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__prod-popup__btn-wrapper > a,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__product-popup__btn-wrapper > a {',
    '  flex: 1 1 100% !important;',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  min-width: 0 !important;',
    '  margin: 0 !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__prod-popup__btn,',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__product-popup__btn,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__prod-popup__btn,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__product-popup__btn {',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  min-width: 0 !important;',
    '  display: block !important;',
    '  box-sizing: border-box !important;',
    '}',
    '/* Внутренняя таблица t-btnflex у Tilda тянется по содержимому — растягиваем */',
    'html.stilfy-is-product-page .stilfy-prod-buy-card .t-store__prod-popup__btn .t-btnflex,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__prod-popup__btn .t-btnflex,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__product-popup__btn .t-btnflex {',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '}',

    '/* ---- 3. РАССТОЯНИЯ ВНУТРИ ВТОРОЙ КАРТОЧКИ: 10px -----------------------',
    '   Плашка-лейбл лежит первым элементом flex-строки sizes-wrap и занимает всю',
    '   её ширину, поэтому зазор до кнопок размера задаёт row-gap, а не margin. */',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-sizes-wrap {',
    '  margin: 0 0 10px !important;',
    '  row-gap: 10px !important;',
    '  column-gap: 6px !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-colors-section {',
    '  margin: 0 0 10px !important;',
    '}',
    '/* Общий случай: лейбл вне sizes-wrap (например «ЦВЕТ») — 10px до своих кнопок */',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-group-label {',
    '  margin: 0 0 10px 0 !important;',
    '}',
    '/* Лейбл внутри sizes-wrap: зазор даёт row-gap, margin обнуляем полностью */',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-sizes-wrap .stilfy-group-label {',
    '  margin: 0 !important;',
    '  margin-bottom: 0 !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-colors-wrap {',
    '  margin: 0 !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-stock-bar-wrap {',
    '  margin: 0 0 10px !important;',
    '}',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__prod-popup__btn-wrapper,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .t-store__product-popup__btn-wrapper {',
    '  margin: 0 !important;',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v78: ЕДИНЫЙ ВИЗУАЛЬНЫЙ ЯЗЫК — СКРУГЛЕНИЕ, ОБВОДКА, ВЫСОТЫ, ТЕКСТ',
    '',
    '   До этого блока на одном экране жили четыре разных радиуса: кнопки 4px,',
    '   плашки 8px, полоски 999px, карточки 14px (на мобильном каталоге 12px).',
    '   И четыре случайных размера текста: 9 / 12 / 13 / 14px.',
    '',
    '   Теперь всё считается от пяти токенов в :root. Правится одно число —',
    '   перестраивается весь интерфейс, расхождений больше не будет.',
    '',
    '     --stf-radius   10px   скругление ВСЕГО: кнопки, плашки, полоски,',
    '                           карточки, фото, кнопки в корзине.',
    '     --stf-border    2px   толщина обводки при наведении. Ровно та же, что',
    '                           у плашек каталога (Все / Футболки / Лонгсливы):',
    '                           рамка есть всегда, у спокойной кнопки прозрачная.',
    '                           Поэтому при наведении не меняется ширина и',
    '                           вёрстка не дёргается.',
    '     --stf-fs-btn   13px   все кнопки без исключения.',
    '     --stf-fs-label 11px   надписи-плашки: РАЗМЕР, ЦВЕТ, ПРЕДЗАКАЗ и прочие',
    '                           (было 9px — не читалось).',
    '     --stf-fs-meta  12px   служебный текст: остаток, артикул.',
    '     --stf-h-btn    32px   высота кнопок выбора (размер, цвет, вкладки).',
    '     --stf-h-cta    44px   высота главных кнопок: «В корзину», «Оформить».',
    '     --stf-h-track  18px   высота полоски остатка. */',

    ':root {',
    '  --stf-radius: 10px;',
    '  --stf-border: 2px;',
    '  --stf-line: #dcdcdc;',
    '  --stf-ink: #000000;',
    '',
    '  --stf-fs-btn: 13px;',
    '  --stf-fs-label: 11px;',
    '  --stf-fs-meta: 12px;',
    '',
    '  --stf-h-btn: 32px;',
    '  --stf-h-cta: 44px;',
    '  --stf-h-track: 18px;',
    '}',

    '/* ---- 1. ОДНО СКРУГЛЕНИЕ НА ВСЁ ------------------------------------------ */',
    ':root {',
    '  --ui-radius: var(--stf-radius) !important;',
    '  --cat-radius: var(--stf-radius) !important;',
    '  --cat-pill-radius: var(--stf-radius) !important;',
    '}',
    '/* на узких экранах у каталога был свой радиус 12px — возвращаем к общему */',
    '@media (max-width: 639.98px) {',
    '  :root {',
    '    --cat-radius: var(--stf-radius) !important;',
    '    --cat-pill-radius: var(--stf-radius) !important;',
    '  }',
    '}',

    'html body .t-store__card-list .t-store__card__imgwrapper,',
    'html body .t-store__card-list .t-store__card__imgwrapper img,',
    'html body .js-store-desktop-custom-gallery .t-store__prod-popup__wrapper,',
    'html body .js-store-desktop-custom-gallery .stilfy-cloned-slide,',
    'html body .js-store-desktop-custom-gallery img,',
    'html.stilfy-is-product-page .stilfy-mob-gallery img,',
    'html body .t706__product-img,',
    'html body .t706__product-img img {',
    '  border-radius: var(--stf-radius) !important;',
    '}',

    '/* у карточек на мобильном был свой радиус 12px — прибиваем к общему токену */',
    'html body .stilfy-prod-buy-card,',
    'html body .stilfy-prod-choice-card,',
    'html body .js-store-prod-text.stilfy-prod-desc-card,',
    'html body .t-store__card-list > .t-store__card > .t-store__card__wrap_all {',
    '  border-radius: var(--stf-radius) !important;',
    '}',

    'html body .t-store__card-list > .t-store__card .t-store__card__btns-wrapper .t-btn,',
    'html body .t-store__card-list > .t-store__card .t-store__card__btns-wrapper .t-store__card__btn {',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  box-sizing: border-box !important;',
    '  min-height: var(--stf-h-cta) !important;',
    '  padding: 0 14px !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  border-radius: var(--stf-radius) !important;',
    '}',

    '/* ---- 2. ПЛАШКИ-НАДПИСИ: ТО ЖЕ СКРУГЛЕНИЕ, КРУПНЕЕ ТЕКСТ ----------------- */',
    'html body .stilfy-group-label {',
    '  height: 20px !important;',
    '  min-height: 20px !important;',
    '  padding: 0 10px !important;',
    '  font-size: var(--stf-fs-label) !important;',
    '  letter-spacing: .06em !important;',
    '  border-radius: var(--stf-radius) !important;',
    '}',

    '/* метки товара (ПРЕДЗАКАЗ / СО СКЛАДА ...) — тот же радиус и кегль */',
    'html body .t-store__card__mark,',
    'html body .t-store__card__label,',
    'html body .t-store__prod-popup__mark,',
    'html body .t-store__product-popup__mark,',
    'html body .js-store-prod-mark,',
    'html body .t-store__parts-item-title {',
    '  border-radius: var(--stf-radius) !important;',
    '}',
    'html body .t-store__card__mark,',
    'html body .t-store__card__label,',
    'html body .t-store__prod-popup__mark,',
    'html body .t-store__product-popup__mark,',
    'html body .js-store-prod-mark {',
    '  font-size: var(--stf-fs-label) !important;',
    '}',

    '/* ---- 3. КНОПКИ ВЫБОРА: РАЗМЕР, ЦВЕТ, ВКЛАДКИ ---------------------------- */',
    'html body .stilfy-size-btn,',
    'html body .stilfy-color-btn,',
    'html body .js-store-parts-select-container .js-store-parts-switcher {',
    '  box-sizing: border-box !important;',
    '  height: var(--stf-h-btn) !important;',
    '  min-height: var(--stf-h-btn) !important;',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  border-radius: var(--stf-radius) !important;',
    '  border-width: var(--stf-border) !important;',
    '  border-style: solid !important;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease !important;',
    '}',

    '/* спокойное состояние: рамка светлая, но уже нужной толщины */',
    'html body .stilfy-size-btn:not(.active):not(.out-of-stock),',
    'html body .stilfy-color-btn:not(.active):not(.out-of-stock) {',
    '  background-color: #ffffff !important;',
    '  color: #111111 !important;',
    '  border-color: var(--stf-line) !important;',
    '}',

    '/* наведение и фокус: ровно как у вкладок каталога — без заливки, чёрная обводка */',
    'html body .stilfy-size-btn:hover:not(.active):not(.out-of-stock),',
    'html body .stilfy-color-btn:hover:not(.active):not(.out-of-stock),',
    'html body .stilfy-size-btn:focus-visible:not(.active):not(.out-of-stock),',
    'html body .stilfy-color-btn:focus-visible:not(.active):not(.out-of-stock) {',
    '  background-color: transparent !important;',
    '  color: var(--stf-ink) !important;',
    '  border-color: var(--stf-ink) !important;',
    '}',

    'html body .stilfy-size-btn.active,',
    'html body .stilfy-color-btn.active {',
    '  background-color: #111111 !important;',
    '  color: #ffffff !important;',
    '  border-color: #111111 !important;',
    '  font-weight: 500 !important;',
    '}',

    'html body .stilfy-size-btn.out-of-stock,',
    'html body .stilfy-color-btn.out-of-stock {',
    '  background-color: #8e8e8e !important;',
    '  color: #ffffff !important;',
    '  border-color: #8e8e8e !important;',
    '}',
    'html body .stilfy-color-btn.out-of-stock.active {',
    '  border-color: #111111 !important;',
    '}',

    '/* вкладки каталога: высота и текст как у остальных кнопок */',
    'html body .js-store-parts-select-container .js-store-parts-switcher {',
    '  padding: 0 14px !important;',
    '  line-height: 1 !important;',
    '}',

    '/* ---- 4. ПОЛОСКА ОСТАТКА: ТО ЖЕ СКРУГЛЕНИЕ И ОДНА ВЫСОТА ---------------- */',
    'html body .stilfy-stock-track {',
    '  height: var(--stf-h-track) !important;',
    '  border-radius: var(--stf-radius) !important;',
    '}',
    'html body .stilfy-stock-fill {',
    '  border-radius: var(--stf-radius) !important;',
    '}',
    'html body .stilfy-stock-pill {',
    '  border-radius: calc(var(--stf-radius) - 3px) !important;',
    '  font-size: 10px !important;',
    '  letter-spacing: .02em !important;',
    '}',

    '/* ---- 5. КНОПКА «В КОРЗИНУ»: НАВЕДЕНИЕ КАК У ВКЛАДОК --------------------- */',
    'html body a.t-store__prod-popup__btn,',
    'html body a.t-store__product-popup__btn,',
    'html body .t-store__prod-popup__btn-wrapper a[href="#order"],',
    'html body .t-store__product-popup__btn-wrapper a[href="#order"] {',
    '  box-sizing: border-box !important;',
    '  height: var(--stf-h-cta) !important;',
    '  min-height: var(--stf-h-cta) !important;',
    '  padding: 0 !important;',
    '  border: 0 !important;',
    '  border-radius: var(--stf-radius) !important;',
    '  background-color: #000000 !important;',
    '  color: #ffffff !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease !important;',
    '}',
    'html body a.t-store__prod-popup__btn .t-btnflex,',
    'html body a.t-store__product-popup__btn .t-btnflex {',
    '  width: 100% !important;',
    '  height: 100% !important;',
    '}',
    'html body a.t-store__prod-popup__btn .t-btnflex td,',
    'html body a.t-store__product-popup__btn .t-btnflex td {',
    '  height: 100% !important;',
    '  padding: 0 16px !important;',
    '}',

    '/* v106: единые правила подсветки кнопок магазина — как у «Перейти в весь каталог» на главной:',
    '   наведение только там, где есть мышь (@media (hover: hover)), нажатие — :active на всех',
    '   устройствах. :focus и «голый» :hover убраны: на телефоне они оставались включёнными после',
    '   тапа и при скролле с другого места. Кольцо 2px рисует ::after (блок 2.4 ниже). */',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) {',
    '    background-color: transparent !important;',
    '    background-image: none !important;',
    '    color: var(--stf-ink) !important;',
    '    -webkit-text-fill-color: var(--stf-ink) !important;',
    '  }',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt {',
    '    background-color: transparent !important;',
    '    background-image: none !important;',
    '    color: var(--stf-ink) !important;',
    '    -webkit-text-fill-color: var(--stf-ink) !important;',
    '  }',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled),',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: var(--stf-ink) !important;',
    '  -webkit-text-fill-color: var(--stf-ink) !important;',
    '}',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) table,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) tbody,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) tr,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) td,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) .t-btnflex__text,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) .js-store-prod-popup-buy-btn-txt,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) table,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) tbody,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) tr,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) td,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) .t-btnflex__text,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled) .js-store-prod-popup-buy-btn-txt {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: var(--stf-ink) !important;',
    '  -webkit-text-fill-color: var(--stf-ink) !important;',
    '}',

    '/* ---- 6. КНОПКА «ОФОРМИТЬ ЗАКАЗ» В КОРЗИНЕ ------------------------------- */',
    'html body .t706__cartwin-bottom .t-submit,',
    'html body .t706__cartpage-bottom .t-submit,',
    'html body .t706__sidebar-bottom .t-submit,',
    '/* v102: «Оформить заказ» в боковой корзине — это button.t706__sidebar-continue',
    '   (не .t-submit!); на странице оформления кнопка лежит в .t-form__submit, а не в .t706__cartpage-bottom */',
    'html body .t706__sidebar-continue,',
    'html body .t706__cartpage .t-submit,',
    'html body .t706 .t706__form-bottom .t-submit,',
    'html body .t706 button.t706__form-bottom-btn,',
    'html body .t706 a.t706__form-bottom-btn,',
    'html body .t706 a[href*="/checkout"],',
    'html body .t706 [data-cart-submit] {',
    '  box-sizing: border-box !important;',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  width: 100% !important;',
    '  height: var(--stf-h-cta) !important;',
    '  min-height: var(--stf-h-cta) !important;',
    '  padding: 0 20px !important;',
    '  background-image: none !important;',
    '  border: 0 !important;',
    '  border-radius: var(--stf-radius) !important;',
    '  background-color: #000000 !important;',
    '  color: #ffffff !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  line-height: 1 !important;',
    '  text-decoration: none !important;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease !important;',
    '}',

    '  html body .t706__cartwin-bottom .t-submit:hover,',
    '  html body .t706__cartwin-bottom .t-submit:focus-visible,',
    '  html body .t706__cartpage-bottom .t-submit:hover,',
    '  html body .t706__cartpage-bottom .t-submit:focus-visible,',
    '  html body .t706__sidebar-bottom .t-submit:hover,',
    '  html body .t706__sidebar-bottom .t-submit:focus-visible,',
    '  html body .t706__sidebar-continue:hover,',
    '  html body .t706__sidebar-continue:focus-visible,',
    '  html body .t706__cartpage .t-submit:hover,',
    '  html body .t706__cartpage .t-submit:focus-visible,',
    '  html body .t706 .t706__form-bottom .t-submit:hover,',
    '  html body .t706 .t706__form-bottom .t-submit:focus-visible,',
    '  html body .t706 button.t706__form-bottom-btn:hover,',
    '  html body .t706 button.t706__form-bottom-btn:focus-visible,',
    '  html body .t706 a.t706__form-bottom-btn:hover,',
    '  html body .t706 a.t706__form-bottom-btn:focus-visible,',
    '  html body .t706 a[href*="/checkout"]:hover,',
    '  html body .t706 a[href*="/checkout"]:focus-visible,',
    '  html body .t706 [data-cart-submit]:hover,',
    '  html body .t706 [data-cart-submit]:focus-visible,',
    '  html body .t706 button.t706__cartpage-open-form:hover,',
    '  html body .t706 button.t706__cartpage-open-form:focus-visible {',
    '    background-color: transparent !important;',
    '    background-image: none !important;',
    '    color: var(--stf-ink) !important;',
    '    -webkit-text-fill-color: var(--stf-ink) !important;',
    '  }',
    '  html body .t706__cartwin-bottom .t-submit:hover span,',
    '  html body .t706__cartwin-bottom .t-submit:focus-visible span,',
    '  html body .t706__cartpage-bottom .t-submit:hover span,',
    '  html body .t706__cartpage-bottom .t-submit:focus-visible span,',
    '  html body .t706__sidebar-bottom .t-submit:hover span,',
    '  html body .t706__sidebar-bottom .t-submit:focus-visible span,',
    '  html body .t706__sidebar-continue:hover span,',
    '  html body .t706__sidebar-continue:focus-visible span,',
    '  html body .t706__cartpage .t-submit:hover span,',
    '  html body .t706__cartpage .t-submit:focus-visible span,',
    '  html body .t706 .t706__form-bottom .t-submit:hover span,',
    '  html body .t706 .t706__form-bottom .t-submit:focus-visible span,',
    '  html body .t706 button.t706__form-bottom-btn:hover span,',
    '  html body .t706 button.t706__form-bottom-btn:focus-visible span,',
    '  html body .t706 a.t706__form-bottom-btn:hover span,',
    '  html body .t706 a.t706__form-bottom-btn:focus-visible span,',
    '  html body .t706 a[href*="/checkout"]:hover span,',
    '  html body .t706 a[href*="/checkout"]:focus-visible span,',
    '  html body .t706 [data-cart-submit]:hover span,',
    '  html body .t706 [data-cart-submit]:focus-visible span,',
    '  html body .t706 button.t706__cartpage-open-form:hover span,',
    '  html body .t706 button.t706__cartpage-open-form:focus-visible span {',
    '    color: var(--stf-ink) !important;',
    '    -webkit-text-fill-color: var(--stf-ink) !important;',
    '  }',
    'html body .t706__cartwin-bottom .t-submit:active,',
    'html body .t706__cartpage-bottom .t-submit:active,',
    'html body .t706__sidebar-bottom .t-submit:active,',
    'html body .t706__sidebar-continue:active,',
    'html body .t706__cartpage .t-submit:active,',
    'html body .t706 .t706__form-bottom .t-submit:active,',
    'html body .t706 button.t706__form-bottom-btn:active,',
    'html body .t706 a.t706__form-bottom-btn:active,',
    'html body .t706 a[href*="/checkout"]:active,',
    'html body .t706 [data-cart-submit]:active,',
    'html body .t706 button.t706__cartpage-open-form:active {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: var(--stf-ink) !important;',
    '  -webkit-text-fill-color: var(--stf-ink) !important;',
    '}',
    'html body .t706__cartwin-bottom .t-submit:active span,',
    'html body .t706__cartpage-bottom .t-submit:active span,',
    'html body .t706__sidebar-bottom .t-submit:active span,',
    'html body .t706__sidebar-continue:active span,',
    'html body .t706__cartpage .t-submit:active span,',
    'html body .t706 .t706__form-bottom .t-submit:active span,',
    'html body .t706 button.t706__form-bottom-btn:active span,',
    'html body .t706 a.t706__form-bottom-btn:active span,',
    'html body .t706 a[href*="/checkout"]:active span,',
    'html body .t706 [data-cart-submit]:active span,',
    'html body .t706 button.t706__cartpage-open-form:active span {',
    '  color: var(--stf-ink) !important;',
    '  -webkit-text-fill-color: var(--stf-ink) !important;',
    '}',
    '/* заблокированная кнопка (смешанная корзина) остаётся серой */',
    'html body .t706[data-stilfy-conflict="1"] .t706__sidebar-continue:hover,',
    'html body .t706[data-stilfy-conflict="1"] .t-submit:hover,',
    'html body .t706[data-stilfy-conflict="1"] .t-submit:focus,',
    'html body .t706[data-stilfy-conflict="1"] button.t706__form-bottom-btn:hover,',
    'html body .t706[data-stilfy-conflict="1"] a[href*="/checkout"]:hover,',
    'html body .t706[data-stilfy-conflict="1"] .t706__sidebar-continue:active,',
    'html body .t706[data-stilfy-conflict="1"] .t-submit:active,',
    'html body .t706[data-stilfy-conflict="1"] button.t706__form-bottom-btn:active,',
    'html body .t706[data-stilfy-conflict="1"] a[href*="/checkout"]:active,',
    'html body .t706[data-stilfy-conflict="1"] [data-cart-submit]:active {',
    '  background-color: #9a9a9a !important;',
    '  color: #ffffff !important;',
    '  border-color: transparent !important;',
    '}',
    '/* v106: у заблокированной кнопки кольцо ::after не показываем ни при наведении, ни при нажатии */',
    'html body .t706[data-stilfy-conflict="1"] .t706__sidebar-continue:hover::after,',
    'html body .t706[data-stilfy-conflict="1"] .t706__sidebar-continue:active::after,',
    'html body .t706[data-stilfy-conflict="1"] .t-submit:hover::after,',
    'html body .t706[data-stilfy-conflict="1"] .t-submit:active::after,',
    'html body .t706[data-stilfy-conflict="1"] button.t706__form-bottom-btn:hover::after,',
    'html body .t706[data-stilfy-conflict="1"] button.t706__form-bottom-btn:active::after,',
    'html body .t706[data-stilfy-conflict="1"] a[href*="/checkout"]:hover::after,',
    'html body .t706[data-stilfy-conflict="1"] a[href*="/checkout"]:active::after,',
    'html body .t706[data-stilfy-conflict="1"] [data-cart-submit]:hover::after,',
    'html body .t706[data-stilfy-conflict="1"] [data-cart-submit]:active::after {',
    '  opacity: 0 !important;',
    '}',

    '/* ---- 7. ЕДИНЫЙ ТЕКСТ: ОДНА ШКАЛА ---------------------------------------- */',
    'html body .stilfy-stock-pill,',
    'html body .stilfy-sku {',
    '  font-size: var(--stf-fs-meta) !important;',
    '}',
    'html body .stilfy-stock-pill {',
    '  font-size: 10px !important;',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v79: ПЕРЕНОС ВТОРЫМ РЯДОМ, РАСТЯЖЕНИЕ ЦВЕТОВ, ОТСТУПЫ 10px В ПЛАШКАХ,',
    '        НАВЕДЕНИЕ НА КНОПКИ КАТАЛОГА И TPRODUCT',
    '',
    '   1. ЦВЕТА И РАЗМЕРЫ. Раньше контейнер был flex без переноса, а кнопки',
    '      получали flex: 1 1 0 + min-width: 0. Пять-шесть цветов с длинными',
    '      названиями сжимались до ширины в 1/N строки, текст не влезал и',
    '      наезжал на соседей. Теперь контейнер переносит по строкам',
    '      (flex-wrap: wrap), кнопка занимает столько, сколько нужно тексту.',
    '',
    '   2. ОТСТУПЫ. Внутренний отступ фоновых плашек под текст («ЦВЕТ»,',
    '      «РАЗМЕР», «ОСТАЛОСЬ N шт») = --stf-pad. Белые карточки не трогаем:',
    '',
    '   3. КНОПКИ. Tilda генерирует на каждый блок свой <style> с селектором',
    '      вида #rec1701334721 .t-btnflex.t-btnflex_type_button{...}. Это ID,',
    '      он перебивает по специфичности любой наш класс, а border-style у',
    '      него стоит с !important. Фон и текст перекрашивает CSS из блока',
    '      «v106: ЕДИНЫЕ ПРАВИЛА ПОДСВЕТКИ КНОПОК МАГАЗИНА», а кольцо 2px рисует',
    '      псевдоэлемент ::after (его у Tilda без !important — наш перебивает).',
    '      Правила ниже — запасные, для разметки без ID-скоупа. */',

    ':root {',
    '  --stf-pad: 10px;',                 /* отступы серых плашек под текст */
    '  --stf-card-pad-y: 10px;',          /* белые карточки: сверху и снизу */
    '  --stf-card-pad-x: 20px;',          /* белые карточки: по бокам */
    '  --stf-card-pad-x-m: 16px;',        /* то же на мобильном */
    '  --stf-btn-ring: 2px;',             /* толщина обводки кнопки при наведении */
    '}',

    '/* ---- 2.1. ПЕРЕНОС: ЦВЕТА И РАЗМЕРЫ ------------------------------------- */',
    'html body .stilfy-sizes-wrap,',
    'html body .stilfy-colors-wrap,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-sizes-wrap,',
    'html.stilfy-is-product-page .stilfy-prod-choice-card .stilfy-colors-wrap {',
    '  display: flex !important;',
    '  flex-wrap: wrap !important;',
    '  align-items: stretch !important;',
    '  align-content: flex-start !important;',
    '  justify-content: flex-start !important;',
    '  row-gap: 6px !important;',
    '  column-gap: 6px !important;',
    '  width: 100% !important;',
    '  max-width: 100% !important;',
    '  box-sizing: border-box !important;',
    '}',

    '/* ---- 2.2. ВНУТРЕННИЕ ОТСТУПЫ ФОНОВЫХ ПЛАШЕК ------------------------------',
    '   Речь про серые подложки под текстом на карточке товара: «ЦВЕТ»,',
    '   «РАЗМЕР» и тёмную плашку «ОСТАЛОСЬ N шт». У них текст сидит вплотную к',
    '   скруглённой границе, поэтому padding = --stf-pad со всех сторон.',
    '',
    '   Белые карточки — см. 2.2.1 ниже. */',
    '',
    '/* ---- 2.2.1. БЕЛЫЕ КАРТОЧКИ: ОТСТУП СВЕРХУ И СНИЗУ 10px -----------------',
    '   Три подложки на tproduct: карточка названия и цены, карточка выбора',
    '   (цвет / размер / кнопка) и карточка описания. Заголовок отстоит от',
    '   верхней границы на 10px, цена — от нижней на 10px; по бокам остаются',
    '   20px (16px на мобильном), иначе текст липнет к скруглению.',
    '   Объявлено longhand-свойствами: так они перебивают shorthand',
    '   padding: 20px из блока v78, который стоит в таблице стилей раньше. */',
    'html body .stilfy-prod-buy-card,',
    'html body .stilfy-prod-choice-card,',
    'html body .js-store-prod-text.stilfy-prod-desc-card {',
    '  padding-top: var(--stf-card-pad-y) !important;',
    '  padding-bottom: var(--stf-card-pad-y) !important;',
    '  padding-left: var(--stf-card-pad-x) !important;',
    '  padding-right: var(--stf-card-pad-x) !important;',
    '  box-sizing: border-box !important;',
    '}',
    '@media (max-width: 960px) {',
    '  html body .stilfy-prod-buy-card,',
    '  html body .stilfy-prod-choice-card,',
    '  html body .js-store-prod-text.stilfy-prod-desc-card {',
    '    padding-left: var(--stf-card-pad-x-m) !important;',
    '    padding-right: var(--stf-card-pad-x-m) !important;',
    '  }',
    '}',
    '/* ---- 2.2.2. СНОСИМ МАРГИНОВ И ПСЕВДОЭЛЕМЕНТА КНОПКИ -------------------',
    '   У первого ребёнка карточки сверху и у последнего снизу margin = 0:',
    '   иначе к padding карточки (10px) добавлялся ещё margin внутреннего блока',
    '   (цена — 20px снизу, размеры — 20px сверху) и фактически получалось 30px. */',
    'html body .stilfy-prod-buy-card > :first-child,',
    'html body .stilfy-prod-choice-card > :first-child,',
    'html body .stilfy-prod-desc-card > :first-child {',
    '  margin-top: 0 !important;',
    '}',
    'html body .stilfy-prod-buy-card > :last-child,',
    'html body .stilfy-prod-choice-card > :last-child,',
    'html body .stilfy-prod-desc-card > :last-child {',
    '  margin-bottom: 0 !important;',
    '}',
    'html body .stilfy-prod-buy-card .js-store-price-wrapper,',
    'html body .stilfy-prod-buy-card .t-store__prod-popup__price-wrapper,',
    'html body .stilfy-prod-buy-card .t-store__product-popup__price-wrapper {',
    '  margin-bottom: 0 !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v106: ЕДИНЫЕ ПРАВИЛА ПОДСВЕТКИ КНОПОК МАГАЗИНА',
    '   ==========================================================================',
    '   За основу взята кнопка «Перейти в весь каталог» на главной (a.stilfy-home-catbtn):',
    '   подсветка включается нажатием (:active) и наведением мыши только там, где мышь есть',
    '   (@media (hover: hover)); :focus и «голый» :hover убраны — именно они на телефоне',
    '   оставались включёнными после тапа и при скролле с другого места.',
    '',
    '   Кольцо 2px рисует псевдоэлемент ::after: у этих кнопок border: 0, а Tilda своим',
    '   ID-скоупом гасит border-style и box-shadow через !important. Свой ::after у Tilda',
    '   без !important — наш с !important его перебивает. Раньше ::after тут просто гасился. */',
    'html body a.t-store__card__btn::after,',
    'html body a.t-store__card__btn_second::after,',
    'html body a.js-store-prod-btn2::after,',
    'html body .t-store__card__btns-wrapper a.t-btn::after,',
    'html body a.t-store__prod-popup__btn::after,',
    'html body a.t-store__product-popup__btn::after,',
    'html body .t706__cartwin-bottom .t-submit::after,',
    'html body .t706__cartpage-bottom .t-submit::after,',
    'html body .t706__sidebar-bottom .t-submit::after,',
    'html body .t706__sidebar-continue::after,',
    'html body .t706__cartpage .t-submit::after,',
    'html body .t706 .t706__form-bottom .t-submit::after,',
    'html body .t706 button.t706__form-bottom-btn::after,',
    'html body .t706 a.t706__form-bottom-btn::after,',
    'html body .t706 a[href*="/checkout"]::after,',
    'html body .t706 [data-cart-submit]::after,',
    'html body .t706 button.t706__cartpage-open-form::after {',
    '  content: "" !important;',
    '  display: block !important;',
    '  position: absolute !important;',
    '  top: 0 !important;',
    '  right: 0 !important;',
    '  bottom: 0 !important;',
    '  left: 0 !important;',
    '  border: var(--stf-btn-ring, 2px) solid var(--stf-ink) !important;',
    '  border-radius: inherit !important;',
    '  box-sizing: border-box !important;',
    '  background: none !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '  transition: opacity .18s ease !important;',
    '  z-index: 2 !important;',
    '}',
    '',
    '/* общее для всех: относительное позиционирование (для ::after), без синей подсветки тапа,',
    '   без задержки двойного тапа */',
    'html body a.t-store__card__btn,',
    'html body a.t-store__card__btn_second,',
    'html body a.js-store-prod-btn2,',
    'html body .t-store__card__btns-wrapper a.t-btn,',
    'html body a.t-store__prod-popup__btn,',
    'html body a.t-store__product-popup__btn,',
    'html body .t706__cartwin-bottom .t-submit,',
    'html body .t706__cartpage-bottom .t-submit,',
    'html body .t706__sidebar-bottom .t-submit,',
    'html body .t706__sidebar-continue,',
    'html body .t706__cartpage .t-submit,',
    'html body .t706 .t706__form-bottom .t-submit,',
    'html body .t706 button.t706__form-bottom-btn,',
    'html body .t706 a.t706__form-bottom-btn,',
    'html body .t706 a[href*="/checkout"],',
    'html body .t706 [data-cart-submit],',
    'html body .t706 button.t706__cartpage-open-form {',
    '  position: relative !important;',
    '  -webkit-tap-highlight-color: transparent !important;',
    '  touch-action: manipulation !important;',
    '}',
    '',
    '  html body a.t-store__card__btn:hover::after,',
    '  html body a.t-store__card__btn:focus-visible::after,',
    '  html body a.t-store__card__btn_second:hover::after,',
    '  html body a.t-store__card__btn_second:focus-visible::after,',
    '  html body a.js-store-prod-btn2:hover::after,',
    '  html body a.js-store-prod-btn2:focus-visible::after,',
    '  html body .t-store__card__btns-wrapper a.t-btn:hover::after,',
    '  html body .t-store__card__btns-wrapper a.t-btn:focus-visible::after,',
    '  html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled)::after,',
    '  html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled)::after,',
    '  html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled)::after,',
    '  html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled)::after,',
    '  html body .t706__cartwin-bottom .t-submit:hover::after,',
    '  html body .t706__cartwin-bottom .t-submit:focus-visible::after,',
    '  html body .t706__cartpage-bottom .t-submit:hover::after,',
    '  html body .t706__cartpage-bottom .t-submit:focus-visible::after,',
    '  html body .t706__sidebar-bottom .t-submit:hover::after,',
    '  html body .t706__sidebar-bottom .t-submit:focus-visible::after,',
    '  html body .t706__sidebar-continue:hover::after,',
    '  html body .t706__sidebar-continue:focus-visible::after,',
    '  html body .t706__cartpage .t-submit:hover::after,',
    '  html body .t706__cartpage .t-submit:focus-visible::after,',
    '  html body .t706 .t706__form-bottom .t-submit:hover::after,',
    '  html body .t706 .t706__form-bottom .t-submit:focus-visible::after,',
    '  html body .t706 button.t706__form-bottom-btn:hover::after,',
    '  html body .t706 button.t706__form-bottom-btn:focus-visible::after,',
    '  html body .t706 a.t706__form-bottom-btn:hover::after,',
    '  html body .t706 a.t706__form-bottom-btn:focus-visible::after,',
    '  html body .t706 a[href*="/checkout"]:hover::after,',
    '  html body .t706 a[href*="/checkout"]:focus-visible::after,',
    '  html body .t706 [data-cart-submit]:hover::after,',
    '  html body .t706 [data-cart-submit]:focus-visible::after,',
    '  html body .t706 button.t706__cartpage-open-form:hover::after,',
    '  html body .t706 button.t706__cartpage-open-form:focus-visible::after {',
    '    opacity: 1 !important;',
    '  }',
    'html body a.t-store__card__btn:active::after,',
    'html body a.t-store__card__btn_second:active::after,',
    'html body a.js-store-prod-btn2:active::after,',
    'html body .t-store__card__btns-wrapper a.t-btn:active::after,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled)::after,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled)::after,',
    'html body .t706__cartwin-bottom .t-submit:active::after,',
    'html body .t706__cartpage-bottom .t-submit:active::after,',
    'html body .t706__sidebar-bottom .t-submit:active::after,',
    'html body .t706__sidebar-continue:active::after,',
    'html body .t706__cartpage .t-submit:active::after,',
    'html body .t706 .t706__form-bottom .t-submit:active::after,',
    'html body .t706 button.t706__form-bottom-btn:active::after,',
    'html body .t706 a.t706__form-bottom-btn:active::after,',
    'html body .t706 a[href*="/checkout"]:active::after,',
    'html body .t706 [data-cart-submit]:active::after,',
    'html body .t706 button.t706__cartpage-open-form:active::after {',
    '  opacity: 1 !important;',
    '}',
    '',
    '/* «Добавлено» на «В корзину» — кольцо тоже показываем */',
    'html body a.t-store__prod-popup__btn.stilfy-added::after,',
    'html body a.t-store__product-popup__btn.stilfy-added::after {',
    '  opacity: 1 !important;',
    '}',
    '',
    'html body .stilfy-group-label {',
    '  height: auto !important;',
    '  min-height: 0 !important;',
    '  padding: var(--stf-pad) !important;',
    '  line-height: 1.2 !important;',
    '  white-space: normal !important;',
    '  box-sizing: border-box !important;',
    '}',
    '/* Плашка остатка живёт внутри полоски высотой 18px, поэтому по вертикали',
    '   десятку туда не поместить — растягиваем её по ширине текста, а высоту',
    '   оставляем по полоске. Нужна выше — меняется --stf-h-track. */',
    'html body .stilfy-stock-pill {',
    '  padding-left: var(--stf-pad) !important;',
    '  padding-right: var(--stf-pad) !important;',
    '  box-sizing: border-box !important;',
    '}',

    '/* ---- 2.3. КНОПКИ КАТАЛОГА И TPRODUCT: ЗАПАСНОЙ СЛОЙ --------------------- */',
    '/* «Оформить» в карточке каталога (t-store__card__btn_second) и «В корзину»',
    '   в tproduct. Основную работу делает JS, здесь — тот же вид для случаев,',
    '   когда на странице нет ID-скоупа Tilda (свои блоки, тесты, превью). */',
    'html body a.t-store__card__btn,',
    'html body a.t-store__card__btn_second,',
    'html body a.js-store-prod-btn2,',
    'html body .t-store__card__btns-wrapper a.t-btn {',
    '  box-sizing: border-box !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  border-style: solid !important;',
    '  border-width: var(--stf-border) !important;',
    '  border-radius: var(--stf-radius) !important;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease !important;',
    '}',
    '  html body a.t-store__card__btn:hover,',
    '  html body a.t-store__card__btn:focus-visible,',
    '  html body a.t-store__card__btn_second:hover,',
    '  html body a.t-store__card__btn_second:focus-visible,',
    '  html body a.js-store-prod-btn2:hover,',
    '  html body a.js-store-prod-btn2:focus-visible,',
    '  html body .t-store__card__btns-wrapper a.t-btn:hover,',
    '  html body .t-store__card__btns-wrapper a.t-btn:focus-visible {',
    '    background-color: transparent !important;',
    '    background-image: none !important;',
    '    color: var(--stf-ink) !important;',
    '    -webkit-text-fill-color: var(--stf-ink) !important;',
    '  }',
    '  html body a.t-store__card__btn:hover span,',
    '  html body a.t-store__card__btn:focus-visible span,',
    '  html body a.t-store__card__btn_second:hover span,',
    '  html body a.t-store__card__btn_second:focus-visible span,',
    '  html body a.js-store-prod-btn2:hover span,',
    '  html body a.js-store-prod-btn2:focus-visible span,',
    '  html body .t-store__card__btns-wrapper a.t-btn:hover span,',
    '  html body .t-store__card__btns-wrapper a.t-btn:focus-visible span {',
    '    color: var(--stf-ink) !important;',
    '    -webkit-text-fill-color: var(--stf-ink) !important;',
    '  }',
    'html body a.t-store__card__btn:active,',
    'html body a.t-store__card__btn_second:active,',
    'html body a.js-store-prod-btn2:active,',
    'html body .t-store__card__btns-wrapper a.t-btn:active {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: var(--stf-ink) !important;',
    '  -webkit-text-fill-color: var(--stf-ink) !important;',
    '}',
    'html body a.t-store__card__btn:active span,',
    'html body a.t-store__card__btn_second:active span,',
    'html body a.js-store-prod-btn2:active span,',
    'html body .t-store__card__btns-wrapper a.t-btn:active span {',
    '  color: var(--stf-ink) !important;',
    '  -webkit-text-fill-color: var(--stf-ink) !important;',
    '}',
    '',
    '/* ---- v83: «ДОБАВЛЕНО» НА КНОПКЕ «В КОРЗИНУ» В TPRODUCT ------------------------------------------',
    '   Клик по «В корзину» в карточке товара (tproduct) на 1 секунду меняет надпись на «Добавлено»:',
    '   текст зелёный (#16a34a), фон прозрачный, кольцо кнопки чёрное 2px (как при наведении).',
    '   Класс stilfy-added ставит и снимает JS (flashAdded) через 1000 мс.',
    '   v106: фон, текст и кольцо задаёт только CSS (блок «v106: ЕДИНЫЕ ПРАВИЛА ПОДСВЕТКИ»):',
    '   инлайновые стили из paintBuyButtons убраны, иначе они перебивали :active и подсветка',
    '   не снималась. */',
    'html body a.t-store__prod-popup__btn.stilfy-added,',
    'html body a.t-store__product-popup__btn.stilfy-added {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: #16a34a !important;',
    '  -webkit-text-fill-color: #16a34a !important;',
    '}',
    'html body a.t-store__prod-popup__btn.stilfy-added table,',
    'html body a.t-store__prod-popup__btn.stilfy-added tbody,',
    'html body a.t-store__prod-popup__btn.stilfy-added tr,',
    'html body a.t-store__prod-popup__btn.stilfy-added td,',
    'html body a.t-store__prod-popup__btn.stilfy-added span,',
    'html body a.t-store__product-popup__btn.stilfy-added table,',
    'html body a.t-store__product-popup__btn.stilfy-added tbody,',
    'html body a.t-store__product-popup__btn.stilfy-added tr,',
    'html body a.t-store__product-popup__btn.stilfy-added td,',
    'html body a.t-store__product-popup__btn.stilfy-added span {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: #16a34a !important;',
    '  -webkit-text-fill-color: #16a34a !important;',
    '}',
    'html body a.t-store__prod-popup__btn.stilfy-added .t-btnflex__text,',
    'html body a.t-store__product-popup__btn.stilfy-added .t-btnflex__text {',
    '  font-size: var(--stf-fs-btn) !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v85: ГЛАВНАЯ — кнопка «Перейти в весь каталог» и надпись «НОВЫЙ ДРОП»',
    '   ==========================================================================',
    '   Кнопка: шапка сайта на десктопе — .t-menu-base (width: calc(100% - 40px); margin: 0 20px;',
    '   height 50px), тёмная плашка .t-menu-base__maincontainer со скруглением 10px. На мобильном',
    '   шапка — .tmenu-mobile: во всю ширину, высота 64px. Кнопку делаем ровно такой же.',
    '   Для этого контейнер и колонку её записи (t1331) растягиваем на всю ширину: у Tilda они',
    '   ограничены 1200px по центру, и кнопка не смогла бы дотянуться до краёв экрана.',
    '   Текст — слева, с тем же внутренним отступом, что у содержимого шапки (40px / 20px). */',
    'html body .stilfy-home-catbtn-rec .t-container,',
    'html body .stilfy-home-drop-rec .t-container {',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    'html body .stilfy-home-catbtn-rec .t-col,',
    'html body .stilfy-home-drop-rec .t-col {',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  float: none !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    'html body .stilfy-home-catbtn-rec .t1331__row {',
    '  display: block !important;',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn,',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn.t-btnflex.t-btnflex_type_button {',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  justify-content: flex-start !important;',
    '  box-sizing: border-box !important;',
    '  width: calc(100% - 40px) !important;',
    '  max-width: none !important;',
    '  min-width: 0 !important;',
    '  margin: 0 20px !important;',
    '  /* 2px рамки Tilda + 38px = 40px от края кнопки — текст встаёт на x=60, как лого в шапке */',
    '  padding: 0 38px !important;',
    '  height: 50px !important;',
    '  min-height: 50px !important;',
    '  border-radius: 10px !important;',
    '  box-shadow: none !important;',
    '  text-align: left !important;',
    '}',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn .t-btnflex__text {',
    '  display: block !important;',
    '  width: auto !important;',
    '  margin: 0 !important;',
    '  text-align: left !important;',
    '}',
    '@media screen and (max-width: 960px) {',
    '  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn,',
    '  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn.t-btnflex.t-btnflex_type_button {',
    '    /* v88: полоска короче — по ширине ряда карточек (как .t-store__card-list):',
    '       по бокам отступ --cat-gap (12px на телефоне), а не впритык к краям экрана. */',
    '    width: calc(100% - 2 * var(--cat-gap, 20px)) !important;',
    '    margin: 0 var(--cat-gap, 20px) !important;',
    '    padding: 0 18px !important;',
    '    /* v101: высота как на ПК — 50px вместо 64px */',
    '    height: 50px !important;',
    '    min-height: 50px !important;',
    '  }',
    '}',
    '/* «НОВЫЙ ДРОП» — левый край текста = левый край первой карточки (--cat-gap). */',
    'html body .stilfy-home-drop-rec .t-text {',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  margin: 0 !important;',
    '  padding: 0 var(--cat-gap, 20px) !important;',
    '  box-sizing: border-box !important;',
    '  text-align: left !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v86: ХОВЕР КНОПОК «Перейти в весь каталог» / «Назад»',
    '   ==========================================================================',
    '   По ТЗ: при наведении текст белый, обводка чёрная. Фон оставляем чёрным —',
    '   кнопка на ховере не меняет вид. Селекторы html body + !important, чтобы',
    '   перебить встроенный стиль блока Tilda (#rec... .t-btnflex...). */',
'@media (hover: hover) {',
'  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:hover,',
'  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:focus-visible {',
'    background-color: transparent !important;',
'    color: #000000 !important;',
'    -webkit-text-fill-color: #000000 !important;',
'    border-color: #000000 !important;',
'    box-shadow: none !important;',
'  }',
'  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:hover .t-btnflex__text,',
'  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:focus-visible .t-btnflex__text {',
'    color: #000000 !important;',
'    -webkit-text-fill-color: #000000 !important;',
'  }',
'}',
'/* v107: «Назад» на телефоне — те же правила состояний, что у пункта меню «Каталог»:',
'   подсветка по :hover (на тач-экране включается тапом и держится до тапа в другом месте),',
'   :active и :focus-visible — вне @media (hover: hover). */',
'html body .stilfy-backbar a.stilfy-home-catbtn:hover,',
'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible {',
'  background-color: transparent !important;',
'  color: #000000 !important;',
'  -webkit-text-fill-color: #000000 !important;',
'  border-color: #000000 !important;',
'  box-shadow: none !important;',
'}',
'html body .stilfy-backbar a.stilfy-home-catbtn:hover .t-btnflex__text,',
'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible .t-btnflex__text {',
'  color: #000000 !important;',
'  -webkit-text-fill-color: #000000 !important;',
'}',
'html body .stilfy-backbar a.stilfy-home-catbtn:hover .stilfy-backbtn__arrow,',
'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible .stilfy-backbtn__arrow {',
'  color: #000000 !important;',
'}',
'html body .stilfy-backbar a.stilfy-home-catbtn:hover .stilfy-backbtn__arrow svg,',
'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible .stilfy-backbtn__arrow svg {',
'  color: #000000 !important;',
'}',
    '',
    '/* v91: НА ТАЧ-ЭКРАНАХ hover не срабатывает (правило выше внутри @media (hover: hover)),',
    '   поэтому состояние «нажата» даём отдельно через :active — вне медиа-запроса,',
    '   для обеих кнопок (главная и «Назад» в товаре): фон прозрачный, обводка чёрная,',
    '   текст и стрелка чёрные. Плюс убираем синюю подсветку тапа в iOS/Android. */',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:active,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active {',
    '  background-color: transparent !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '  border-color: #000000 !important;',
    '  box-shadow: none !important;',
    '  outline: none !important;',
    '  -webkit-tap-highlight-color: transparent !important;',
    '}',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:active .t-btnflex__text,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active .t-btnflex__text {',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '}',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active .stilfy-backbtn__arrow,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active .stilfy-backbtn__arrow svg {',
    '  color: #000000 !important;',
    '}',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn,',
    'html body .stilfy-backbar a.stilfy-home-catbtn {',
    '  -webkit-tap-highlight-color: transparent !important;',
    '}',
    '/* на iOS :active без этого обработчика не загорается при касании — пустой touchstart */',
    'html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn,',
    'html body .stilfy-backbar a.stilfy-home-catbtn {',
    '  touch-action: manipulation !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v86: СТРАНИЦА ТОВАРА (tproduct) — кнопка «Назад» со стрелкой',
    '   ==========================================================================',
    '   Кнопку вставляет скрипт (markTproductBack) первым элементом блока товара',
    '   .t-store__prod-snippet__container, перед .js-store-product. Геометрия — как',
    '   у кнопки на главной: ширина как у шапки (calc(100% - 40px), margin 0 20px,',
    '   высота 50px, радиус 10px), на мобильном — во всю ширину и высота 64px.',
    '   Стрелка — SVG 20px, цвет наследуется (белый), стоит перед текстом. */',
    'html body .stilfy-backbar {',
    '  display: block !important;',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  margin: 0 0 15px !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    '/* v97: размеры — как у вкладок каталога «Все / ФУТБОЛКИ / ЛОНГСЛИВЫ»',
    '   (.t-store__parts-switch-btn): высота 32px, шрифт 13px/600, padding 0 14px,',
    '   радиус 10px, ширина по содержимому (компактный чип, не во всю строку). */',
    'html body .stilfy-backbar a.stilfy-home-catbtn {',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  gap: 6px !important;',
    '  box-sizing: border-box !important;',
    '  width: auto !important;',
    '  max-width: calc(100% - 40px) !important;',
    '  min-width: 0 !important;',
    '  margin: 0 20px !important;',
    '  padding: 0 14px !important;',
    '  height: var(--stf-h-btn, 32px) !important;',
    '  min-height: var(--stf-h-btn, 32px) !important;',
    '  border: 2px solid #000000 !important;',
    '  border-radius: var(--stf-radius, 10px) !important;',
    '  background-color: #000000 !important;',
    '  color: #ffffff !important;',
    '  -webkit-text-fill-color: #ffffff !important;',
    '  font-family: "Montserrat", Arial, sans-serif !important;',
    '  font-size: var(--stf-fs-btn, 13px) !important;',
    '  font-weight: 600 !important;',
    '  line-height: 1.2 !important;',
    '  text-align: left !important;',
    '  text-decoration: none !important;',
    '  white-space: nowrap !important;',
    '  box-shadow: none !important;',
    '  cursor: pointer !important;',
    '  overflow: hidden !important;',
    '}',
    'html body .stilfy-backbar a.stilfy-home-catbtn .stilfy-backbtn__arrow {',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  flex: 0 0 auto !important;',
    '  width: 14px !important;',
    '  height: 14px !important;',
    '  color: #ffffff !important;',
    '  line-height: 0 !important;',
    '}',
    'html body .stilfy-backbar a.stilfy-home-catbtn .stilfy-backbtn__arrow svg {',
    '  display: block !important;',
    '  width: 14px !important;',
    '  height: 14px !important;',
    '}',
    'html body .stilfy-backbar a.stilfy-home-catbtn .t-btnflex__text {',
    '  display: block !important;',
    '  width: auto !important;',
    '  margin: 0 !important;',
    '  text-align: left !important;',
    '  color: #ffffff !important;',
    '  -webkit-text-fill-color: #ffffff !important;',
    '}',
    '@media screen and (max-width: 960px) {',
    '  /* v97: на мобильном «Назад» — такой же чип 32px, как вкладки каталога;',
    '     слева отступ 20px, как у карточки товара (было растяжение на всю ширину). */',
    '  html body .stilfy-backbar {',
    '    display: flex !important;',
    '    justify-content: flex-start !important;',
    '  }',
    '}',
    '',
    '/* ==========================================================================',
    '   v87: ГЛАВНАЯ — ГАЛЕРЕЯ В РАМКЕ ПО ШИРИНЕ ШАПКИ',
    '   ==========================================================================',
    '   Блок t675 (Tilda-слайдер .t-slds) центрируем по ширине шапки: на десктопе',
    '   шапка .t-menu-base__maincontainer — calc(100% - 40px) с отступами 20px',
    '   (x=20, ширина 1400 при окне 1440), на мобильном .tmenu-mobile — во всю',
    '   ширину. Скругление — как у кнопок и карточек (--stf-radius, 10px),',
    '   overflow: hidden уже стоит у слайдера, поэтому фото режутся по радиусу.',
    '   Тень — та же, что у карточек каталога (--ui-shadow: 0 4px 24px rgba(0,0,0,.16)).',
    '   Класс stilfy-home-hero вешает markHomeHero() на .t-slds главной. */',
    'html body .stilfy-home-hero-rec .t-slds.stilfy-home-hero {',
    '  width: calc(100% - 40px) !important;',
    '  max-width: none !important;',
    '  margin-left: 20px !important;',
    '  margin-right: 20px !important;',
    '  box-sizing: border-box !important;',
    '  border-radius: var(--stf-radius, 10px) !important;',
    '  overflow: hidden !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '  background-color: #000000 !important;',
    '  position: relative !important;',
    '}',
    '@media screen and (max-width: 960px) {',
    '  /* v88: на мобильном галерея была впритык — сужаем до ширины ряда из двух карточек:',
    '     по бокам --cat-gap (12px на телефоне), как у .t-store__card-list. */',
    '  html body .stilfy-home-hero-rec .t-slds.stilfy-home-hero {',
    '    width: calc(100% - 2 * var(--cat-gap, 20px)) !important;',
    '    margin-left: var(--cat-gap, 20px) !important;',
    '    margin-right: var(--cat-gap, 20px) !important;',
    '  }',
    '  /* v96: на мобильном высоту галереи режем на 25% (в сумме сверху и снизу).',
    '     Tilda задаёт высоту тремя инлайнами: .t675 {height:95vh}, .t-slds__wrapper',
    '     {height:95vh}, .t-slds__items-wrapper {height:XXXpx} (пересчитывает JS) и',
    '     .t-slds__arrow_wrapper {height:XXXpx}. Все перебиваем через !important;',
    '     фон у слайдов cover + background-position: 50% 50%, поэтому при меньшей',
    '     высоте фото само обрезается поровну сверху и снизу, без сдвига кадра. */',
    '  html body .stilfy-home-hero-rec .t675,',
    '  html body .stilfy-home-hero-rec .t-slds.stilfy-home-hero .t-slds__items-wrapper,',
    '  html body .stilfy-home-hero-rec .t-slds.stilfy-home-hero .t-slds__wrapper,',
    '  html body .stilfy-home-hero-rec .t-slds.stilfy-home-hero .t-slds__arrow_wrapper {',
    '    height: calc(95vh * 0.75) !important;',
    '    min-height: 0 !important;',
    '    max-height: none !important;',
    '  }',
    '}',
    '',
    '/* ==========================================================================',
    '   v98: МОБИЛЬНАЯ ШАПКА — КАК НА ПК: СКРУГЛЕНИЕ И ОТСТУП ПО ШИРИНЕ ГАЛЕРЕИ',
    '   ==========================================================================',
    '   На десктопе шапка — тёмная плашка .t-menu-base__maincontainer: 10px сверху,',
    '   по 20px по бокам, border-radius 10px. На телефоне Tilda рисует .tmenu-mobile',
    '   во всю ширину без скруглений. Делаем как на ПК, но боковой отступ берём как',
    '   у галереи на главной — --cat-gap (12px на телефоне), поэтому шапка встаёт',
    '   ровно по её краям (x=12..378 на 390). overflow не ставим: при открытии',
    '   бургера меню выезжает следующим блоком в потоке, обрезать его нельзя. */',
    '@media screen and (max-width: 960px) {',
    '  html body .tmenu-mobile {',
    '    width: calc(100% - 2 * var(--cat-gap, 12px)) !important;',
    '    max-width: none !important;',
    '    margin: 10px var(--cat-gap, 12px) 0 !important;',
    '    /* v101: высота как у шапки на ПК (50px), а не 64px */',
    '    height: 50px !important;',
    '    min-height: 50px !important;',
    '    border-radius: var(--stf-radius, 10px) !important;',
    '    box-sizing: border-box !important;',
    '  }',
    '  /* логотип и иконки — ближе к краю, чтобы не уезжали внутрь вместе с отступом */',
    '  html body .tmenu-mobile .tmenu-mobile__container {',
    '    /* v101: контейнер тоже 50px и без вертикальных полей — лого/иконки',
    '       центрируются flex-ом (align-items: center), как на ПК */',
    '    height: 50px !important;',
    '    min-height: 50px !important;',
    '    padding: 0 14px !important;',
    '  }',
    '  /* v99: выпадающее меню бургера — та же плашка, что и шапка: та же ширина,',
    '     скругление 10px и отступ 12px по бокам + 8px от шапки. Иначе чёрный',
    '     прямоугольник меню во всю ширину вылезал за скруглённую шапку. */',
    '  html body .tmenu-mobile__menucontent_hidden > .t-menu-base__maincontainer {',
    '    width: calc(100% - 2 * var(--cat-gap, 12px)) !important;',
    '    max-width: none !important;',
    '    margin: 8px var(--cat-gap, 12px) 0 !important;',
    '    border-radius: var(--stf-radius, 10px) !important;',
    '    box-sizing: border-box !important;',
    '  }',
    '}',
    '',
    '/* ==========================================================================',
    '   v100: КНОПКИ «TELEGRAM» И «OZON» В ШАПКЕ — БЕЛЫЕ, ПО РАЗМЕРУ ВКЛАДОК КАТАЛОГА',
    '   ==========================================================================',
    '   Было: TELEGRAM — белая пилюля 40px (радиус 50px, padding 10.9px 30px,',
    '   фикс. ширина 136px), OZON — прозрачная с белым текстом. Теперь обе — белые',
    '   плашки с чёрным текстом и скруглением 10px, как вкладки «Все / ФУТБОЛКИ /',
    '   ЛОНГСЛИВЫ»: высота 32px, шрифт 13px/600, padding 0 14px, ширина по',
    '   содержимому, gap 8px. Селектор html body ... + !important перебивает',
    '   инлайновый стиль записи Tilda (#rec6474538801 .t-btnflex.t-btnflex_type_button',
    '   и .t-btnflex_type_button2), ховер оставляем белым. */',
    'html body .t-menu-base__buttons {',
    '  gap: 8px !important;',
    '  align-items: center !important;',
    '}',
    'html body .t-menu-base__buttons a.t-btn,',
    'html body .t-menu-base__buttons a.t-btnflex {',
    '  box-sizing: border-box !important;',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  width: auto !important;',
    '  min-width: 0 !important;',
    '  max-width: 100% !important;',
    '  height: var(--stf-h-btn, 32px) !important;',
    '  min-height: var(--stf-h-btn, 32px) !important;',
    '  padding: 0 14px !important;',
    '  margin: 0 !important;',
    '  /* только border-width: shorthand border:none вернул бы width: medium (3px),',
    '     а border-style: solid !important у Tilda (по ID записи) остаётся — получилась бы рамка */',
    '  border-width: 0 !important;',
    '  border-radius: var(--stf-radius, 10px) !important;',
    '  background-color: #ffffff !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '  font-family: "Montserrat", Arial, sans-serif !important;',
    '  font-size: var(--stf-fs-btn, 13px) !important;',
    '  font-weight: 600 !important;',
    '  line-height: 1.2 !important;',
    '  letter-spacing: normal !important;',
    '  text-transform: none !important;',
    '  box-shadow: none !important;',
    '  opacity: 1 !important;',
    '  /* v102: обводку на ховере рисует псевдоэлемент ::after — box-shadow этих кнопок',
    '     Tilda гасит inline-стилем с ID-селектором (box-shadow: none !important) */',
    '  position: relative !important;',
    '}',
    'html body .t-menu-base__buttons a.t-btn::after,',
    'html body .t-menu-base__buttons a.t-btnflex::after {',
    '  content: "" !important;',
    '  position: absolute !important;',
    '  top: 0 !important;',
    '  right: 0 !important;',
    '  bottom: 0 !important;',
    '  left: 0 !important;',
    '  border: 2px solid #ffffff !important;',
    '  border-radius: inherit !important;',
    '  box-sizing: border-box !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '  transition: opacity .18s ease !important;',
    '}',
    'html body .t-menu-base__buttons a.t-btn:hover::after,',
    'html body .t-menu-base__buttons a.t-btn:focus-visible::after,',
    'html body .t-menu-base__buttons a.t-btn:active::after,',
    'html body .t-menu-base__buttons a.t-btnflex:hover::after,',
    'html body .t-menu-base__buttons a.t-btnflex:focus-visible::after,',
    'html body .t-menu-base__buttons a.t-btnflex:active::after {',
    '  opacity: 1 !important;',
    '}',
    'html body .t-menu-base__buttons a.t-btn .t-btnflex__text,',
    'html body .t-menu-base__buttons a.t-btnflex .t-btnflex__text {',
    '  display: block !important;',
    '  width: auto !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '  font-size: var(--stf-fs-btn, 13px) !important;',
    '  font-weight: 600 !important;',
    '  line-height: 1.2 !important;',
    '  letter-spacing: normal !important;',
    '  text-transform: none !important;',
    '}',
    '/* v102: ховер/нажатие — чёрный фон, белый текст и белая обводка 2px */',
    'html body .t-menu-base__buttons a.t-btn:hover,',
    'html body .t-menu-base__buttons a.t-btn:focus-visible,',
    'html body .t-menu-base__buttons a.t-btn:active,',
    'html body .t-menu-base__buttons a.t-btnflex:hover,',
    'html body .t-menu-base__buttons a.t-btnflex:focus-visible,',
    'html body .t-menu-base__buttons a.t-btnflex:active {',
    '  background-color: #000000 !important;',
    '  color: #ffffff !important;',
    '  -webkit-text-fill-color: #ffffff !important;',
    '  border-width: 0 !important;',
    '  box-shadow: inset 0 0 0 var(--stf-btn-ring, 2px) #ffffff !important;',
    '}',
    'html body .t-menu-base__buttons a.t-btn:hover .t-btnflex__text,',
    'html body .t-menu-base__buttons a.t-btn:focus-visible .t-btnflex__text,',
    'html body .t-menu-base__buttons a.t-btn:active .t-btnflex__text,',
    'html body .t-menu-base__buttons a.t-btnflex:hover .t-btnflex__text,',
    'html body .t-menu-base__buttons a.t-btnflex:focus-visible .t-btnflex__text,',
    'html body .t-menu-base__buttons a.t-btnflex:active .t-btnflex__text {',
    '  color: #ffffff !important;',
    '  -webkit-text-fill-color: #ffffff !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v102: ПУНКТЫ МЕНЮ В ШАПКЕ «Каталог» / «Доставка и возврат» /',
    '   «Поддержка» — БЕЛАЯ ОБВОДКА ПРИ НАВЕДЕНИИ И НАЖАТИИ',
    '   ==========================================================================',
    '   Одни и те же ссылки (.t-menu__link-item) и в десктопной шапке, и в мобильном меню.',
    '   Обводку рисует псевдоэлемент ::after с отрицательными отступами:',
    '   сами пункты меню не сдвигаются и шапка не прыгает. */',
    'html body a.t-menu__link-item {',
    '  position: relative !important;',
    '}',
    'html body a.t-menu__link-item::after {',
    '  content: "" !important;',
    '  position: absolute !important;',
    '  top: -6px !important;',
    '  bottom: -6px !important;',
    '  left: -10px !important;',
    '  right: -10px !important;',
    '  border: 2px solid #ffffff !important;',
    '  border-radius: var(--stf-radius, 10px) !important;',
    '  box-sizing: border-box !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '  transition: opacity .18s ease !important;',
    '}',
    'html body a.t-menu__link-item:hover::after,',
    'html body a.t-menu__link-item:active::after,',
    'html body a.t-menu__link-item:focus-visible::after {',
    '  opacity: 1 !important;',
    '}',
    '',
    '/* v103: АКТИВНАЯ ВКЛАДКА («Каталог» / «Доставка и возврат» / «Поддержка») — ОБВОДКА ДЕРЖИТСЯ ПОСТОЯННО.',
    '   Tilda помечает текущую страницу классом t-active и гасит такой пункт через opacity: 0.7 —',
    '   из-за этого обводка была бы серой (70% белого). Ставим пункту opacity: 1 — обводка становится',
    '   чисто белой, как при наведении; цвет текста активного пункта Tilda задаёт сама (rgb(225,225,225)),',
    '   поэтому вкладка по-прежнему отличается от соседних. */',
    'html body a.t-menu__link-item.t-active::after {',
    '  opacity: 1 !important;',
    '}',
    'html body a.t-menu__link-item.t-active {',
    '  opacity: 1 !important;',
    '}',
    '',
    '/* ==========================================================================',
    '   v104: СТРАНИЦА ТОВАРА НА ТЕЛЕФОНЕ — ФОТО, КАРТОЧКИ И «НАЗАД» ПО КРАЯМ ШАПКИ',
    '   ==========================================================================',
    '   Шапка на телефоне — .tmenu-mobile: отступ по бокам --cat-gap (12px до 640px,',
    '   дальше 16px), ширина calc(100% - 2 * --cat-gap). Всё содержимое страницы товара',
    '   выравниваем по тем же краям: фото, белые карточки (название, выбор цвета/размера,',
    '   описание) и кнопка «Назад». Плюс одинаковые отступы: шапка → «Назад» → фото. */',
    '@media (max-width: 640px) {',
    '  /* 1. Кнопка «Назад» — по левому краю шапки */',
    '  html.stilfy-is-product-page .stilfy-backbar {',
    '    width: calc(100% - 2 * var(--cat-gap, 12px)) !important;',
    '    margin: 0 var(--cat-gap, 12px) !important;',
    '  }',
    '  html.stilfy-is-product-page .stilfy-backbar a.stilfy-home-catbtn {',
    '    margin-left: 0 !important;',
    '    margin-right: auto !important;',
    '  }',
    '  /* 2. Одинаковые отступы до и после «Назад»: 16px. Шапка заканчивается на 60px',
    '        (10 сверху + 50 высота), кнопка 32px, фото начинается на 124px. */',
    '  html.stilfy-is-product-page .t-store__prod-snippet__container {',
    '    padding-top: 5px !important;',   /* v124: 5px — отступ от шапки до фото */
    '  }',
    '  /* 3. Фото — по ширине шапки */',
    '  html.stilfy-is-product-page .stilfy-mob-gallery > div:first-child > div {',
    '    padding: 16px var(--cat-gap, 12px) !important;',
    '    scroll-padding: 0 var(--cat-gap, 12px) !important;',
    '  }',
    '  html.stilfy-is-product-page .stilfy-mob-gallery > div:nth-child(2) {',
    '    padding-left: var(--cat-gap, 12px) !important;',
    '    padding-right: var(--cat-gap, 12px) !important;',
    '  }',
    '  /* 4. Карточки: название, выбор цвета/размера с кнопкой, описание — по ширине шапки */',
    '  html.stilfy-is-product-page .t-store__prod-popup__info,',
    '  html.stilfy-is-product-page .t-store__product-popup__info {',
    '    padding-left: var(--cat-gap, 12px) !important;',
    '    padding-right: var(--cat-gap, 12px) !important;',
    '  }',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v110: ПРИ КЛИКЕ НА ЧЕТЫРЕ КНОПКИ — АКТИВНЫЙ ВИД (чёрный текст, белый фон,',
    '   чёрная обводка), КАК ПРИ КАСАНИИ.',
    '   - :active — пока кнопка нажата (ПК: мышь, телефон: палец на экране);',
    '   - @media (hover: none) — на тач-экранах :hover после тапа «залипает»',
    '     до тапа в другом месте, поэтому те же правила дублируются для :hover',
    '     и :focus-visible. Так кнопка остаётся в активном виде после клика.',
    '   Кнопки: «Оформить» (карточки), «В корзину» (tproduct), «Назад» (tproduct),',
    '   «Оформить заказ» (корзина).',
    '   ========================================================================== */',
    'html body a.t-store__card__btn:active,',
    'html body a.t-store__card__btn_second:active,',
    'html body a.js-store-prod-btn2:active,',
    'html body .t-store__card__btns-wrapper a.t-btn:active,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active,',
    'html body .t706__cartwin-bottom .t-submit:active,',
    'html body .t706__cartpage-bottom .t-submit:active,',
    'html body .t706__sidebar-bottom .t-submit:active,',
    'html body .t706__sidebar-continue:active,',
    'html body .t706__cartpage .t-submit:active,',
    'html body .t706 .t706__form-bottom .t-submit:active,',
    'html body .t706 button.t706__form-bottom-btn:active,',
    'html body .t706 a.t706__form-bottom-btn:active,',
    'html body .t706 a[href*="/checkout"]:active,',
    'html body .t706 [data-cart-submit]:active,',
    'html body .t706 button.t706__cartpage-open-form:active {',
    '  background-color: #ffffff !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '  border-color: #000000 !important;',
    '}',
    'html body a.t-store__card__btn:active span,',
    'html body a.t-store__card__btn_second:active span,',
    'html body a.js-store-prod-btn2:active span,',
    'html body .t-store__card__btns-wrapper a.t-btn:active span,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) span,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    'html body a.t-store__prod-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) span,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    'html body a.t-store__product-popup__btn:active:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active .t-btnflex__text,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active .stilfy-backbtn__arrow,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:active .stilfy-backbtn__arrow svg,',
    'html body .t706__cartwin-bottom .t-submit:active span,',
    'html body .t706__cartpage-bottom .t-submit:active span,',
    'html body .t706__sidebar-bottom .t-submit:active span,',
    'html body .t706__sidebar-continue:active span,',
    'html body .t706__cartpage .t-submit:active span,',
    'html body .t706 .t706__form-bottom .t-submit:active span,',
    'html body .t706 button.t706__form-bottom-btn:active span,',
    'html body .t706 a.t706__form-bottom-btn:active span,',
    'html body .t706 a[href*="/checkout"]:active span,',
    'html body .t706 [data-cart-submit]:active span,',
    'html body .t706 button.t706__cartpage-open-form:active span {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '}',
    '@media (hover: none) {',
    'html body a.t-store__card__btn:hover,',
    'html body a.t-store__card__btn_second:hover,',
    'html body a.js-store-prod-btn2:hover,',
    'html body .t-store__card__btns-wrapper a.t-btn:hover,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    'html body .stilfy-backbar a.stilfy-home-catbtn:hover,',
    'html body .t706__cartwin-bottom .t-submit:hover,',
    'html body .t706__cartpage-bottom .t-submit:hover,',
    'html body .t706__sidebar-bottom .t-submit:hover,',
    'html body .t706__sidebar-continue:hover,',
    'html body .t706__cartpage .t-submit:hover,',
    'html body .t706 .t706__form-bottom .t-submit:hover,',
    'html body .t706 button.t706__form-bottom-btn:hover,',
    'html body .t706 a.t706__form-bottom-btn:hover,',
    'html body .t706 a[href*="/checkout"]:hover,',
    'html body .t706 [data-cart-submit]:hover,',
    'html body .t706 button.t706__cartpage-open-form:hover,',
    'html body a.t-store__card__btn:focus-visible,',
    'html body a.t-store__card__btn_second:focus-visible,',
    'html body a.js-store-prod-btn2:focus-visible,',
    'html body .t-store__card__btns-wrapper a.t-btn:focus-visible,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added),',
    'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible,',
    'html body .t706__cartwin-bottom .t-submit:focus-visible,',
    'html body .t706__cartpage-bottom .t-submit:focus-visible,',
    'html body .t706__sidebar-bottom .t-submit:focus-visible,',
    'html body .t706__sidebar-continue:focus-visible,',
    'html body .t706__cartpage .t-submit:focus-visible,',
    'html body .t706 .t706__form-bottom .t-submit:focus-visible,',
    'html body .t706 button.t706__form-bottom-btn:focus-visible,',
    'html body .t706 a.t706__form-bottom-btn:focus-visible,',
    'html body .t706 a[href*="/checkout"]:focus-visible,',
    'html body .t706 [data-cart-submit]:focus-visible,',
    'html body .t706 button.t706__cartpage-open-form:focus-visible {',
    '  background-color: #ffffff !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '  border-color: #000000 !important;',
    '}',
    'html body a.t-store__card__btn:hover span,',
    'html body a.t-store__card__btn_second:hover span,',
    'html body a.js-store-prod-btn2:hover span,',
    'html body .t-store__card__btns-wrapper a.t-btn:hover span,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) span,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    'html body a.t-store__prod-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) span,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    'html body a.t-store__product-popup__btn:hover:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:hover .t-btnflex__text,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:hover .stilfy-backbtn__arrow,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:hover .stilfy-backbtn__arrow svg,',
    'html body .t706__cartwin-bottom .t-submit:hover span,',
    'html body .t706__cartpage-bottom .t-submit:hover span,',
    'html body .t706__sidebar-bottom .t-submit:hover span,',
    'html body .t706__sidebar-continue:hover span,',
    'html body .t706__cartpage .t-submit:hover span,',
    'html body .t706 .t706__form-bottom .t-submit:hover span,',
    'html body .t706 button.t706__form-bottom-btn:hover span,',
    'html body .t706 a.t706__form-bottom-btn:hover span,',
    'html body .t706 a[href*="/checkout"]:hover span,',
    'html body .t706 [data-cart-submit]:hover span,',
    'html body .t706 button.t706__cartpage-open-form:hover span,',
    'html body a.t-store__card__btn:focus-visible span,',
    'html body a.t-store__card__btn_second:focus-visible span,',
    'html body a.js-store-prod-btn2:focus-visible span,',
    'html body .t-store__card__btns-wrapper a.t-btn:focus-visible span,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) span,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    'html body a.t-store__prod-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) table,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tbody,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) tr,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) td,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) span,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .t-btnflex__text,',
    'html body a.t-store__product-popup__btn:focus-visible:not(.stilfy-btn-disabled):not(.t-store__prod-popup__btn_disabled):not(.stilfy-added) .js-store-prod-popup-buy-btn-txt,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible .t-btnflex__text,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible .stilfy-backbtn__arrow,',
    'html body .stilfy-backbar a.stilfy-home-catbtn:focus-visible .stilfy-backbtn__arrow svg,',
    'html body .t706__cartwin-bottom .t-submit:focus-visible span,',
    'html body .t706__cartpage-bottom .t-submit:focus-visible span,',
    'html body .t706__sidebar-bottom .t-submit:focus-visible span,',
    'html body .t706__sidebar-continue:focus-visible span,',
    'html body .t706__cartpage .t-submit:focus-visible span,',
    'html body .t706 .t706__form-bottom .t-submit:focus-visible span,',
    'html body .t706 button.t706__form-bottom-btn:focus-visible span,',
    'html body .t706 a.t706__form-bottom-btn:focus-visible span,',
    'html body .t706 a[href*="/checkout"]:focus-visible span,',
    'html body .t706 [data-cart-submit]:focus-visible span,',
    'html body .t706 button.t706__cartpage-open-form:focus-visible span {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '}',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v111: НАЖАТИЕ НА КНОПКИ НА ТЕЛЕФОНЕ — ЧЕРЕЗ JS-КЛАСС .stilfy-pressed',
    '   Почему не :active/:hover: в iOS Safari :active включается только у',
    '   элементов с touchstart-обработчиком (он был только у «Назад» — она одна',
    '   и работала), а на Android :hover после тапа «залипает», и фон успевает',
    '   побыть серым из-за transition .18s.',
    '   JS (у boot) вешает класс на touchstart и снимает через 400 мс после',
    '   touchend или сразу при свайпе. Вид: белый фон, чёрный текст, чёрное',
    '   кольцо 2px (::after), без transition — переключение мгновенное.',
    '   ========================================================================== */',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added),',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added):hover,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added):active {',
    '  background-color: #ffffff !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '  border-color: #000000 !important;',
    '  transition: none !important;',
    '}',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) table,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) tbody,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) tr,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) td,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) span,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) .t-btnflex__text,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) .stilfy-backbtn__arrow,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) .stilfy-backbtn__arrow svg,',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added) .js-store-prod-popup-buy-btn-txt {',
    '  background-color: transparent !important;',
    '  background-image: none !important;',
    '  color: #000000 !important;',
    '  -webkit-text-fill-color: #000000 !important;',
    '}',
    'html body .stilfy-pressed.stilfy-pressed.stilfy-pressed:not(.stilfy-added)::after {',
    '  opacity: 1 !important;',
    '  transition: none !important;',
    '}',
    '',
    '@media (hover: none) {',
    '  html body a.t-store__card__btn:hover,',
    '  html body a.t-store__card__btn:active,',
    '  html body a.t-store__card__btn_second:hover,',
    '  html body a.t-store__card__btn_second:active,',
    '  html body a.js-store-prod-btn2:hover,',
    '  html body a.js-store-prod-btn2:active,',
    '  html body .t-store__card__btns-wrapper a.t-btn:hover,',
    '  html body .t-store__card__btns-wrapper a.t-btn:active,',
    '  html body a.t-store__prod-popup__btn:hover,',
    '  html body a.t-store__prod-popup__btn:active,',
    '  html body a.t-store__product-popup__btn:hover,',
    '  html body a.t-store__product-popup__btn:active,',
    '  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:hover,',
    '  html body .stilfy-home-catbtn-rec a.stilfy-home-catbtn:active,',
    '  html body .stilfy-backbar a.stilfy-home-catbtn:hover,',
    '  html body .stilfy-backbar a.stilfy-home-catbtn:active,',
    '  html body .t706__cartwin-bottom .t-submit:hover,',
    '  html body .t706__cartwin-bottom .t-submit:active,',
    '  html body .t706__cartpage-bottom .t-submit:hover,',
    '  html body .t706__cartpage-bottom .t-submit:active,',
    '  html body .t706__sidebar-bottom .t-submit:hover,',
    '  html body .t706__sidebar-bottom .t-submit:active,',
    '  html body .t706__sidebar-continue:hover,',
    '  html body .t706__sidebar-continue:active,',
    '  html body .t706__cartpage .t-submit:hover,',
    '  html body .t706__cartpage .t-submit:active,',
    '  html body .t706 .t706__form-bottom .t-submit:hover,',
    '  html body .t706 .t706__form-bottom .t-submit:active,',
    '  html body .t706 button.t706__form-bottom-btn:hover,',
    '  html body .t706 button.t706__form-bottom-btn:active,',
    '  html body .t706 a.t706__form-bottom-btn:hover,',
    '  html body .t706 a.t706__form-bottom-btn:active,',
    '  html body .t706 a[href*="/checkout"]:hover,',
    '  html body .t706 a[href*="/checkout"]:active,',
    '  html body .t706 [data-cart-submit]:hover,',
    '  html body .t706 [data-cart-submit]:active,',
    '  html body .t706 button.t706__cartpage-open-form:hover,',
    '  html body .t706 button.t706__cartpage-open-form:active {',
    '    transition: none !important;',
    '  }',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v112: КАТАЛОГ (ПК) — СМЕНА ФОТО ПРИ НАВЕДЕНИИ БЕЗ МЕРЦАНИЯ И БЕЛОЙ ВСПЫШКИ',
    '   Tilda кроссфейдит два слоя фото: .t-store__card__bgimg_hover (opacity 1→0)',
    '   и .t-store__card__bgimg_second (0→1) c transition opacity .1s linear. В середине',
    '   оба слоя полупрозрачны — сквозь них белеет фон карточки, отсюда вспышка.',
    '   Убираем transition: переключение слоёв мгновенное, как переключение картинки.',
    '   ========================================================================== */',
    'html body .t-store__card__imgwrapper .t-store__card__bgimg,',
    'html body .t-store__card__imgwrapper .t-store__card__bgimg_second,',
    'html body .t-store__card__imgwrapper .t-store__card__img,',
    'html body .t-store__card__imgwrapper .t-store__card__img_second,',
    'html body .t-store__card__imgwrapper .t-store__card__bgimg_hover,',
    'html body .t-store__card__imgwrapper .t-store__card__bgimg_first_hover {',
    '  transition: none !important;',
    '  -webkit-transition: none !important;',
    '  animation: none !important;',
    '}',
    'html body .t-store__card__imgwrapper:hover .t-store__card__bgimg_hover,',
    'html body .t-store__card__imgwrapper:hover .t-store__card__img_hover,',
    'html body .t-store__card__imgwrapper:hover .t-store__card__bgimg_first_hover {',
    '  opacity: 0 !important;',
    '}',
    'html body .t-store__card__imgwrapper:hover .t-store__card__bgimg_second,',
    'html body .t-store__card__imgwrapper:hover .t-store__card__img_second {',
    '  opacity: 1 !important;',
    '  z-index: 3 !important;',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v113: ПРЕЛОАДЕР КАРТОЧЕК И ПУСТОЙ РАЗДЕЛ — ПО СЕТКЕ РЕАЛЬНЫХ КАРТОЧЕК',
    '   Прелоадер Tilda (.js-store-grid-cont-preloader) и рамка «Ничего не найдено»',
    '   (.t-store__empty-part-msg-cont) до сих пор живут в старых колонках Tilda:',
    '   .t-col / .t-col_3 / .t-col_12 — фиксированные 260 и 1160 px с отступами 40px.',
    '   Реальная сетка карточек — наша: grid на всю ширину контейнера (--cat-gap по краям),',
    '   поэтому серые заглушки и рамка пустого раздела стояли уже/шире, чем карточки.',
    '   Теперь и прелоадер, и пустой раздел используют ту же сетку: 4 колонки,',
    '   gap --cat-gap, поля --cat-gap (3 колонки ≤1023px, 2 колонки ≤639px — как у карточек). */',
    '/* display без !important: Tilda после загрузки прячет прелоадер инлайн-стилем',
    '   style="display: none" — инлайн сильнее обычного правила, и прелоадер не занимает место.',
    '   Классы продублированы для специфичности: у Tilda в блоке магазина на мобильном',
    '   .t778 .t-store__grid-cont.t-store__grid-cont_mobile-grid { display: flex } (0,3,0) —',
    '   наш (0,3,2) его перебивает. */',
    'html body .js-store-grid-cont-preloader.js-store-grid-cont-preloader.js-store-grid-cont-preloader {',
    '  display: grid;',
    '  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;',
    '  gap: var(--cat-gap) !important;',
    '  align-items: stretch !important;',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  margin: 0 !important;',
    '  padding-left: var(--cat-gap) !important;',
    '  padding-right: var(--cat-gap) !important;',
    '  box-sizing: border-box !important;',
    '}',
    '/* clearfix Tilda (.t-store__grid-cont::before/::after с display: table) в grid становится',
    '   пустой ячейкой и сдвигает весь прелоадер на одну колонку — гасим его только у прелоадера */',
    'html body .js-store-grid-cont-preloader::before,',
    'html body .js-store-grid-cont-preloader::after {',
    '  content: none !important;',
    '  display: none !important;',
    '}',
    '/* .t-clear / .t-store__grid-separator — переносы строк старой float-сетки; в grid они заняли бы ячейку */',
    'html body .js-store-grid-cont-preloader .t-store__grid-separator,',
    'html body .js-store-grid-cont-preloader .t-clear {',
    '  display: none !important;',
    '}',
    '/* карточка-заглушка: обычная ячейка сетки, без float, полей и фиксированной ширины */',
    'html body .js-store-grid-cont-preloader .t-store__card-preloader {',
    '  display: block !important;',
    '  float: none !important;',
    '  width: auto !important;',
    '  max-width: none !important;',
    '  min-width: 0 !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    '/* скругление — как у фото реальной карточки */',
    'html body .js-store-grid-cont-preloader .t-store__card__img-preloader {',
    '  border-radius: calc(var(--cat-radius) - 1px) calc(var(--cat-radius) - 1px) 0 0 !important;',
    '}',
    '',
    '@media (max-width: 1023.98px) {',
    '  html body .js-store-grid-cont-preloader.js-store-grid-cont-preloader.js-store-grid-cont-preloader {',
    '    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;',
    '  }',
    '}',
    '@media (max-width: 639.98px) {',
    '  html body .js-store-grid-cont-preloader.js-store-grid-cont-preloader.js-store-grid-cont-preloader {',
    '    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;',
    '  }',
    '}',
    '',
    '/* ---- пустой раздел: рамка ровно по сетке карточек (от первой до последней колонки) ---- */',
    '/* display НЕ трогаем: Tilda показывает рамку инлайном (display:block) и прячет',
    '   инлайном display:none — наше правило с !important оставило бы её висеть над товарами */',
    'html body .t-store__empty-part-msg-cont,',
    'html body .t-store__error-msg-cont {',
    '  float: none !important;',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  min-width: 0 !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  box-sizing: border-box !important;',
    '}',
    'html body .t-store__empty-part-msg-wrapper,',
    'html body .t-store__error-msg-wrapper {',
    '  width: 100% !important;',
    '  max-width: none !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v114/v115: КОРЗИНА — МИНИАТЮРЫ 3:4, ОТСТУП ПРЕДУПРЕЖДЕНИЯ НА МОБИЛЬНОМ, БЕЗ СДВИГА СТРАНИЦЫ',
    '   ========================================================================== */',
    '',
    '/* ---- 1. Миниатюры товаров в корзине: фото целиком + скругление 10px ----------------',
    '   Tilda рисует фото фоном .t706__product-imgdiv (70×70) с background-size: cover —',
    '   портретное фото обрезалось по центру, виднелась только часть товара. Теперь contain:',
    '   в квадрат помещается вся фотография, поле — тот же #eee, что у Tilda. */',
    '/* v115: фото товаров — портретные 3:4 (1500×2000). Квадрат 70×70 оставлял серые поля',
    '   по бокам, поэтому рамка теперь тоже 3:4: 70×93 — фото занимает её целиком по ширине. */',
    'html body .t706__product-imgdiv {',
    '  width: 70px !important;',
    '  height: 93px !important;',
    '  background-size: contain !important;',
    '  background-repeat: no-repeat !important;',
    '  background-position: 50% 50% !important;',
    '  border-radius: 10px !important;',
    '  border: 0 !important;',                    /* v118: обводку убрали */
    '  box-sizing: border-box !important;',
    '}',
    'html body .t706__product-imgdiv > img {',
    '  border-radius: 10px !important;',
    '}',
    '',
    '/* ---- 2. Мобильная корзина (.t706__cartpage): отступ сверху у блока-предупреждения ---',
    '   На телефоне шапка корзины — sticky-полоса 51px, контент начинается вплотную под ней',
    '   (у .t706__cartpage-content на ≤960px margin-top: 0), и блок прилипал к шапке.',
    '   Даём сверху тот же зазор, что у сетки, — --cat-gap (12px на телефоне). */',
    '@media screen and (max-width: 960px) {',
    '  html body .t706__cartpage .stilfy-cart-group-notice {',
    '    margin-top: var(--cat-gap, 12px) !important;',
    '  }',
    '}',
    '',
    '/* ---- 3. Открытая корзина/попап Tilda: вернуть стандартный механизм Tilda -------------------',
    '   Tilda при открытии корзины ставит body overflow: hidden + padding-right = ширине полосы',
    '   прокрутки. По умолчанию (html overflow: visible) body overflow уходит на viewport: полоса',
    '   исчезает, padding её компенсирует, позиция прокрутки сохраняется.',
    '   Наш html { overflow-y: scroll !important } (чтобы иконки в шапке не прыгали) это ломает:',
    '   html становится скроллером, overflow у body остаётся на нём, высота документа падает до',
    '   100vh — страница сужалась на 15px и прыгала наверх. Пока корзина открыта, возвращаем',
    '   html overflow: visible — и всё работает как у Tilda. */',
    'html.stilfy-tilda-locked {',
    '  overflow: visible !important;',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v116: ФОТО В КОРЗИНЕ — ОБВОДКА 2px; КАТАЛОГ — ЗАЗОР РЯДОВ КАК ЗАЗОР КОЛОНОК;',
    '   КАРТОЧКА ТОВАРА НА ТЕЛЕФОНЕ; КНОПКА «ОФОРМИТЬ ЗАКАЗ» НА МОБИЛЬНОМ; ФОРМА ОФОРМЛЕНИЯ',
    '   ========================================================================== */',
    '',
    '/* ---- 1. КАТАЛОГ: РЯДЫ С ТЕМ ЖЕ ЗАЗОРОМ, ЧТО И КОЛОНКИ ------------------------------',
    '   Tilda в tilda-catalog-1.1.min.css держит .t-store__grid-cont .t-store__card-list { row-gap: 60px !important }',
    '   (и то же для .t951__grid-cont). Из-за этого на телефоне между верхней и нижней карточкой 60px,',
    '   а между соседними по горизонтали — --cat-gap (12px). Правило Tilda специфичнее нашего gap на',
    '   .t-store__card-list, поэтому задаём row-gap/column-gap отдельно и с тем же контейнером в селекторе. */',
    'html body .t-store__grid-cont .t-store__card-list,',
    'html body .t951__grid-cont .t-store__card-list {',
    '  row-gap: var(--cat-gap) !important;',
    '  column-gap: var(--cat-gap) !important;',
    '}',
    '',
    '/* ---- 2. «ОФОРМИТЬ ЗАКАЗ» НА МОБИЛЬНОЙ ПОЛНОЙ КОРЗИНЕ (.t706__cartpage-open-form) ----------',
    '   На телефоне кнопка внизу корзины — button.t706__cartpage-open-form (не .t-submit и не',
    '   .t706__sidebar-continue), поэтому общий блок кнопок (v102) её не задел: она оставалась 60px,',
    '   без скругления. Повторяем тот же вид: чёрная, во всю ширину, высота --stf-h-cta, радиус 10px. */',
    'html body .t706 button.t706__cartpage-open-form,',
    'html body .t706 a.t706__cartpage-open-form {',
    '  box-sizing: border-box !important;',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  width: 100% !important;',
    '  height: var(--stf-h-cta) !important;',
    '  min-height: var(--stf-h-cta) !important;',
    '  padding: 0 20px !important;',
    '  background-image: none !important;',
    '  border: 0 !important;',
    '  border-radius: var(--stf-radius) !important;',
    '  background-color: #000000 !important;',
    '  color: #ffffff !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  line-height: 1 !important;',
    '  text-decoration: none !important;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease !important;',
    '}',
    'html body .t706 button.t706__cartpage-open-form span,',
    'html body .t706 a.t706__cartpage-open-form span {',
    '  color: #ffffff !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  line-height: 1 !important;',
    '}',
    '',
    '/* ---- 3. ФОРМА ОФОРМЛЕНИЯ: ПОЛЯ — СКРУГЛЕНИЕ 10px И ОБВОДКА 2px, КНОПКА — ВЫСОТОЙ С ПОЛЕ -----',
    '   Поля Tilda .t-input: 56px высотой, border 1px #000, radius 0. Телефон — обёртка',
    '   .t-input-phonemask__wrap (рамка у неё, у вложенного input рамки нет). Промокод — input.t-input.',
    '   Кнопка «Оформить заказ» .t-form__submit .t-submit по высоте = полю (56px). */',
    'html body .t706 .t-form input.t-input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not(.t-input-phonemask),',
    'html body .t706 .t-form textarea.t-input,',
    'html body .t706 .t-form .t-input-phonemask__wrap {',
    '  border: 2px solid #000000 !important;',
    '  border-radius: 10px !important;',
    '  box-sizing: border-box !important;',
    '}',
    'html body .t706 .t-form .t-form__submit .t-submit {',
    '  height: 56px !important;',
    '  min-height: 56px !important;',
    '  box-sizing: border-box !important;',
    '}',
    '',
    '',
    '/* ==========================================================================',
    '   v117: КОРЗИНА — КАРТОЧКА ТОВАРА, МЕЛЬЧЕ НАЗВАНИЕ; ПРОМОКОД — КНОПКА КАК ВСЕ',
    '   ========================================================================== */',
    '',
    '/* ---- 1. СТРОКА ТОВАРА В КОРЗИНЕ — БЕЛАЯ КАРТОЧКА С ТЕНЬЮ КАТАЛОГА --------------------',
    '   У Tilda .t706__product — display: table (строка из табличных ячеек: фото, название,',
    '   кол-во, сумма, крестик). Фон/рамка/скругление/тень работают и на display: table,',
    '   поэтому раскладку не трогаем: задаём оформление и внутренние отступы ячеек. */',
    'html body .t706 .t706__product[data-cart-product-i] {',
    '  box-sizing: border-box !important;',
    '  background-color: #ffffff !important;',
    '  border: 0 !important;',                     /* v118: только тень, без рамки */
    '  border-radius: var(--cat-radius, 10px) !important;',
    '  box-shadow: var(--cat-shadow) !important;',
    '  margin-bottom: 12px !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-thumb {',
    '  padding: 12px 14px 12px 12px !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-title {',
    '  padding: 12px 10px 12px 0 !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-plusminus {',
    '  padding: 10px 16px 12px 6px !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-del-wrapper {',
    '  padding: 12px 12px 12px 10px !important;',
    '}',
    '',
    '/* ---- 1.1. НАЗВАНИЕ ТОВАРА — МЕЛЬЧЕ (было 16px / 23.2px) --------------------------- */',
    'html body .t706 .t706__product[data-cart-product-i] .t706__product-title > a,',
    'html body .t706 .t706__product[data-cart-product-i] .t706__product-title {',
    '  font-size: 13px !important;',
    '  line-height: 1.3 !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] .t706__product-title__option {',
    '  font-size: 11px !important;',
    '}',
    '',
    '@media (max-width: 960px) {',
    '  html body .t706 .t706__product[data-cart-product-i] {',
    '    margin-top: 0 !important;',
    '    margin-bottom: var(--cat-gap, 12px) !important;',
    '  }',
    '  html body .t706 .t706__product[data-cart-product-i]:first-child {',
    '    margin-top: 35px !important;',
    '  }',
    '  html body .t706 .t706__product[data-cart-product-i] > .t706__product-thumb {',
    '    padding: 10px 12px 10px 10px !important;',
    '  }',
    '  html body .t706 .t706__product[data-cart-product-i] > .t706__product-title {',
    '    padding: 10px 0 4px 0 !important;',
    '  }',
    '  html body .t706 .t706__product[data-cart-product-i] > .t706__product-plusminus,',
    '  html body .t706 .t706__product[data-cart-product-i] > .t706__product-amount {',
    '    padding-bottom: 10px !important;',
    '  }',
    '  html body .t706 .t706__product[data-cart-product-i] > .t706__product-del-wrapper {',
    '    padding: 10px 8px 10px 8px !important;',
    '  }',
    '}',
    '',
    '/* ---- 2. ПРОМОКОД: ПОЛЕ + КНОПКА «АКТИВИРОВАТЬ» КАК ВСЕ КНОПКИ МАГАЗИНА ---------------',
    '   У Tilda .t-inputpromocode__wrapper — display: table, поле — table-cell, кнопка',
    '   .t-inputpromocode__btn (div.t-btn.t-btnflex.t-btnflex_type_pc) при вводе получает',
    '   инлайновый display: table-cell, пока скрыта — display: none. Кнопка стояла вплотную к',
    '   полю и не была оформлена. Делаем обёртку flex с зазором 10px, кнопку — чёрную,',
    '   44px, radius 10px, 13px. display:flex кнопке даём ТОЛЬКО когда она не display:none,',
    '   чтобы она по-прежнему появлялась лишь при вводе промокода. */',
    'html body .t706 .t-inputpromocode__wrapper {',
    '  display: flex !important;',
    '  align-items: stretch !important;',
    '  gap: 10px !important;',
    '  width: 100% !important;',
    '  box-sizing: border-box !important;',
    '}',
    'html body .t706 .t-inputpromocode__wrapper .t-inputpromocode {',
    '  display: block !important;',
    '  flex: 1 1 auto !important;',
    '  width: auto !important;',
    '  min-width: 0 !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn {',
    '  box-sizing: border-box !important;',
    '  position: relative !important;',
    '  flex: 0 0 auto !important;',
    '  /* высота — как у поля формы (56px), чтобы пара «поле + кнопка» была ровной */',
    '  height: 56px !important;',
    '  min-height: 56px !important;',
    '  padding: 0 22px !important;',
    '  margin: 0 !important;',
    '  border: 0 !important;',
    '  border-radius: var(--stf-radius) !important;',
    '  background-color: #000000 !important;',
    '  background-image: none !important;',
    '  color: #ffffff !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  line-height: 1 !important;',
    '  text-align: center !important;',
    '  white-space: nowrap !important;',
    '  cursor: pointer !important;',
    '  -webkit-tap-highlight-color: transparent !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn .t-btnflex__text {',
    '  color: #ffffff !important;',
    '  font-size: var(--stf-fs-btn) !important;',
    '  line-height: 56px !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn:not([style*="display: none"]):not([style*="display:none"]) {',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn:not([style*="display: none"]):not([style*="display:none"]) .t-btnflex__text {',
    '  line-height: 1 !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn:hover,',
    'html body .t706 .t-inputpromocode__btn:focus-visible,',
    'html body .t706 .t-inputpromocode__btn:active {',
    '  background-color: transparent !important;',
    '  color: var(--stf-ink) !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn:hover .t-btnflex__text,',
    'html body .t706 .t-inputpromocode__btn:focus-visible .t-btnflex__text,',
    'html body .t706 .t-inputpromocode__btn:active .t-btnflex__text {',
    '  color: var(--stf-ink) !important;',
    '}',
    '/* v118: кольцо 2px на ховере — псевдоэлементом ::after. Tilda вешает inline-<style>',
    '   с ID-селектором и box-shadow: none !important — box-shadow кнопки им гасится,',
    '   а ::after у Tilda без !important, наш с !important его перебивает. */',
    'html body .t706 .t-inputpromocode__btn::after {',
    '  content: "" !important;',
    '  display: block !important;',
    '  position: absolute !important;',
    '  top: 0 !important;',
    '  right: 0 !important;',
    '  bottom: 0 !important;',
    '  left: 0 !important;',
    '  border: var(--stf-btn-ring, 2px) solid var(--stf-ink) !important;',
    '  border-radius: inherit !important;',
    '  box-sizing: border-box !important;',
    '  background: none !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '  transition: opacity .18s ease !important;',
    '  z-index: 2 !important;',
    '}',
    'html body .t706 .t-inputpromocode__btn:hover::after,',
    'html body .t706 .t-inputpromocode__btn:focus-visible::after,',
    'html body .t706 .t-inputpromocode__btn:active::after {',
    '  opacity: 1 !important;',
    '}',

    '/* ==========================================================================',
    '   v118: КОРЗИНА — СЕТКА ТОВАРА, ПОДПИСИ «КОРЗИНА»/«ИТОГО», ЧЁРНЫЕ ЛИНИИ,',
    '   НИЗ КОРЗИНЫ, ШАПКА С КРЕСТИКОМ НА ОДНОМ УРОВНЕ',
    '   ========================================================================== */',
    '',
    '/* ---- 1. СТРОКА ТОВАРА — СЕТКА ---------------------------------------------------------',
    '   Было (Tilda): табличная строка: фото | название | +−кол-во | цена | крестик.',
    '   Стало: фото слева (обе строки), название — во всю ширину почти до крестика,',
    '   под ним «+ − кол-во» (под бейджем «СО СКЛАДА OZON»), цена — справа на уровне количества,',
    '   крестик — справа по центру. */',
    'html body .t706 .t706__product[data-cart-product-i] {',
    '  display: grid !important;',
    '  grid-template-columns: 78px minmax(0, 1fr) auto 30px !important;',
    '  grid-template-areas: "thumb title title del" "thumb pm amount del" !important;',
    '  align-items: center !important;',
    '  column-gap: 0 !important;',
    '  row-gap: 6px !important;',
    '  padding: 12px 10px 12px 12px !important;',
    '  /* tilda-cart-1.0.min.css: .t706__product { height: 50px } — для таблицы; в сетке мешает */',
    '  height: auto !important;',
    '  min-height: 0 !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-thumb {',
    '  grid-area: thumb !important;',
    '  align-self: center !important;',
    '  display: block !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '  height: auto !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-title {',
    '  grid-area: title !important;',
    '  align-self: end !important;',
    '  display: block !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '  width: auto !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-plusminus {',
    '  grid-area: pm !important;',
    '  justify-self: start !important;',
    '  align-self: center !important;',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-amount {',
    '  grid-area: amount !important;',
    '  justify-self: end !important;',
    '  align-self: center !important;',
    '  display: flex !important;',
    '  align-items: center !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '}',
    'html body .t706 .t706__product[data-cart-product-i] > .t706__product-del-wrapper {',
    '  grid-area: del !important;',
    '  justify-self: end !important;',
    '  align-self: center !important;',
    '  display: block !important;',
    '  width: auto !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '  position: relative !important;',
    '}',
    '/* на телефоне Tilda делает крестик position: absolute (right: 0; top: 0) — в сетке он',
    '   выпадал из потока и улетал к краю; возвращаем в ячейку */',
    'html body .t706 .t706__product[data-cart-product-i] .t706__product-del {',
    '  position: static !important;',
    '  display: block !important;',
    '  margin: 0 auto !important;',
    '}',
    '',
    '/* ---- 2. ШАПКА БОКОВОЙ КОРЗИНЫ: «КОРЗИНА» И КРЕСТИК НА ОДНОМ УРОВНЕ, ЧЁРНАЯ ЛИНИЯ 1px ---',
    '   .t706__sidebar-top — блок (заголовок, под ним линия), крестик — position: fixed.',
    '   Делаем шапку flex-строкой (заголовок слева, крестик справа по центру), линию под ней —',
    '   чёрной 1px во всю ширину корзины (отрицательные поля -40px = padding сайдбара).',
    '   Сайдбар Tilda показывает только на >960px (на телефоне — .t706__cartpage). */',
    '@media (min-width: 961px) {',
    '  html body .t706__sidebar-content {',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '  }',
    '  html body .t706__sidebar-top {',
    '    display: flex !important;',
    '    align-items: center !important;',
    '    justify-content: space-between !important;',
    '    border-bottom: 1px solid #000000 !important;',
    '    margin-left: -40px !important;',
    '    margin-right: -40px !important;',
    '    padding-left: 40px !important;',
    '    padding-right: 40px !important;',
    '  }',
    '  html body .t706__sidebar-heading {',
    '    flex: 1 1 auto !important;',
    '    min-width: 0 !important;',
    '  }',
    '  html body .t706__sidebar-close {',
    '    position: static !important;',
    '    width: auto !important;',
    '    height: auto !important;',
    '    flex: 0 0 auto !important;',
    '    margin-right: -10px !important;',
    '  }',
    '  /* товары забирают всю высоту — линия после товара, итог и кнопка уезжают в самый низ */',
    '  html body .t706__sidebar-products {',
    '    flex: 1 1 auto !important;',
    '    border-bottom: 1px solid #000000 !important;',
    '    margin-left: -40px !important;',
    '    margin-right: -40px !important;',
    '    padding-left: 40px !important;',
    '    padding-right: 40px !important;',
    '  }',
    '  /* зазор между «ИТОГО» и кнопкой меньше (было 50px) */',
    '  html body .t706__sidebar .t706__cartwin-totalamount-wrap {',
    '    padding-bottom: 12px !important;',
    '    margin-top: 14px !important;',
    '  }',
    '}',
    '',
    '/* ---- 3. КОРЗИНА-СТРАНИЦА (.t706__cartpage): ЧЁРНЫЕ ЛИНИИ 1px ---------------------------- */',
    'html body .t706__cartpage-top {',
    '  border-bottom: 1px solid #000000 !important;',
    '}',
    'html body .t706__cartpage-heading {',
    '  text-transform: none !important;',
    '}',
    '@media (max-width: 960px) {',
    '  html body .t706__cartpage-totals {',
    '    border-top: 1px solid #000000 !important;',
    '    padding-bottom: 14px !important;   /* зазор до кнопки меньше (было 50px) */',
    '  }',
    '  /* гостевая корзина (без формы оформления): линия + итог + кнопка — к низу экрана */',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo {',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '  }',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-content {',
    '    flex: 1 1 auto !important;',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '    margin-bottom: 12px !important;',
    '  }',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-info {',
    '    flex: 1 1 auto !important;',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '  }',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-info-wrapper {',
    '    flex: 1 1 auto !important;',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '    position: static !important;',
    '  }',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-totals {',
    '    margin-top: auto !important;',
    '  }',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-open-form-wrap {',
    '    margin-bottom: 0 !important;',
    '  }',
    '}',
    ].join('\n');
  document.head.appendChild(styleEl);

  /* =====================================================================
     4. ОСНОВНАЯ ЛОГИКА РАЗМЕРОВ, ЦВЕТОВ И ОСТАТКОВ (С ПАГИНАЦИЕЙ > 100 ТОВАРОВ)
     ===================================================================== */
  var SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL'];
  var SKU_REGEX = /^(.+)_(XS|S|M|L|XL|XXL|2XL|3XL)$/i;

  /* =====================================================================
     v149: ПРЕДЗАКАЗ — карточки-близнецы с суффиксом -PRE
     =====================================================================
     СПИСОК АРТИКУЛОВ ПРЕДЗАКАЗА. Впишите сюда артикулы карточек предзаказа
     (с суффиксом -PRE), например:
        't-shirt_black_M-PRE',

     Как это работает:
     • такие карточки ВСЕГДА СКРЫТЫ в каталоге — отдельной карточкой в сетке
       они не выводятся никогда (список + сам суффикс -PRE);
     • ВКЛЮЧИТЬ предзаказ: в Tilda у карточки -PRE включить «Видимость»
       (и выставить своё «Количество»). Выключенная в Tilda карточка в API
       не приходит — размер продаётся как обычно, с карточки без -PRE;
     • включённая карточка -PRE ПОДМЕНЯЕТ обычную карточку того же размера:
       кнопка размера M начинает продавать артикул ..._M-PRE, он уходит
       в корзину как группа «ПРЕДЗАКАЗ» (OZON / STILFY / ПРЕДЗАКАЗ вместе
       не оформить — правило групп не менялось);
     • метка на карточке каталога следует за выбранным размером.
     ===================================================================== */
  var PRE_SKUS = [
    /* 't-shirt_black_S-PRE', */
  ];
  var PRE_SUFFIX_RE = /-pre$/i;

  function isPreSku(sku) {
    var k = String(sku || '').trim().toLowerCase();
    if (!k) return false;
    if (PRE_SUFFIX_RE.test(k)) return true;
    for (var i = 0; i < PRE_SKUS.length; i++) {
      if (String(PRE_SKUS[i] || '').trim().toLowerCase() === k) return true;
    }
    return false;
  }

  var CACHE_KEY = 'stilfy_variants_unified_v21';
  var PENDING_SKU_KEY = 'stilfy_pending_open_sku';
  var DEFAULT_MAX_STOCK = 50;

  /* =====================================================================
     АНТИ-ПРЫЖОК ЭКРАНА
     При выборе размера/цвета пересобирались галерея и опции: новые <img>
     без зарезервированной высоты давали «схлопывание» контента, а iOS в
     этот момент подтягивал скролл вверх. Ниже — удержание позиции скролла,
     резерв высоты галереи и мягкая подмена картинок без пересборки DOM.
     ===================================================================== */
  var lastScrollIntentAt = 0;
  /* ---------------------------------------------------------------------
     ЭПОХА СКРОЛЛА
     Все отложенные восстановления позиции (0/16/60/140/320/620 мс) снимаются
     со «снимком» текущей эпохи. Любое закрытие попапа эпоху увеличивает —
     и снимки, сделанные ДО закрытия, уже не применяются. Иначе после выхода
     из попапа таймер возвращал страницу к той карточке товара, с которой
     попап открывали.
     --------------------------------------------------------------------- */
  var scrollEpoch = 0;
  var ourScrollAt = 0;
  var closeGuardUntil = 0;

  /* ---------------------------------------------------------------------
     ПОЗИЦИЯ КАТАЛОГА
     Пока попап открыт на весь экран, страница под ним стоит на нуле (iOS
     сбрасывает скролл при overflow:hidden). Прочитать «где стоял каталог»
     в момент закрытия уже нельзя — к этому времени там ноль. Поэтому
     запоминаем позицию заранее: в момент тапа по карточке и на каждом
     обычном скролле, пока попап закрыт.
     --------------------------------------------------------------------- */
  var catalogY = 0;
  var catalogPath = '';
  /* Якорь «где стоит каталог», пока попап открыт. На старых iOS (без
     overscroll-behavior) докрут внутри попапа иногда цепляет документ — молча
     возвращаем страницу на якорь. В ноль никогда не сбрасываем. */
  var anchorY = 0;

  /* Если после закрытия попапа пользователь хоть раз тронул страницу —
     восстановление отменяется целиком. Иначе поздние таймеры (480/900 мс)
     дёргали страницу обратно, когда человек уже уехал вниз. */
  var sinceCloseAt = 0;
  var userScrolledSinceClose = false;

  function beginCloseCycle() {
    bumpScrollEpoch();
    armCloseGuard();
    sinceCloseAt = Date.now();
    userScrolledSinceClose = false;
    scheduleCatalogRestore();
  }

  function readWinY() {
    try {
      return window.pageYOffset || (document.scrollingElement ? document.scrollingElement.scrollTop : 0) || 0;
    } catch (e) { return 0; }
  }

  function isPopupOpenNow() {
    try {
      if (lastFsShownState) return true;
      return document.documentElement.classList.contains('stilfy-fs-open');
    } catch (e) { return false; }
  }

  function noteScrollPosition(force) {
    try {
      if (isPopupOpenNow()) return;                        /* попап открыт — не наше дело */
      if (!force && Date.now() < closeGuardUntil) return;   /* сразу после закрытия может быть 0 */
      var y = readWinY();
      if (y <= 0 && !force) return;                         /* нулём не затираем хорошее значение */
      catalogY = y;
      anchorY = y;
      catalogPath = window.location.pathname;
    } catch (e) {}
  }

  /* Попап товара в Tilda меняет URL на /tproduct/<slug> — это всё ещё та же страница
     каталога под ним, поэтому сравниваем пути «с вырезанным /tproduct/...». */
  function sameDocument() {
    try {
      var strip = function (p) {
        return String(p || '').replace(/\/tproduct\/.*$/, '/');
      };
      if (!catalogPath) return true;
      return strip(catalogPath) === strip(window.location.pathname);
    } catch (e) { return true; }
  }

  function restoreCatalogPosition() {
    try {
      if (!catalogY || catalogY < 40) return;
      if (!sameDocument()) return;                            /* ушли со страницы — не лезем */
      if (userScrolledSinceClose) return;                     /* пользователь уже листает — не трогаем */
      if (sinceCloseAt && Date.now() - sinceCloseAt > 700) return; /* окно восстановления истекло */   /* ушли со страницы — не лезем */
      if (Date.now() - lastScrollIntentAt < 300) return;      /* пользователь уже листает сам */
      var curY = readWinY();
      if (Math.abs(curY - catalogY) < 60) return;             /* уже на месте */
      markOurScroll();
      (window.__stilfyRawScrollTo || window.scrollTo).call(window, 0, catalogY);
    } catch (e) {}
  }

  function scheduleCatalogRestore() {
    [0, 80, 220, 480, 900].forEach(function (ms) {
      setTimeout(restoreCatalogPosition, ms);
    });
  }

  function bumpScrollEpoch() { scrollEpoch++; }

  function armCloseGuard() { closeGuardUntil = Date.now() + 1200; }

  function markOurScroll() { ourScrollAt = Date.now(); }

  /* Только реальное движение пальца/колеса. touchstart здесь был ошибкой:
     тап по крестику «заряжал» защиту, и она глушила восстановление позиции
     самой Tilda — страница оставалась на нуле, то есть вверху. */
  ['touchmove', 'wheel'].forEach(function (evtName) {
    document.addEventListener(evtName, function () {
      lastScrollIntentAt = Date.now();
      if (sinceCloseAt && Date.now() - sinceCloseAt < 2500) userScrolledSinceClose = true;
    }, { passive: true, capture: true });
  });

  /* Инерционный скролл iOS после свайпа НЕ присылает touchmove — ловим также
     сами события scroll, иначе таймеры решают, что листать никто не начал,
     и откатывают страницу. Наши собственные программные скроллы намерением
     пользователя не считаем. */
  function holdPopupAnchor() {
    try {
      var pop = document.querySelector('.t-popup.stilfy-fs-popup');
      if (!pop || !pop.classList.contains('t-popup_show')) return false;
      var y = readWinY();
      if (Math.abs(y - anchorY) <= 8) return false;
      markOurScroll();
      (window.__stilfyRawScrollTo || window.scrollTo).call(window, 0, anchorY);
      return true;
    } catch (e) { return false; }
  }

  window.addEventListener('scroll', function () {
    if (holdPopupAnchor()) return;
    if (Date.now() - ourScrollAt > 150) {
      if (!isPopupOpenNow()) anchorY = readWinY();
      lastScrollIntentAt = Date.now();
      /* Сброс в ноль в момент закрытия — не пользовательский скролл, его
         игнорируем. А вот заметное движение вниз — точно человек. */
      if (sinceCloseAt && Date.now() - sinceCloseAt < 2500 && readWinY() > 200) {
        userScrolledSinceClose = true;
      }
      noteScrollPosition(false);
    }
  }, { passive: true, capture: true });

  /* ---------------------------------------------------------------------
     ЗАЩИТА ОТ ПРОГРАММНОГО ПРЫЖКА ПОСЛЕ ЗАКРЫТИЯ
     Tilda (и браузер при возврате фокуса) восстанавливает сохранённую позицию
     через scrollTo — если пользователь уже начал листать, это выглядит как
     «перекинуло на карточку, из которой вышел». Короткое окно после закрытия
     отсекаем такие прыжки, не мешая обычному скроллу.
     --------------------------------------------------------------------- */
  var rawScrollTo = window.scrollTo;

  function isGuardActive() {
    /* Блокируем только когда пользователь РЕАЛЬНО листает прямо сейчас.
       Окно в 900мс ловило обычный тап и глушило восстановление позиции —
       из-за этого страница оставалась вверху. */
    return Date.now() < closeGuardUntil && (Date.now() - lastScrollIntentAt) < 450;
  }

  function readArgsY(args) {
    if (!args || !args.length) return null;
    if (typeof args[0] === 'number' && typeof args[1] === 'number' && !isNaN(args[0]) && !isNaN(args[1])) return args[1];
    if (args[0] && typeof args[0] === 'object' && typeof args[0].top === 'number' && !isNaN(args[0].top)) return args[0].top;
    return null;
  }

  ['scrollTo', 'scroll', 'scrollBy'].forEach(function (fnName) {
    var orig = window[fnName];
    if (typeof orig !== 'function') return;
    var wrapped = function () {
      try {
        if (isGuardActive() && fnName !== 'scrollBy') {
          var targetY = readArgsY(arguments);
          var curY = window.pageYOffset || (document.scrollingElement ? document.scrollingElement.scrollTop : 0) || 0;
          if (targetY !== null && Math.abs(targetY - curY) > 60) return;
        }
      } catch (eGuard) {}
      return orig.apply(window, arguments);
    };
    window[fnName] = wrapped;
  });

  if (window.Element && Element.prototype && Element.prototype.scrollIntoView) {
    var rawScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function () {
      try { if (isGuardActive()) return; } catch (eSiv) {}
      return rawScrollIntoView.apply(this, arguments);
    };
  }

  function getScrollHost(el) {
    var node = el && el.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      var st = null;
      try { st = window.getComputedStyle(node); } catch (e) { st = null; }
      if (st && /(auto|scroll|overlay)/.test(st.overflowY) && node.scrollHeight > node.clientHeight + 1) return node;
      node = node.parentElement;
    }
    return null;
  }

  function captureScroll(el) {
    var host = null;
    try { host = getScrollHost(el); } catch (e) { host = null; }
    var winY = 0;
    try {
      winY = window.pageYOffset || (document.scrollingElement ? document.scrollingElement.scrollTop : 0) || 0;
    } catch (e) {}
    return { host: host, top: host ? host.scrollTop : 0, winY: winY, epoch: scrollEpoch };
  }

  function applyScrollSnapshot(snap) {
    if (!snap) return;
    /* снимок сделан до закрытия попапа (или в другой его жизни) — неактуален */
    if (snap.epoch !== undefined && snap.epoch !== scrollEpoch) return;
    try {
      if (snap.host && snap.host.isConnected && Math.abs(snap.host.scrollTop - snap.top) > 1) {
        snap.host.scrollTop = snap.top;
      }
    } catch (e) {}
    try {
      if (snap.winY > 0) {
        var nowY = window.pageYOffset || (document.scrollingElement ? document.scrollingElement.scrollTop : 0) || 0;
        if (Math.abs(nowY - snap.winY) > 4) {
          markOurScroll();
          (window.__stilfyRawScrollTo || window.scrollTo).call(window, 0, snap.winY);
        }
      }
    } catch (e) {}
  }

  function restoreScrollLater(snap, delays) {
    if (!snap) return;
    var myEpoch = scrollEpoch;
    (delays || [0, 16, 60, 140, 320, 620]).forEach(function (ms) {
      setTimeout(function () {
        /* попап закрыли — снимки «до закрытия» больше не применяем */
        if (myEpoch !== scrollEpoch) return;
        /* пользователь сам начал листать — не мешаем */
        if (Date.now() - lastScrollIntentAt < 300) return;
        applyScrollSnapshot(snap);
      }, ms);
    });
  }

  window.__stilfyRawScrollTo = rawScrollTo;

  var scrollGuardStack = [];

  function stabilizeScroll(el, work) {
    if (scrollGuardStack.length) {
      var outer = scrollGuardStack[0];
      try { work(); } finally { applyScrollSnapshot(outer); restoreScrollLater(outer); }
      return;
    }
    var snap = captureScroll(el);
    scrollGuardStack.push(snap);
    try {
      work();
    } finally {
      applyScrollSnapshot(snap);
      scrollGuardStack.pop();
      restoreScrollLater(snap);
    }
  }

  function pinModuleHeight(el) {
    if (!el || !el.getBoundingClientRect) return function () {};
    var h = Math.round(el.getBoundingClientRect().height);
    if (h < 40) return function () {};
    el.style.minHeight = h + 'px';
    var released = false;
    return function release() {
      if (released) return;
      released = true;
      setTimeout(function () {
        requestAnimationFrame(function () { el.style.minHeight = ''; });
      }, 240);
    };
  }

  function softSwapGalleryImages(mobWrap, urls) {
    if (!mobWrap || !mobWrap.__slideImgs) return false;
    var slides = mobWrap.__slideImgs || [];
    var thumbs = mobWrap.__thumbImgs || [];
    if (slides.length !== urls.length) return false;
    urls.forEach(function (u, i) {
      try {
        if (slides[i] && slides[i].getAttribute('src') !== u) slides[i].setAttribute('src', u);
        if (thumbs[i] && thumbs[i].getAttribute('src') !== u) thumbs[i].setAttribute('src', u);
      } catch (e) {}
    });
    mobWrap.__urls = urls.slice();
    return true;
  }

  var API_PAGE_SIZE = 100;
  var API_MAX_PAGES = 30;

  var isRunning = false;
  var timer = null;
  var observer = null;
  var itemsBySku = new Map();
  var itemsByUid = new Map();
  var galleryBySku = new Map();
  var productsListStarted = false;
  var productsListCompleted = false;
  var homeFetchStarted = false;
  var storeMeta = { storepartuid: '', recid: '' };

  var colorGroupByBase = new Map();
  var colorMetaByBase = new Map();

/* v142: реестр товаров, которые Tilda реально показывает.
   Наполняется только из «живых» источников: ответ API getproductslist (скрытые в Тильде товары он не отдаёт),
   карточки каталога/главной и открытый товар. Скрытый товар в реестр не попадает — значит, его цвет и размеры
   не рисуются в связке, даже если он остался в localStorage-кэше с прошлых визитов. */
var visibleSkuSet = new Set();
var visibleBaseSet = new Set();
function markVisibleItem(it) {
  if (!it) return;
  var sk = String(it.sku || '').toLowerCase().trim();
  if (sk) visibleSkuSet.add(sk);
  if (it.base) visibleBaseSet.add(String(it.base).toLowerCase().trim());
}
function isVisibleItem(it) {
  if (!it) return false;
  var sk = String(it.sku || '').toLowerCase().trim();
  if (!sk) return false;
  if (visibleSkuSet.has(sk)) return true;
  /* реестр ещё пуст (ни API, ни карточек не было) — не отсекаем, чтобы не мигало на первом кадре */
  return visibleSkuSet.size === 0;
}
function visibleSignature() { return visibleSkuSet.size + '-' + visibleBaseSet.size; }
function pruneInvisibleCache() {
  try {
    if (!visibleSkuSet.size) return;
    var cache = loadCache();
    if (Array.isArray(cache) && cache.length) {
      var kept = cache.filter(isVisibleItem);
      if (kept.length !== cache.length) {
        try {
          if (kept.length) localStorage.setItem(CACHE_KEY, JSON.stringify(kept));
          else localStorage.removeItem(CACHE_KEY);
        } catch (e1) {}
      }
    }
    itemsBySku.forEach(function (v, k) { if (!isVisibleItem(v)) itemsBySku.delete(k); });
    itemsByUid.forEach(function (v, k) { if (!isVisibleItem(v)) itemsByUid.delete(k); });
  } catch (e) {}
}
  COLOR_GROUPS.forEach(function (grp) {
    if (!grp || !Array.isArray(grp.variants)) return;
    grp.variants.forEach(function (v) {
      if (!v || !v.base) return;
      var key = String(v.base).toLowerCase().trim();
      colorGroupByBase.set(key, grp);
      colorMetaByBase.set(key, {
        base: key,
        label: v.label || v.base
      });
    });
  });
  function detectStoreMeta() {
    if (storeMeta.storepartuid && storeMeta.recid) return storeMeta;
    var storeEl = document.querySelector('.t-store');
    var recEl = storeEl ? storeEl.closest('.r[id^="rec"]') : document.querySelector('.r[id^="rec"]');
    if (recEl) {
      storeMeta.recid = recEl.id.replace('rec', '');
      var spAttr = storeEl ? storeEl.getAttribute('data-storepart-uid') : '';
      if (spAttr) {
        storeMeta.storepartuid = spAttr;
      } else {
        var m = recEl.innerHTML.match(/storepart\s*:\s*['"]([^'"]+)['"]/);
        if (m && m.at(1)) storeMeta.storepartuid = m.at(1);
      }
    }
    if (!storeMeta.storepartuid) {
      var pageMatch = document.documentElement.innerHTML.match(/storepart\s*:\s*['"]([^'"]+)['"]/);
      if (pageMatch && pageMatch.at(1)) storeMeta.storepartuid = pageMatch.at(1);
    }
    return storeMeta;
  }

  function ensureTildaSkuStub(card) {
    if (!card || !card.classList.contains('t-store__card')) return;
    if (card.querySelector('.js-store-prod-sku')) return;
    var stub = document.createElement('span');
    stub.className = 'js-store-prod-sku stilfy-sku-stub';
    card.appendChild(stub);
  }

  function parseSku(sku) {
    if (!sku) return null;
    var clean = String(sku).replace(/^Артикул:\s*/i, '').trim();
    /* v149: артикул предзаказа оканчивается на -PRE: t-shirt_black_M-PRE
       — это тот же товар t-shirt_black, размер M, только предзаказ. */
    var isPre = PRE_SUFFIX_RE.test(clean);
    if (isPre) clean = clean.replace(PRE_SUFFIX_RE, '').trim();
    var m = clean.match(SKU_REGEX);
    if (!m || m.length < 3) return null;
    var base = m.at(1);
    var size = m.at(2);
    if (!base || !size) return null;
    return { base: base.toLowerCase(), size: size.toUpperCase(), pre: isPre || isPreSku(sku) };
  }

  var SOLD_OUT_TEXT = '\u041d\u0435\u0442 \u0432 \u043d\u0430\u043b\u0438\u0447\u0438\u0438';

  /* Единственный источник правды о наличии: количество.
     Если количество известно — решает оно, иначе флаг inStock. */
  function isItemInStock(it) {
    if (!it) return false;
    var q = it.qty;
    var hasQty = q !== null && q !== undefined && q !== '' && !isNaN(Number(q));
    if (hasQty) return Number(q) > 0;
    return it.inStock !== false;
  }

  function getBuyButtons(root) {
    if (!root || !root.querySelectorAll) return [];
    var list = [];
    try {
      list = Array.prototype.slice.call(root.querySelectorAll(
        '.t-store__prod-popup__btn-wrapper [href="#order"], .t-store__product-popup__btn-wrapper [href="#order"],' +
        '.js-store-buttons-wrapper [href="#order"], .t-store__card__btns-wrapper [href="#order"]'
      ));
      if (!list.length) list = Array.prototype.slice.call(root.querySelectorAll('[href="#order"]'));
    } catch (e) { list = []; }
    return list;
  }

  function buyLabelNode(btn) {
    return btn.querySelector('.js-store-prod-popup-buy-btn-txt') ||
      btn.querySelector('.js-store-prod-buy-btn-txt') ||
      btn.querySelector('.t-store__card__btn-text') ||
      btn.querySelector('.t-btnflex__text') ||
      btn.querySelector('td') || null;
  }

  function defaultBuyLabel() {
    try {
      var tpl = document.getElementById('button_buy_' + (storeMeta.recid || ''));
      if (tpl && tpl.content) {
        var el = tpl.content.querySelector('.js-store-prod-popup-buy-btn-txt') || tpl.content.querySelector('.t-btnflex__text');
        var t = el ? el.textContent.trim() : '';
        if (t && t !== SOLD_OUT_TEXT) return t;
      }
    } catch (e) {}
    return '\u041e\u0444\u043e\u0440\u043c\u0438\u0442\u044c';
  }

  /* Приводим кнопку в соответствие с выбранным вариантом.
     Тилда держит своё состояние «распродано» (класс t-store__prod-popup__btn_disabled,
     у которого pointer-events: none) от того варианта, который открывался первым,
     и сама его не пересчитывает, когда вариант меняет наш скрипт. Из-за этого
     товар с остатком 1 шт показывал «Нет в наличии» и не добавлялся в корзину. */
  function syncBuyButton(root, item) {
    if (!root) return;
    var btns = getBuyButtons(root);
    if (!btns.length) return;

    var want = isItemInStock(item);
    btns.forEach(function (btn) {
      var label = buyLabelNode(btn);
      var hasDisabled = btn.classList.contains('t-store__prod-popup__btn_disabled');

      if (want) {
        if (hasDisabled) btn.classList.remove('t-store__prod-popup__btn_disabled');
        if (btn.classList.contains('t-btn_disabled')) btn.classList.remove('t-btn_disabled');
        if (btn.classList.contains('stilfy-btn-disabled')) btn.classList.remove('stilfy-btn-disabled');
        if (label) {
          var current = label.textContent.trim();
          var saved = root.__stilfyBuyLabel || '';
          if (current !== SOLD_OUT_TEXT && !saved) {
            root.__stilfyBuyLabel = current;
            saved = current;
          }
          if (current === SOLD_OUT_TEXT) label.textContent = saved || defaultBuyLabel();
        }
        var soldMsg = root.querySelectorAll('.js-store-prod-sold-out');
        if (soldMsg.length) soldMsg.forEach(function (el) { el.remove(); });
      } else {
        if (!hasDisabled) btn.classList.add('t-store__prod-popup__btn_disabled', 'stilfy-btn-disabled');
        if (label && label.textContent.trim() !== SOLD_OUT_TEXT) label.textContent = SOLD_OUT_TEXT;
      }
    });
  }

  function parsePriceNumber(priceStr) {
    if (!priceStr) return 0;
    var num = String(priceStr).replace(/[^\d.,]/g, '').replace(',', '.');
    return parseFloat(num) || 0;
  }

  /* v154: формат цены — как в настройках Tilda (валюта, копейки, разделитель).
     Своих форматтеров в скрипте нет: цену из API («3290.0000») форматирует
     функция самой Tilda — так же, как она рисует цену в карточке. */
  function tildaPriceText(raw) {
    if (raw === null || raw === undefined) return '';
    var s = String(raw).trim();
    if (!s) return '';
    try {
      if (typeof window.t_store__getFormattedPrice === 'function') {
        var out = window.t_store__getFormattedPrice({}, s);
        if (out) return String(out);
      }
    } catch (e) {}
    return s;
  }

  function saveCache(allItems) {
    if (!allItems || !allItems.length) return;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(allItems)); } catch (e) {}
  }

  function loadCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function getSkuElement(root) {
    return root.querySelector('.js-product-sku, .js-store-prod-sku:not(.stilfy-sku-stub), .t-store__prod-popup__sku, .t-store__product-popup__sku');
  }

  function normalizeImgUrl(url) {
    if (!url) return '';
    return String(url).trim().replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
  }

  function getFileFingerprint(url) {
    var clean = normalizeImgUrl(url).split('?').at(0);
    var fileName = clean.split('/').pop() || clean;
    return fileName.replace(/\.webp$/i, '').toLowerCase();
  }

  function uniqueUrls(list) {
    var out = [];
    var seenFingerprints = new Set();
    (list || []).forEach(function (raw) {
      var u = normalizeImgUrl(raw);
      if (!u || u.indexOf('data:image') === 0 || u.indexOf('/-/empty/') !== -1) return;
      if (u.indexOf('://tildacdn.com') !== -1 && u.indexOf('/-/') !== -1) {
        u = u.replace('://tildacdn.com', '://tildacdn.com')
             .replace(/\/-\/[^/]+\/[^/]+(\/-\/[^/]+\/[^/]+)*\/-\/format\/webp\//, '/')
             .replace(/\/-\/cover\/[^/]+\/[^/]+\/[^/]+\/-\/format\/webp\//, '/')
             .replace(/\.webp$/i, '');
      }
      var fp = getFileFingerprint(u);
      if (fp && !seenFingerprints.has(fp)) {
        seenFingerprints.add(fp);
        out.push(u);
      }
    });
    return out;
  }

  function extractGalleryFromTildaProduct(prod) {
    if (!prod) return [];
    var urls = [];
    if (prod.gallery) {
      var galRaw = prod.gallery;
      if (typeof galRaw === 'string') {
        try { galRaw = JSON.parse(galRaw); } catch (e) { galRaw = []; }
      }
      if (Array.isArray(galRaw)) {
        galRaw.forEach(function (g) {
          urls.push(g && g.img ? g.img : g);
        });
      }
    }
    if (!urls.length && prod.img) urls.push(prod.img);
    return uniqueUrls(urls);
  }

  function extractCardImages(card) {
    var urls = [];
    var isPopupOrPage = !card.classList.contains('t-store__card');

    if (isPopupOrPage) {
      card.querySelectorAll('.js-store-desktop-custom-gallery .t-store__prod-popup__wrapper:not(.stilfy-cloned-slide) img').forEach(function (imgEl) {
        urls.push(imgEl.getAttribute('data-original') || imgEl.getAttribute('src'));
      });
    }

    if (!urls.length) {
      var firstImg = card.querySelector('.js-product-img, .t-slds__bgimg, img');
      if (firstImg) {
        urls.push(firstImg.getAttribute('data-original') || firstImg.getAttribute('src') || (firstImg.style && firstImg.style.backgroundImage));
      }
    }
    if (!urls.length) urls.push(card.getAttribute('data-product-img'));
    return uniqueUrls(urls);
  }

  function fetchAllProductGalleries(onBatchDone) {
    if (productsListCompleted) {
      if (onBatchDone) onBatchDone();
      return;
    }
    if (productsListStarted) return;

    var meta = detectStoreMeta();
    if (!meta.storepartuid) return;

    productsListStarted = true;
    var endpoint = window.t_store_endpoint || '://tildaapi.com';
    var loadedTotal = 0;

    function fetchSlice(sliceNum) {
      if (sliceNum > API_MAX_PAGES) {
        productsListCompleted = true;
        return;
      }

      var params = new URLSearchParams({
        storepartuid: meta.storepartuid,
        recid: meta.recid || '',
        c: String(Date.now()),
        getparts: 'true',
        getoptions: 'true',
        slice: String(sliceNum),
        size: String(API_PAGE_SIZE)
      });

      var url = 'https://' + endpoint + '/api/getproductslist/?' + params.toString();

      fetch(url)
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var batch = (data && Array.isArray(data.products)) ? data.products : [];
          if (!batch.length) {
            productsListCompleted = true;
            /* пустой ответ — чистим кэш только если до этого API реально отдал товары */
            if (loadedTotal > 0) pruneInvisibleCache();
            try { scheduleRun(); } catch (eS1) {}
            return;
          }

          loadedTotal += batch.length;

          var cacheMap = new Map();
          loadCache().forEach(function (c) { cacheMap.set(c.sku.toLowerCase(), c); });

          batch.forEach(function (prod) {
            var rawSku = String(prod.sku || '').trim();
            var parsed = parseSku(rawSku);
            if (!parsed) return;

            var skuKey = rawSku.toLowerCase();
            var fullImgs = extractGalleryFromTildaProduct(prod);
            if (fullImgs.length) galleryBySku.set(skuKey, fullImgs);

            var freshQty = (prod.quantity !== undefined && prod.quantity !== '' && prod.quantity !== null)
              ? parseInt(prod.quantity, 10)
              : NaN;
            var qtyKnown = !isNaN(freshQty);
            var qty = qtyKnown ? freshQty : 1;
            var priceStr = prod.price ? String(prod.price) : '';

            var existing = itemsBySku.get(skuKey) || cacheMap.get(skuKey) || {};
            var merged = {
              sku: rawSku,
              base: parsed.base,
              size: parsed.size,
              pre: !!parsed.pre,
              mark: prod.mark || existing.mark || '',
              uid: String(prod.uid || existing.uid || ''),
              lid: String(prod.lid || existing.lid || ''),
              storepartuid: meta.storepartuid,
              recid: meta.recid,
              priceText: tildaPriceText(priceStr) || existing.priceText || '',
              priceNum: parsePriceNumber(priceStr) || existing.priceNum || 0,
              priceOldText: tildaPriceText(prod.priceold) || existing.priceOldText || '',
              title: prod.title || existing.title || '',
              img: (fullImgs.at(0)) || existing.img || '',
              imgs: fullImgs.length ? fullImgs : (existing.imgs || []),
              url: prod.url || existing.url || '',
              /* Свежие данные каталога важнее кэша: иначе товар, которому
                 когда-то поставили 0, навсегда оставался «нет в наличии». */
              inStock: qtyKnown ? qty > 0 : (existing.inStock !== undefined ? existing.inStock : true),
              qty: qtyKnown ? qty : (existing.qty !== undefined ? existing.qty : 1),
              qtyKnown: qtyKnown ? true : !!existing.qtyKnown
            };

            itemsBySku.set(skuKey, merged);
            markVisibleItem(merged);
            if (merged.uid) itemsByUid.set(merged.uid, merged);
            cacheMap.set(skuKey, merged);
          });

          if (cacheMap.size) saveCache(Array.from(cacheMap.values()));
          if (onBatchDone) onBatchDone();

          var serverTotal = data && data.total ? parseInt(data.total, 10) : 0;
          var hasMore = batch.length >= API_PAGE_SIZE && (!serverTotal || loadedTotal < serverTotal);
          if (hasMore) {
            fetchSlice(sliceNum + 1);
          } else {
            productsListCompleted = true;
            pruneInvisibleCache();
            try { scheduleRun(); } catch (eS2) {}
          }
        })
        .catch(function () {
          productsListStarted = false;
        });
    }

    fetchSlice(1);
  }
  function extractItemData(card) {
    ensureTildaSkuStub(card);
    detectStoreMeta();
    var skuEl = getSkuElement(card);
    var rawSku = card.getAttribute('data-product-sku') || (skuEl ? skuEl.textContent.replace(/^Артикул:\s*/i, '').trim() : '');
    var parsed = parseSku(rawSku);
    if (!parsed) return null;

    var skuKey = rawSku.trim().toLowerCase();
    var priceEl = card.querySelector('.js-product-price, .js-store-prod-price-val');
    var titleEl = card.querySelector('.js-product-name, .js-store-prod-name');
    var linkEl = card.querySelector('a[href*="/tproduct/"]');
    var invAttr = card.getAttribute('data-product-inv');

    var qty = null;
    if (invAttr !== null && invAttr !== '' && !isNaN(Number(invAttr))) {
      qty = parseInt(invAttr, 10);
    }

    /* Признак «Нет в наличии» по тексту смотрим ТОЛЬКО у карточки каталога.
       В попапе текст кнопки сам равен «Нет в наличии» — это состояние Тилды,
       и если читать его как остаток, товар с ненулевым остатком навсегда
       помечался распроданным (полоска «ОСТАЛОСЬ 1 шт» + серая кнопка). */
    var isCardRoot = !!(card.classList && card.classList.contains('t-store__card'));
    var outOfStockText = isCardRoot &&
      (!!card.querySelector('.js-store-prod-sold-out') || card.textContent.indexOf('Нет в наличии') !== -1);

    var inStock = true;
    if (qty !== null) {
      inStock = qty > 0;
    } else if (outOfStockText) {
      inStock = false;
      qty = 0;
    }

    /* v149: метка группы у карточки — чтобы метка в каталоге следовала
       за выбранным размером (OZON / STILFY / ПРЕДЗАКАЗ) */
    var markEl = card.querySelector('.t-store__card__mark-text, .t-store__card__mark');
    var cardMark = markEl ? markEl.textContent.replace(/\s+/g, ' ').trim() : '';

    /* v154: текст цены — как нарисовала Tilda, без правок формата */
    var priceText = priceEl ? priceEl.textContent.trim() : '';
    /* v152: зачёркнутая цена с карточки — чтобы менять её вместе с ценой при выборе размера */
    var oldPriceEl = card.querySelector('.js-store-prod-price-old-val');
    if (!oldPriceEl) oldPriceEl = card.querySelector('.t-store__card__price_old');
    var priceOldText = oldPriceEl ? oldPriceEl.textContent.trim() : '';
    var imgs = extractCardImages(card);
    if (!galleryBySku.has(skuKey) && imgs.length) {
      galleryBySku.set(skuKey, imgs);
    }

    return {
      card: card,
      sku: rawSku.trim(),
      base: parsed.base,
      size: parsed.size,
      pre: !!parsed.pre,
      mark: cardMark,
      uid: card.getAttribute('data-product-uid') || '',
      lid: card.getAttribute('data-product-lid') || '',
      storepartuid: storeMeta.storepartuid,
      recid: storeMeta.recid,
      priceText: priceText,
      priceNum: parsePriceNumber(priceText),
      priceOldText: priceOldText,
      title: titleEl ? titleEl.textContent.trim() : '',
      img: imgs.at(0) || '',
      imgs: galleryBySku.get(skuKey) || imgs,
      url: linkEl ? linkEl.getAttribute('href') : (card.getAttribute('data-product-url') || ''),
      inStock: inStock,
      qty: qty !== null ? qty : (inStock ? 1 : 0),
      qtyKnown: qty !== null
    };
  }

  function deduplicateBySize(items) {
    var bySize = new Map();
    items.forEach(function (it) {
      var prev = bySize.get(it.size);
      if (!prev) {
        bySize.set(it.size, it);
      } else {
        /* v151: при выборе между обычной карточкой и -PRE одного размера:
           если у обычной есть остаток — остаётся она; если 0 — берём -PRE. */
        if (!!prev.pre !== !!it.pre) {
          var regularIt = prev.pre ? it : prev;
          var preIt = prev.pre ? prev : it;
          bySize.set(it.size, isItemInStock(regularIt) ? regularIt : preIt);
          return;
        }
        var prevScore = (prev.inStock ? 100000 : 0) + (Number(prev.qty) || 0);
        var currScore = (it.inStock ? 100000 : 0) + (Number(it.qty) || 0);
        if (currScore > prevScore || (!prev.img && it.img && currScore === prevScore)) {
          bySize.set(it.size, it);
        }
      }
    });
    return Array.from(bySize.values());
  }

  function getGroupMaxStock(groupItems) {
    var maxFound = 0;
    if (Array.isArray(groupItems)) {
      groupItems.forEach(function (it) {
        var q = Number(it.qty) || 0;
        if (q > maxFound) maxFound = q;
      });
    }
    return Math.max(maxFound, DEFAULT_MAX_STOCK);
  }

  function buildCleanGalleryWrapper(templateWrap, url, zoomIdx) {
    var wrap = document.createElement('div');
    wrap.className = templateWrap ? templateWrap.className : 't-store__prod-popup__wrapper t-store__prod-popup__wrapper__col2_fixed';
    wrap.classList.remove('stilfy-slide-hidden');
    wrap.classList.add('stilfy-cloned-slide');

    var img = document.createElement('img');
    img.className = 't-store__prod-popup__columns t-zoomable loaded';
    img.src = url;
    img.setAttribute('data-zoom-target', String(zoomIdx));
    img.setAttribute('data-zoomable', 'yes');
    img.setAttribute('data-img-zoom-url', url);
    img.style.opacity = '1';
    img.style.filter = 'none';

    wrap.appendChild(img);
    return wrap;
  }

  function updatePopupImages(box, item) {
    if (!box || !item) return;

    var skuKey = String(item.sku || '').toLowerCase().trim();
    var skuGal = galleryBySku.get(skuKey);
    var imgsList = uniqueUrls(
      (skuGal && skuGal.length)
        ? skuGal
        : ((Array.isArray(item.imgs) && item.imgs.length) ? item.imgs : (item.img ? [item.img] : []))
    );

    if (!imgsList.length) return;

    box.setAttribute('data-product-img', imgsList.at(0));

    /* Та же подборка фото — не трогаем галерею вообще (переключение размера
       внутри одного цвета больше не вызывает ни перерисовки, ни скачка). */
    var imgSignature = imgsList.join('|');
    var galleryAlive = !!box.querySelector('.stilfy-mob-gallery, .js-store-desktop-custom-gallery .stilfy-cloned-slide');
    if (box.__stilfyImgSignature === imgSignature && galleryAlive) return;
    box.__stilfyImgSignature = imgSignature;

    // 1. Десктопная двухколоночная галерея (.js-store-desktop-custom-gallery)
    var customGallery = box.querySelector('.js-store-desktop-custom-gallery');
    var releaseDesktopHeight = pinModuleHeight(customGallery);
    if (customGallery) {
      var firstOrigWrap = customGallery.querySelector('.t-store__prod-popup__wrapper:not(.stilfy-cloned-slide)');
      customGallery.querySelectorAll('.stilfy-cloned-slide').forEach(function (el) { el.remove(); });
      customGallery.querySelectorAll('.t-store__prod-popup__wrapper:not(.stilfy-cloned-slide)').forEach(function (orig) {
        orig.classList.add('stilfy-slide-hidden');
      });

      imgsList.forEach(function (url, idx) {
        var cleanWrap = buildCleanGalleryWrapper(firstOrigWrap, url, idx + 1);
        customGallery.appendChild(cleanWrap);
      });
      setTimeout(releaseDesktopHeight, 400);
    }

    // 2. Мобильный полноразмерный свайп-слайдер во всю ширину экрана
    var sliderHost = box.querySelector('.js-store-prod-slider') || box.querySelector('.t-slds');
    if (!sliderHost) return;

    var existingMob = box.querySelector('.stilfy-mob-gallery');
    var prevGalleryHeight = existingMob ? Math.round(existingMob.getBoundingClientRect().height) : 0;
    var prevUrls = existingMob && existingMob.__urls ? existingMob.__urls : null;

    /* Мягкая подмена: столько же фото — просто меняем src у существующих слайдов.
       DOM не пересобирается, высота не меняется, прыжка нет. */
    if (window.innerWidth <= 960 && existingMob && prevUrls && prevUrls.join('|') !== imgSignature && softSwapGalleryImages(existingMob, imgsList)) {
      return;
    }

    if (existingMob) existingMob.remove();

    if (window.innerWidth <= 960) {
      var mobWrap = document.createElement('div');
      mobWrap.className = 'stilfy-mob-gallery';
      mobWrap.style.cssText = 'width:100%;margin:0 0 14px;position:relative;';
      /* Резервируем высоту прежней галереи, чтобы во время загрузки новых фото
         блок не схлопнулся и страница не «уехала» вверх */
      if (prevGalleryHeight > 40) mobWrap.style.minHeight = prevGalleryHeight + 'px';

      var trackWrap = document.createElement('div');
      trackWrap.style.cssText = 'position:relative;width:100%;overflow:hidden;';

      var track = document.createElement('div');
      track.style.cssText = 'display:flex;align-items:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:none;width:100%;background:#ffffff;';

      var thumbsRow = document.createElement('div');
      thumbsRow.style.cssText = 'display:flex;gap:8px;margin-top:10px;padding:0 14px;overflow-x:auto;';

      var thumbNodes = [];
      var mainImgs = [];
      var thumbImgs = [];
      var activeIndex = 0;

      function goToSlide(targetIdx) {
        var safeIdx = Math.max(0, Math.min(targetIdx, imgsList.length - 1));
        activeIndex = safeIdx;
        track.scrollTo({ left: safeIdx * track.clientWidth, behavior: 'smooth' });
        thumbNodes.forEach(function (tEl, i) {
          tEl.style.borderColor = (i === safeIdx) ? '#111111' : 'transparent';
          tEl.style.opacity = (i === safeIdx) ? '1' : '0.6';
        });
      }

      imgsList.forEach(function (url, idx) {
        var slide = document.createElement('div');
        slide.style.cssText = 'flex:0 0 100%;width:100%;scroll-snap-align:start;scroll-snap-stop:always;position:relative;';

        var img = document.createElement('img');
        img.src = url;
        img.style.cssText = 'width:100%;height:auto;display:block;';
        mainImgs.push(img);
        slide.appendChild(img);
        track.appendChild(slide);

        var thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.style.cssText = 'width:48px;height:64px;padding:0;border:1.5px solid ' + (idx === 0 ? '#111111' : 'transparent') + ';border-radius:6px;overflow:hidden;flex:0 0 auto;background:#f5f5f5;cursor:pointer;opacity:' + (idx === 0 ? '1' : '0.6') + ';transition:opacity 0.15s,border-color 0.15s;';

        var tImg = document.createElement('img');
        tImg.src = url;
        tImg.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
        thumbImgs.push(tImg);
        thumb.appendChild(tImg);

        thumb.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          goToSlide(idx);
        });

        thumbsRow.appendChild(thumb);
        thumbNodes.push(thumb);
      });

      trackWrap.appendChild(track);

      if (imgsList.length > 1) {
        var arrowBaseCss = 'position:absolute;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,0.85);color:#111111;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:5;box-shadow:0 1px 4px rgba(0,0,0,0.12);';

        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.innerHTML = '&#8249;';
        prevBtn.style.cssText = arrowBaseCss + 'left:10px;';
        prevBtn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          goToSlide(activeIndex > 0 ? activeIndex - 1 : imgsList.length - 1);
        });

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.innerHTML = '&#8250;';
        nextBtn.style.cssText = arrowBaseCss + 'right:10px;';
        nextBtn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          goToSlide(activeIndex < imgsList.length - 1 ? activeIndex + 1 : 0);
        });

        trackWrap.appendChild(prevBtn);
        trackWrap.appendChild(nextBtn);
      }

      var scrollTimer = null;
      track.addEventListener('scroll', function () {
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
          var w = track.clientWidth || 1;
          var curIdx = Math.round(track.scrollLeft / w);
          activeIndex = curIdx;
          thumbNodes.forEach(function (tEl, i) {
            tEl.style.borderColor = (i === curIdx) ? '#111111' : 'transparent';
            tEl.style.opacity = (i === curIdx) ? '1' : '0.6';
          });
        }, 50);
      }, { passive: true });

      mobWrap.__slideImgs = mainImgs.slice();
      mobWrap.__thumbImgs = thumbImgs.slice();
      mobWrap.__urls = imgsList.slice();

      if (mobWrap.style.minHeight) {
        var pendingImgs = mainImgs.length;
        var releaseMobHeight = function () { mobWrap.style.minHeight = ''; };
        var onImgSettled = function () {
          pendingImgs--;
          if (pendingImgs <= 0) setTimeout(releaseMobHeight, 40);
        };
        mainImgs.forEach(function (gImg) {
          if (gImg.complete) { onImgSettled(); return; }
          gImg.addEventListener('load', onImgSettled, { once: true });
          gImg.addEventListener('error', onImgSettled, { once: true });
        });
        setTimeout(releaseMobHeight, 1600);
      }

      mobWrap.appendChild(trackWrap);
      mobWrap.appendChild(thumbsRow);
      sliderHost.appendChild(mobWrap);
    }
  }

  /* --- Плашка остатка: «ОСТАЛОСЬ 45 шт» в попапе, короткая «45 шт» в карточке --- */
  var stockPillBaseCache = {};

  function stockPillText(qty, withPrefix) {
    return (withPrefix ? '\u041e\u0421\u0422\u0410\u041b\u041e\u0421\u042c ' : '') + qty + ' \u0448\u0442';
  }

  function measureStockPill(text) {
    if (Object.prototype.hasOwnProperty.call(stockPillBaseCache, text)) return stockPillBaseCache[text];
    var w = 0;
    try {
      var probe = document.createElement('span');
      probe.className = 'stilfy-stock-pill stilfy-stock-probe';
      probe.textContent = text;
      document.body.appendChild(probe);
      var rect = probe.getBoundingClientRect ? probe.getBoundingClientRect() : null;
      w = Math.ceil((rect && rect.width) || probe.offsetWidth || 0);
      if (probe.parentNode) probe.parentNode.removeChild(probe);
    } catch (e) {
      w = 0;
    }
    if (w > 0) {
      /* +3px — внутренний padding заливки, +1px запаса, чтобы плашка не обрезалась */
      stockPillBaseCache[text] = w + 4;
      return w + 4;
    }
    return 0;
  }

  function stockFillWidth(ratio, basePx) {
    return 'calc(' + basePx + 'px + (100% - ' + basePx + 'px) * ' + Number(ratio).toFixed(4) + ')';
  }

  function applyStockFill(fillEl, ratio, basePx, isZero) {
    fillEl.style.width = stockFillWidth(ratio, basePx);
    fillEl.style.minWidth = basePx + 'px';
    if (isZero) fillEl.classList.add('is-zero');
    else fillEl.classList.remove('is-zero');
  }

  function renderOrUpdateStockBar(rootEl, qty, maxStock) {
    var existingBar = rootEl.querySelector('.stilfy-stock-bar-wrap');
    if (qty === null || qty === undefined || isNaN(Number(qty))) {
      if (existingBar) existingBar.remove();
      return;
    }

    var isCard = !!(rootEl.classList && rootEl.classList.contains('t-store__card'));
    var numericQty = Math.max(0, parseInt(qty, 10));
    var safeMax = Math.max(Number(maxStock) || DEFAULT_MAX_STOCK, numericQty, 1);
    var ratio = numericQty === 0 ? 0 : Math.min(numericQty / safeMax, 1);
    var labelText = stockPillText(numericQty, !isCard);
    /* базовая ширина заливки = ширина самой плашки, иначе при малом остатке текст вылезает за край */
    var basePx = measureStockPill(labelText) || (isCard ? 44 : 96);

    if (existingBar) {
      var fillEl = existingBar.querySelector('.stilfy-stock-fill');
      var pillEl = existingBar.querySelector('.stilfy-stock-pill');
      if (fillEl) applyStockFill(fillEl, ratio, basePx, numericQty === 0);
      if (pillEl) pillEl.textContent = labelText;
      return;
    }

    var barWrap = document.createElement('div');
    barWrap.className = 'stilfy-stock-bar-wrap';
    var track = document.createElement('div');
    track.className = 'stilfy-stock-track';
    var fill = document.createElement('div');
    fill.className = 'stilfy-stock-fill';
    applyStockFill(fill, ratio, basePx, numericQty === 0);
    var pill = document.createElement('span');
    pill.className = 'stilfy-stock-pill';
    pill.textContent = labelText;
    fill.appendChild(pill);
    track.appendChild(fill);
    barWrap.appendChild(track);
    var targetPlace =
      rootEl.querySelector('.t-store__prod-popup__btn-wrapper') ||
      rootEl.querySelector('.t-store__product-popup__btn-wrapper') ||
      rootEl.querySelector('.t-store__card__btn-wrapper') ||
      rootEl.querySelector('.t-store__prod-popup__price-wrapper') ||
      rootEl.querySelector('.t-store__product-popup__price-wrapper') ||
      rootEl.querySelector('.t-store__card__textwrapper');
    if (targetPlace && targetPlace.parentNode) {
      if (targetPlace.classList.contains('t-store__card__textwrapper')) targetPlace.appendChild(barWrap);
      else targetPlace.parentNode.insertBefore(barWrap, targetPlace);
    }
  }

  function fetchCatalogFromHome() {
if (homeFetchStarted) return;
homeFetchStarted = true;
fetch('/')
.then(function (r) { return r.text(); })
.then(function (html) {
var doc = new DOMParser().parseFromString(html, 'text/html');
var recEl = doc.querySelector('.t-store')?.closest('.r[id^="rec"]');
if (recEl) {
storeMeta.recid = recEl.id.replace('rec', '');
var m = recEl.innerHTML.match(/storepart\s*:\s*'"['"]/);
if (m && m.at(1)) storeMeta.storepartuid = m.at(1);
}
var cards = Array.from(doc.querySelectorAll('.t-store__card'));
var parsedMap = new Map();
loadCache().forEach(function (c) { parsedMap.set(c.sku.toLowerCase(), c); });
cards.forEach(function (c) {
var it = extractItemData(c);
if (it) {
delete it.card;
parsedMap.set(it.sku.toLowerCase(), it);
markVisibleItem(it);
itemsBySku.set(it.sku.toLowerCase(), it);
if (it.uid) itemsByUid.set(String(it.uid), it);
}
});
if (parsedMap.size) {
saveCache(Array.from(parsedMap.values()));
fetchAllProductGalleries(function () {
bindPopupAndPage();
});
bindPopupAndPage();
}
})
.catch(function () {});
}
function getItemsForBase(baseKey, cache) {
var rawGroup = [];
itemsBySku.forEach(function (val) {
if (val.base === baseKey) rawGroup.push(val);
});
if (!rawGroup.length && cache && cache.length) {
rawGroup = cache.filter(function (c) { return c.base === baseKey; });
}
/* v142: только товары, которые Tilda реально показывает (скрытые в связку не попадают) */
rawGroup = rawGroup.filter(isVisibleItem);
var group = deduplicateBySize(rawGroup);
group.sort(function (a, b) {
var ia = SIZE_ORDER.indexOf(a.size);
var ib = SIZE_ORDER.indexOf(b.size);
return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
});
return group;
}
/* v149: включённый предзаказ (-PRE, видимый в Tilda) подменяет обычную
   карточку того же размера: кнопка размера начинает продавать артикул -PRE.
   v151: подмена — только если у обычной карточки остаток 0
   (есть остаток OZON/STILFY — продаётся она, -PRE не вмешивается). */
function preTwinOf(it) {
  if (!it || !it.sku) return null;
  var twin = itemsBySku.get(String(it.sku).toLowerCase() + '-pre');
  if (twin && twin.pre) return twin;
  return null;
}
function applyPreOverrides(items) {
  return items.map(function (it) {
    if (it.pre) return it;
    /* v151: у обычной карточки есть остаток — ничего не подменяем */
    if (isItemInStock(it)) return it;
    var twin = preTwinOf(it);
    if (!twin) return it;
    var merged = {};
    for (var k in it) if (Object.prototype.hasOwnProperty.call(it, k)) merged[k] = it[k];
    merged.sku = twin.sku;
    merged.uid = twin.uid || merged.uid;
    merged.lid = twin.lid || merged.lid;
    merged.priceText = twin.priceText || merged.priceText;
    merged.priceNum = twin.priceNum || merged.priceNum;
    merged.priceOldText = twin.priceOldText || '';
    merged.inStock = twin.inStock;
    merged.qty = twin.qty;
    merged.qtyKnown = twin.qtyKnown;
    merged.mark = twin.mark || merged.mark;
    merged.pre = true;
    return merged;
  });
}

/* v152: зачёркнутая цена = цена выбранного размера; нет старой цены — прячем */
function applyOldPrice(scope, item, wrapSelector) {
  if (!scope || !item) return;
  try {
    var oldEl = scope.querySelector('.js-store-prod-price-old-val');
    var oldWrap = wrapSelector ? scope.querySelector(wrapSelector) : null;
    if (!oldWrap && oldEl && oldEl.closest) oldWrap = oldEl.closest('.t-store__card__price_old, .t-store__prod-popup__price_old, .t-store__product-popup__price_old');
    if (!oldEl && !oldWrap) return;
    var oldText = tildaPriceText(item.priceOldText);
    if (oldText) {
      if (oldEl && oldEl.textContent.trim() !== oldText) oldEl.textContent = oldText;
      if (oldWrap) oldWrap.style.display = '';
    } else if (oldWrap) {
      oldWrap.style.display = 'none';
    }
  } catch (eOld) {}
}
/* v152: цена в карточке каталога = цена выбранного размера (как в tproduct) */
function applyGridPrice(card, item) {
  if (!card || !item) return;
  try {
    var priceEl = card.querySelector('.js-product-price, .js-store-prod-price-val');
    var priceText = tildaPriceText(item.priceText);
    if (priceEl && priceText && priceEl.textContent.trim() !== priceText) priceEl.textContent = priceText;
  } catch (eP) {}
  applyOldPrice(card, item, '.t-store__card__price_old');
}

/* v149: метка группы на карточке каталога = метка выбранного размера */
function updateCardMark(card, mark) {
  if (!card || !mark) return;
  var el = card.querySelector('.t-store__card__mark-text');
  if (!el) el = card.querySelector('.t-store__card__mark');
  if (!el) return;
  var cur = el.textContent.replace(/\s+/g, ' ').trim();
  if (cur === mark) return;
  /* v150: исходную метку товара держим в атрибуте — по ней модуль групп
     строит карту «товар -> группа» (иначе uid карточки уедет в ПРЕДЗАКАЗ). */
  try {
    if (!card.getAttribute('data-stilfy-mark-orig')) card.setAttribute('data-stilfy-mark-orig', cur);
  } catch (eOrig) {}
  el.textContent = mark;
}

/* v150: метка группы в карточке товара (tproduct / попап) = метка выбранного размера */
function updatePopupMark(box, mark) {
  if (!box || !mark) return;
  var dup = box.querySelector('.stilfy-card-mark-dup');
  if (dup && dup.textContent.replace(/\s+/g, ' ').trim() !== mark) dup.textContent = mark;
  var nat = box.querySelector('.t-store__prod-popup__mark-text, .t-store__product-popup__mark-text');
  if (nat) {
    var cur = nat.textContent.replace(/\s+/g, ' ').trim();
    if (cur !== mark) {
      try {
        if (!box.getAttribute('data-stilfy-mark-orig')) box.setAttribute('data-stilfy-mark-orig', cur);
      } catch (eOrig2) {}
      nat.textContent = mark;
    }
  }
}

function processCatalogGrids() {
var storeContainers = Array.from(document.querySelectorAll('.t-store'));
if (!storeContainers.length) return;
detectStoreMeta();
fetchAllProductGalleries();
var cacheMap = new Map();
loadCache().forEach(function (c) {
var skuKey = c.sku.toLowerCase();
cacheMap.set(skuKey, c);
if (c.uid) itemsByUid.set(String(c.uid), c);
if (Array.isArray(c.imgs) && c.imgs.length && !galleryBySku.has(skuKey)) {
galleryBySku.set(skuKey, uniqueUrls(c.imgs));
}
if (c.storepartuid && !storeMeta.storepartuid) storeMeta.storepartuid = c.storepartuid;
if (c.recid && !storeMeta.recid) storeMeta.recid = c.recid;
});
storeContainers.forEach(function (storeContainer) {
var cards = Array.from(storeContainer.querySelectorAll('.t-store__card'));
if (!cards.length) return;
var rawGroups = new Map();
cards.forEach(function (card) {
ensureTildaSkuStub(card);
var item = extractItemData(card);
if (item) markVisibleItem(item);
if (!item) {
var rawInv = card.getAttribute('data-product-inv');
if (rawInv !== null && rawInv !== '' && !isNaN(Number(rawInv))) {
var q = parseInt(rawInv, 10);
renderOrUpdateStockBar(card, q, DEFAULT_MAX_STOCK);
}
return;
}
if (!rawGroups.has(item.base)) rawGroups.set(item.base, []);
rawGroups.get(item.base).push(item);
});
rawGroups.forEach(function (rawItems) {
rawItems = applyPreOverrides(rawItems);
var uniqueItems = deduplicateBySize(rawItems);
uniqueItems.sort(function (a, b) {
var ia = SIZE_ORDER.indexOf(a.size);
var ib = SIZE_ORDER.indexOf(b.size);
return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
});
var groupMax = getGroupMaxStock(uniqueItems);
uniqueItems.forEach(function (u) {
var skuKey = u.sku.toLowerCase();
var bestGal = uniqueUrls(galleryBySku.get(skuKey) || u.imgs);
u.imgs = bestGal;
u.img = (bestGal && bestGal.at(0)) || u.img;
itemsBySku.set(skuKey, u);
if (u.uid) itemsByUid.set(String(u.uid), u);
cacheMap.set(skuKey, {
sku: u.sku,
base: u.base,
size: u.size,
pre: !!u.pre,
mark: u.mark || '',
uid: u.uid,
lid: u.lid,
storepartuid: u.storepartuid || storeMeta.storepartuid,
recid: u.recid || storeMeta.recid,
priceText: u.priceText,
priceNum: u.priceNum,
priceOldText: u.priceOldText || '',
title: u.title,
img: u.img,
imgs: u.imgs,
url: u.url,
inStock: u.inStock,
qty: u.qty
});
});
var mainCard = uniqueItems.at(0).card;
rawItems.forEach(function (it) {
if (it.card !== mainCard) it.card.classList.add('stilfy-card-hidden');
else it.card.classList.remove('stilfy-card-hidden');
});
if (!uniqueItems.length) return;
if (mainCard.dataset.stilfyReady === '1') return;
mainCard.dataset.stilfyReady = '1';
var firstInStockIdx = uniqueItems.findIndex(function (i) { return isItemInStock(i); });
var activeIdx = firstInStockIdx !== -1 ? firstInStockIdx : 0;
var wrap = document.createElement('div');
wrap.className = 'stilfy-sizes-wrap';

function applyGridState(selected, activeBtn) {
wrap.querySelectorAll('.stilfy-size-btn').forEach(function (b) { b.classList.remove('active'); });
if (activeBtn) activeBtn.classList.add('active');
mainCard.setAttribute('data-stilfy-chosen-sku', selected.sku);
renderOrUpdateStockBar(mainCard, selected.qty, groupMax);
/* v149: метка на карточке — по выбранному размеру (OZON / STILFY / ПРЕДЗАКАЗ) */
updateCardMark(mainCard, selected.mark);
/* v152: цена и зачёркнутая цена карточки — по выбранному размеру (как в tproduct) */
applyGridPrice(mainCard, selected);
}
uniqueItems.forEach(function (it, idx) {
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'stilfy-size-btn' + (idx === activeIdx ? ' active' : '') + (!isItemInStock(it) ? ' out-of-stock' : '');
btn.textContent = it.size;
btn.addEventListener('click', function (e) {
e.preventDefault();
e.stopPropagation();
applyGridState(it, btn);
});
wrap.appendChild(btn);
if (idx === activeIdx) applyGridState(it, btn);
});
var priceWrap = mainCard.querySelector('.t-store__card__price-wrapper');
if (priceWrap && priceWrap.parentNode) priceWrap.parentNode.insertBefore(wrap, priceWrap.nextSibling);
});
});
if (cacheMap.size) saveCache(Array.from(cacheMap.values()));
}
var nosoldCards = typeof WeakSet === 'function' ? new WeakSet() : null;
var nosoldDone = {};
function hideOutOfStockLabel() {
  try {
    var phrase = /Нет\s+в\s+наличии/i;
    var cards = document.querySelectorAll('.t-store__card');
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c];
      if (nosoldCards) {
        if (nosoldCards.has(card)) continue;
        nosoldCards.add(card);
      } else {
        var key = card.getAttribute('data-product-sku') || String(c);
        if (nosoldDone[key]) continue;
        nosoldDone[key] = true;
      }
      var nodes = card.getElementsByTagName('*');
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (el.childElementCount !== 0) continue;
        var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!phrase.test(t) || t.length > 40) continue;
        el.style.setProperty('display', 'none', 'important');
      }
    }
  } catch (e) {}
}
function cleanAllPopups() {
try { beginCloseCycle(); } catch (eEpoch) {}
try {
var act = document.activeElement;
if (act && act !== document.body && act.closest && act.closest('.t-popup') && act.blur) act.blur();
} catch (eBlur) {}
document.querySelectorAll('.t-store__prod-popup, .t-store__product-popup').forEach(function (box) {
box.querySelectorAll('.stilfy-colors-section, .stilfy-sizes-wrap, .stilfy-stock-bar-wrap, .stilfy-cloned-slide, .stilfy-mob-gallery').forEach(function (el) { el.remove(); });
box.querySelectorAll('.stilfy-slide-hidden').forEach(function (el) { el.classList.remove('stilfy-slide-hidden'); });
box.removeAttribute('data-stilfy-popup-sku');
box.removeAttribute('data-stilfy-popup-color');
box.removeAttribute('data-stilfy-rendered-uid');
box.removeAttribute('data-stilfy-chosen-mark');
box.__stilfyImgSignature = '';
box.__stilfySkuUid = '';
});
}
function isBoxVisible(box) {
if (!box || !document.body.contains(box)) return false;
if (box.offsetParent === null) return false;
var st = window.getComputedStyle(box);
return st.display !== 'none' && st.visibility !== 'hidden';
}
function galleryReady(box) {
  if (window.innerWidth > 960) return true;
  if (!box.querySelector('.js-store-prod-slider, .t-slds')) return true;
  return !!box.querySelector('.stilfy-mob-gallery');
}
function applyPriceSpacing(priceEl, nextEl) {
  /* Отступы вокруг цены задаём прямо в стиле элемента: не зависим от порядка
     CSS-правил Tilda и наших — на всех товарах одинаково. */
  if (!priceEl) return;
  var anchor = priceEl;
  try {
    if (priceEl.closest) {
      anchor = priceEl.closest('.t-store__prod-popup__price-wrapper, .t-store__product-popup__price-wrapper, .js-store-price-wrapper') || priceEl;
    }
  } catch (eA) {}
  try {
    anchor.style.setProperty('margin-top', '20px', 'important');
    /* v82: снизу ноль. Отступ до нижней границы карточки даёт её padding
       (10px). Пока здесь стояло 20px, цена висела на 30px от края. */
    anchor.style.setProperty('margin-bottom', '0px', 'important');
  } catch (eB) {}
  if (nextEl) {
    /* v82: у первого блока карточки выбора сверху тоже ноль — 10px даёт
       padding-top самой карточки. Раньше тут было 20px и получалось 30px. */
    try { nextEl.style.setProperty('margin-top', '0px', 'important'); } catch (eC) {}
  }
}

function bindPopupAndPage() {
patchTildaCatalogFunctions();
detectStoreMeta();
var containers = document.querySelectorAll('.t-store__prod-popup, .t-store__product-popup, .t-store__product-snippet, .js-product');
if (!containers.length) return;
var cache = loadCache();
var pendingSku = '';
try { pendingSku = sessionStorage.getItem(PENDING_SKU_KEY) || ''; } catch (e) {}
containers.forEach(function (box) {
if (box.classList.contains('t-store__card')) return;
if (!isBoxVisible(box)) {
box.querySelectorAll('.stilfy-colors-section, .stilfy-sizes-wrap, .stilfy-stock-bar-wrap, .stilfy-cloned-slide, .stilfy-mob-gallery').forEach(function (el) { el.remove(); });
box.querySelectorAll('.stilfy-slide-hidden').forEach(function (el) { el.classList.remove('stilfy-slide-hidden'); });
box.removeAttribute('data-stilfy-popup-sku');
box.removeAttribute('data-stilfy-popup-color');
box.removeAttribute('data-stilfy-rendered-uid');
box.removeAttribute('data-stilfy-chosen-mark');
box.__stilfySkuUid = '';
return;
}
var skuEl = getSkuElement(box);
var popupProdUid = box.getAttribute('data-product-uid') || '';
var knownByUid = popupProdUid ? itemsByUid.get(String(popupProdUid)) : null;

/* ВАЖНО: приоритет у того, что пользователь выбрал в попапе.
   itemsByUid всегда отдаёт ИСХОДНЫЙ товар, открытый по uid. Если брать SKU
   оттуда, то любой перезапуск (MutationObserver, поллинг, tStoreRendered)
   откатывал цвет и размер к первоначально открытым. Учитываем выбранный SKU,
   а uid-привязку берём только когда в попап реально открыт другой товар. */
var selectedSku = box.getAttribute('data-stilfy-popup-sku') || '';
if (selectedSku && box.__stilfySkuUid !== popupProdUid) selectedSku = '';
var rawSku = selectedSku || (knownByUid ? knownByUid.sku : (skuEl ? skuEl.textContent.replace(/^Артикл:\s*/i, '').trim() : ''));
if (!rawSku) {
var rawInv = box.getAttribute('data-product-inv');
if (rawInv !== null && rawInv !== '' && !isNaN(Number(rawInv))) {
var q = parseInt(rawInv, 10);
renderOrUpdateStockBar(box, q, DEFAULT_MAX_STOCK);
}
return;
}
var parsed = parseSku(rawSku);
if (!parsed) return;
markVisibleItem({ sku: rawSku, base: parsed.base });
var renderKey = popupProdUid + '::' + parsed.base + '::' + window.location.pathname + '::' + visibleSignature();
var existingWrap = box.querySelector('.stilfy-sizes-wrap');
if (existingWrap && box.getAttribute('data-stilfy-rendered-uid') === renderKey && !pendingSku && galleryReady(box)) {
return;
}
var bindSnap = captureScroll(box);
box.querySelectorAll('.stilfy-colors-section, .stilfy-sizes-wrap, .stilfy-stock-bar-wrap, .stilfy-cloned-slide, .stilfy-mob-gallery').forEach(function (el) { el.remove(); });
box.querySelectorAll('.stilfy-slide-hidden').forEach(function (el) { el.classList.remove('stilfy-slide-hidden'); });
box.removeAttribute('data-stilfy-popup-color');
box.__stilfyImgSignature = '';
box.setAttribute('data-stilfy-rendered-uid', renderKey);
var colorGroup = colorGroupByBase.get(parsed.base) || null;
var group = getItemsForBase(parsed.base, cache);
if (!group.length) {
var selfItem = extractItemData(box);
if (selfItem) {
group.push(selfItem);
/* Регистрируем товар из самого попапа: иначе на странице товара, открытой
   по прямой ссылке (кэш каталога ещё пуст), нечего было бы рисовать —
   ни размеров, ни полоски остатка, ни состояния кнопки. */
try {
itemsBySku.set(String(selfItem.sku).toLowerCase(), selfItem);
if (selfItem.uid) itemsByUid.set(String(selfItem.uid), selfItem);
} catch (eReg) {}
}
}
if (group.length < 2 && !homeFetchStarted) {
fetchCatalogFromHome();
}
if (!group.length) return;
var priceWrap = box.querySelector('.t-store__prod-popup__price-wrapper, .t-store__product-popup__price-wrapper, .js-product-price, .js-store-prod-price-val');
if (!priceWrap || !priceWrap.parentNode) return;
var currentBase = parsed.base;
var currentSize = parsed.size;
var hasPendingMatch = false;
if (pendingSku) {
var pParsed = parseSku(pendingSku);
if (pParsed && pParsed.base === parsed.base) {
currentSize = pParsed.size;
hasPendingMatch = true;
}
try { sessionStorage.removeItem(PENDING_SKU_KEY); } catch (e) {}
}
var colorsSection = null;
var colorsWrap = null;
var firstInserted = null;
if (colorGroup && Array.isArray(colorGroup.variants) && colorGroup.variants.length >= 1) {
colorsSection = document.createElement('div');
colorsSection.className = 'stilfy-colors-section';
colorsWrap = document.createElement('div');
colorsWrap.className = 'stilfy-colors-wrap';
colorsSection.appendChild(colorsWrap);
var colorsLabel = document.createElement('div');
colorsLabel.className = 'stilfy-group-label';
colorsLabel.textContent = 'Цвет';
colorsSection.insertBefore(colorsLabel, colorsWrap);
}
var sizesWrap = document.createElement('div');
sizesWrap.className = 'stilfy-sizes-wrap';
sizesWrap.style.justifyContent = 'flex-start';
function selectItemInPopup(it, groupMax, updateDomText, updateImages) {
if (!it) return;
currentBase = it.base;
currentSize = it.size;
var meta = colorMetaByBase.get(it.base);
var colorName = meta ? meta.label : '';
  box.setAttribute('data-stilfy-popup-sku', it.sku);
try { box.__stilfySkuUid = box.getAttribute('data-product-uid') || ''; } catch (eSu) {}
  if (colorName) box.setAttribute('data-stilfy-popup-color', colorName);
  else box.removeAttribute('data-stilfy-popup-color');
  /* Держим renderKey актуальным. Иначе MutationObserver от нашего же клика
     решает, что открыт другой товар, и полностью пересобирает попап —
     именно это и давало «прыжок» экрана. */
  try {
    var uidNow = box.getAttribute('data-product-uid') || '';
    box.setAttribute('data-stilfy-rendered-uid', uidNow + '::' + String(it.base).toLowerCase() + '::' + window.location.pathname + '::' + visibleSignature());
  } catch (eRk) {}
if (updateDomText) {
if (skuEl) {
skuEl.textContent = skuEl.textContent.indexOf('Артикул') !== -1 ? 'Артикул: ' + it.sku : it.sku;
}
var priceEl = box.querySelector('.js-product-price, .js-store-prod-price-val');
var popupPriceText = tildaPriceText(it.priceText);
if (priceEl && popupPriceText) priceEl.textContent = popupPriceText;
/* v152: зачёркнутая цена — тоже по выбранному размеру */
applyOldPrice(box, it, '.t-store__prod-popup__price_old, .t-store__product-popup__price_old');
}
if (updateImages) {
var titleEl = box.querySelector('.js-product-name, .js-store-prod-name, .t-store__prod-popup__title, .t-store__product-popup__title');
if (titleEl && it.title) titleEl.textContent = it.title;
updatePopupImages(box, it);
if (!productsListCompleted) {
fetchAllProductGalleries(function () {
if (box.getAttribute('data-stilfy-popup-sku') === it.sku) {
updatePopupImages(box, it);
}
});
}
}
renderOrUpdateStockBar(box, it.qty, groupMax);
syncBuyButton(box, it);
/* v150: метка группы в tproduct / попапе — по выбранному размеру (в т.ч. -PRE) */
try { box.setAttribute('data-stilfy-chosen-mark', it.mark || ''); } catch (eCm) {}
updatePopupMark(box, it.mark);
}
function renderSizesForBase(targetBase, preferredSize, updateDomText, updateImages) {
sizesWrap.innerHTML = '';
var sizeLabel = document.createElement('div');
sizeLabel.className = 'stilfy-group-label';
sizeLabel.textContent = 'Размер';
sizesWrap.appendChild(sizeLabel);
var latestCache = loadCache();
var baseItems = getItemsForBase(targetBase, latestCache);
if (!baseItems.length) return;
baseItems.forEach(function (g) { itemsBySku.set(g.sku.toLowerCase(), g); });
var groupMax = getGroupMaxStock(baseItems);
var chosenItem = baseItems.find(function (x) { return x.size === preferredSize; });
if (!chosenItem) {
chosenItem = baseItems.find(function (x) { return isItemInStock(x); }) || baseItems.at(0);
}
baseItems.forEach(function (it) {
var btn = document.createElement('button');
btn.type = 'button';
var isCur = it.sku.toLowerCase() === chosenItem.sku.toLowerCase();
btn.className = 'stilfy-size-btn' + (isCur ? ' active' : '') + (!isItemInStock(it) ? ' out-of-stock' : '');
btn.textContent = it.size;
btn.addEventListener('click', function (e) {
e.preventDefault();
e.stopPropagation();
stabilizeScroll(box, function () {
sizesWrap.querySelectorAll('.stilfy-size-btn').forEach(function (b) { b.classList.remove('active'); });
btn.classList.add('active');
selectItemInPopup(it, groupMax, true, true);
});
});
sizesWrap.appendChild(btn);
});
selectItemInPopup(chosenItem, groupMax, updateDomText, updateImages);
}
if (colorsSection && colorsWrap && colorGroup) {
colorGroup.variants.forEach(function (variant) {
var vBase = String(variant.base).toLowerCase().trim();
var vItems = getItemsForBase(vBase, cache);
if (!vItems.length) return;
var cBtn = document.createElement('button');
cBtn.type = 'button';
var isCurColor = vBase === currentBase;
var vInStock = vItems.some(function (it) { return isItemInStock(it); });
cBtn.className = 'stilfy-color-btn' + (isCurColor ? ' active' : '') + (!vInStock ? ' out-of-stock' : '');
cBtn.textContent = variant.label;
cBtn.addEventListener('click', function (e) {
e.preventDefault();
e.stopPropagation();
stabilizeScroll(box, function () {
colorsWrap.querySelectorAll('.stilfy-color-btn').forEach(function (b) { b.classList.remove('active'); });
cBtn.classList.add('active');
renderSizesForBase(vBase, currentSize, true, true);
});
});
colorsWrap.appendChild(cBtn);
});
if (colorsWrap.children.length > 0) {
var ptC = choiceInsertPoint(priceWrap);
ptC.host.insertBefore(colorsSection, ptC.before);
ptC.host.insertBefore(sizesWrap, colorsSection.nextSibling);
firstInserted = colorsSection;
} else {
sizesWrap.classList.add('stilfy-after-price');
var ptS = choiceInsertPoint(priceWrap);
ptS.host.insertBefore(sizesWrap, ptS.before);
firstInserted = sizesWrap;
}
} else {
sizesWrap.classList.add('stilfy-after-price');
var ptS = choiceInsertPoint(priceWrap);
ptS.host.insertBefore(sizesWrap, ptS.before);
firstInserted = sizesWrap;
}
applyPriceSpacing(priceWrap, firstInserted);
fetchAllProductGalleries(function () {
var curSku = box.getAttribute('data-stilfy-popup-sku');
var curObj = curSku ? itemsBySku.get(curSku.toLowerCase()) : null;
if (curObj) updatePopupImages(box, curObj);
});
renderSizesForBase(currentBase, currentSize, hasPendingMatch, true);
try { restoreScrollLater(bindSnap); } catch (eRs) {}
});
}
['pointerdown', 'touchstart'].forEach(function (evtName) {
document.addEventListener(evtName, function (e) {
var t = e.target;
if (!t || !t.closest) return;
/* v84: выбор размера, цвета или взгляд на полосу остатка в карточке каталога товар не открывает.
   Раньше такой тап на миг включал html.stilfy-is-product-page (до ближайшего syncProductPageClass),
   на этот миг пропадала иконка личного кабинета и корзина прыгала влево. */
if (t.closest('.t-store__card') && t.closest('.stilfy-sizes-wrap, .stilfy-colors-wrap, .stilfy-stock-bar-wrap')) return;
if (t.closest('.t-store__card, a[href*="/tproduct/"], .t-store__prod-popup, .t-store__product-popup')) {
document.documentElement.classList.add('stilfy-is-product-page');
/* Тап по карточке — самый надёжный момент, чтобы запомнить позицию каталога:
   дальше попап зафиксируется на весь экран и pageYOffset станет 0. */
try { noteScrollPosition(true); } catch (eNote) {}
}
}, true);
});
document.addEventListener('click', function (e) {
if (e.target.closest('.t-popup__close, .t-store__prod-popup__close, .t-store__product-popup__close, .t-store__prod-popup__back, .t-store__product-popup__back')) {
cleanAllPopups();
}
}, true);
document.addEventListener('click', function (e) {
var card = e.target.closest('.t-store__card[data-stilfy-chosen-sku]');
if (!card) return;
if (e.target.closest('.stilfy-sizes-wrap')) return;
var chosenSku = card.getAttribute('data-stilfy-chosen-sku');
if (chosenSku) {
try { sessionStorage.setItem(PENDING_SKU_KEY, chosenSku); } catch (err) {}
}
}, true);
/* =====================================================================
   v83: «ДОБАВЛЕНО» НА КНОПКЕ «В КОРЗИНУ» В TPRODUCT
   Клик по кнопке покупки в карточке товара -> на 1000 мс в кнопке пишется
   «Добавлено» (класс stilfy-added): текст зелёный, фон прозрачный, обводка
   кнопки чёрная 2px — тот же вид, что у наведения, но с зелёным текстом.
   Через секунду класс снимается, надпись возвращается.
   v106: цвет, фон и кольцо задаёт только CSS (блок «v106: ЕДИНЫЕ ПРАВИЛА ПОДСВЕТКИ
   КНОПОК МАГАЗИНА»): инлайновые стили отсюда убраны, иначе они перебивали :active.
   ===================================================================== */
var ADDED_LABEL = 'Добавлено';
var ADDED_MS = 1000;

function flashAdded(btn) {
  if (!btn) return;
  var label = buyLabelNode(btn);
  if (!label) return;
  if (!btn.__stfAddedBase) btn.__stfAddedBase = label.textContent;
  if (btn.__stfAddedTimer) clearTimeout(btn.__stfAddedTimer);
  label.textContent = ADDED_LABEL;
  btn.classList.add('stilfy-added');
  /* v102: сразу перекрашиваем в зелёный вид «Добавлено». Раньше до ближайшего пересчёта
     (до 200–250 мс) кнопка оставалась с чёрным фоном базового состояния и дёргалась. */
  try { paintBuyButtons(); } catch (ePA0) {}
  btn.__stfAddedTimer = setTimeout(function () {
    btn.__stfAddedTimer = null;
    btn.classList.remove('stilfy-added');
    var lbl = buyLabelNode(btn);
    if (lbl && lbl.textContent.trim() === ADDED_LABEL) lbl.textContent = btn.__stfAddedBase || '';
    btn.__stfAddedBase = null;
    try { paintBuyButtons(); } catch (ePA) {}
  }, ADDED_MS);
}

document.addEventListener('click', function (e) {
var buyBtn = e.target.closest('a[href="#order"], .t-store__prod-popup__btn, .t-store__product-popup__btn');
if (!buyBtn) return;
var popupHost = buyBtn.closest('[data-stilfy-popup-sku]');
if (!popupHost) return;
var chosenSku = popupHost.getAttribute('data-stilfy-popup-sku');
var chosenColor = popupHost.getAttribute('data-stilfy-popup-color') || '';
var chosenItem = chosenSku ? itemsBySku.get(chosenSku.toLowerCase()) : null;
if (!chosenItem || !isItemInStock(chosenItem)) return;
if (typeof window.tcart__addProduct === 'function') {
e.preventDefault();
e.stopImmediatePropagation();
var skuKey = chosenItem.sku.toLowerCase();
var bestImg = (galleryBySku.get(skuKey) && galleryBySku.get(skuKey).at(0)) || chosenItem.img;
var productPayload = {
name: chosenItem.title,
price: chosenItem.priceNum,
sku: chosenItem.sku,
uid: chosenItem.uid,
lid: chosenItem.lid,
img: bestImg,
url: chosenItem.url || window.location.href,
quantity: 1
};
var optionsArr = [];
if (chosenColor) optionsArr.push({ option: 'Цвет', variant: chosenColor });
if (optionsArr.length) productPayload.options = optionsArr;
window.tcart__addProduct(productPayload);
flashAdded(buyBtn);
} else {
/* tcart__addProduct ещё не загружен — товар добавит сама Tilda, но «Добавлено» показываем */
flashAdded(buyBtn);
}
}, true);
function popupTrulyOpen(pop) {
if (!pop || !pop.classList.contains('t-popup_show')) return false;
return pop.style.display !== 'none';
}
function syncProductPageClass() {
var isProdUrl = window.location.pathname.indexOf('/tproduct/') !== -1;
var fsShown = false;
document.querySelectorAll('.t-popup').forEach(function (pop) {
var hasProd = !!pop.querySelector('.t-store__prod-popup, .t-store__product-popup');
/* Признак «открыт» берём только у Тильды (класс t-popup_show).
   getComputedStyle/высота не годятся: наши же правила display:block !important
   делали попап «вечно открытым» и он не закрывался при возврате назад. */
var shown = hasProd && popupTrulyOpen(pop);
if (shown) {
if (!pop.classList.contains('stilfy-fs-popup')) { pop.scrollTop = 0; pop.scrollTo && pop.scrollTo(0, 0); }
pop.classList.add('stilfy-fs-popup'); fsShown = true;
} else if (pop.classList.contains('stilfy-fs-popup')) {
pop.classList.remove('stilfy-fs-popup');
}
});
var activePopup = fsShown || Array.from(document.querySelectorAll('.t-store__product-snippet')).some(isBoxVisible);
if (isProdUrl || activePopup) {
document.documentElement.classList.add('stilfy-is-product-page');
} else {
document.documentElement.classList.remove('stilfy-is-product-page');
}
document.documentElement.classList.toggle('stilfy-fs-open', fsShown);
try {
  if (lastFsShownState && !fsShown) { beginCloseCycle(); }
  lastFsShownState = fsShown;
} catch (eState) {}
}
  /* =====================================================================
     ОБЁРТКА БЛОКОВ ПОКУПКИ В ОДНУ ПЛАШКУ

     Правая колонка товара (.t-store__prod-popup__info) — плоский список:
     название, бренд, артикул, цена, цвета, размеры, остаток, кнопка, описание.
     Тень нужна на группе «название → кнопка», а описание — отдельным блоком,
     поэтому одной CSS-тенью на колонку не обойтись: она накрыла бы и описание.

     Собираем .stilfy-prod-buy-card и переносим в неё всех детей колонки,
     кроме описания. Описанию вешаем класс stilfy-prod-desc-card.

     Функция идемпотентна: Tilda перерисовывает колонку при смене размера или
     цвета, поэтому вызывается на каждом проходе runAll. Если плашка уже есть,
     она только добирает новые блоки (например, появившийся блок цветов).
     ===================================================================== */
  /* Куда вставлять блоки цветов и размеров.
     Раньше их вставляли сразу после цены — то есть в тот же блок, где цена.
     После разделения на две карточки это давало бы размеры в первой карточке
     рядом с ценой. Возвращаем вторую карточку и место в ней — самый верх.
     Если второй карточки ещё нет (рендер успел раньше склейки), остаёмся
     на старом поведении: сразу после цены. */
  function choiceInsertPoint(priceWrap) {
    var host = priceWrap.closest ? priceWrap.closest('.t-store__prod-popup__info, .t-store__product-popup__info') : null;
    if (host) {
      for (var i = 0; i < host.children.length; i++) {
        var c = host.children[i];
        if (c.classList && c.classList.contains('stilfy-prod-choice-card')) {
          return { host: c, before: c.firstChild };
        }
      }
    }
    return { host: priceWrap.parentNode, before: priceWrap.nextSibling };
  }

  function wrapProductCards() {
    var roots = document.querySelectorAll('.t-store__prod-popup__info, .t-store__product-popup__info');
    for (var i = 0; i < roots.length; i++) {
      var root = roots[i];
      if (root.closest('.t-store__card')) continue;   /* карточка каталога — не трогаем */

      var desc = root.querySelector('.js-store-prod-text, .js-store-prod-all-text');

      var card = null, choice = null;
      for (var c = 0; c < root.children.length; c++) {
        var rc = root.children[c];
        if (!rc.classList) continue;
        if (rc.classList.contains('stilfy-prod-buy-card')) card = rc;
        else if (rc.classList.contains('stilfy-prod-choice-card')) choice = rc;
      }

      /* Дети колонки без самих карточек и без описания — это то, что нужно
         распределить между двумя карточками. */
      var kids = [];
      for (var j = 0; j < root.children.length; j++) {
        var ch = root.children[j];
        if (ch === card || ch === choice) continue;
        if (desc && (ch === desc || ch.contains(desc))) continue;
        kids.push(ch);
      }

      if (!kids.length) continue;

      /* Первая карточка — название и цена, вторая — всё остальное. */
      if (!card) {
        card = document.createElement('div');
        card.className = 'stilfy-prod-buy-card';
        root.insertBefore(card, kids[0]);
      }
      if (!choice) {
        choice = document.createElement('div');
        choice.className = 'stilfy-prod-choice-card';
        root.insertBefore(choice, card.nextSibling);
      }

      /* Сначала всё в первую карточку — дальше лишнее уйдёт само. */
      for (var k = 0; k < kids.length; k++) card.appendChild(kids[k]);

      /* Раскладываем по назначению: в первой карточке остаются только
         название (с артикулом и брендом) и цена. Цвета, размеры, остаток и кнопка
         уходят во вторую.
         '' +
         Перебираем детей обеих карточек, а не только колонки. Причина: наш же
         рендер размеров вставляет блок «после цены» — то есть уже внутрь первой
         карточки, и проверка «что стоит после цены» его там и оставляла.
         Здесь блок возвращается на место на любом следующем проходе. */
      var first = [], items = [], idx = 0, pool = [];
      for (var q1 = 0; q1 < card.children.length; q1++) pool.push(card.children[q1]);
      for (var q2 = 0; q2 < choice.children.length; q2++) pool.push(choice.children[q2]);

      for (var a = 0; a < pool.length; a++) {
        var el2 = pool[a];
        var cl2 = (el2.className || '').toString();

        var stays = cl2.indexOf('prod-popup__title-wrapper') >= 0 ||
                    cl2.indexOf('price-wrapper') >= 0 ||
                    cl2.indexOf('artnumber') >= 0 ||
                    cl2.indexOf('brand') >= 0;
        if (stays) { first.push(el2); continue; }

        /* Приоритет задаёт порядок сверху вниз: цвет, размер, остаток, кнопка.
           Неизвестные блоки (служебные обёртки) вставаят между размерами и
           остатком — там, где они и были в разметке Tilda. */
        var pr = 2.5;
        if (cl2.indexOf('stilfy-colors') >= 0) pr = 1;
        else if (cl2.indexOf('stilfy-sizes-wrap') >= 0) pr = 2;
        else if (cl2.indexOf('stilfy-stock-bar-wrap') >= 0) pr = 3;
        else if (cl2.indexOf('btn-wrapper') >= 0) pr = 4;

        items.push({ el: el2, pr: pr, i: idx++ });
      }

      items.sort(function (x, y) { return x.pr - y.pr || x.i - y.i; });

      for (var f = 0; f < first.length; f++) card.appendChild(first[f]);
      for (var v = 0; v < items.length; v++) choice.appendChild(items[v].el);

      /* Пустая вторая карточка не должна оставлять за собой плашку с тенью.
         Считаем именно видимые: служебные дивы с display: none тоже дети. */
      var visible = 0;
      for (var w = 0; w < choice.children.length; w++) {
        if (choice.children[w].getBoundingClientRect().height > 0) visible++;
      }
      choice.style.display = visible ? '' : 'none';

      if (desc) desc.classList.add('stilfy-prod-desc-card');
    }
  }

  /* =====================================================================
     ПОКРАСКА КНОПКИ «В КОРЗИНУ» ИНЛАЙНОМ

     CSS с !important побеждает обычный инлайн, но проигрывает инлайну с
     !important. Если Tilda перекрашивает кнопку через
     style.setProperty(..., 'important'), стили из <style> не спасают.
     Инлайн с !important побеждает всё — им и закрываемся.

     Вызывается на каждом проходе runAll, то есть после любой перерисовки.
     ===================================================================== */
  /* =====================================================================
     КЛАСС НА РОДИТЕЛЕ КОЛОНОК ТОВАРА

     Слайдер с фото и колонка с товаром — два float-соседа внутри безымянного
     DIV. Чтобы перевести их во flex и задать ширины, нужна зацепка, а
     опираться на :has() рискованно: в части браузеров его нет.
     Помечаем родителя классом — CSS дальше работает по нему.
     ===================================================================== */
  function markProductColumns() {
    var sliders = document.querySelectorAll(
      '.t-store__prod-popup__slider, .t-store__product-popup__slider'
    );
    for (var i = 0; i < sliders.length; i++) {
      var box = sliders[i].parentElement;
      if (!box || box.classList.contains('stilfy-prod-cols')) continue;
      box.classList.add('stilfy-prod-cols');
    }
  }

  /* v106: кнопка «В корзину» в tproduct. Фон, текст и кольцо на :hover и :active задаёт
     только CSS (блок «v106: ЕДИНЫЕ ПРАВИЛА ПОДСВЕТКИ КНОПОК МАГАЗИНА»). Инлайновые
     background-color/color с !important отсюда убраны: они перебивали CSS и подсветка
     не снималась. Осталось только снятие прозрачности, которую Tilda ставит скриптом
     после отрисовки товара. */
  function paintBuyButtons() {
    var btns = document.querySelectorAll(
      'a.t-store__prod-popup__btn, a.t-store__product-popup__btn,' +
      ' .t-store__prod-popup__btn-wrapper a[href="#order"],' +
      ' .t-store__product-popup__btn-wrapper a[href="#order"]'
    );
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      if (btn.closest && btn.closest('.t-store__card')) continue;   /* карточка каталога — не трогаем */

      btn.style.setProperty('visibility', 'visible', 'important');
      btn.style.setProperty('opacity', '1', 'important');

      /* Tilda гасит обёртку кнопки в opacity: 0 и снимает это отдельным
         вызовом. При гонке с переносом обёртки в блок покупки вызов уходит
         на старый узел, а новый остаётся прозрачным — кнопка невидима, но
         кликабельна. Снимаем прозрачность со всей цепочки до блока покупки. */
      var holder = btn.closest ? btn.closest(
        '.t-store__prod-popup__btn-wrapper, .t-store__product-popup__btn-wrapper,' +
        '.t-store__prod-popup__links-wrapper, .t-store__product-popup__links-wrapper'
      ) : null;
      if (holder) {
        holder.style.setProperty('opacity', '1', 'important');
        holder.style.setProperty('visibility', 'visible', 'important');
      }

      /* Tilda может спрятать кнопку инлайновым display:none — показываем
         обратно. Распроданному товару кнопка нужна тоже, просто серая. */
      if (window.getComputedStyle(btn).display === 'none') {
        btn.style.setProperty('display', 'flex', 'important');
      }
    }
  }

/* ---- v85: ГЛАВНАЯ — помечаем кнопку «Перейти в весь каталог» и надпись «НОВЫЙ ДРОП» ----------
   Классы нужны, чтобы не привязываться к id записей Tilda (их могут пересобрать в редакторе):
     a.stilfy-home-catbtn + .stilfy-home-catbtn-rec на записи  -> широкая кнопка по шапке;
     .stilfy-home-drop-rec на записи                           -> надпись по краю карточек.
   Ищем по тексту; кнопку — только со ссылкой на /catalog. Функция идемпотентна. */
function markHomeBlocks() {
  try {
    var btn = markHomeBlocks._btn;
    if (!btn || !document.body.contains(btn)) {
      markHomeBlocks._btn = null;
      var links = document.querySelectorAll('a.t-btn');
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        /* внутри ссылки Tilda кладёт <style> — берём текст из подписи кнопки */
        var cap = a.querySelector('.t-btnflex__text') || a;
        var txt = (cap.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
        if (txt !== 'перейти в весь каталог') continue;
        var href = a.getAttribute('href') || '';
        if (!/\/catalog\/?(\?|#|$)/.test(href)) continue;
        a.classList.add('stilfy-home-catbtn');
        var rec = a.closest ? a.closest('.t-rec') : null;
        if (rec) rec.classList.add('stilfy-home-catbtn-rec');
        markHomeBlocks._btn = a;
        break;
      }
    }
    var drop = markHomeBlocks._drop;
    if (!drop || !document.body.contains(drop)) {
      markHomeBlocks._drop = null;
      var texts = document.querySelectorAll('.t-text');
      for (var j = 0; j < texts.length; j++) {
        var t = texts[j];
        if ((t.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase() !== 'НОВЫЙ ДРОП') continue;
        var rec2 = t.closest ? t.closest('.t-rec') : null;
        if (!rec2) continue;
        rec2.classList.add('stilfy-home-drop-rec');
        markHomeBlocks._drop = t;
        break;
      }
    }
  } catch (eHome) {}
}

/* ---- v87: ГЛАВНАЯ — ГАЛЕРЕЯ В РАМКЕ ПО ШИРИНЕ ШАПКИ ---------------------------------------------
   На главной находим первый top-level .t-rec с Tilda-слайдером (.t-slds, блок t675)
   и вешаем stilfy-home-hero на .t-slds + stilfy-home-hero-rec на запись. CSS сужает
   слайдер до ширины шапки (calc(100% - 40px), отступы 20px), скругляет и добавляет
   тень карточек. ВАЖНО: Tilda считает ширину слайдов в пикселях при инициализации,
   поэтому после сужения шлём один window.resize — слайдер пересчитывает ширину
   слайдов и translateX под новый контейнер (иначе фото остались бы 1440px внутри
   рамки 1400px). Функция идемпотентна, resize — один раз на элемент. */
function markHomeHero() {
  try {
    var path = window.location.pathname || '';
    var isHome = (path === '/' || path === '/index.html' || path === '');
    var cur = document.querySelector('.stilfy-home-hero');
    if (!isHome) {
      if (cur) cur.classList.remove('stilfy-home-hero');
      return;
    }
    if (cur && document.body.contains(cur)) return;

    var recs = document.querySelectorAll('#allrecords > .t-rec');
    var slds = null, rec = null;
    for (var i = 0; i < recs.length; i++) {
      var r = recs[i];
      /* пропускаем записи, которые вообще не являются началом страницы */
      if (r.querySelector('.t-popup')) continue;
      var sl = r.querySelector('.t-slds');
      if (!sl) continue;
      if (sl.closest && sl.closest('.t-popup')) continue;
      slds = sl;
      rec = r;
      break;
    }
    if (!slds) return;

    slds.classList.add('stilfy-home-hero');
    if (rec) rec.classList.add('stilfy-home-hero-rec');
    if (markHomeHero._resized !== slds) {
      markHomeHero._resized = slds;
      try { window.dispatchEvent(new Event('resize')); } catch (eResize) {}
    }
  } catch (eHero) {}
}

/* ---- v86: СТРАНИЦА ТОВАРА (tproduct) — кнопка «Назад» со стрелкой --------------------------------
   На странице товара (URL .../tproduct/...) вставляем над товаром такую же кнопку, как
   «Перейти в весь каталог» на главной, но с надписью «Назад» и стрелкой влево перед текстом.
   Куда: первым элементом блока товара .t-store__prod-snippet__container, прямо перед
   .js-store-product — тогда она стоит над галереей и описанием на всю ширину.
   Клик: если пришли с этого же сайта (referrer свой) — history.back(), иначе — /catalog.
   Функция идемпотентна: если кнопка уже есть, ничего не делает; если Tilda перерисовала
   блок товара и кнопка пропала — вернёт её (runAll вызывается на каждое изменение DOM). */
/* v114: кнопка «Назад» на странице товара (tproduct) убрана по просьбе заказчика.
   Функция оставлена заглушкой: если разметка с кнопкой осталась от старого кеша — вычищаем её. */
function markTproductBack() {
  try {
    var bars = document.querySelectorAll('.stilfy-backbar');
    for (var i = 0; i < bars.length; i++) {
      if (bars[i].parentNode) bars[i].parentNode.removeChild(bars[i]);
    }
  } catch (eBack) {}
}

function runAll() {
  patchTildaCatalogFunctions();
  syncProductPageClass();
  try { markHomeBlocks(); } catch (eHomeRun) {}
  try { markHomeHero(); } catch (eHeroRun) {}
  try { markTproductBack(); } catch (eBackRun) {}
if (isRunning) return;
isRunning = true;
if (observer) observer.disconnect();
try { hideOutOfStockLabel(); } catch (e) {}
try { wrapProductCards(); } catch (eW) {}
try { markProductColumns(); } catch (eC) {}
try { paintBuyButtons(); } catch (eB) {}
try {
processCatalogGrids();
bindPopupAndPage();
} finally {
isRunning = false;
startObserver();
}
}
function scheduleRun() {
if (timer) clearTimeout(timer);
timer = setTimeout(runAll, 200);
}
function fastSyncPopupClasses() {
try {
var pops = document.querySelectorAll('.t-popup');
for (var i = 0; i < pops.length; i++) {
var pop = pops[i];
if (!pop.querySelector('.t-store__prod-popup, .t-store__product-popup')) continue;
/* только реально открытый попап: иначе display:block !important покажет скрытую разметку */
var shown = pop.classList.contains('t-popup_show') && pop.style.display !== 'none';
if (!shown) continue;
if (!pop.classList.contains('stilfy-fs-popup')) {
document.documentElement.classList.add('stilfy-is-product-page');
pop.classList.add('stilfy-fs-popup');
pop.scrollTop = 0;
}
}
} catch (e) {}
}
function startObserver() {
var target = document.body || document.documentElement;
if (!target) return;
if (!observer) observer = new MutationObserver(function () {
fastSyncPopupClasses();
scheduleRun();
});
observer.observe(target, { childList: true, subtree: true });
}
function startSingleProductPolling() {
if (window.location.pathname.indexOf('/tproduct/') === -1) return;
var attempts = 0;
var pollInterval = setInterval(function () {
attempts++;
runAll();
var ready = document.querySelector('.t-store__product-snippet .stilfy-sizes-wrap, .t-store__prod-popup .stilfy-sizes-wrap, .t-store__product-popup .stilfy-sizes-wrap');
if (ready || attempts > 25) clearInterval(pollInterval);
}, 300);
}
document.addEventListener('tStoreRendered', scheduleRun, true);
/* Tilda сама сообщает о закрытии/открытии попапа — используем это, чтобы вернуть
   позицию каталога сразу, а не на следующем тике опроса классов. */
(function () {
  var b = document.body;
  if (!b) return;
  b.addEventListener('popupHidden', function () { try { beginCloseCycle(); } catch (eH) {} }, true);
  b.addEventListener('popupShowed', function () { try { bumpScrollEpoch(); } catch (eS) {} }, true);
})();
document.addEventListener('tStoreSingleProductsLoaded', scheduleRun, true);
window.addEventListener('popstate', function () {
try { bumpScrollEpoch(); armCloseGuard(); } catch (eEpochPop) {}
var stateHasProduct = !!(window.history.state && window.history.state.productData);
document.querySelectorAll('.t-popup.stilfy-fs-popup').forEach(function (pop) {
pop.classList.remove('stilfy-fs-popup');
});
document.documentElement.classList.remove('stilfy-fs-open');
cleanAllPopups();
syncProductPageClass();
if (stateHasProduct) return;
/* вернулись из попапа в каталог: глушим любые попытки открыть его снова */
suppressReopenUntil = Date.now() + 900;
setTimeout(function () {
if (/\/tproduct\//.test(window.location.pathname)) return;
document.querySelectorAll('.t-popup').forEach(function (pop) {
if (!pop.querySelector('.t-store__prod-popup, .t-store__product-popup')) return;
if (!pop.classList.contains('t-popup_show')) return;
pop.classList.remove('t-popup_show', 'stilfy-fs-popup');
pop.style.display = 'none';
});
document.body.classList.remove('t-body_popupshowed');
syncProductPageClass();
}, 380);
});
window.addEventListener('pageshow', function (e) {
try { bumpScrollEpoch(); } catch (eEpochPage) {}
if (!e.persisted) return;
if (/\/tproduct\//.test(window.location.pathname)) return;
document.querySelectorAll('.t-popup').forEach(function (pop) {
pop.classList.remove('stilfy-fs-popup', 't-popup_show');
if (pop.style.display === 'block') pop.style.display = 'none';
});
document.documentElement.classList.remove('stilfy-fs-open');
syncProductPageClass();
});
setInterval(syncProductPageClass, 120);
try { anchorY = readWinY(); } catch (eAnchor) {}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', function () {
runAll();
startSingleProductPolling();
});
} else {
runAll();
startSingleProductPolling();
}

/* ============================================================
   БЛОК: ГРУППЫ ТОВАРОВ В КОРЗИНЕ (интегрировано из stilfy-cart-groups.js)
   Запрет одновременного оформления товаров из разных групп:
   «СО СКЛАДА OZON» / «СО СКЛАДА STILFY» / «ПРЕДЗАКАЗ».
   ============================================================ */
  (function () {
    'use strict';
    if (window.__stilfyCartGroupsBooted) return;
    window.__stilfyCartGroupsBooted = true;

    var VERSION = 'cg-v77';

    /* ------------------------------------------------------------
       НАСТРОЙКИ
       ------------------------------------------------------------ */
    var CFG = {
      apiSize: 200,                 // товаров за один запрос
      apiMaxPages: 5,               // максимум страниц
      tickMs: 700,                  // страховочная перепроверка (мс)
      splitButtons: true,           // кнопки «оставить только одну группу»
      groupTags: true,              // v115: подписывать каждую позицию группы всегда (не только при ошибке)
      debug: false
    };

    /* Группы. test — по метке товара (mark) из админки Tilda.
       Порядок важен: метка проверяется сверху вниз, первое совпадение выигрывает. */
    var GROUPS = [
      { key: 'ozon',   label: 'СО СКЛАДА OZON',   short: 'OZON',      test: /OZON/i },
      { key: 'stilfy', label: 'СО СКЛАДА STILFY', short: 'STILFY',    test: /STILFY/i },
      { key: 'pre',    label: 'ПРЕДЗАКАЗ',        short: 'ПРЕДЗАКАЗ', test: /ПРЕД[\s\-_]*ЗАКАЗ/i }
    ];

    var MSG_HINT = 'Оставьте в корзине товары одной группы, оформите заказ, затем добавьте следующую группу и оформите ещё один.';

    /* Текст предупреждения собирается под фактический набор групп в корзине. */
    function buildMsgText(keys) {
      var list = (keys && keys.length ? keys : (state && state.keys) || []).filter(isKnownGroup);
      if (!list.length) {
        return 'Нельзя оформить заказ сразу для разных групп, пожалуйста оформите отдельные заказы';
      }
      var quoted = list.map(function (k) { return '«' + labelOf(k) + '»'; });
      if (quoted.length === 1) {
        return 'В корзине только товары группы ' + quoted[0] + ', заказ можно оформлять';
      }
      var tail = quoted.length === 2 ? 'два заказа'
        : quoted.length === 3 ? 'три заказа'
        : quoted.length + ' заказа';
      var body = quoted.slice(0, -1).join(', ') + ' и ' + quoted[quoted.length - 1];
      return 'Нельзя оформить заказ сразу для ' + body + ', пожалуйста оформите ' + tail;
    }

    var NOTE_ID = 'stilfy-cart-group-notice';
    var CSS_ID = 'stilfy-cart-groups-css';
    var LS_MAP = 'stilfy_group_map_v3';
    var LS_META = 'stilfy_group_meta_v2';

    var SUBMIT_SEL = '.t706 .t-submit, .t706 [type="submit"], .t706 .t706__form-bottom-btn,' +
      '.t706 .t706__sidebar-continue,' +
      '.t706 [href*="/checkout"], .t706 [data-cart-submit]';

    /* ------------------------------------------------------------
       ХРАНИЛИЩА «товар -> группа»
       ------------------------------------------------------------ */
    var mapUid = {};    // uid товара/варианта
    var mapSku = {};    // артикул в нижнем регистре
    var mapName = {};   // название в верхнем регистре
    var meta = { storepartuid: '', recid: '' };
    var apiState = { started: false, done: false, failed: false };

    function norm(s) {
      return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    }
    function normSku(s) {
      return norm(s).replace(/^артикул:\s*/i, '').toLowerCase();
    }
    function normName(s) {
      return norm(s).replace(/ё/g, 'е').replace(/Ё/g, 'Е').toUpperCase();
    }
    function dbg() {
      if (!CFG.debug) return;
      try { console.log.apply(console, ['[stilfy-groups]'].concat([].slice.call(arguments))); } catch (e) {}
    }

    /* ------------------------------------------------------------
       РАЗБОР МЕТКИ
       ------------------------------------------------------------ */
    function groupByMark(mark) {
      var s = norm(mark);
      if (!s) return null;
      for (var i = 0; i < GROUPS.length; i++) {
        if (GROUPS[i].test.test(s)) return GROUPS[i].key;
      }
      return null;
    }
    function groupInfo(key) {
      for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].key === key) return GROUPS[i];
      return null;
    }
    function labelOf(key) {
      var g = groupInfo(key);
      return g ? g.label : '';
    }
    function shortOf(key) {
      var g = groupInfo(key);
      return g ? (g.short || g.label) : '';
    }
    function isKnownGroup(key) {
      return !!groupInfo(key);
    }

    /* ------------------------------------------------------------
       КЭШ В localStorage
       ------------------------------------------------------------ */
    function loadMap() {
      try {
        var data = JSON.parse(localStorage.getItem(LS_MAP) || 'null');
        if (!data) return;
        mergeInto(mapUid, data.uid);
        mergeInto(mapSku, data.sku);
        mergeInto(mapName, data.name);
        dbg('кэш загружен', Object.keys(mapUid).length, 'uid');
      } catch (e) {}
    }
    function mergeInto(target, src) {
      if (!src || typeof src !== 'object') return;
      for (var k in src) if (Object.prototype.hasOwnProperty.call(src, k)) target[k] = src[k];
    }
    function saveMap() {
      try {
        localStorage.setItem(LS_MAP, JSON.stringify({
          ts: Date.now(), uid: mapUid, sku: mapSku, name: mapName
        }));
      } catch (e) {}
    }
    function remember(store, key, group) {
      if (!key) return 0;
      if (store[key] === group) return 0;
      store[key] = group;
      return 1;
    }

    /* ------------------------------------------------------------
       ПАРАМЕТРЫ МАГАЗИНА (storepartuid / recid)
       ------------------------------------------------------------ */
    var pageHtml = '';

    function detectMeta() {
      if (meta.storepartuid) return meta;
      try {
        var cached = JSON.parse(localStorage.getItem(LS_META) || 'null');
        if (cached && cached.storepartuid) {
          meta.storepartuid = String(cached.storepartuid);
          meta.recid = String(cached.recid || '');
        }
      } catch (e) {}

      if (!pageHtml) {
        try { pageHtml = document.documentElement.innerHTML || ''; } catch (e) { pageHtml = ''; }
      }

      var m = pageHtml.match(/storepart\s*:\s*['"]?(\d{6,})['"]?/);
      if (m) meta.storepartuid = m[1];

      var storeEl = document.querySelector('.t-store');
      if (storeEl) {
        var recEl = storeEl.closest('.r[id^="rec"]');
        if (recEl) meta.recid = recEl.id.replace('rec', '');
      }
      if (!meta.recid) {
        var m2 = pageHtml.match(/recid\s*:\s*['"]?(\d{6,})['"]?/);
        if (m2) meta.recid = m2[1];
      }

      try { localStorage.setItem(LS_META, JSON.stringify(meta)); } catch (e) {}
      return meta;
    }

    /* ------------------------------------------------------------
       ЗАГРУЗКА КАТАЛОГА (метки товаров) ЧЕРЕЗ API TILDA
       ------------------------------------------------------------ */
    function apiHosts() {
      var list = [];
      var ep = '';
      try { ep = String(window.t_store_endpoint || ''); } catch (e) {}
      ep = ep.replace(/^https?:\/\//i, '').replace(/^\/+|\/+$/g, '').replace(/^:+/, '');
      if (ep && ep.indexOf('.') > 0) list.push(ep);
      if (list.indexOf('store.tildaapi.com') === -1) list.push('store.tildaapi.com');
      if (list.indexOf('tildaapi.com') === -1) list.push('tildaapi.com');
      return list;
    }

    function loadFromApi() {
      if (apiState.started) return;
      var m = detectMeta();
      if (!m.storepartuid) {
        dbg('storepartuid неизвестен — работаем на кэше и на метках со страницы');
        return;
      }
      apiState.started = true;
      fetchSlices(apiHosts(), 0, 1, 0);
    }

    function fetchSlices(hosts, hostIdx, slice, got) {
      if (hostIdx >= hosts.length) {
        apiState.started = false;
        apiState.failed = true;
        dbg('API недоступно');
        return;
      }
      if (slice > CFG.apiMaxPages) { finishApi(); return; }

      var url = 'https://' + hosts[hostIdx] + '/api/getproductslist/' +
        '?storepartuid=' + encodeURIComponent(meta.storepartuid) +
        '&recid=' + encodeURIComponent(meta.recid || '') +
        '&getparts=false&getoptions=false' +
        '&slice=' + slice + '&size=' + CFG.apiSize;

      fetch(url, { credentials: 'omit' })
        .then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.json();
        })
        .then(function (data) {
          var batch = (data && Array.isArray(data.products)) ? data.products : [];
          if (!batch.length) { finishApi(); return; }
          absorb(batch);
          saveMap();
          var total = data && data.total ? parseInt(data.total, 10) : 0;
          var loaded = got + batch.length;
          var hasMore = batch.length >= CFG.apiSize && (!total || loaded < total) && (slice + 1) <= CFG.apiMaxPages;
          if (hasMore) fetchSlices(hosts, hostIdx, slice + 1, loaded);
          else finishApi();
        })
        .catch(function () {
          fetchSlices(hosts, hostIdx + 1, 1, 0);
        });

      function finishApi() {
        apiState.done = true;
        apiState.failed = false;
        dbg('API: товаров с меткой', Object.keys(mapUid).length);
        schedule(0);
      }
    }

    function absorb(products) {
      products.forEach(function (p) {
        if (!p) return;
        var g = groupByMark(p.mark);
        if (!g) return;
        if (p.uid) remember(mapUid, String(p.uid), g);
        if (p.sku) remember(mapSku, normSku(p.sku), g);
        if (p.title) remember(mapName, normName(p.title), g);
        if (Array.isArray(p.editions)) {
          p.editions.forEach(function (ed) {
            if (!ed) return;
            if (ed.uid) remember(mapUid, String(ed.uid), g);
            if (ed.sku) remember(mapSku, normSku(ed.sku), g);
          });
        }
      });
    }

    /* ------------------------------------------------------------
       МЕТКИ СО СТРАНИЦЫ (карточка / попап товара)
       Работает даже если API недоступно.
       ------------------------------------------------------------ */
    function harvestFrom(root) {
      if (!root || !root.querySelector) return;
      try {
        var markEl = root.querySelector(
          '.t-store__card__mark-text, .t-store__prod-popup__mark-text, .t-store__product-popup__mark-text,' +
          '.t-store__card__mark, .t-store__prod-popup__mark, .t-store__product-popup__mark'
        );
        if (!markEl) return;
        /* v150: метка на карточке могла быть подменена на метку выбранного
           размера (предзаказ) — для карты групп берём ИСХОДНУЮ метку товара. */
        var markSrc = markEl.textContent;
        try {
          var origMark = root.getAttribute && root.getAttribute('data-stilfy-mark-orig');
          if (origMark) markSrc = origMark;
        } catch (eOrigMark) {}
        var g = groupByMark(markSrc);
        if (!g) return;

        var changed = 0;

        var uid = '';
        var uidEl = root.querySelector('[data-product-uid]');
        if (uidEl) uid = uidEl.getAttribute('data-product-uid') || '';
        if (!uid) uid = root.getAttribute('data-product-uid') || '';
        if (uid) changed += remember(mapUid, String(uid), g);

        var skuEl = root.querySelector('.js-store-prod-sku');
        if (skuEl) changed += remember(mapSku, normSku(skuEl.textContent), g);

        var nameEl = root.querySelector(
          '.js-store-prod-name, .t-store__card__title, .t-store__prod-popup__title, .t-store__product-popup__title'
        );
        if (nameEl) changed += remember(mapName, normName(nameEl.textContent), g);

        if (changed) saveMap();
      } catch (e) {}
    }

    function harvestPage() {
      var nodes = document.querySelectorAll('.t-store__card, .t-store__prod-popup, .t-store__product-popup');
      Array.prototype.forEach.call(nodes, harvestFrom);
    }

    /* ------------------------------------------------------------
       КОРЗИНА: СЫРЫЕ ДАННЫЕ
       ------------------------------------------------------------ */
    function cartArray() {
      var t = window.tcart;
      if (t && Array.isArray(t.products)) return t.products;
      if (t && Array.isArray(t.prods)) return t.prods;
      try {
        var d = JSON.parse(localStorage.getItem('tcart') || 'null');
        if (d && Array.isArray(d.products)) return d.products;
        if (d && Array.isArray(d.prods)) return d.prods;
      } catch (e) {}
      return null;
    }

    function liveItems(list) {
      if (!list) return [];
      return list.filter(function (it) {
        if (!it || typeof it !== 'object') return false;
        if (it.deleted === 'yes' || it.deleted === true) return false;
        if (typeof it.quantity !== 'undefined' && Number(it.quantity) <= 0) return false;
        return true;
      });
    }

    /* ------------------------------------------------------------
       КОРЗИНА: ГРУППА ПОЗИЦИИ
       ------------------------------------------------------------ */
    function groupOfItem(it) {
      if (!it) return null;

      var uid = it.uid;
      if (uid !== undefined && uid !== null && uid !== '' && mapUid[String(uid)]) {
        return mapUid[String(uid)];
      }
      var alt = it.genuid || it.gen_uid || it.productuid || it.product_uid || it.partuid || it.eid;
      if (alt && mapUid[String(alt)]) return mapUid[String(alt)];

      var sku = normSku(it.sku || it.product_sku || '');
      if (sku && mapSku[sku]) return mapSku[sku];

      var name = normName(it.name || it.title || '');
      if (name) {
        if (mapName[name]) return mapName[name];
        var guess = guessByName(name);
        if (guess) return guess;
      }
      return null;
    }

    /* Название в корзине иногда обрастает хвостами — ищем единственное совпадение. */
    function guessByName(name) {
      if (name.length < 8) return null;
      var found = null;
      for (var key in mapName) {
        if (!Object.prototype.hasOwnProperty.call(mapName, key)) continue;
        if (key.length < 8) continue;
        if (name.indexOf(key) === 0 || key.indexOf(name) === 0) {
          if (!found) found = mapName[key];
          else if (found !== mapName[key]) return null;
        }
      }
      return found;
    }

    /* ------------------------------------------------------------
       ПРОВЕРКА СОСТОЯНИЯ
       ------------------------------------------------------------ */
    var state = { total: 0, keys: [], byGroup: {}, unknown: 0, conflict: false };

    function evaluate() {
      var items = liveItems(cartArray());
      var byGroup = {};
      var unknown = 0;

      items.forEach(function (it) {
        var g = groupOfItem(it);
        if (!g || !isKnownGroup(g)) { unknown++; return; }
        if (!byGroup[g]) byGroup[g] = [];
        byGroup[g].push(it);
      });

      var keys = [];
      for (var i = 0; i < GROUPS.length; i++) {
        if (byGroup[GROUPS[i].key]) keys.push(GROUPS[i].key);
      }

      state = {
        total: items.length,
        keys: keys,
        byGroup: byGroup,
        unknown: unknown,
        conflict: keys.length > 1
      };
      return state;
    }

    /* ------------------------------------------------------------
       DOM КОРЗИНЫ
       ------------------------------------------------------------ */
    function cartRoot() {
      return document.querySelector('.t706');
    }

    function productsContainer() {
      if (window.tcart_fullscreen) {
        if (document.body && document.body.classList.contains('t706__body_cartpageshowed')) {
          var cp = document.querySelector('.t706__cartpage-products');
          if (cp) return cp;
        }
        var sb = document.querySelector('.t706__sidebar-products');
        if (sb) return sb;
      }
      return document.querySelector('.t706__cartwin-products') ||
        document.querySelector('.t706__cartpage-products') ||
        document.querySelector('.t706__sidebar-products') ||
        null;
    }

    function noticeHost() {
      var cont = productsContainer();
      if (cont && cont.parentNode) return { parent: cont.parentNode, before: cont };
      var fallback = document.querySelector('.t706__cartwin-content, .t706__cartpage-content, .t706__sidebar-content');
      if (fallback) return { parent: fallback, before: fallback.firstChild };
      return null;
    }

    function buildNotice(st) {
      var box = document.createElement('div');
      box.id = NOTE_ID;
      box.className = 'stilfy-cart-group-notice';
      box.setAttribute('role', 'alert');

      var text = document.createElement('div');
      text.className = 'stilfy-cart-group-notice__text';
      text.textContent = buildMsgText(st && st.keys);
      box.appendChild(text);

      var hint = document.createElement('div');
      hint.className = 'stilfy-cart-group-notice__hint';
      hint.textContent = MSG_HINT;
      box.appendChild(hint);

      if (CFG.splitButtons) {
        var actions = document.createElement('div');
        actions.className = 'stilfy-cart-group-notice__actions';
        (st && st.keys && st.keys.length ? st.keys : GROUPS.map(function (g) { return g.key; }))
          .forEach(function (key) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'stilfy-cart-group-notice__btn';
            b.setAttribute('data-stilfy-keep', key);
            b.textContent = 'ОСТАВИТЬ «' + shortOf(key) + '»';
            actions.appendChild(b);
          });
        box.appendChild(actions);
      }

      box.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('[data-stilfy-keep]') : null;
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        splitKeeping(btn.getAttribute('data-stilfy-keep'));
      }, false);

      return box;
    }

    function syncNotice(show, st) {
      var existing = document.getElementById(NOTE_ID);
      if (!show) {
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        return;
      }
      var host = noticeHost();
      if (!host) return;
      if (!existing) {
        existing = buildNotice(st);
      } else if (CFG.splitButtons && !existing.querySelector('[data-stilfy-keep]') && st && st.keys.length > 1) {
        existing.parentNode && existing.parentNode.removeChild(existing);
        existing = buildNotice(st);
      }
      if (existing.parentNode !== host.parent) {
        host.parent.insertBefore(existing, host.before);
      }
    }

    function paintTags(st) {
      var root = cartRoot();
      if (!root) return;

      var rows = root.querySelectorAll('.t706__product[data-cart-product-i]');
      var show = CFG.groupTags || (st && st.conflict);
      var items = liveItems(cartArray());

      Array.prototype.forEach.call(rows, function (row) {
        var titleEl = row.querySelector('.t706__product-title');
        var tag = row.querySelector('.stilfy-cart-group-tag');

        if (!show || !titleEl) {
          if (tag && tag.parentNode) tag.parentNode.removeChild(tag);
          return;
        }

        var idx = parseInt(row.getAttribute('data-cart-product-i'), 10);
        var it = (idx >= 0 && idx < items.length) ? items[idx] : null;
        var g = groupOfItem(it);
        if (!g) {
          if (tag && tag.parentNode) tag.parentNode.removeChild(tag);
          return;
        }

        var label = labelOf(g);
        if (!tag) {
          tag = document.createElement('div');
          tag.className = 'stilfy-cart-group-tag';
          titleEl.appendChild(tag);
        }
        if (tag.textContent !== label) tag.textContent = label;
        row.setAttribute('data-stilfy-group', g);
      });
    }

    /* v117: миниатюра товара в корзине — уменьшенная копия с Tilda CDN.
       Tilda в корзине ставит фоном оригинал (1500x2000, ~390 КБ), а на экране он 70x93 —
       браузер сжимает его сам, отчего фото «зернит» и зря грузит трафик.
       v118: -/resizeb/ — это размытая заглушка Tilda (sharpness ~4), поэтому берём
       -/resize/210x/ — резкую копию 260x346 (~8 КБ), с запасом под retina и 3x-экраны. */
    var THUMB_W = 210;
    function optimizeThumbs() {
      var root = cartRoot();
      if (!root) return;
      var boxes = root.querySelectorAll('.t706__product-imgdiv');
      Array.prototype.forEach.call(boxes, function (box) {
        var style = box.getAttribute('style') || '';
        var m = style.match(/url\(\s*(['"]?)([^'")]+)\1\s*\)/);
        if (!m) return;
        var url = m[2];
        if (url.indexOf('/-/resize') >= 0 || url.indexOf('/-/format') >= 0) return;
        var opt = url.replace(/^(https?:\/\/[^\/]+\/[^\/]+\/)([^\/]+\.(?:jpe?g|png|webp))(\?.*)?$/i,
                              '$1-/resize/' + THUMB_W + 'x/$2$3');
        if (opt === url) return;
        box.style.backgroundImage = 'url("' + opt + '")';
      });
    }

    function render(pulse) {
      try { optimizeThumbs(); } catch (eCurThumb) {}
      var st = evaluate();

      if (st.conflict) {
        syncNotice(true, st);
        paintTags(st);
        var root = cartRoot();
        if (root) root.setAttribute('data-stilfy-conflict', '1');
        if (pulse) pulseNotice();
      } else {
        syncNotice(false);
        paintTags(st);
        var root2 = cartRoot();
        if (root2) root2.removeAttribute('data-stilfy-conflict');
      }
      return st;
    }

    function pulseNotice() {
      var n = document.getElementById(NOTE_ID);
      if (!n) return;
      n.classList.remove('stilfy-cart-group-notice_pulse');
      void n.offsetWidth;
      n.classList.add('stilfy-cart-group-notice_pulse');
      try { n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
    }

    /* ------------------------------------------------------------
       РАЗДЕЛЕНИЕ КОРЗИНЫ (одна группа остаётся)
       ------------------------------------------------------------ */
    function splitKeeping(keepKey) {
      if (!isKnownGroup(keepKey)) return false;
      var arr = cartArray();
      if (!arr) return false;

      var keep = [];
      var removed = 0;
      arr.forEach(function (it) {
        var g = groupOfItem(it);
        if (g && g !== keepKey) { removed++; return; }
        keep.push(it);
      });
      if (!removed) return false;

      var live = !!(window.tcart && (Array.isArray(window.tcart.products) || Array.isArray(window.tcart.prods)));

      if (live) {
        if (Array.isArray(window.tcart.products)) window.tcart.products = keep;
        else window.tcart.prods = keep;

        callTcart('tcart__updateTotalProductsinCartObj');
        callTcart('tcart__saveLocalObj');
        callTcart('tcart__reDrawProducts');
        callTcart('tcart__reDrawCartIcon');
        callTcart('tcart__reDrawTotal');
        callTcart('tcart__drawBottomTotalAmount');
        dbg('удалено позиций:', removed);
        schedule(30);
        return true;
      }

      /* Корзина ещё не поднялась — правим хранилище и перезагружаем страницу. */
      try {
        var d = JSON.parse(localStorage.getItem('tcart') || '{}') || {};
        if (Array.isArray(d.products)) d.products = keep;
        else d.prods = keep;
        localStorage.setItem('tcart', JSON.stringify(d));
      } catch (e) {}
      try { location.reload(); } catch (e) {}
      return true;
    }

    function callTcart(name) {
      try {
        if (typeof window[name] === 'function') window[name]();
      } catch (e) {}
    }

    /* ------------------------------------------------------------
       ПЕРЕРИСОВКА / ПЕРЕПРОВЕРКА
       ------------------------------------------------------------ */
    var timer = null;
    var mutating = 0;

    /* Независимая отложенная перепроверка: не сбрасывает уже запланированный рендер. */
    function lateCheck(ms) {
      setTimeout(function () { schedule(0); }, ms);
    }

    function schedule(ms) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        timer = null;
        runNow();
      }, typeof ms === 'number' ? ms : 60);
    }

    /* v116: выполнить проверку/отрисовку немедленно (без таймера). Нужно, чтобы подписи групп
       рисовались в том же кадре, что и строки товаров от Tilda, — иначе корзина при открытии
       сначала показывается без плашек, а через 40-80 мс «подпрыгивает», когда они появляются. */
    function runNow() {
      if (timer) { clearTimeout(timer); timer = null; }
      mutating++;
      try { render(false); } finally { setTimeout(function () { mutating = Math.max(0, mutating - 1); }, 0); }
    }

    /* Строки товаров только что вставлены Tilda? */
    function hasNewRows(muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (!m || m.type !== 'childList' || !m.addedNodes) continue;
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          if (!n || n.nodeType !== 1) continue;
          if ((n.classList && n.classList.contains('t706__product')) ||
              (n.querySelector && n.querySelector('.t706__product'))) return true;
        }
      }
      return false;
    }

    var observer = null;
    function watchCart() {
      if (observer || typeof MutationObserver === 'undefined') return;
      observer = new MutationObserver(function (muts) {
        if (mutating) return;
        if (hasNewRows(muts)) { runNow(); return; }   /* v116: без задержки */
        schedule(40);
      });
      var targets = ['.t706__cartwin-products', '.t706__cartpage-products', '.t706__sidebar-products'];
      targets.forEach(function (sel) {
        var el = document.querySelector(sel);
        if (el) {
          try { observer.observe(el, { childList: true, subtree: true, characterData: true }); } catch (e) {}
        }
      });
    }

    /* ------------------------------------------------------------
       СОБЫТИЯ
       ------------------------------------------------------------ */
    function bind() {
      /* 1. Клик: запоминаем группу товара, который добавляют, и блокируем оформление. */
      document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;

        var product = t.closest('.t-store__card, .t-store__prod-popup, .t-store__product-popup');
        if (product) harvestFrom(product);

        if (t.closest('#' + NOTE_ID)) return;

        if (t.closest(SUBMIT_SEL)) {
          if (evaluate().conflict) {
            e.preventDefault();
            e.stopImmediatePropagation();
            render(true);
            return;
          }
        }
        schedule(80);
      }, true);

      /* 2. Отправка формы — страховка от Enter и программных сабмитов. */
      document.addEventListener('submit', function (e) {
        var t = e.target;
        if (!t || !t.closest || !t.closest('.t706')) return;
        if (evaluate().conflict) {
          e.preventDefault();
          e.stopImmediatePropagation();
          render(true);
        }
      }, true);

      /* 3. Открытие корзины. */
      document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('.t706__carticon, .t706__carticon-wrapper, .t-menuwidgeticons__link_cart')) {
          /* Первая проверка — сразу после отрисовки корзины, вторая — не отменяя первую,
             на случай если Tilda рисует позиции позже. */
          schedule(120);
          lateCheck(600);
        }
      }, false);
    }

    /* ------------------------------------------------------------
       СТИЛИ
       ------------------------------------------------------------ */
    function injectCss() {
      if (document.getElementById(CSS_ID)) return;
      var css = [
        '.stilfy-cart-group-notice {',
        '  box-sizing: border-box;',
        '  margin: 0 0 14px;',
        '  padding: 14px 16px;',
        '  border-radius: 14px;',
        '  background: #111111;',
        '  color: #ffffff;',
        '  font-family: "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;',
        '  font-size: 12px;',
        '  line-height: 1.45;',
        '  text-align: left;',
        '}',
        '.stilfy-cart-group-notice__text { font-weight: 600; }',
        '.stilfy-cart-group-notice__hint { margin-top: 6px; font-size: 10.5px; line-height: 1.4; opacity: .66; }',
        '.stilfy-cart-group-notice__actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }',
        '.stilfy-cart-group-notice__btn {',
        '  -webkit-appearance: none; appearance: none;',
        '  box-sizing: border-box;',
        '  margin: 0; padding: 8px 12px;',
        '  border: 1px solid rgba(255,255,255,.36);',
        '  border-radius: 999px;',
        '  background: transparent;',
        '  color: #ffffff;',
        '  font-family: inherit;',
        '  font-size: 9.5px; font-weight: 600; line-height: 1;',
        '  letter-spacing: .08em; text-transform: uppercase;',
        '  cursor: pointer;',
        '  -webkit-tap-highlight-color: transparent;',
        '}',
        '.stilfy-cart-group-notice__btn:active { background: rgba(255,255,255,.16); }',
        '.stilfy-cart-group-notice_pulse { animation: stilfyNoticeShake .42s ease; }',
        '@keyframes stilfyNoticeShake {',
        '  0%, 100% { transform: translateX(0); }',
        '  20% { transform: translateX(-4px); }',
        '  40% { transform: translateX(4px); }',
        '  60% { transform: translateX(-3px); }',
        '  80% { transform: translateX(2px); }',
        '}',
        '.stilfy-cart-group-tag {',
        '  display: inline-flex !important;',
        '  align-items: center !important;',
        '  height: 14px !important;',
        '  margin: 4px 0 0 !important;',
        '  padding: 0 7px !important;',
        '  border-radius: 999px !important;',
        '  background: #eeeeee !important;',
        '  color: #111111 !important;',
        '  font-family: "Montserrat", sans-serif !important;',
        '  font-size: 8px !important;',
        '  font-weight: 600 !important;',
        '  line-height: 1 !important;',
        '  letter-spacing: .08em !important;',
        '  text-transform: uppercase !important;',
        '  white-space: nowrap !important;',
        '}',
        '.t706[data-stilfy-conflict="1"] .t706__form-bottom-btn,',
        '.t706[data-stilfy-conflict="1"] .t706__sidebar-continue,',
        '.t706[data-stilfy-conflict="1"] .t-submit { opacity: .45 !important; filter: grayscale(1); }'
      ].join('\n');

      var style = document.createElement('style');
      style.id = CSS_ID;
      style.appendChild(document.createTextNode(css));
      (document.head || document.documentElement).appendChild(style);
    }

    /* ------------------------------------------------------------
       v116: ПОДПИСИ СРАЗУ ПОСЛЕ ПЕРЕРИСОВКИ КОРЗИНЫ TILDA
       tcart__reDrawProducts / tcart__reDrawProductsAmount перерисовывают строки при открытии
       корзины и изменении количества. Оборачиваем их: сразу после отрисовки (синхронно, до
       кадра) ставим подписи групп — корзина открывается уже с плашками, без «прогрузки».
       ------------------------------------------------------------ */
    function wrapTcartRedraw() {
      ['tcart__reDrawProducts', 'tcart__reDrawProductsAmount'].forEach(function (name) {
        try {
          var orig = window[name];
          if (typeof orig !== 'function' || orig.__stilfyGroupsFast) return;
          var wrapped = function () {
            var res = orig.apply(this, arguments);
            try { runNow(); } catch (e) {}
            return res;
          };
          wrapped.__stilfyGroupsFast = true;
          window[name] = wrapped;
        } catch (e) {}
      });
    }

    /* ------------------------------------------------------------
       СТАРТ
       ------------------------------------------------------------ */
    function boot() {
      injectCss();
      loadMap();
      detectMeta();
      harvestPage();
      loadFromApi();
      watchCart();
      bind();
      wrapTcartRedraw();
      schedule(0);
      setInterval(function () {
        if (document.hidden) return;
        wrapTcartRedraw();
        schedule(0);
      }, CFG.tickMs);
    }


  /* ---------------------------------------------------------------------
     v111: НАЖАТИЕ НА КНОПКИ НА ТЕЛЕФОНЕ — класс .stilfy-pressed
     iOS Safari не даёт :active без touchstart-обработчика, Android после тапа
     «залипает» в :hover. Поэтому на touchstart ставим класс, на touchend
     снимаем через 400 мс (успевает мелькнуть «активный» вид при клике),
     при свайпе — снимаем сразу. Работает для карточек, tproduct, корзины
     и кнопок «Перейти в весь каталог» / «Назад».
     --------------------------------------------------------------------- */
  (function () {
    var PRESSED_SEL = [
      'a.t-store__card__btn',
      'a.t-store__card__btn_second',
      'a.js-store-prod-btn2',
      '.t-store__card__btns-wrapper a.t-btn',
      'a.t-store__prod-popup__btn',
      'a.t-store__product-popup__btn',
      '.stilfy-home-catbtn-rec a.stilfy-home-catbtn',
      '.stilfy-backbar a.stilfy-home-catbtn',
      '.t706__cartwin-bottom .t-submit',
      '.t706__cartpage-bottom .t-submit',
      '.t706__sidebar-bottom .t-submit',
      '.t706__sidebar-continue',
      '.t706__cartpage .t-submit',
      '.t706 .t706__form-bottom .t-submit',
      '.t706 button.t706__form-bottom-btn',
      '.t706 a.t706__form-bottom-btn',
      '.t706 a[href*="/checkout"]',
      '.t706 [data-cart-submit]',
      '.t706 button.t706__cartpage-open-form'
    ].join(',');
    var CLS = 'stilfy-pressed';
    var pressedEl = null;
    var startX = 0, startY = 0, releaseTimer = 0, safetyTimer = 0;

    function clearTimers() {
      if (releaseTimer) { clearTimeout(releaseTimer); releaseTimer = 0; }
      if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = 0; }
    }
    function releaseNow() {
      var el = pressedEl;
      pressedEl = null;
      clearTimers();
      if (el) el.classList.remove(CLS);
    }
    function scheduleRelease(delay) {
      var el = pressedEl;
      pressedEl = null;
      clearTimers();
      if (!el) return;
      releaseTimer = setTimeout(function () {
        releaseTimer = 0;
        el.classList.remove(CLS);
      }, delay);
    }
    function pressable(el) {
      if (!el || !el.classList) return false;
      if (el.classList.contains('stilfy-btn-disabled')) return false;
      if (el.classList.contains('t-store__prod-popup__btn_disabled')) return false;
      if (el.classList.contains('stilfy-added')) return false;
      if (el.closest && el.closest('.t706[data-stilfy-conflict="1"]')) return false;
      return true;
    }

    document.addEventListener('touchstart', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var el = t.closest(PRESSED_SEL);
      if (pressedEl && pressedEl !== el) releaseNow();
      if (!el || !pressable(el)) return;
      pressedEl = el;
      var p = e.touches && e.touches[0];
      startX = p ? p.clientX : 0;
      startY = p ? p.clientY : 0;
      clearTimers();
      el.classList.add(CLS);
      /* страховка: если touchend не придёт (уход со страницы и т.п.) */
      safetyTimer = setTimeout(function () {
        safetyTimer = 0;
        if (pressedEl === el) releaseNow();
      }, 1500);
    }, { capture: true, passive: true });

    document.addEventListener('touchmove', function (e) {
      if (!pressedEl) return;
      var p = e.touches && e.touches[0];
      if (!p) return;
      if (Math.abs(p.clientX - startX) > 12 || Math.abs(p.clientY - startY) > 12) releaseNow();
    }, { capture: true, passive: true });

    document.addEventListener('touchend', function () {
      if (!pressedEl) return;
      scheduleRelease(400);
    }, { capture: true, passive: true });

    document.addEventListener('touchcancel', function () {
      if (!pressedEl) return;
      releaseNow();
    }, { capture: true, passive: true });
  })();

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }

    /* ------------------------------------------------------------
       ПУБЛИЧНОЕ API (диагностика в консоли iPhone)
       ------------------------------------------------------------ */
    window.stilfyCartGroups = {
      version: VERSION,
      status: function () {
        var st = evaluate();
        return {
          apiDone: apiState.done,
          apiFailed: apiState.failed,
          storepartuid: meta.storepartuid,
          recid: meta.recid,
          known: { uid: Object.keys(mapUid).length, sku: Object.keys(mapSku).length, name: Object.keys(mapName).length },
          items: st.total,
          groups: st.keys.map(function (k) { return labelOf(k); }),
          unknownItems: st.unknown,
          conflict: st.conflict
        };
      },
      check: function () {
        var st = evaluate();
        return {
          conflict: st.conflict,
          message: st.conflict ? buildMsgText(st.keys) : '',
          groups: st.keys,
          items: liveItems(cartArray()).map(function (it) {
            return { name: it.name || '', sku: it.sku || '', uid: it.uid || '', group: groupOfItem(it) };
          })
        };
      },
      refresh: function () {
        apiState.started = false;
        apiState.done = false;
        apiState.failed = false;
        pageHtml = '';
        meta.storepartuid = '';
        loadFromApi();
        schedule(0);
        return 'refreshing';
      },
      split: splitKeeping,
      /* v144: группа товара по uid/sku/названию — для метки в карточке товара (tproduct) */
      groupForProduct: function (uid, sku, name) {
        try {
          var g = groupOfItem({ uid: uid, sku: sku, name: name, title: name });
          if (!g) return null;
          return { key: g, label: labelOf(g) };
        } catch (e) { return null; }
      }
    };
  })();


/* ==========================================================================
   v114: БЕЗ СДВИГА СТРАНИЦЫ ПРИ ОТКРЫТИИ КОРЗИНЫ / ПОПАПА TILDA
   При показе корзины Tilda (t_scrollBarWidthCompensator) ставит body padding-right =
   ширине полосы прокрутки и body overflow: hidden, рассчитывая, что полоса исчезнет.
   Наш html { overflow-y: scroll !important } полосу держит, поэтому к её 15px
   прибавлялся ещё padding — контент сужался на 15px. Пока у body есть этот padding
   (или открыт класс корзины/попапа Tilda), вешаем на html класс stilfy-tilda-locked
   (overflow-y: hidden): полоса прячется, и компенсация Tilda возвращает прежнюю ширину.
   Когда Tilda снимает padding (закрытие) — класс снимается, полоса возвращается.
   ========================================================================== */
(function () {
  'use strict';
  var LOCK = 'stilfy-tilda-locked';
  var BODY_CLS = [
    't706__body_cartsidebarshowed',
    't706__body_cartpageshowed',
    't706__body_cartwinshowed',
    't-body_popupshowed'
  ];

  function bodyLocked(b) {
    if (!b) return false;
    if (b.classList) {
      for (var i = 0; i < BODY_CLS.length; i++) {
        if (b.classList.contains(BODY_CLS[i])) return true;
      }
    }
    var pr = b.style && b.style.paddingRight;
    return !!pr && parseFloat(pr) > 0;
  }

  function sync() {
    try {
      var b = document.body;
      if (!b) return;
      var html = document.documentElement;
      if (bodyLocked(b)) html.classList.add(LOCK);
      else html.classList.remove(LOCK);
    } catch (e) {}
  }

  function start() {
    sync();
    try {
      if (window.MutationObserver && document.body) {
        var mo = new MutationObserver(sync);
        mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();


/* ==========================================================================
   v118: ПОДПИСИ КОРЗИНЫ — «КОРЗИНА» ВМЕСТО «ВАШ ЗАКАЗ», «ИТОГО» ВМЕСТО «СУММА»
   Tilda рисует заголовок и подписи итога из своей разметки и может перерисовать их
   при открытии корзины/смене режима, поэтому подменяем текст и следим за .t706.
   ========================================================================== */
(function () {
  'use strict';
  var HEAD_SEL = '.t706__sidebar-heading, .t706__cartpage-heading, .t706__cartwin-heading';
  var LABEL_SEL = '.t706__sidebar-totalamount-label, .t706__cartwin-totalamount-label, ' +
                  '.t706__cartwin-prodamount-label, .t706__sidebar-prodamount-label';
  var HEAD_TXT = 'КОРЗИНА';
  var LABEL_TXT = 'ИТОГО';

  function setText(el, txt) {
    if (el && el.textContent !== txt) el.textContent = txt;
  }

  function syncLabels() {
    var els = document.querySelectorAll(HEAD_SEL), i;
    for (i = 0; i < els.length; i++) setText(els[i], HEAD_TXT);
    els = document.querySelectorAll(LABEL_SEL);
    for (i = 0; i < els.length; i++) setText(els[i], LABEL_TXT);
  }

  /* гостевая корзина-страница (форма оформления не показана): итог и кнопка — к низу экрана */
  function syncSolo() {
    var cp = document.querySelector('.t706__cartpage');
    if (!cp) return;
    var form = cp.querySelector('.t706__cartpage-form-wrapper');
    var shown = false;
    if (form) {
      var r = form.getBoundingClientRect();
      shown = r.width > 1 && r.height > 1;
    }
    if (shown) cp.classList.remove('stilfy-cartpage-solo');
    else cp.classList.add('stilfy-cartpage-solo');
  }

  function sync() {
    try { syncLabels(); } catch (e1) {}
    try { syncSolo(); } catch (e2) {}
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; sync(); }, 60);
  }

  function start() {
    sync();
    try {
      if (window.MutationObserver) {
        var t = document.querySelector('.t706') || document.body;
        var mo = new MutationObserver(schedule);
        mo.observe(t, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style'] });
        if (t !== document.body) mo.observe(document.body, { childList: true });
      }
    } catch (e) {}
    document.addEventListener('click', schedule, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();


})()


;
/* ==========================================================================
   v119: КОРЗИНА — ШАПКА/НИЗ БЛИЖЕ К КРАЯМ, ЦЕНА В ПРАВОМ ВЕРХНЕМ УГЛУ,
   «УДАЛИТЬ» ВМЕСТО КРЕСТИКА, КОЛИЧЕСТВО ТОЛЬКО КНОПКАМИ +/-, БЛОК АВТОРИЗАЦИИ
   ========================================================================== */
(function () {
  'use strict';
  var id = 'stilfy-v119-cart-style';
  if (document.getElementById(id)) return;

  var css = [
    '/* ---- 1. Шапка «КОРЗИНА» + крестик — почти к самому верху; итог + кнопка — к самому низу ---- */',
    '@media (min-width: 961px) {',
    '  html body .t706 .t706__sidebar-content {',
    '    padding: 8px 40px 8px !important;',
    '  }',
    '}',
    '@media (max-width: 960px) {',
    '  html body .t706 .t706__cartpage-top {',
    '    min-height: 0 !important;',
    '    padding: 8px 0 8px !important;',
    '  }',
    '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-content {',
    '    margin-bottom: 8px !important;',
    '  }',
    '}',
    '',
    '/* ---- 2. Карточка товара: «фото | название | цена» / «фото | ±кол-во | Удалить» ---- */',
    'html body .t706.t706 .t706__product[data-cart-product-i] {',
    '  grid-template-columns: 78px minmax(0, 1fr) auto !important;',
    '  grid-template-areas: "thumb title amount" "thumb pm del" !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-title {',
    '  grid-area: title !important;',
    '  align-self: start !important;',
    '  padding: 0 10px 0 0 !important;',
    '}',
    '/* цена — в правом верхнем углу карточки, левый край = левый край слова «Удалить» */',
    'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-amount {',
    '  grid-area: amount !important;',
    '  justify-self: start !important;',
    '  align-self: start !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '  white-space: nowrap !important;',
    '}',
    '/* «Удалить» — на уровне выбора количества */',
    'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-del-wrapper {',
    '  grid-area: del !important;',
    '  justify-self: start !important;',
    '  align-self: center !important;',
    '  display: block !important;',
    '  width: auto !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-del {',
    '  position: static !important;',
    '  display: inline-block !important;',
    '  width: auto !important;',
    '  height: auto !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  opacity: 1 !important;',
    '  color: #000000 !important;',
    '  font-size: 12px !important;',
    '  line-height: 1 !important;',
    '  text-decoration: underline !important;',
    '  text-underline-offset: 2px !important;',
    '  white-space: nowrap !important;',
    '  cursor: pointer !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-del img {',
    '  display: none !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-del::after {',
    '  content: "Удалить";',
    '}',
    '',
    '/* ---- 3. «+» и «−» — простые знаки без кружков, на одной оси с числом ---- */',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-plusminus {',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  gap: 0 !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-plus,',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-minus {',
    '  position: relative !important;',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  width: 24px !important;',
    '  height: 24px !important;',
    '  opacity: 1 !important;',
    '  border: 0 !important;',
    '  outline: 0 !important;',
    '  background: transparent !important;',
    '  font-size: 20px !important;',
    '  line-height: 1 !important;',
    '  color: #000000 !important;',
    '  -webkit-tap-highlight-color: transparent !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-plus img,',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-minus img {',
    '  display: none !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-minus::before {',
    '  content: "−";',
    '  display: block !important;',
    '  line-height: 1 !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-plus::before {',
    '  content: "+";',
    '  display: block !important;',
    '  line-height: 1 !important;',
    '}',
    '/* число — без рамки/обводки, не кликабельное (вписать вручную нельзя) */',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-quantity {',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  height: 24px !important;',
    '  min-width: 22px !important;',
    '  margin: 0 !important;',
    '  padding: 0 !important;',
    '  border: 0 !important;',
    '  outline: 0 !important;',
    '  font-size: 16px !important;',
    '  line-height: 1 !important;',
    '  text-align: center !important;',
    '  pointer-events: none !important;',
    '  cursor: default !important;',
    '  -webkit-user-select: none !important;',
    '  user-select: none !important;',
    '}',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-quantity:hover {',
    '  border: 0 !important;',
    '}',
    '',
    '/* ---- 4. Контейнер «Вы авторизованы как…» — скругление 10px ---- */',
    'html body .t706 .t706__auth {',
    '  border-radius: 10px !important;',
    '}',
  ].join('\n');

  var st = document.createElement('style');
  st.id = id;
  st.type = 'text/css';
  st.appendChild(document.createTextNode(css));
  (document.head || document.documentElement).appendChild(st);

  /* --- количество: запрещаем переход в ручной ввод --- */
  function isQty(t) {
    if (!t || !t.closest) return false;
    return !!(t.closest('.t706__product-quantity') || t.closest('.t706__product-quantity-inp'));
  }
  function kill(e) {
    if (!isQty(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
  }
  ['click', 'dblclick', 'mousedown', 'pointerdown', 'touchstart', 'keydown', 'beforeinput', 'paste'].forEach(function (n) {
    document.addEventListener(n, kill, true);
  });
  /* страховка: если поле ввода всё же появилось — сразу закрываем его (Tilda сама вернёт число) */
  function closeEditor(t) {
    var inp = t && t.querySelector ? t.querySelector('.t706__product-quantity-inp') : null;
    if (inp) { try { inp.blur(); } catch (e) {} }
  }
  function watch() {
    if (typeof MutationObserver === 'undefined') return;
    try {
      if (window.__stilfyQtyWatch) return;
      window.__stilfyQtyWatch = true;
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (!m || !m.addedNodes) continue;
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n && n.nodeType === 1 && n.classList && n.classList.contains('t706__product-quantity-inp')) {
              closeEditor(n.closest('.t706__product-quantity'));
            }
          }
        }
      });
      mo.observe(document.documentElement || document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
})();


;
/* ==========================================================================
   v121: КОРЗИНА — ОТСТУПЫ 10px СВЕРХУ / 15px СНИЗУ, ЦЕНА+«УДАЛИТЬ» У ПРАВОГО
   КРАЯ С ОБЩИМ ЛЕВЫМ КРАЕМ, МГНОВЕННАЯ ПОДМЕНА ПОДПИСЕЙ БЕЗ ДЁРГАНЬЯ.
   ВАЖНО: никаких getBoundingClientRect / offsetWidth в наблюдателе —
   только чтение текста, иначе на большой странице Tilda вёрстка «зависает».
   ========================================================================== */
(function () {
  'use strict';
  var id = 'stilfy-v121-cart-style';
  if (!document.getElementById(id)) {
    var css = [
      '/* ---- 1. ОТСТУПЫ: «КОРЗИНА»/крестик — 10px от верха, «ИТОГО»/кнопка — 15px от низа ---- */',
      '@media (min-width: 961px) {',
      '  html body .t706 .t706__sidebar-content {',
      '    padding: 10px 40px 15px !important;',
      '  }',
      '}',
      '@media (max-width: 960px) {',
      '  html body .t706 .t706__cartpage-top {',
      '    min-height: 0 !important;',
      '    padding: 10px 0 !important;',
      '  }',
      '  html body .t706__cartpage_showed.stilfy-cartpage-solo .t706__cartpage-content {',
      '    margin-bottom: 15px !important;',
      '  }',
      '}',
      '',
      '/* ---- 2. ПРАВАЯ КОЛОНКА КАРТОЧКИ: цена и «Удалить» — у правого края, левый край общий ---- */',
      'html body .t706.t706 .t706__product[data-cart-product-i] {',
      '  grid-template-columns: 78px minmax(0, 1fr) max-content !important;',
      '}',
      'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-amount {',
      '  width: auto !important;',
      '  min-width: 0 !important;',
      '  justify-self: start !important;',
      '  align-self: start !important;',
      '  justify-content: flex-start !important;',
      '}',
      'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-del-wrapper {',
      '  width: auto !important;',
      '  min-width: 0 !important;',
      '  justify-self: start !important;',
      '  align-self: center !important;',
      '}',
    ].join('\n');
    var st = document.createElement('style');
    st.id = id;
    st.type = 'text/css';
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- 3. ПОДПИСИ КОРЗИНЫ: «КОРЗИНА» и «ИТОГО» без возврата к штатным ---------- */
  var HEAD_SEL = '.t706__sidebar-heading, .t706__cartpage-heading, .t706__cartwin-heading';
  var LABEL_SEL = '.t706__sidebar-totalamount-label, .t706__cartwin-totalamount-label, ' +
                  '.t706__cartwin-prodamount-label, .t706__sidebar-prodamount-label, ' +
                  '.t706__cartpage-totalamount-label, .t706__cartpage-order-total-label';
  var HEAD_TXT = 'КОРЗИНА';
  var LABEL_TXT = 'ИТОГО';

  function setText(el, txt) {
    if (el && el.textContent !== txt) el.textContent = txt;
  }
  function syncLabels() {
    var els = document.querySelectorAll(HEAD_SEL), i;
    for (i = 0; i < els.length; i++) setText(els[i], HEAD_TXT);
    els = document.querySelectorAll(LABEL_SEL);
    for (i = 0; i < els.length; i++) setText(els[i], LABEL_TXT);
  }

  var running = false;
  function syncSafe() {
    if (running) return;
    running = true;
    try { syncLabels(); } catch (e) {} finally { running = false; }
  }

  /* Наблюдаем ТОЛЬКО за поддеревом .t706 (без атрибутов) и не чаще кадра.
     Никаких замеров геометрии — только сравнение текста. */
  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    raf(function () { queued = false; syncSafe(); });
  }
  function attachObserver() {
    if (!window.MutationObserver || window.__stilfyV121Obs) return;
    var root = document.querySelector('.t706');
    if (!root) return;
    try {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'childList') {
            var ok = false;
            if (m.addedNodes) {
              for (var j = 0; j < m.addedNodes.length; j++) {
                var n = m.addedNodes[j];
                if (n && n.nodeType === 1 && n.classList &&
                    (n.classList.contains('t706__sidebar-heading') || n.classList.contains('t706__cartpage-heading') ||
                     n.classList.contains('t706__cartwin-heading') || n.classList.contains('t706__sidebar-totalamount-label') ||
                     n.classList.contains('t706__cartwin-totalamount-label') || n.classList.contains('t706__cartwin-prodamount-label') ||
                     n.classList.contains('t706__sidebar-prodamount-label') || n.classList.contains('t706__cartpage-totalamount-label') ||
                     n.classList.contains('t706__cartpage-order-total-label') ||
                     (n.querySelector && n.querySelector(HEAD_SEL + ',' + LABEL_SEL)))) ok = true;
              }
            }
            if (!ok) {
              var tt = m.target;
              if (tt && tt.nodeType === 1 && tt.matches && tt.matches(HEAD_SEL + ',' + LABEL_SEL)) ok = true;
            }
            if (!ok) continue;
          } else if (m.type === 'characterData') {
            var p = m.target && m.target.parentElement;
            if (!p || !p.matches || !p.matches(HEAD_SEL + ',' + LABEL_SEL)) continue;
          } else continue;
          schedule();
          return;
        }
      });
      mo.observe(root, { childList: true, subtree: true, characterData: true });
      window.__stilfyV121Obs = true;
    } catch (e) {}
  }

  /* Tilda перерисовывает подписи при открытии корзины — оборачиваем её функции,
     подмена происходит в том же вызове, до отрисовки кадра */
  var WRAP = [
    'tcart__reDrawTotal', 'tcart__reDrawProducts', 'tcart__reDrawProductsAmount',
    'tcart__drawBottomTotalAmount', 'tcart__toggleProdAmountVisibility', 'tcart__toggleTotalAmountVisibility',
    'tcart__openCart', 'tcart__openCartSidebar', 'tcart__openCartFullscreen',
    'tcart__init', 'tcart__initAuthAndDelivery', 'tcart__reDrawCartIcon',
    'tcart_reDrawCartIcon', 'tcart_reDrawSidebarTotal', 'tcart_reDrawCartTotal',
    'tcart__product__plus', 'tcart__product__minus', 'tcart__product__del',
    'tcart__loadLocalObj'
  ];
  function wrapOne(name) {
    try {
      var f = window[name];
      if (typeof f !== 'function' || f.__stilfyWrap121) return;
      var w = function () {
        var r;
        try { r = f.apply(this, arguments); }
        finally { try { syncSafe(); } catch (e) {} }
        return r;
      };
      w.__stilfyWrap121 = true;
      window[name] = w;
    } catch (e) {}
  }
  function wrapAll() {
    for (var i = 0; i < WRAP.length; i++) wrapOne(WRAP[i]);
  }

  syncSafe();
  wrapAll();
  attachObserver();
  var tries = 0;
  var iv = setInterval(function () {
    wrapAll();
    attachObserver();
    if (++tries > 60) clearInterval(iv);
  }, 150);
  window.addEventListener('load', function () { wrapAll(); attachObserver(); syncSafe(); });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { wrapAll(); attachObserver(); syncSafe(); });
  }
})();


;
/* ==========================================================================
   v122: КОРЗИНА —
   1) цена и «Удалить» прижаты к правому краю карточки (общая правая кромка);
   2) цена стоит на одной строке с названием (выравнивание по базовой линии);
   3) после выбора группы в предупреждении «ИТОГО» и сумма больше не пропадают:
      Tilda пересоздаёт блок итога ПОСЛЕ своей отрисовки, и новый узел остаётся
      со стилем display:none (правило tilda-cart.css) — пересчитываем итог сразу
      после пересоздания и принудительно показываем блок, если корзина не пуста.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Стили ---------- */
  var id = 'stilfy-v122-cart-style';
  if (!document.getElementById(id)) {
    var css = [
      '/* правая колонка карточки: цена сверху, «Удалить» снизу — обе по правому краю */',
      'html body .t706.t706 .t706__product[data-cart-product-i] {',
      '  grid-template-columns: 78px minmax(0, 1fr) max-content !important;',
      '}',
      '/* название — по базовой линии первой строки, чтобы цена встала с ним на один уровень */',
      'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-title {',
      '  align-self: baseline !important;',
      '}',
      'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-amount {',
      '  width: auto !important;',
      '  min-width: 0 !important;',
      '  justify-self: end !important;',
      '  align-self: baseline !important;',
      '  justify-content: flex-end !important;',
      '  text-align: right !important;',
      '}',
      'html body .t706.t706 .t706__product[data-cart-product-i] > .t706__product-del-wrapper {',
      '  width: auto !important;',
      '  min-width: 0 !important;',
      '  justify-self: end !important;',
      '  align-self: center !important;',
      '  text-align: right !important;',
      '}',
    ].join('\n');
    var st = document.createElement('style');
    st.id = id;
    st.type = 'text/css';
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- 2. Итог после пересоздания блока Tilda ---------- */
  function liveCount() {
    try {
      var t = window.tcart;
      if (!t) return 0;
      var arr = Array.isArray(t.products) ? t.products : (Array.isArray(t.prods) ? t.prods : null);
      if (!arr) return 0;
      var n = 0;
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i];
        if (!it || typeof it !== 'object') continue;
        if (it.deleted === 'yes' || it.deleted === true) continue;
        if (typeof it.quantity !== 'undefined' && Number(it.quantity) <= 0) continue;
        n++;
      }
      return n;
    } catch (e) { return 0; }
  }

  function fixTotals() {
    try {
      if (!liveCount()) return;
      var wraps = document.querySelectorAll('.t706__cartwin-totalamount-wrap');
      for (var i = 0; i < wraps.length; i++) {
        if (wraps[i].style.display !== 'block') wraps[i].style.display = 'block';
      }
      var cps = document.querySelectorAll('.t706__cartpage-totals');
      for (var j = 0; j < cps.length; j++) {
        if (cps[j].style.display === 'none') cps[j].style.display = 'block';
      }
    } catch (e) {}
  }

  function redrawTotal() {
    try {
      if (typeof window.tcart__reDrawTotal === 'function') window.tcart__reDrawTotal();
    } catch (e) {}
    fixTotals();
  }

  /* tcart__drawBottomTotalAmount удаляет старые блоки итога и вставляет новые
     БЕЗ inline-стиля display — а в tilda-cart.css .t706__cartwin-totalamount-wrap
     по умолчанию display:none. Поэтому сразу после пересоздания заново
     пересчитываем и показываем итог. */
  function wrapDrawBottom() {
    try {
      var f = window.tcart__drawBottomTotalAmount;
      if (typeof f !== 'function' || f.__stilfyV122) return;
      var w = function () {
        var r;
        try { r = f.apply(this, arguments); }
        finally {
          try { redrawTotal(); } catch (e1) {}
          try { setTimeout(fixTotals, 0); setTimeout(fixTotals, 120); setTimeout(fixTotals, 400); } catch (e2) {}
        }
        return r;
      };
      w.__stilfyV122 = true;
      window.tcart__drawBottomTotalAmount = w;
    } catch (e) {}
  }

  wrapDrawBottom();
  var tries = 0;
  var iv = setInterval(function () {
    wrapDrawBottom();
    if (++tries > 60) clearInterval(iv);
  }, 150);

  /* после клика по кнопкам выбора группы в предупреждении — подстраховка */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (!t.closest('.stilfy-cart-group-notice')) return;
    setTimeout(fixTotals, 0);
    setTimeout(fixTotals, 80);
    setTimeout(fixTotals, 300);
  }, true);

  window.addEventListener('load', function () { wrapDrawBottom(); fixTotals(); });
})();


;
/* ==========================================================================
   v123: МЕЛКИЕ ПРАВКИ КОРЗИНЫ И КАРТОЧКИ ТОВАРА
   1) «Удалить» в корзине — стандартный шрифт сайта (Montserrat), не Times New Roman;
   2) телефон, страница товара (tproduct): padding-top контейнера товара = 5px (v124);
   3) телефон, корзина: от чёрной полоски до крестика и стрелки «назад» +5px
      (padding-bottom у .t706__cartpage-top: 10 → 15),
      от полоски до первого товара — 10px (margin-top первого .t706__product: 35 → 10);
   4) уведомление «авторизуйтесь для оформления заказа» (.t706__auth) — скругление 10px.
   ========================================================================== */
(function () {
  'use strict';
  var id = 'stilfy-v123-cart-style';
  if (document.getElementById(id)) return;

  var css = [
    '/* 1. «Удалить» — шрифт как у остальной корзины */',
    'html body .t706.t706 .t706__product[data-cart-product-i] .t706__product-del {',
    '  font-family: "Montserrat", Arial, sans-serif !important;',
    '  font-weight: 500 !important;',
    '}',
    '',
    '/* 2. Телефон, страница товара (tproduct): отступ от шапки до фото = 5px */',
    '@media (max-width: 960px) {',
    '  html.stilfy-tproduct .t-store__prod-snippet__container,',
    '  html.stilfy-is-product-page .t-store__prod-snippet__container {',
    '    padding-top: 5px !important;',
    '  }',
    '}',
    '',
    '/* 3. Телефон, корзина: полоска → крестик/стрелка назад +5px, полоска → товар = 10px */',
    '@media (max-width: 960px) {',
    '  html body .t706 .t706__cartpage-top {',
    '    padding: 10px 0 15px !important;',
    '  }',
    '  html body .t706 .t706__cartpage-products .t706__product[data-cart-product-i]:first-child {',
    '    margin-top: 10px !important;',
    '  }',
    '}',
    '',
    '/* 4. Уведомление «авторизуйтесь для оформления заказа» — скругление 10px */',
    'html body .t706 .t706__auth,',
    'html body .t706 .t706__auth_member,',
    'html body .t706 .t706__cartpage-auth,',
    'html body .t706 .t706__form-auth {',
    '  border-radius: 10px !important;',
    '  overflow: hidden !important;',
    '}',
  ].join('\n');

  var st = document.createElement('style');
  st.id = id;
  st.type = 'text/css';
  st.appendChild(document.createTextNode(css));
  (document.head || document.documentElement).appendChild(st);
})();


;
/* ==========================================================================
   v125: ПРАВКИ К v124
   1) «НОВЫЙ ДРОП» на главной, телефон: шрифт в 1.7 раза больше (16px → 27.2px), а не в 2;
   2) «Доставка и возврат» / «Поддержка»: отступ между карточками = отступу от шапки
      до первой карточки (ПК 15px, телефон 12px);
   3) «Доставка и возврат»: 4 пункта больше не растягиваются на всю карточку —
      внутренняя вёрстка Tilda остаётся исходной (контейнер 1200px по центру),
      меняются только фон/тень/поля самой карточки;
   4) «Способы доставки» и «Частые вопросы» — на прежних местах (по центру, как было),
      не прижаты к левому краю карточки.
   ========================================================================== */

/* ---------- 1. «НОВЫЙ ДРОП» — по левому краю текста кнопки ---------- */
/* Кнопка: на ПК margin 20 + border 2 + padding 38 → текст на x=60;
   на телефоне margin 12 + border 2 + padding 18 → текст на x=32. */
(function () {
  'use strict';
  var id = 'stilfy-v125-style';
  if (document.getElementById(id)) return;
  var css = [
    'html body .stilfy-home-drop-rec .t-text {',
    '  padding-left: calc(var(--cat-gap, 20px) + 40px) !important;',
    '  padding-right: var(--cat-gap, 20px) !important;',
    '}',
    '@media screen and (max-width: 960px) {',
    '  html body .stilfy-home-drop-rec .t-text {',
    '    /* v125: шрифт в 1.7 раза больше: 16px → 27.2px (было 32px) */',
    '    font-size: 27.2px !important;',
    '    line-height: 1.15 !important;',
    '  }',
    '  html body .stilfy-home-drop-rec .t-text {',
    '    padding-left: calc(var(--cat-gap, 12px) + 20px) !important;',
    '  }',
    '}',
  ].join('\n');
  var st = document.createElement('style');
  st.id = id;
  st.type = 'text/css';
  st.appendChild(document.createTextNode(css));
  (document.head || document.documentElement).appendChild(st);
})();

/* ---------- 2-4. Карточки на страницах доставки и поддержки ---------- */
(function () {
  'use strict';
  var id = 'stilfy-v125-doc-cards';
  if (document.getElementById(id)) return;
  var css = [
    /* Карточка: ширина как у шапки (calc(100% - 40px), поля 20px), белый фон, тень.
       Внутреннюю вёрстку Tilda не трогаем: её контейнер 1200px сам встаёт по центру
       (при полях 30px — ровно на прежнем месте, x=120 при окне 1440). */
    'html body .stilfy-doc-card {',
    '  width: calc(100% - 40px) !important;',
    '  max-width: none !important;',
    '  /* отступ сверху такой же, как между карточками: 15px */',
    '  margin: 15px 20px 0 !important;',
    '  padding: 30px !important;',
    '  box-sizing: border-box !important;',
    '  background-color: #ffffff !important;',
    '  border-radius: var(--stf-radius, 10px) !important;',
    '  box-shadow: var(--ui-shadow) !important;',
    '}',
    'html body .stilfy-doc-card.stilfy-doc-card--last {',
    '  margin-bottom: 15px !important;',
    '}',
    '@media screen and (max-width: 960px) {',
    '  html body .stilfy-doc-card {',
    '    width: calc(100% - 2 * var(--cat-gap, 12px)) !important;',
    '    margin: 12px var(--cat-gap, 12px) 0 !important;',
    '    /* по бокам 0: свои 20px отступов у внутренних блоков Tilda уже есть */',
    '    padding: 16px 0 18px !important;',
    '  }',
    '  html body .stilfy-doc-card.stilfy-doc-card--last {',
    '    margin-bottom: 12px !important;',
    '  }',
    '}',
  ].join('\n');
  var st = document.createElement('style');
  st.id = id;
  st.type = 'text/css';
  st.appendChild(document.createTextNode(css));
  (document.head || document.documentElement).appendChild(st);

  var path = String(window.location.pathname || '');
  var isDost = path.indexOf('dostavka') !== -1;
  var isPodd = path.indexOf('podderzhka') !== -1;
  if (!isDost && !isPodd) return;

  function markDocCards() {
    try {
      var cards = [];
      var recs = document.querySelectorAll('div.r.t-rec');
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        var inner = r.querySelector('.t1106, .t220, .t560, .t4504, .t-faq');
        if (!inner) continue;
        var cl = inner.classList;
        var isDostBlock = cl.contains('t1106') || cl.contains('t220');
        var isPoddBlock = cl.contains('t560') || cl.contains('t4504') || cl.contains('t-faq');
        if ((isDost && isDostBlock) || (isPodd && isPoddBlock)) {
          if (!r.classList.contains('stilfy-doc-card')) r.classList.add('stilfy-doc-card');
          cards.push(r);
        }
      }
      /* последняя карточка получает нижний отступ, чтобы не прилипать к футеру */
      for (var k = 0; k < cards.length; k++) {
        cards[k].classList.remove('stilfy-doc-card--last');
      }
      if (cards.length) cards[cards.length - 1].classList.add('stilfy-doc-card--last');
    } catch (e) {}
  }

  markDocCards();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', markDocCards);
  }
  window.addEventListener('load', markDocCards);
  setTimeout(markDocCards, 400);
  setTimeout(markDocCards, 1200);
  setTimeout(markDocCards, 2500);
})();


;
/* ==========================================================================
   v126: ГЛАВНАЯ — ГАЛЕРЕЯ (слайдер t675) И КАРТОЧКИ КАТАЛОГА В ИСХОДНОМ КАЧЕСТВЕ
   Tilda отдаёт картинки через свой CDN и может подменять оригинал на
   уменьшенную копию (/-/resizeb/.../, /-/resize/.../, /-/cover/.../,
   /-/format/webp/) — в том числе при «адаптивной загрузке изображений».
   Скрипт берёт настоящий оригинал из data-original, убирает из адреса
   трансформации Tilda и ставит его фоном; следит, чтобы Tilda не вернула
   урезанную версию обратно.
   ========================================================================== */
(function () {
  'use strict';
  var RUN_ID = 'stilfy-v126-gallery-original';
  if (window[RUN_ID]) return;
  window[RUN_ID] = true;

  var path = String(window.location.pathname || '');
  var isHome = (path === '/' || path === '/index.html' || path === '');
  if (!isHome) return;

  /* Адрес оригинала: убираем все вставки Tilda «/-/resizeb/20x/», «/-/format/webp/» и т.п. */
  function toOriginal(url) {
    if (!url) return url;
    var s = String(url);
    /* Tilda добавляет .webp в конец имени (file.jpg.webp) */
    s = s.replace(/\.(jpe?g|png|gif)\.webp(\?[^#]*)?$/i, '.$1$2');
    var i = s.indexOf('/-/');
    if (i !== -1) {
      var rest = s.slice(i + 3).split('/');
      s = s.slice(0, i + 1) + rest[rest.length - 1];
    }
    return s;
  }

  /* Элементы галереи: слайды hero-слайдера и фото товаров в каталоге на главной */
  var SEL = [
    '.stilfy-home-hero .t-slds__bgimg[data-original]',
    '.stilfy-home-hero-rec .t-slds__bgimg[data-original]'
  ].join(',');

  function isHero(el) {
    try { return !!(el && el.closest && el.closest('.stilfy-home-hero, .stilfy-home-hero-rec')); } catch (e) { return false; }
  }

  function upgrade(el) {
    if (!el || !el.getAttribute) return;
    /* v130: блок главной галереи отвечает ТОЛЬКО за герой-слайдеры.
       Фото карточек каталога — зона блока v130 (ниже), иначе два блока
       переставляют фон друг за другом бесконечно. */
    if (!isHero(el)) return;
    var orig = el.getAttribute('data-original');
    if (!orig) return;
    var clean = toOriginal(orig);
    var cur = el.style.backgroundImage || '';
    if (cur.indexOf(clean) !== -1) {
      if (el.classList && el.classList.contains('loading')) {
        el.classList.remove('loading');
        el.classList.add('loaded');
      }
      return;
    }
    el.style.backgroundImage = 'url("' + clean + '")';
    if (el.classList) {
      el.classList.remove('loading');
      el.classList.add('loaded');
    }
  }

  function scan() {
    try {
      var els = document.querySelectorAll(SEL);
      for (var i = 0; i < els.length; i++) upgrade(els[i]);
    } catch (e) {}
  }

  /* Как только Tilda меняет стиль/класс у элемента галереи — возвращаем оригинал */
  function watch() {
    try {
      if (typeof MutationObserver === 'undefined') return;
      var mo = new MutationObserver(function (muts) {
        var touched = false;
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          if (!t || !t.getAttribute) continue;
          if (!t.getAttribute('data-original')) continue;
          upgrade(t);
          touched = true;
        }
        return touched;
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['style', 'class'],
        subtree: true
      });
    } catch (e) {}
  }

  scan();
  watch();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan);
  }
  window.addEventListener('load', scan);
  var tries = 0;
  var iv = setInterval(function () {
    scan();
    if (++tries > 80) clearInterval(iv);
  }, 150);
})();

;

;

/* ==========================================================================
   v130: КАТАЛОГ — ФОТО КАРТОЧЕК В ЧЁТКОМ КАЧЕСТВЕ
   --------------------------------------------------------------------------
   Что было не так:
   1) Tilda отдаёт карточке заглушку 20px «…/-/resizeb/x20/<файл>» и надеется
      заменить её ленивой загрузкой — у карточек магазина это срабатывает не
      всегда (быстрый скролл → так и остаётся 20px-заглушка).
   2) Даже когда Tilda ставит «оригинал» 1500-1680px, карточка на экране
      занимает всего ~335 CSS px (670 px на retina). Браузеру приходится
      сжимать картинку в ~2.5-4.5 раза, и он делает это грубо: рендер
      получается заметно мыльнее, чем на странице товара.
   Что делает скрипт:
   • берёт исходный файл из data-original (без «/-/…»-трансформаций Tilda);
   • считает, сколько пикселей нужно карточке на этом экране
     (ширина карточки × devicePixelRatio) и просит у Tilda версию
     «/-/resize/Wx/…» примерно в 1.6 раза больше — она получается резкой;
   • снимает класс loading (20px-заглушка не показывается);
   • второе фото (hover) подгружает заранее, сразу при наведении/касании;
   • следит, чтобы Tilda не вернула заглушку/урезанную версию;
   • при изменении размера окна пересчитывает размер под новую ширину.

   v131 (качество): Chrome мылит картинку, если она больше отображаемого
   более чем в 2 раза (включается mipmap-фильтр). Поэтому размер выбирается
   не «×1.6», а как самый крупный шаг лестницы Tilda, который ≤ 2 ×
   (ширина карточки × DPR): на телефоне с DPR 3 карточка 165px получает
   960px вместо 860px — заметно резче, а на десктопе остаётся 1160px.

   v130 (важно): блок работает ТОЛЬКО с элементами внутри .t-store__card.
   v129 менял фон у любого элемента с data-original (включая логотип 1.png
   в шапке), а блок главной галереи возвращал туда оригинал — два
   MutationObserver'а переставляли фон друг за другом бесконечным циклом
   и страница зависала. Теперь зоны разделены, плюс добавлена защита от
   повторных попыток: если вариант размера не отдался (ошибка), адрес
   запоминается и больше не запрашивается.
   ========================================================================== */
(function () {
  'use strict';
  var RUN_ID = 'stilfy-v131-catalog-photos';
  if (window[RUN_ID]) return;
  window[RUN_ID] = true;

  /* Адрес «чистого» оригинала: убираем вставки Tilda «/-/resizeb/20x/»,
     «/-/resize/…», «/-/format/webp/» и т.п. */
  function toOriginal(url) {
    if (!url) return url;
    var s = String(url);
    s = s.replace(/\.(jpe?g|png|gif)\.webp(\?[^#]*)?$/i, '.$1$2');
    var i = s.indexOf('/-/');
    if (i !== -1) {
      var rest = s.slice(i + 3).split('/');
      s = s.slice(0, i + 1) + rest[rest.length - 1];
    }
    return s;
  }

  /* Лестница размеров, которые реально отдаёт Tilda (замерено на каталоге):
     запрос 300 → 320, 400 → 460, 500 → 504, 550 → 560, 600 → 660, 700 → 760,
     800 → 860, 900 → 960, 1000 → 1060, 1100 → 1160, 1170+ → оригинал 1500.
     Ключевой момент: Chrome резко мылит картинку, если исходник больше
     отображаемого более чем в 2 раза (включается mipmap-фильтр). Поэтому
     берём самый крупный шаг, который ещё ≤ 2 × (ширина × DPR), — так рендер
     получается максимально резким. */
  var LADDER = [
    { req: 300,  out: 320 },
    { req: 400,  out: 460 },
    { req: 500,  out: 504 },
    { req: 550,  out: 560 },
    { req: 600,  out: 660 },
    { req: 700,  out: 760 },
    { req: 800,  out: 860 },
    { req: 900,  out: 960 },
    { req: 1000, out: 1060 },
    { req: 1100, out: 1160 }
  ];
  var ORIGINAL_WIDTH = 1500;

  function ladderPick(limit) {
    var pick = null;
    for (var i = 0; i < LADDER.length; i++) {
      if (LADDER[i].out <= limit) pick = LADDER[i];
    }
    return pick || LADDER[0];
  }

  function sizedUrl(clean, limit) {
    if (!clean) return clean;
    var pick = ladderPick(limit);
    var i = clean.lastIndexOf('/');
    if (i === -1) return clean;
    return clean.slice(0, i + 1) + '-/resize/' + pick.req + 'x/' + clean.slice(i + 1);
  }

  /* Неудавшиеся адреса — больше не просим */
  var BAD = {};

  function inCard(el) {
    try { return !!(el && el.closest && el.closest('.t-store__card')); } catch (e) { return false; }
  }

  function targetFor(el) {
    var orig = el.getAttribute && el.getAttribute('data-original');
    if (!orig) return '';
    var w = 0;
    try { w = el.getBoundingClientRect().width; } catch (e) {}
    if (!w) { try { w = el.clientWidth; } catch (e2) {} }
    var dpr = window.devicePixelRatio || 1;
    var clean = toOriginal(orig);
    if (!w || w < 10) return clean;
    var limit = w * dpr * 2;                 /* порог mipmap-фильтра Chrome */
    /* На большом экране оригинал 1500 уже укладывается в порог 2× — берём его */
    if (limit >= ORIGINAL_WIDTH) return clean;
    var want = sizedUrl(clean, limit);
    if (BAD[want]) return clean;
    return want;
  }

  var LAYER_SEL = '.t-store__card__bgimg[data-original], .js-product-img[data-original]';

  function layersOf(card) {
    try { return card.querySelectorAll(LAYER_SEL); } catch (e) { return []; }
  }

  function markLoaded(el) {
    if (!el.classList) return;
    if (el.classList.contains('loading')) {
      el.classList.remove('loading');
      el.classList.add('loaded');
    }
  }

  function upgrade(el) {
    if (!el || !el.getAttribute) return false;
    if (!inCard(el)) return false;
    var orig = el.getAttribute('data-original');
    if (!orig) return false;
    var want = targetFor(el);
    if (!want) return false;
    var cur = (el.style && el.style.backgroundImage) || '';
    if (cur.indexOf(want) !== -1) {
      markLoaded(el);
      return false;
    }
    var clean = toOriginal(orig);
    el.style.backgroundImage = 'url("' + want + '")';
    markLoaded(el);
    /* Проверка, что вариант размера реально отдаётся (один раз на адрес).
       Если нет — запоминаем и откатываемся на оригинал; повторно не просим,
       чтобы не зациклиться. */
    if (want !== clean && typeof Image !== 'undefined') {
      try {
        var probe = new Image();
        probe.onerror = function () {
          BAD[want] = true;
          try {
            if (((el.style && el.style.backgroundImage) || '').indexOf(want) !== -1) {
              el.style.backgroundImage = 'url("' + clean + '")';
            }
          } catch (e) {}
        };
        probe.src = want;
      } catch (e) {}
    }
    /* Если выбрали оригинал, но он всё же больше порога 2× (бывают файлы
       крупнее 1500px) — переключаемся на самый крупный шаг лестницы. */
    if (want === clean && typeof Image !== 'undefined') {
      try {
        var w0 = 0;
        try { w0 = el.getBoundingClientRect().width; } catch (e0) {}
        var lim0 = w0 * (window.devicePixelRatio || 1) * 2;
        if (lim0 > 0) {
          var probe2 = new Image();
          probe2.onload = function () {
            try {
              var nat = probe2.naturalWidth || 0;
              if (nat && nat > lim0) {
                var alt = sizedUrl(clean, lim0);
                if (((el.style && el.style.backgroundImage) || '').indexOf(clean) !== -1) {
                  el.style.backgroundImage = 'url("' + alt + '")';
                }
              }
            } catch (e1) {}
          };
          probe2.src = clean;
        }
      } catch (e2) {}
    }
    return true;
  }

  var STILFY_V130_MARK = '__stilfyV130Card';
  function upgradeCard(card, withSecond) {
    if (!card || !card.querySelectorAll) return;
    var els = layersOf(card);
    for (var i = 0; i < els.length; i++) {
      if (i === 0 || withSecond) upgrade(els[i]);
    }
    if (withSecond) return;
    if (!card[STILFY_V130_MARK]) {
      card[STILFY_V130_MARK] = true;
      var run = function () {
        try { upgradeCard(card, true); } catch (e) {}
      };
      if (typeof window.requestIdleCallback === 'function') {
        try { window.requestIdleCallback(run, { timeout: 1500 }); return; } catch (e2) {}
      }
      setTimeout(run, 500);
    }
  }

  function nearViewport(card, ahead) {
    try {
      var r = card.getBoundingClientRect();
      if (r.width < 1 && r.height < 1) return false;
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      return r.bottom > -(ahead || 0) && r.top < vh + (ahead || 0);
    } catch (e) { return false; }
  }

  function scanNear() {
    try {
      var cards = document.querySelectorAll('.t-store__card');
      for (var i = 0; i < cards.length; i++) {
        if (nearViewport(cards[i], 700)) upgradeCard(cards[i], false);
      }
    } catch (e) {}
  }

  var io = null;
  function observeCard(card) {
    if (!card || !card.getAttribute) return;
    if (io) { try { io.observe(card); } catch (e) {} }
    if (nearViewport(card, 700)) upgradeCard(card, false);
  }

  function initObserver() {
    if (typeof IntersectionObserver !== 'function') return;
    try {
      io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) upgradeCard(entries[i].target, false);
        }
      }, { rootMargin: '700px 0px 700px 0px', threshold: 0.01 });
    } catch (e) { io = null; }
  }

  function observeAll() {
    try {
      var cards = document.querySelectorAll('.t-store__card');
      for (var i = 0; i < cards.length; i++) observeCard(cards[i]);
    } catch (e) {}
  }

  /* Защита: Tilda меняет фон слоя фото — возвращаем нужный вариант.
     Только внутри карточек; только если фон реально «не тот». */
  function guardLayer(el) {
    if (!el || !el.getAttribute) return;
    if (!el.getAttribute('data-original')) return;
    if (!inCard(el)) return;
    var want = targetFor(el);
    if (!want) return;
    var cur = (el.style && el.style.backgroundImage) || '';
    if (cur.indexOf(want) !== -1) {
      markLoaded(el);
      return;
    }
    upgrade(el);
  }

  function startGuards() {
    try {
      if (typeof MutationObserver !== 'function') return;
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type !== 'attributes') continue;
          var t = m.target;
          if (!t || t.nodeType !== 1) continue;
          if (t.classList && t.classList.contains('t-store__card')) {
            if (nearViewport(t, 700)) upgradeCard(t, false);
            continue;
          }
          if (t.getAttribute && t.getAttribute('data-original')) guardLayer(t);
        }
      });
      mo.observe(document.documentElement || document, {
        attributes: true,
        attributeFilter: ['style', 'class'],
        subtree: true
      });
    } catch (e) {}
  }

  function onHoverStart(ev) {
    try {
      var t = ev.target;
      var card = t && t.closest ? t.closest('.t-store__card') : null;
      if (card) upgradeCard(card, true);
    } catch (e) {}
  }

  function boot() {
    initObserver();
    observeAll();
    scanNear();
    startGuards();
    try {
      document.addEventListener('mouseover', onHoverStart, true);
      document.addEventListener('touchstart', onHoverStart, { capture: true, passive: true });
      window.addEventListener('scroll', scanNear, { passive: true });
      window.addEventListener('resize', scanNear);
      window.addEventListener('orientationchange', scanNear);
    } catch (e) {}
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { observeAll(); scanNear(); });
    }
    window.addEventListener('load', function () { observeAll(); scanNear(); });
    var tries = 0;
    var iv = setInterval(function () {
      scanNear();
      observeAll();
      if (++tries > 120) clearInterval(iv);
    }, 300);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==========================================================================
   v132: ПАНЕЛЬ ЛИЧНОГО КАБИНЕТА — ПО ЦЕНТРУ ИКОНКИ И СКРУГЛЕНИЕМ 10px
   --------------------------------------------------------------------------
   Панель — это .tlk-userbar__popup из модуля Tilda Members. Tilda ставит ей
   left/right сама (tma__userbar__calcCoordinatsWidgetPanel): прижимает край
   панели к краю иконки, из-за чего она выглядит «съехавшей».
   Теперь:
   • панель открывается по центру иконки (якорь — кнопка, по которой кликнули:
     иконка профиля в шапке, аватара пользователя и т.п.);
   • если панель не помещается в окно — сдвигается внутрь, отступ 10px от края
     (сначала упирается в правый край, потом в левый);
   • скругление панели — 10px.

   Реализация: точечно перехватываем глобальную функцию Tilda
   tma__userbar__calcCoordinatsWidgetPanel — она вызывается и при открытии,
   и при прокрутке/изменении размера окна. После её расчёта переставляем
   панель по центру. Дополнительно — наблюдатель на появление панели
   (страховка, если Tilda пересчитает позицию иначе).
   ========================================================================== */
(function () {
  'use strict';

  var STYLE_ID = 'stilfy-v132-userbar-style';
  try {
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = 'html body .tlk-userbar__popup { border-radius: 10px !important; }';
      (document.head || document.documentElement).appendChild(st);
    }
  } catch (e) {}

  var RUN_ID = 'stilfy-v132-userbar-center';
  if (window[RUN_ID]) return;
  window[RUN_ID] = true;

  var EDGE = 10;   /* минимальный отступ панели от края окна */
  var lastAnchor = null;

  function setStyle(el, prop, val) {
    try { if (el.style[prop] !== val) el.style[prop] = val; } catch (e) {}
  }

  function getAnchor() {
    try {
      var a = window.tildaMembers && window.tildaMembers.target_widget;
      if (a && a.getBoundingClientRect) return a;
    } catch (e) {}
    try {
      var links = document.querySelectorAll('.t-menuwidgeticons__link_members');
      for (var i = 0; i < links.length; i++) {
        var r = links[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return links[i];
      }
      var ub = document.querySelector('.tlk-userbar__user-image');
      if (ub) return ub;
    } catch (e2) {}
    return null;
  }

  function centerPanel(anchorArg) {
    try {
      if (anchorArg && anchorArg.getBoundingClientRect) lastAnchor = anchorArg;
      var popup = document.querySelector('.tlk-userbar__popup');
      if (!popup) return;
      var cs = window.getComputedStyle(popup);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      var anchor = (lastAnchor && lastAnchor.isConnected) ? lastAnchor : getAnchor();
      if (!anchor || !anchor.getBoundingClientRect) return;
      var ar = anchor.getBoundingClientRect();
      if (ar.width < 1 && ar.height < 1) return;
      var vw = window.innerWidth || document.documentElement.clientWidth || 0;
      if (!vw) return;

      /* если панель шире окна — сужаем, чтобы она влезла */
      var maxW = vw - EDGE * 2;
      if (maxW > 0) setStyle(popup, 'maxWidth', maxW + 'px');

      var pw = popup.getBoundingClientRect().width;
      if (!pw) return;

      var center = ar.left + ar.width / 2;
      var left = center - pw / 2;
      var maxLeft = vw - EDGE - pw;
      if (left > maxLeft) left = maxLeft;       /* не влезает справа — сдвигаем влево */
      if (left < EDGE) left = EDGE;              /* не влезает слева — прижимаем к краю */
      left = Math.round(left);

      setStyle(popup, 'position', 'fixed');
      setStyle(popup, 'left', left + 'px');
      setStyle(popup, 'right', 'auto');
    } catch (e) {}
  }

  /* Перехват функции Tilda */
  function patchCalc() {
    try {
      var fn = window.tma__userbar__calcCoordinatsWidgetPanel;
      if (typeof fn === 'function' && !fn.__stilfyCenter) {
        var patched = function (anchor) {
          var res = fn.apply(this, arguments);
          try { centerPanel(anchor); } catch (e) {}
          return res;
        };
        patched.__stilfyCenter = true;
        window.tma__userbar__calcCoordinatsWidgetPanel = patched;
        return true;
      }
    } catch (e) {}
    return false;
  }

  if (!patchCalc()) {
    var tries = 0;
    var iv = setInterval(function () {
      if (patchCalc() || ++tries > 100) clearInterval(iv);
    }, 200);
  }

  /* Страховка: панель появилась/показана — переставляем по центру */
  try {
    if (typeof MutationObserver === 'function') {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type !== 'attributes') continue;
          var t = m.target;
          if (t && t.nodeType === 1 && t.classList && t.classList.contains('tlk-userbar__popup')) {
            centerPanel();
            return;
          }
        }
      });
      mo.observe(document.documentElement || document, {
        attributes: true, attributeFilter: ['class', 'style'], subtree: true
      });
    }
  } catch (e) {}

  /* окно изменило размер / прокрутка — пересчитать */
  window.addEventListener('resize', function () { try { centerPanel(); } catch (e) {} });
  window.addEventListener('scroll', function () { try { centerPanel(); } catch (e) {} }, { passive: true });

  try { window.__stilfyCenterPanel = centerPanel; } catch (e) {}
})();

})();


;
/* ==========================================================================
   v136: ФУТЕР (блок T420)
   --------------------------------------------------------------------------
   Что делаем:
   • ДЕСКТОП (≥961px): футер — одна строка, всё выровнено по центру по высоте;
     логотип слева, сразу СПРАВА от него — «ИП Лебедев Илья Евгеньевич /
     ИНН: … | ОГРНИП: …»; две колонки ссылок («Правовые документы» и
     «Покупателям») сдвинуты к правому краю.
   • Высота футера уменьшена: меньше вертикальные отступы, компактнее строки.
   • Соц-иконки скрыты — они чёрные на чёрном фоне (не видны), но занимали
     30px + 25px по высоте.
   • ТЕЛЕФОН (≤960px): логотип по центру, под ним реквизиты по центру,
     две колонки ссылок рядом (2 равные колонки), пункты выровнены по левому краю.
   ========================================================================== */
(function () {
  if (window.__stilfyFooterV136) return;
  window.__stilfyFooterV136 = true;

  var CSS_ID = 'stilfy-footer-v136-css';
  var STYLE_CLS = 'stf-ft';

  var CSS = [
    /* ---------------- ДЕСКТОП ---------------- */
    '@media screen and (min-width:961px){',
    '  #t-footer .t420 .t-container{',
    '    display:flex !important; flex-wrap:nowrap !important; align-items:center !important;',
    '    justify-content:flex-start !important; gap:0 !important;',
    '    box-sizing:border-box !important; padding:0 20px !important;',
    '  }',
    '  #t-footer .t420 .t-container::before, #t-footer .t420 .t-container::after{ content:none !important; display:none !important; }',
    '  #t-footer .t420 .stf-group{ display:contents !important; }',
    '  #t-footer .t420 .stf-c4{ display:none !important; }',
    '  #t-footer .t420 .t420__floatbeaker_lr3{ display:none !important; }',

    /* логотип + реквизиты в одну строку */
    '  #t-footer .t420 .stf-c1{',
    '    display:flex !important; align-items:center !important; gap:48px !important;',
    '    flex:0 0 auto !important; float:none !important;',
    '    margin:0 !important; padding:0 !important; width:auto !important; max-width:none !important;',
    '  }',
    '  #t-footer .t420 .stf-c1 .t420__logo-link{ display:block !important; flex:0 0 auto !important; }',
    '  #t-footer .t420 .stf-c1 .t420__logo{ display:block !important; width:100px !important; max-width:100px !important; height:auto !important; }',
    '  #t-footer .t420 .stf-c1 .t-sociallinks{ display:none !important; }',
    '  #t-footer .t420 .stf-c1 .t420__text{',
    '    margin:0 !important; text-align:left !important;',
    '    font-size:12px !important; line-height:1.5 !important;',
    '  }',

    /* две колонки ссылок — к правому краю */
    '  #t-footer .t420 .stf-c2{',
    '    margin:0 0 0 auto !important; padding:0 !important; float:none !important;',
    '    flex:0 0 auto !important; width:292px !important; max-width:292px !important;',
    '    align-self:stretch !important; display:flex !important; flex-direction:column !important;',
    '    justify-content:flex-start !important;',
    '  }',
    '  #t-footer .t420 .stf-c3{',
    '    margin:0 0 0 56px !important; padding:0 !important; float:none !important;',
    '    flex:0 0 auto !important; width:176px !important; max-width:176px !important;',
    '    align-self:stretch !important; display:flex !important; flex-direction:column !important;',
    '    justify-content:flex-start !important;',
    '  }',
    '  #t-footer .t420 .stf-c2 .t420__title, #t-footer .t420 .stf-c3 .t420__title{',
    '    margin:0 0 10px !important; font-size:13px !important; line-height:1.35 !important;',
    '    letter-spacing:0.02em !important; text-transform:none !important;',
    '  }',
    '  #t-footer .t420 .stf-c2 .t420__descr, #t-footer .t420 .stf-c3 .t420__descr{',
    '    font-size:13px !important; line-height:1.45 !important;',
    '  }',
    '  #t-footer .stf-rec{ padding-top:16px !important; padding-bottom:16px !important; }',
    '}',

    /* ---------------- УЗКИЙ ДЕСКТОП (961–1150) ---------------- */
    '@media screen and (min-width:961px) and (max-width:1200px){',
    '  #t-footer .t420 .stf-c1{ gap:24px !important; }',
    '  #t-footer .t420 .stf-c2{ width:252px !important; max-width:252px !important; }',
    '  #t-footer .t420 .stf-c3{ width:140px !important; max-width:140px !important; margin-left:28px !important; }',
    '}',

    /* ---------------- ТЕЛЕФОН / ПЛАНШЕТ ---------------- */
    '@media screen and (max-width:960px){',
    '  #t-footer .t420 .t-container{',
    '    display:grid !important; grid-template-columns:1fr 1fr !important;',
    '    column-gap:16px !important; row-gap:14px !important;',
    '    align-items:start !important; justify-items:center !important;',
    '    box-sizing:border-box !important; padding:0 16px !important;',
    '  }',
    '  #t-footer .t420 .t-container::before, #t-footer .t420 .t-container::after{ content:none !important; display:none !important; }',
    '  #t-footer .t420 .stf-group{ display:contents !important; }',
    '  #t-footer .t420 .stf-c4{ display:none !important; }',
    '  #t-footer .t420 .t420__floatbeaker_lr3{ display:none !important; }',

    /* логотип + реквизиты по центру */
    '  #t-footer .t420 .stf-c1{',
    '    grid-column:1 / -1 !important;',
    '    display:flex !important; flex-direction:column !important; align-items:center !important; gap:8px !important;',
    '    float:none !important; margin:0 !important; padding:0 !important;',
    '    width:100% !important; max-width:100% !important;',
    '  }',
    '  #t-footer .t420 .stf-c1 .t420__logo-link{ display:block !important; }',
    '  #t-footer .t420 .stf-c1 .t420__logo{ display:block !important; width:88px !important; max-width:88px !important; height:auto !important; }',
    '  #t-footer .t420 .stf-c1 .t-sociallinks{ display:none !important; }',
    '  #t-footer .t420 .stf-c1 .t420__text{',
    '    margin:0 !important; text-align:center !important;',
    '    font-size:12px !important; line-height:1.5 !important;',
    '  }',

    /* две колонки ссылок рядом, по центру */
    '  #t-footer .t420 .stf-c2, #t-footer .t420 .stf-c3{',
    '    float:none !important; margin:0 !important; padding:0 !important;',
    '    width:100% !important; max-width:100% !important; text-align:left !important;',
    '  }',
    '  #t-footer .t420 .stf-c2 .t420__title, #t-footer .t420 .stf-c3 .t420__title{',
    '    margin:0 0 8px !important; font-size:12px !important; line-height:1.35 !important;',
    '    letter-spacing:0.02em !important; text-transform:none !important; text-align:left !important;',
    '  }',
    '  #t-footer .t420 .stf-c2 .t420__descr, #t-footer .t420 .stf-c3 .t420__descr{',
    '    font-size:12.5px !important; line-height:1.5 !important; text-align:left !important;',
    '  }',
    '  #t-footer .stf-rec{ padding-top:16px !important; padding-bottom:16px !important; }',
    '}'
  ].join('\n');

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function mark() {
    try {
      var footer = document.getElementById('t-footer');
      if (!footer) return false;
      var root = footer.querySelector('.t420');
      if (!root) return false;

      root.classList.add(STYLE_CLS);

      var cols = root.querySelectorAll('.t420__col');
      for (var i = 0; i < cols.length; i++) {
        cols[i].classList.add('stf-col');
        cols[i].classList.add('stf-c' + (i + 1));
      }

      /* обёртка вокруг 3-й и 4-й колонок (Tilda выводит её без класса) */
      var group = root.querySelector('.t-container > div:not(.t420__col):not(.t420__floatbeaker_lr3)');
      if (group) group.classList.add('stf-group');

      var rec = root.parentNode;
      while (rec && rec !== footer) {
        if (rec.classList && rec.classList.contains('t-rec')) { rec.classList.add('stf-rec'); break; }
        rec = rec.parentNode;
      }
      return true;
    } catch (e) { return false; }
  }

  function boot() {
    injectCSS();
    if (mark()) return;
    var n = 0;
    var iv = setInterval(function () {
      injectCSS();
      if (mark() || ++n > 60) clearInterval(iv);
    }, 300);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


;
/* ==========================================================================
   v138: КАТАЛОГ — КОЛИЧЕСТВО ДОСТУПНЫХ МОДЕЛЕЙ/ЦВЕТОВ НА ВКЛАДКАХ РАЗДЕЛОВ
   v141: нули на вкладках больше не выводятся (пустой раздел — без цифры); счётчики всегда обновляются в фоне
   --------------------------------------------------------------------------
   На вкладках «Все / ФУТБОЛКИ / ЛОНГСЛИВЫ / ХУДИ I СВИТШОТЫ / НОВЫЙ ДРОП»
   показываем цифрой, сколько моделей/цветов есть в наличии прямо сейчас.
   Размеры НЕ учитываем: берём артикул без размера (t-shirt_black_S,
   t-shirt_black_M, t-shirt_black_L → одна модель «t-shirt_black»),
   и считаем её, если хотя бы один размер в наличии (quantity > 0).

   Откуда данные: Tilda API getproductslist (тот же, что у каталога):
   • storepartuid + recid берём из вкладок (data-storepart-link
     «#!/tstore/r/<recid>/c/<storepartuid>»);
   • в ответе у каждого товара есть sku, quantity и partuids — раздел;
   • считаем уникальные базовые артикулы по каждому разделу и всего.

   Оформление: цифра серым сразу после названия вкладки — на чёрных
   вкладках светло-серая, на активной (белой с чёрным текстом) — тёмно-серая.
   ========================================================================== */
(function () {
  'use strict';
  var RUN_ID = 'stilfy-v138-catalog-counts';
  if (window[RUN_ID]) return;
  window[RUN_ID] = true;

  var CSS_ID = 'stilfy-catalog-counts-css';
  var LS_KEY = 'stilfy_catalog_counts_v1';
  var TTL = 5 * 60 * 1000;              /* 5 минут — «сейчас» */
  var SIZE_RE = /_(XS|S|M|L|XL|XXL|2XL|3XL)$/i;

  var counts = null;        /* { ts, root, parts: { uid: n } } */
  var fetchState = { started: false, done: false };

  function norm(s) {
    return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* «t-shirt_black_M» → «t-shirt_black»; артикул без размера — как есть */
  function baseOf(sku) {
    var s = norm(sku).toLowerCase();
    if (!s) return '';
    return s.replace(SIZE_RE, '');
  }

  function injectCSS() {
    if (document.getElementById(CSS_ID)) return;
    try {
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = [
        'html body .js-store-parts-select-container .stilfy-tab-count {',
        '  display: inline-block !important;',
        '  align-self: center !important;',
        '  margin-left: 6px !important;',
        '  font: inherit !important;',
        '  font-size: inherit !important;',
        '  line-height: 1 !important;',
        '  font-variant-numeric: tabular-nums !important;',
        '  opacity: 0.55 !important;',
        '  pointer-events: none !important;',
        '  transition: opacity .18s ease !important;',
        '}',
        'html body .js-store-parts-select-container .js-store-parts-switcher.t-active .stilfy-tab-count,',
        'html body .js-store-parts-select-container .js-store-parts-switcher:hover .stilfy-tab-count {',
        '  opacity: 0.65 !important;',
        '}',
        '@media (max-width: 767.98px) {',
        '  html body .js-store-parts-select-container .t-store__parts-switch-wrapper {',
        '    gap: 6px !important;',
        '  }',
        '  html body .js-store-parts-select-container .js-store-parts-switcher {',
        '    padding: 4px 7px !important;',
        '  }',
        '  html body .js-store-parts-select-container .stilfy-tab-count {',
        '    margin-left: 4px !important;',
        '  }',
        '}',
        '@media (max-width: 359.98px) {',
        '  html body .js-store-parts-select-container .t-store__parts-switch-wrapper {',
        '    gap: 5px !important;',
        '  }',
        '  html body .js-store-parts-select-container .js-store-parts-switcher {',
        '    padding: 4px 6px !important;',
        '  }',
        '  html body .js-store-parts-select-container .stilfy-tab-count {',
        '    margin-left: 3px !important;',
        '  }',
        '}'
      ].join('\n');
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  /* ---- параметры магазина из вкладок ---- */
  function readParams() {
    var root = '', recid = '';
    try {
      var sws = document.querySelectorAll('.js-store-parts-select-container .js-store-parts-switcher');
      for (var i = 0; i < sws.length; i++) {
        var link = sws[i].getAttribute('data-storepart-link') || '';
        var m = /\/r\/(\d+)\/c\/(\d+)/.exec(link);
        if (m) {
          if (!recid) recid = m[1];
          if (!root) root = m[2];
        }
      }
    } catch (e) {}
    if (!root) {
      try {
        var mm = (document.documentElement.innerHTML || '').match(/storepart\s*:\s*['"]?(\d{6,})['"]?/);
        if (mm) root = mm[1];
      } catch (e) {}
    }
    return { root: root, recid: recid };
  }

  /* ---- расчёт по списку товаров API ---- */
  function computeCounts(products, rootUid) {
    var allBases = {};
    var partBases = {};
    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      if (!p) continue;
      var q = p.quantity;
      var qNum = (q === null || q === undefined || q === '') ? NaN : Number(q);
      var inStock = isNaN(qNum) ? true : qNum > 0;   /* нет учёта остатков → считаем, что есть */
      if (!inStock) continue;

      var base = baseOf(p.sku);
      if (!base) base = norm(p.title).toLowerCase();
      if (!base) continue;

      allBases[base] = 1;

      var parts = [];
      try {
        parts = (typeof p.partuids === 'string' && p.partuids) ? JSON.parse(p.partuids) : (p.partuids || []);
      } catch (e) { parts = []; }
      if (Array.isArray(parts)) {
        for (var k = 0; k < parts.length; k++) {
          var uid = String(parts[k]);
          if (!partBases[uid]) partBases[uid] = {};
          partBases[uid][base] = 1;
        }
      }
    }
    var out = { root: Object.keys(allBases).length, parts: {} };
    for (var uid in partBases) if (Object.prototype.hasOwnProperty.call(partBases, uid)) {
      out.parts[uid] = Object.keys(partBases[uid]).length;
    }
    if (rootUid) out.rootUid = String(rootUid);
    return out;
  }

  function loadCache() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (d && typeof d.root === 'number' && d.parts) return d;
    } catch (e) {}
    return null;
  }
  function saveCache() {
    if (!counts) return;
    try { localStorage.setItem(LS_KEY, JSON.stringify(counts)); } catch (e) {}
  }

  /* ---- загрузка списка товаров (постранично, на случай > 200) ---- */
  function fetchCounts() {
    if (fetchState.started) return;
    var prm = readParams();
    if (!prm.root) return;
    fetchState.started = true;

    var host = window.t_store_endpoint || 'store.tildaapi.com';
    var acc = [];
    var maxPages = 30;

    function fetchSlice(slice) {
      if (slice > maxPages) { finish(); return; }
      var url = 'https://' + host + '/api/getproductslist/' +
        '?storepartuid=' + encodeURIComponent(prm.root) +
        '&recid=' + encodeURIComponent(prm.recid || '') +
        '&c=' + Date.now() +
        '&getparts=true&getoptions=true' +
        '&slice=' + slice + '&size=200';
      fetch(url, { credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (data) {
          var batch = (data && Array.isArray(data.products)) ? data.products : [];
          if (!batch.length) { finish(); return; }
          acc = acc.concat(batch);
          var total = data && data.total ? parseInt(data.total, 10) : 0;
          if (batch.length >= 200 && (!total || acc.length < total)) fetchSlice(slice + 1);
          else finish();
        })
        .catch(function () {
          fetchState.started = false;
          if (acc.length) finish(); else decorate();   /* нет сети — показываем кэш/ничего */
        });
    }

    function finish() {
      fetchState.started = false;
      fetchState.done = true;
      counts = computeCounts(acc, prm.root);
      counts.ts = Date.now();
      saveCache();
      decorate();
    }

    fetchSlice(1);
  }

  /* ---- прорисовка цифр на вкладках ---- */
  function uidOf(sw, rootUid) {
    var link = sw.getAttribute('data-storepart-link') || '';
    var m = /\/c\/(\d+)/.exec(link);
    if (m) return m[1] === String(rootUid) ? 'root' : m[1];
    var uid = sw.getAttribute('data-storepart-uid') || '';
    if (/^\d+$/.test(uid)) return uid === String(rootUid) ? 'root' : uid;
    return '';
  }

  function valueFor(key) {
    if (!counts || !key) return null;
    if (key === 'root') return counts.root;
    if (Object.prototype.hasOwnProperty.call(counts.parts, key)) return counts.parts[key];
    var isRootTab = counts.rootUid && key === counts.rootUid;
    if (isRootTab) return counts.root;
    /* v141: раздел пуст или ещё не посчитан — цифру не показываем (раньше возвращали 0) */
    return null;
  }

  function decorate() {
    try {
      var sws = document.querySelectorAll('.js-store-parts-select-container .js-store-parts-switcher');
      if (!sws.length) return;
      var rootUid = (counts && counts.rootUid) || readParams().root;
      for (var i = 0; i < sws.length; i++) {
        var sw = sws[i];
        var key = uidOf(sw, rootUid);
        var val = valueFor(key);
        var span = sw.querySelector('.stilfy-tab-count');
        /* v141: ноль не выводим — у пустого раздела просто нет цифры после названия */
        if (val === null || val === undefined || !(Number(val) > 0)) {
          if (span && span.parentNode) span.parentNode.removeChild(span);
          if (sw.hasAttribute('data-stilfy-count')) sw.removeAttribute('data-stilfy-count');
          continue;
        }

        if (!span) {
          span = document.createElement('span');
          span.className = 'stilfy-tab-count';
          sw.appendChild(span);
        }
        var txt = String(val);
        if (span.textContent !== txt) span.textContent = txt;
        sw.setAttribute('data-stilfy-count', txt);
      }
    } catch (e) {}
  }

  var mo = null;
  function watch() {
    try {
      if (typeof MutationObserver !== 'function' || mo) return;
      var host = document.querySelector('.js-store-parts-select-container');
      if (!host) return;
      mo = new MutationObserver(function () { decorate(); });
      mo.observe(host, { childList: true, subtree: true });
    } catch (e) {}
  }

  var tries = 0;
  function boot() {
    injectCSS();
    counts = loadCache();
    if (counts) decorate();
    watch();

    /* v141: кэш показываем сразу, но список товаров всегда тихо перезапрашиваем в фоне —
       иначе до 5 минут висели нули/старые цифры, если в разделе только что появились товары */
    fetchCounts();

    /* Tilda перерисовывает вкладки после загрузки/переключения — следим */
    var n = 0;
    var iv = setInterval(function () {
      injectCSS();
      decorate();
      watch();
      if (++n > 40) clearInterval(iv);
    }, 400);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ==========================================================================
   v140: КОРЗИНА — ПУСТАЯ КОРЗИНА, ЧЁРНАЯ ЛИНИЯ НЕ ПРИЖАТА К КНОПКЕ
   Боковая корзина (>960px): между списком товаров и кнопкой «Оформить заказ»
   стоит блок «ИТОГО» с отступами (14px + строка + 12px). Когда корзина пуста,
   Tilda прячет «ИТОГО», и линия под списком (.t706__sidebar-products,
   border-bottom) встаёт вплотную к кнопке. Пока товаров в корзине нет —
   даём кнопке отступ сверху, чтобы линия не прилипала к ней.
   ========================================================================== */
(function () {
  'use strict';
  var id = 'stilfy-v140-cart-empty-gap';
  if (document.getElementById(id)) return;
  try {
    var st = document.createElement('style');
    st.id = id;
    st.textContent = [
      '@media (min-width: 961px) {',
      '  html body .t706__sidebar-content:has(.t706__sidebar-products .t706__cartpage-products_empty) .t706__sidebar-bottom,',
      '  html body .t706__sidebar-content:not(:has(.t706__sidebar-products .t706__product)) .t706__sidebar-bottom {',
      '    padding-top: 24px !important;',
      '  }',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();

/* ==========================================================================
   v144/v145: МЕТКА ГРУППЫ («СО СКЛАДА OZON», «ПОД ЗАКАЗ», ...) В КАРТОЧКЕ ТОВАРА (tproduct)
   - в карточке ТОВАРА (страница /tproduct/... и попап товара) метка дублируется
     в тексте — сразу под названием товара (и на ПК, и на мобильном);
   - в сетке каталога метку в текст НЕ дублируем (там она только на фото);
   - v145: на мобильном метка на фото в каталоге (.t-store__card__mark) —
     того же размера, что метка в tproduct (17px / 9.5px / padding 0 8px / 0.06em).
   Откуда берём текст метки (по порядку):
     1) разметка Tilda, если метка есть в самой карточке товара
        (.t-store__prod-popup__mark / .js-store-prod-mark);
     2) данные товара на странице tproduct — var product = {..., "mark": "..."};
     3) карта групп из API/каталога (window.stilfyCartGroups / localStorage).
   Ничего не хардкодим: какая метка проставлена в админке — та и выводится.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyCardMarkV144) return;
  window.__stilfyCardMarkV144 = true;

  var CSS_ID = 'stilfy-v144-card-mark-css';
  var DUP_CLASS = 'stilfy-card-mark-dup';
  var LS_MAP = 'stilfy_group_map_v3';

  var GROUPS = [
    { key: 'ozon',   label: 'СО СКЛАДА OZON',   test: /OZON/i },
    { key: 'stilfy', label: 'СО СКЛАДА STILFY', test: /STILFY/i },
    { key: 'pre',    label: 'ПРЕДЗАКАЗ',        test: /ПРЕД[\s\-_]*ЗАКАЗ/i }
  ];

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = [
        '/* дубль метки в карточке товара (tproduct) — под названием товара */',
        'html body .' + DUP_CLASS + ' {',
        '  display: inline-flex !important;',
        '  width: auto !important;',
        '  max-width: 100% !important;',
        '  height: 20px !important;',
        '  min-height: 20px !important;',
        '  box-sizing: border-box !important;',
        '  align-items: center !important;',
        '  justify-content: center !important;',
        '  padding: 0 10px !important;',
        '  margin: 8px 0 4px 0 !important;',
        '  border-radius: 10px !important;',
        '  background-color: #000000 !important;',
        '  color: #ffffff !important;',
        "  font-family: 'Montserrat', sans-serif !important;",
        '  font-size: 11px !important;',
        '  font-weight: 600 !important;',
        '  line-height: 1 !important;',
        '  letter-spacing: 0.06em !important;',
        '  text-transform: uppercase !important;',
        '  white-space: nowrap !important;',
        '  overflow: hidden !important;',
        '  text-overflow: ellipsis !important;',
        '  text-align: center !important;',
        '}',
        '/* на мобильном метка на фото в каталоге — того же размера, что метка в tproduct */',
        '@media (max-width: 960px) {',
        '  html body .t-store__card .t-store__card__mark {',
        '    height: 17px !important;',
        '    min-height: 17px !important;',
        '    padding: 0 8px !important;',
        '    font-size: 9.5px !important;',
        '    letter-spacing: 0.06em !important;',
        '  }',
        '  html body .' + DUP_CLASS + ' {',
        '    height: 17px !important;',
        '    min-height: 17px !important;',
        '    padding: 0 8px !important;',
        '    margin: 6px 0 4px 0 !important;',
        '    font-size: 9.5px !important;',
        '  }',
        '}'
      ].join('\n');
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function normText(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  function normSku(s) { return String(s || '').trim().toLowerCase(); }
  function normName(s) { return normText(s).toLowerCase(); }

  function groupByMark(mark) {
    var v = normText(mark).toUpperCase();
    if (!v) return '';
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].test.test(v)) return GROUPS[i].label;
    return '';
  }
  function labelByKey(key) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].key === key) return GROUPS[i].label;
    return '';
  }

  /* 1) метка из разметки самой карточки товара (если Tilda её выводит) */
  function markFromCard(card) {
    var el = card.querySelector(
      '.t-store__prod-popup__mark-text, .t-store__product-popup__mark-text,' +
      '.t-store__prod-popup__mark, .t-store__product-popup__mark, .js-store-prod-mark'
    );
    return el ? normText(el.textContent) : '';
  }

  /* 2) данные товара на странице tproduct: var product = {"uid":..., "mark":"..."} */
  var pageProductCache = { at: 0, data: null };
  function pageProduct() {
    var now = Date.now();
    if (pageProductCache.data && now - pageProductCache.at < 2000) return pageProductCache.data;
    var res = null;
    try {
      var scripts = document.querySelectorAll('script');
      for (var i = 0; i < scripts.length; i++) {
        var t = scripts[i].textContent || '';
        var idx = t.indexOf('var product');
        if (idx === -1) continue;
        var eq = t.indexOf('=', idx);
        if (eq === -1) continue;
        var start = t.indexOf('{', eq);
        if (start === -1) continue;
        /* ищем закрывающую скобку с учётом строк и вложенных объектов */
        var depth = 0, inStr = false, esc = false, end = -1;
        for (var k = start; k < t.length; k++) {
          var ch = t.charAt(k);
          if (inStr) {
            if (esc) esc = false;
            else if (ch === '\\') esc = true;
            else if (ch === '"') inStr = false;
            continue;
          }
          if (ch === '"') { inStr = true; continue; }
          if (ch === '{') depth++;
          else if (ch === '}') { depth--; if (depth === 0) { end = k; break; } }
        }
        if (end === -1) continue;
        try {
          var obj = JSON.parse(t.slice(start, end + 1));
          if (obj && typeof obj === 'object' && obj.mark) { res = obj; break; }
        } catch (eParse) {}
      }
    } catch (e) {}
    pageProductCache = { at: now, data: res };
    return res;
  }

  /* 3) карта групп (API / метки карточек) — localStorage и публичное API */
  function labelFromMap(uid, sku, name) {
    try {
      if (window.stilfyCartGroups && typeof window.stilfyCartGroups.groupForProduct === 'function') {
        var r = window.stilfyCartGroups.groupForProduct(uid, sku, name);
        if (r && r.label) return r.label;
      }
    } catch (e) {}
    try {
      var data = JSON.parse(localStorage.getItem(LS_MAP) || 'null');
      if (!data) return '';
      var g = '';
      if (uid && data.uid && data.uid[String(uid)]) g = data.uid[String(uid)];
      if (!g && sku && data.sku && data.sku[normSku(sku)]) g = data.sku[normSku(sku)];
      if (!g && name && data.name && data.name[normName(name)]) g = data.name[normName(name)];
      return g ? labelByKey(g) : '';
    } catch (e) { return ''; }
  }

  function resolveLabel(card) {
    /* v150: в карточке товара выбран размер-предзаказ (-PRE) — метка берётся
       у выбранного артикула, а не у товара, который открыли. */
    try {
      var chosenHost = (card.closest ? card.closest('[data-stilfy-chosen-mark]') : null) ||
        (card.querySelector ? card.querySelector('[data-stilfy-chosen-mark]') : null);
      if (chosenHost) {
        var chosenMark = normText(chosenHost.getAttribute('data-stilfy-chosen-mark'));
        if (chosenMark) return chosenMark;
      }
    } catch (eChosen) {}
    var fromCard = markFromCard(card);
    if (fromCard) return fromCard;

    var uid = card.getAttribute('data-product-uid') || card.getAttribute('data-product-lid') || '';
    if (!uid) {
      var uidEl = card.querySelector('[data-product-uid]');
      if (uidEl) uid = uidEl.getAttribute('data-product-uid') || '';
    }
    var skuEl = card.querySelector('.js-store-prod-sku, .js-product-sku, .t-store__prod-popup__sku, .t-store__product-popup__sku');
    var sku = skuEl ? normSku(skuEl.textContent).replace(/^артикул:?\s*/i, '') : '';
    var nameEl = card.querySelector('.js-store-prod-name, .t-store__prod-popup__name, .t-store__product-popup__name, .t-store__prod-popup__title, .t-store__product-popup__title');
    var name = nameEl ? normText(nameEl.textContent) : '';

    /* 2) данные со страницы tproduct (только если uid совпадает или uid нет) */
    var pp = pageProduct();
    if (pp && pp.mark) {
      if (!uid || !pp.uid || String(pp.uid) === String(uid)) {
        var m = groupByMark(pp.mark) || normText(pp.mark);
        if (m) return m;
      }
    }

    /* 3) карта групп */
    return labelFromMap(uid, sku, name);
  }

  /* карточка товара: страница /tproduct/ и попап товара (НЕ сетка каталога) */
  function productCards() {
    return document.querySelectorAll('.t-store__prod-popup__info, .t-store__product-popup__info');
  }

  function processProductCard(card) {
    if (!card || !card.querySelectorAll) return;
    var title = card.querySelector('.t-store__prod-popup__name, .t-store__product-popup__name, .js-store-prod-name, .js-product-name');
    var dup = card.querySelector('.' + DUP_CLASS);
    var label = resolveLabel(card);
    if (!label || !title || !title.parentNode) {
      if (dup && dup.parentNode) dup.parentNode.removeChild(dup);
      return;
    }
    if (!dup) {
      dup = document.createElement('div');
      dup.className = DUP_CLASS;
      title.parentNode.insertBefore(dup, title.nextSibling);
    } else if (dup.previousSibling !== title) {
      /* название перерисовали — возвращаем метку сразу под него */
      title.parentNode.insertBefore(dup, title.nextSibling);
    }
    if (dup.textContent !== label) dup.textContent = label;
  }

  function syncAll() {
    try {
      injectCSS();
      var cards = productCards();
      for (var i = 0; i < cards.length; i++) processProductCard(cards[i]);
    } catch (e) {}
  }

  var tmr = null;
  function schedule() {
    if (tmr) return;
    tmr = setTimeout(function () { tmr = null; syncAll(); }, 120);
  }

  function boot() {
    injectCSS();
    syncAll();
    try {
      var mo = new MutationObserver(schedule);
      mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    document.addEventListener('tStoreRendered', schedule, true);
    document.addEventListener('catalog:popupShowed', schedule, true);
    window.addEventListener('load', schedule);
    var n = 0;
    var iv = setInterval(function () { injectCSS(); syncAll(); if (++n > 40) clearInterval(iv); }, 400);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==========================================================================
   v147: ЦЕНА И ЗАЧЁРКНУТАЯ ЦЕНА В КАРТОЧКЕ КАТАЛОГА — ОДНОГО РАЗМЕРА
   База — v145 (название товара осталось как было).
   Берём размер цены из v146: 17px / 700 на ПК, 14px на телефоне,
   и выравниваем по нему старую (зачёркнутую) цену: она была 16px через
   .t-name_xs, теперь ровно как цена.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyCardPriceV147) return;
  window.__stilfyCardPriceV147 = true;

  var CSS_ID = 'stilfy-v147-card-price-css';
  var C = 'html body .t-store__card-list > .t-store__card ';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = [
        '/* --- ЦЕНА: 17px / 700 --- */',
        C + '.t-store__card__price.t-store__card__price-item {',
        '  font-size: 17px !important;',
        '  font-weight: 700 !important;',
        '  line-height: 1.2 !important;',
        '}',
        '/* --- ЗАЧЁРКНУТАЯ ЦЕНА: тот же размер и жирность, что у цены --- */',
        C + '.t-store__card__price_old,',
        C + '.t-store__card__price_old.t-store__card__price-item {',
        '  font-size: 17px !important;',
        '  font-weight: 700 !important;',
        '  line-height: 1.2 !important;',
        '}',
        '',
        '@media (max-width: 640px) {',
        '  ' + C + '.t-store__card__price.t-store__card__price-item,',
        '  ' + C + '.t-store__card__price_old,',
        '  ' + C + '.t-store__card__price_old.t-store__card__price-item {',
        '    font-size: 14px !important;',
        '  }',
        '}'
      ].join('\n');
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function boot() {
    injectCSS();
    document.addEventListener('tStoreRendered', injectCSS, true);
    var n = 0;
    var iv = setInterval(function () { injectCSS(); if (++n > 20) clearInterval(iv); }, 400);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==========================================================================
   v148: ЖИРНАЯ ЦЕНА В TPRODUCT (страница товара / попап) И В КОРЗИНЕ
   В карточке каталога цена уже 700 (v147). Здесь то же самое для:
   - tproduct: .t-store__prod-popup__price-item (и .t-store__product-popup__price-item
     — тот же попап на других страницах), вместе с цифрами и валютой внутри,
     а также зачёркнутая цена — чтобы вся цена была одной жирности;
   - корзина (сайдбар .t706__sidebar, окно .t706__cartwin, страница .t706__cartpage):
     суммы товаров и итог — .t706__cartwin-prodamount-price / -currency.
   Размеры не трогаем — только font-weight: 700.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyBoldPriceV148) return;
  window.__stilfyBoldPriceV148 = true;

  var CSS_ID = 'stilfy-v148-bold-price-css';

  var SEL = [
    /* --- tproduct: попап / страница товара --- */
    'html body .t-store__prod-popup__price-item',
    'html body .t-store__product-popup__price-item',
    'html body .t-store__prod-popup__price',
    'html body .t-store__product-popup__price',
    'html body .t-store__prod-popup__price-value',
    'html body .t-store__product-popup__price-value',
    'html body .t-store__prod-popup__price-currency',
    'html body .t-store__product-popup__price-currency',
    'html body .t-store__prod-popup__price_old',
    'html body .t-store__product-popup__price_old',
    /* --- корзина: сумма позиции, «Сумма», «Итого» --- */
    'html body .t706 .t706__cartwin-prodamount-price',
    'html body .t706 .t706__cartwin-prodamount-currency',
    'html body .t706__cartwin-prodamount-price',
    'html body .t706__cartwin-prodamount-currency'
  ];

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.textContent = SEL.join(',\n') + ' {\n  font-weight: 700 !important;\n}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function boot() {
    injectCSS();
    document.addEventListener('tStoreRendered', injectCSS, true);
    var n = 0;
    var iv = setInterval(function () { injectCSS(); if (++n > 20) clearInterval(iv); }, 400);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ==========================================================================
   v155: КОРЗИНА ПРИ ОФОРМЛЕНИИ — БЕЗ СТРОКИ «СУММА», ДОСТАВКА OZON В БЕЛОМ КОНТЕЙНЕРЕ
   v156: контейнер доставки применяется мгновенно (CSS :has + синхронная разметка) — не дёргается при загрузке;
         убрана белая полоска над контейнером и обрезка тени (полоса «ИТОГО» больше не пересекает тень).
   Tilda рисует строки итогов в .t706__cartwin-totalamount-list:
     - «Сумма» (subtotal) — когда к сумме товаров добавилась доставка;
     - «Ozon доставка до ПВЗ» + адрес ПВЗ (внутри .t706__cartwin-totalamount-hint_address);
     - «ИТОГО» (.t706__cartwin-totalamount-row_total).
   Класса-ключа у строк нет, поэтому размечаем их по тексту подписи и по имени
   доставки из window.tcart.delivery.name:
     .stilfy-cart-row-subtotal -> строка «Сумма» скрыта;
     .stilfy-cart-row-delivery -> белый контейнер как карточка товара
       (фон #ffffff, скругление var(--cat-radius), тень var(--cat-shadow), отступы).
   Строки Tilda перерисовывает при каждом изменении корзины — разметку обновляем
   наблюдателем за DOM и по таймеру.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyCartTotalsV156 || window.__stilfyCartTotalsV155) return;
  window.__stilfyCartTotalsV156 = true;
  window.__stilfyCartTotalsV155 = true;

  var CSS_ID = 'stilfy-v156-cart-totals-css';
  var ROW_SEL = '.t706 .t706__cartwin-totalamount-row';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '/* «Сумма» (подытог) — строка убрана: в итогах остаются доставка и ИТОГО */',
        'html body .t706 .t706__cartwin-totalamount-row.stilfy-cart-row-subtotal {',
        '  display: none !important;',
        '}',
        '',
        '/* Доставка (название + адрес ПВЗ) — белый контейнер, как карточка товара в корзине */',
        'html body .t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery {',
        '  box-sizing: border-box !important;',
        '  background-color: #ffffff !important;',
        '  border: 0 !important;',
        '  border-radius: var(--cat-radius, 10px) !important;',
        '  box-shadow: var(--cat-shadow) !important;',
        '  padding: 12px 14px !important;',
        '  margin: 0 0 16px 0 !important;',
        '}',
        '',
        '/* сумма доставки — по правому краю контейнера, как цена в карточке товара */',
        'html body .t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery .t706__cartwin-totalamount-info_value {',
        '  padding-left: 12px !important;',
        '}',
        '',
        '/* ---- v156: вид контейнера применяется сразу при отрисовке строки (без ожидания JS) ---- */',
        'html body .t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address) {',
        '  box-sizing: border-box !important;',
        '  background-color: #ffffff !important;',
        '  border: 0 !important;',
        '  border-radius: var(--cat-radius, 10px) !important;',
        '  box-shadow: var(--cat-shadow) !important;',
        '  padding: 12px 14px !important;',
        '  margin: 0 0 16px 0 !important;',
        '  transition: none !important;',
        '}',
        '',
        '/* ---- v156: тени карточки товара и контейнера доставки стыкуются — белой полоски сверху нет: контейнер встаёт через 12px после карточки ---- */',
        'html body .t706 .t706__cartwin-totalamount-wrap:has(.stilfy-cart-row-delivery),',
        'html body .t706 .t706__cartwin-totalamount-wrap:has(.t706__cartwin-totalamount-hint_address) {',
        '  padding-top: 0 !important;',
        '}',
        'html body .t706 .t706__cartpage-totals:has(.stilfy-cart-row-delivery),',
        'html body .t706 .t706__cartpage-totals:has(.t706__cartwin-totalamount-hint_address) {',
        '  padding-top: 0 !important;',
        '}',
        '',
        '/* ---- v156: ни один контейнер итогов не обрезает тень ---- */',
        'html body .t706 .t706__cartwin-totalamount-wrap,',
        'html body .t706 .t706__cartwin-totalamount-info,',
        'html body .t706 .t706__cartwin-totalamount-list,',
        'html body .t706 .t706__cartwin-totalamount-row,',
        'html body .t706 .t706__cartpage-totals {',
        '  overflow: visible !important;',
        '}',
        '',
        '/* ---- v156: линия над «ИТОГО» не пересекает тень контейнера доставки ---- */',
        'html body .t706 .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        'html body .t706 .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total {',
        '  border-top-color: transparent !important;',
        '  padding-top: 12px !important;',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function norm(s) { return String(s === null || s === undefined ? '' : s).replace(/\s+/g, ' ').trim(); }

  function deliveryName() {
    try {
      if (window.tcart && window.tcart.delivery && window.tcart.delivery.name) {
        return norm(window.tcart.delivery.name);
      }
    } catch (e) {}
    return '';
  }

  function markRows() {
    var rows = document.querySelectorAll(ROW_SEL);
    if (!rows.length) return;
    var dName = deliveryName();
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      /* v157: блок «Ozon доставка до ПВЗ» первого этапа корзины — не строка доставки Tilda */
      if (row.classList.contains('stilfy-step1-delivery')) {
        row.classList.remove('stilfy-cart-row-delivery');
        row.classList.remove('stilfy-cart-row-subtotal');
        continue;
      }
      var isTotal = row.classList.contains('t706__cartwin-totalamount-row_total');
      var labelEl = row.querySelector('.t706__cartwin-totalamount-info_label-text');
      var label = norm(labelEl ? labelEl.textContent : '');
      var hasAddr = !!row.querySelector('.t706__cartwin-totalamount-hint_address');
      var isDelivery = !isTotal && (hasAddr || (dName && label === dName) || /доставк|delivery/i.test(label));
      /* \b в JS не работает с кириллицей (\w — только латиница), конец слова проверяем явно */
      var isSubtotal = !isTotal && !isDelivery && /^(сумма|подытог|subtotal)(\s|:|$)/i.test(label);
      row.classList.toggle('stilfy-cart-row-delivery', isDelivery);
      row.classList.toggle('stilfy-cart-row-subtotal', isSubtotal);
    }
  }

  var timer = null;
  function schedule() {
    /* v156: сначала размечаем синхронно — в колбэке MutationObserver это происходит до отрисовки кадра,
       поэтому строка не успевает «мигнуть» обычной строкой Tilda и контейнер не дёргается */
    markRows();
    if (timer) return;
    timer = setTimeout(function () { timer = null; markRows(); }, 40);
  }

  function start() {
    injectCSS();
    markRows();
    try {
      if (window.MutationObserver) {
        var root = document.querySelector('.t706') || document.body;
        var mo = new MutationObserver(schedule);
        mo.observe(root, { childList: true, subtree: true, characterData: true });
        if (root !== document.body) mo.observe(document.body, { childList: true });
      }
    } catch (e) {}
    document.addEventListener('click', schedule, true);
    document.addEventListener('change', schedule, true);
    window.addEventListener('load', function () { injectCSS(); markRows(); });
    setInterval(markRows, 300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v161: ПЕРВЫЙ ЭТАП КОРЗИНЫ — БЛОК «OZON ДОСТАВКА ДО ПВЗ» КАК ПОСЛЕДНЯЯ КАРТОЧКА ТОВАРА
   Последним элементом списка товаров (.t706__sidebar-products на десктопе /
   .t706__cartpage-products на мобильном) показывается карточка, оформленная
   как карточка товара в корзине: белая, скругление 10px, тень, те же отступы
   и шрифт Montserrat. Слева в колонке миниатюры — иконка посылки (26px),
   текст начинается там же, где названия товаров.
       Ozon доставка до ПВЗ
       Рассчитывается после указания адреса ПВЗ
   Скрывается, когда корзина пуста или открыта форма оформления (шаг 2).
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyStep1DeliveryV161) return;
  window.__stilfyStep1DeliveryV161 = true;

  var CSS_ID = 'stilfy-v161-step1-delivery-css';
  var CLS = 'stilfy-step1-delivery';
  var HIDDEN = 'stilfy-step1-delivery--hidden';
  var TITLE = 'Ozon доставка до ПВЗ';
  var HINT = 'Рассчитывается после указания адреса ПВЗ';
  var ICON_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/>' +
    '<path d="M3 7.5 12 12l9-4.5M12 12v9"/>' +
    '</svg>';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '/* v161: блок «Ozon доставка до ПВЗ» — карточка как у товара в корзине + иконка посылки слева */',
        'html body .t706 .stilfy-step1-delivery.stilfy-step1-delivery--hidden {',
        '  display: none !important;',
        '}',
        'html body .t706 .stilfy-step1-delivery {',
        '  position: relative !important;',
        '  box-sizing: border-box !important;',
        '  width: 100% !important;',
        '  display: block !important;',
        '  background-color: #ffffff !important;',
        '  border: 0 !important;',
        '  border-radius: var(--cat-radius, 10px) !important;',
        '  box-shadow: var(--cat-shadow) !important;',
        '  padding: 12px 10px 12px 12px !important;',
        '  margin: 0 0 12px 0 !important;',
        '  transition: none !important;',
        '}',
        '/* иконка посылки в колонке миниатюры товара (78px), по центру колонки */',
        'html body .t706 .stilfy-step1-delivery .stilfy-step1-delivery__icon {',
        '  position: absolute !important;',
        '  left: 12px !important;',
        '  top: 50% !important;',
        '  transform: translateY(-50%) !important;',
        '  width: 78px !important;',
        '  display: flex !important;',
        '  align-items: center !important;',
        '  justify-content: center !important;',
        '  color: #000000 !important;',
        '  line-height: 0 !important;',
        '  pointer-events: none !important;',
        '}',
        'html body .t706 .stilfy-step1-delivery .stilfy-step1-delivery__icon svg {',
        '  display: block !important;',
        '  width: 26px !important;',
        '  height: 26px !important;',
        '}',
        '/* текст начинается там же, где названия товаров: 12px padding + 78px колонка фото */',
        'html body .t706 .stilfy-step1-delivery .t706__cartwin-totalamount-info_label {',
        '  display: block !important;',
        '  flex: 1 1 auto !important;',
        '  min-width: 0 !important;',
        '  text-align: left !important;',
        '  padding-left: 78px !important;',
        '}',
        'html body .t706 .stilfy-step1-delivery .t706__cartwin-totalamount-info_label-text {',
        '  display: block !important;',
        '  font-family: Montserrat, Arial, sans-serif !important;',
        '  font-size: 13px !important;',
        '  font-weight: 600 !important;',
        '  line-height: 1.3 !important;',
        '  letter-spacing: normal !important;',
        '  text-transform: none !important;',
        '  color: #000000 !important;',
        '  margin: 0 !important;',
        '  padding: 0 !important;',
        '}',
        'html body .t706 .stilfy-step1-delivery .stilfy-step1-delivery__hint {',
        '  display: block !important;',
        '  margin: 0 !important;',
        '  font-family: Montserrat, Arial, sans-serif !important;',
        '  font-size: 11px !important;',
        '  font-weight: 400 !important;',
        '  line-height: 1.3 !important;',
        '  letter-spacing: normal !important;',
        '  color: #000000 !important;',
        '  opacity: .7 !important;',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function hasClass(el, c) {
    return !!(el && el.classList && el.classList.contains(c));
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    if (!el.getClientRects().length) return false;
    var cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
    var r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  }

  function hasProducts() {
    try {
      if (window.tcart && window.tcart.products && window.tcart.products.length > 0) return true;
    } catch (e) {}
    var cards = document.querySelectorAll('.t706__product[data-cart-product-i]');
    for (var i = 0; i < cards.length; i++) {
      if (isVisible(cards[i])) return true;
    }
    return false;
  }

  function checkoutFormVisible() {
    var forms = document.querySelectorAll('.t706 .t706__cartpage-form');
    for (var i = 0; i < forms.length; i++) {
      if (isVisible(forms[i])) return true;
    }
    return false;
  }

  function makeBlock(mode) {
    var row = document.createElement('div');
    row.className = CLS + ' ' + HIDDEN;
    row.setAttribute('data-stilfy-step1-delivery', mode);

    var icon = document.createElement('span');
    icon.className = CLS + '__icon';
    icon.innerHTML = ICON_SVG;

    var label = document.createElement('div');
    label.className = 't706__cartwin-totalamount-info_label';

    var txt = document.createElement('span');
    txt.className = 't706__cartwin-totalamount-info_label-text';
    txt.textContent = TITLE;

    var hint = document.createElement('div');
    hint.className = 't706__cartwin-totalamount-hint ' + CLS + '__hint';
    hint.textContent = HINT;

    label.appendChild(txt);
    label.appendChild(hint);
    row.appendChild(icon);
    row.appendChild(label);
    return row;
  }

  /* блок — последний элемент ВНУТРИ списка товаров; если Tilda перерисовала список — ставим заново */
  function ensureInside(productsSel, mode) {
    var list = document.querySelector(productsSel);
    if (!list) return null;
    var b = null;
    for (var i = 0; i < list.children.length; i++) {
      if (hasClass(list.children[i], CLS)) { b = list.children[i]; break; }
    }
    if (!b) b = makeBlock(mode);
    if (list.lastElementChild !== b) {
      list.appendChild(b);
    }
    return b;
  }

  function setShown(el, show) {
    if (!el) return;
    if (show) el.classList.remove(HIDDEN);
    else el.classList.add(HIDDEN);
  }

  function sync() {
    var step1 = !checkoutFormVisible();
    var has = hasProducts();

    var sbList = document.querySelector('.t706__sidebar-products');
    if (sbList && isVisible(sbList)) {
      var sb = ensureInside('.t706__sidebar-products', 'sidebar');
      setShown(sb, step1 && has);
    }

    var cpList = document.querySelector('.t706__cartpage-products');
    if (cpList && isVisible(cpList)) {
      var cp = ensureInside('.t706__cartpage-products', 'cartpage');
      setShown(cp, step1 && has);
    }
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; sync(); }, 40);
  }

  function start() {
    injectCSS();
    sync();
    try {
      if (window.MutationObserver) {
        var root = document.querySelector('.t706') || document.body;
        var mo = new MutationObserver(schedule);
        mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style'] });
        if (root !== document.body) mo.observe(document.body, { childList: true });
      }
    } catch (e) {}
    document.addEventListener('click', schedule, true);
    document.addEventListener('change', schedule, true);
    window.addEventListener('load', schedule);
    setInterval(sync, 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v163: ШАГ ОФОРМЛЕНИЯ (ШАГ 2) — СТРОКА «OZON ДОСТАВКА ДО ПВЗ» С АДРЕСОМ ПВЗ
   Tilda рисует строку доставки в итогах (.t706__cartwin-totalamount-row)
   с подсказкой-адресом .t706__cartwin-totalamount-hint_address.
   Оформляем её точно как карточку «Ozon доставка до ПВЗ» первого этапа (v161):
   белая, скругление 10px, тень, отступы 12px 10px 12px 12px, margin 0 0 12px;
   слева в колонке 78px — та же иконка коробки 26px по центру;
   заголовок Montserrat 13px / 600, подпись (адрес ПВЗ) Montserrat 11px / 400, opacity .7.
   Надпись «Рассчитывается...» тут не нужна — здесь уже показывается адрес.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyStep2DeliveryV163) return;
  window.__stilfyStep2DeliveryV163 = true;

  var CSS_ID = 'stilfy-v163-step2-delivery-css';
  var BOX_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000000' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z'/%3E%3Cpath d='M3 7.5 12 12l9-4.5M12 12v9'/%3E%3C/svg%3E";

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '/* v163: строка «Ozon доставка до ПВЗ» (с адресом ПВЗ) на шаге оформления — карточка как на шаге 1 */',
        'html body .t706.t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery,',
        'html body .t706.t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address) {',
        '  position: relative !important;',
        '  box-sizing: border-box !important;',
        '  display: flex !important;',
        '  align-items: center !important;',
        '  background-color: #ffffff !important;',
        '  border: 0 !important;',
        '  border-radius: var(--cat-radius, 10px) !important;',
        '  box-shadow: var(--cat-shadow) !important;',
        '  padding: 12px 10px 12px 12px !important;',
        '  margin: 0 0 12px 0 !important;',
        '  transition: none !important;',
        '}',
        '/* иконка коробки в колонке 78px слева, по центру колонки и по вертикали карточки */',
        'html body .t706.t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery::before,',
        'html body .t706.t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address)::before {',
        '  content: "" !important;',
        '  position: absolute !important;',
        '  left: 12px !important;',
        '  top: 0 !important;',
        '  bottom: 0 !important;',
        '  width: 78px !important;',
        '  background: url("' + BOX_SVG + '") center / 26px 26px no-repeat !important;',
        '  pointer-events: none !important;',
        '}',
        '/* текст начинается там же, где названия товаров: 12px padding + 78px колонка фото */',
        'html body .t706.t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery .t706__cartwin-totalamount-info_label,',
        'html body .t706.t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address) .t706__cartwin-totalamount-info_label {',
        '  padding-left: 78px !important;',
        '  text-align: left !important;',
        '  min-width: 0 !important;',
        '}',
        '/* заголовок «Ozon доставка до ПВЗ» — как на первом этапе */',
        'html body .t706.t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery .t706__cartwin-totalamount-info_label-text,',
        'html body .t706.t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address) .t706__cartwin-totalamount-info_label-text {',
        '  display: block !important;',
        '  font-family: Montserrat, Arial, sans-serif !important;',
        '  font-size: 13px !important;',
        '  font-weight: 600 !important;',
        '  line-height: 1.3 !important;',
        '  letter-spacing: normal !important;',
        '  text-transform: none !important;',
        '  color: #000000 !important;',
        '  margin: 0 !important;',
        '  padding: 0 !important;',
        '}',
        '/* адрес ПВЗ — как подпись на первом этапе */',
        'html body .t706.t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery .t706__cartwin-totalamount-hint_address,',
        'html body .t706.t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address) .t706__cartwin-totalamount-hint_address {',
        '  display: block !important;',
        '  margin: 0 !important;',
        '  font-family: Montserrat, Arial, sans-serif !important;',
        '  font-size: 11px !important;',
        '  font-weight: 400 !important;',
        '  line-height: 1.3 !important;',
        '  letter-spacing: normal !important;',
        '  text-transform: none !important;',
        '  color: #000000 !important;',
        '  opacity: .7 !important;',
        '}',
        '/* сумма доставки — по правому краю карточки */',
        'html body .t706.t706 .t706__cartwin-totalamount-row.stilfy-cart-row-delivery .t706__cartwin-totalamount-info_value,',
        'html body .t706.t706 .t706__cartwin-totalamount-row:has(.t706__cartwin-totalamount-hint_address) .t706__cartwin-totalamount-info_value {',
        '  padding-left: 12px !important;',
        '  white-space: nowrap !important;',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function boot() {
    injectCSS();
    /* Tilda перерисовывает итоги при каждом изменении корзины/доставки — просто доливаем CSS */
    document.addEventListener('tStoreRendered', injectCSS, true);
    var n = 0;
    var iv = setInterval(function () { injectCSS(); if (++n > 20) clearInterval(iv); }, 400);
  }

  if (document.body) boot();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==========================================================================
   v164: МОБИЛЬНЫЙ ШАГ ОФОРМЛЕНИЯ (<=960px)
   1) Убрана чёрная линия (border-top) контейнера .t706__cartpage-totals,
      которая шла прямо над карточкой «Ozon доставка до ПВЗ».
   2) Строка «ИТОГО ... 3 290 р» убрана из верхнего блока (над формой) и
      показана в форме после чекбокса «Согласие на обработку персональных
      данных», перед кнопкой «Оформить заказ».
   Оригинальная строка Tilda остаётся в списке (скрыта) — Tilda ищет её при
   перерисовке, поэтому в форму вставляется её клон, синхронизируемый по
   содержимому (цена/сумма обновляются).
   На десктопе (>960px) ничего не меняется.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyMobileTotalsV164) return;
  window.__stilfyMobileTotalsV164 = true;

  var CSS_ID = 'stilfy-v164-mobile-totals-css';
  var HIDE = 'stilfy-mobile-total-hide';
  var CLONE = 'stilfy-mobile-total';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '@media (max-width: 960px) {',
        '  /* 1) чёрная линия над карточкой «Ozon доставка до ПВЗ» на шаге оформления */',
        '  html body .t706 .t706__cartpage-totals:has(.stilfy-cart-row-delivery),',
        '  html body .t706 .t706__cartpage-totals:has(.t706__cartwin-totalamount-hint_address) {',
        '    border-top: 0 !important;',
        '  }',
        '  /* 2) «ИТОГО» сверху (в списке итогов) — скрыто на шаге оформления */',
        '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-row_total.stilfy-mobile-total-hide {',
        '    display: none !important;',
        '  }',
        '  /* 2) «ИТОГО» в форме — после согласия на обработку данных, перед кнопкой */',
        '  html body .t706 .stilfy-mobile-total {',
        '    display: flex !important;',
        '    align-items: baseline !important;',
        '    justify-content: space-between !important;',
        '    box-sizing: border-box !important;',
        '    width: 100% !important;',
        '    margin: 20px 0 0 0 !important;',
        '    padding: 0 !important;',
        '    border: 0 !important;',
        '  }',
        '  html body .t706 .stilfy-mobile-total .t706__cartwin-totalamount-info_label,',
        '  html body .t706 .stilfy-mobile-total .t706__cartwin-totalamount-info_value {',
        '    display: block !important;',
        '  }',
        '  html body .t706 .stilfy-mobile-total .t706__cartwin-totalamount-label {',
        '    font-family: Montserrat, Arial, sans-serif !important;',
        '    font-size: 16px !important;',
        '    font-weight: 600 !important;',
        '    line-height: 1.2 !important;',
        '    color: #000000 !important;',
        '  }',
        '  html body .t706 .stilfy-mobile-total .t706__cartwin-prodamount-price,',
        '  html body .t706 .stilfy-mobile-total .t706__cartwin-prodamount-currency,',
        '  html body .t706 .stilfy-mobile-total .t706__cartwin-totalamount {',
        '    font-family: Montserrat, Arial, sans-serif !important;',
        '    font-size: 16px !important;',
        '    font-weight: 700 !important;',
        '    line-height: 1.2 !important;',
        '    color: #000000 !important;',
        '  }',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function isMobile() {
    try {
      return !!(window.matchMedia && window.matchMedia('(max-width: 960px)').matches);
    } catch (e) { return false; }
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  }

  function origRow() {
    return document.querySelector('.t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total');
  }

  function formRoot() {
    return document.querySelector('.t706__cartpage-form .t-form__inputsbox') ||
           document.querySelector('.t706__cartpage-form');
  }

  function anchor() {
    var form = document.querySelector('.t706__cartpage-form');
    if (!form) return null;
    var submit = form.querySelector('.t-form__submit');
    if (submit) return submit;
    var groups = form.querySelectorAll('.t-input-group_cb');
    if (groups.length) return groups[groups.length - 1].nextElementSibling || null;
    return null;
  }

  function removeClone() {
    var c = document.querySelector('.' + CLONE);
    if (c && c.parentNode) c.parentNode.removeChild(c);
  }

  function sync() {
    var mobile = isMobile();
    var form = document.querySelector('.t706__cartpage-form');
    var step2 = !!form && isVisible(form);

    if (!mobile || !step2) {
      removeClone();
      var o0 = origRow();
      if (o0) o0.classList.remove(HIDE);
      return;
    }

    var orig = origRow();
    var clone = document.querySelector('.' + CLONE);

    if (!orig) {
      if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
      return;
    }

    if (!orig.classList.contains(HIDE)) orig.classList.add(HIDE);

    if (!clone) {
      clone = orig.cloneNode(true);
      clone.className = CLONE + ' t706__cartwin-totalamount-row t706__cartwin-totalamount-row_total';
      clone.removeAttribute('id');
      var ids = clone.querySelectorAll('[id]');
      for (var i = 0; i < ids.length; i++) ids[i].removeAttribute('id');
      var root = formRoot();
      var a = anchor();
      if (root) {
        if (a && a.parentNode) a.parentNode.insertBefore(clone, a);
        else root.appendChild(clone);
      }
    } else {
      /* обновляем цену/сумму по оригиналу */
      var html = orig.innerHTML;
      if (clone.__srcHtml !== html) {
        clone.__srcHtml = html;
        clone.innerHTML = html;
      }
      /* возвращаем на место, если Tilda перерисовала форму */
      var a2 = anchor();
      var root2 = formRoot();
      if (a2 && a2.parentNode) {
        if (clone.nextElementSibling !== a2) a2.parentNode.insertBefore(clone, a2);
      } else if (root2 && clone.parentNode !== root2) {
        root2.appendChild(clone);
      }
    }
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; sync(); }, 40);
  }

  function start() {
    injectCSS();
    sync();
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(schedule);
        var root = document.querySelector('.t706') || document.body;
        mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style'] });
      }
    } catch (e) {}
    window.addEventListener('resize', schedule);
    document.addEventListener('click', schedule, true);
    document.addEventListener('change', schedule, true);
    setInterval(sync, 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v165: МОБИЛЬНЫЙ ПЕРВЫЙ ЭТАП КОРЗИНЫ (<=960px) — ОДНА ПОЛОСКА НАД ИТОГАМИ
   Внизу корзины на мобильном рисовались ДВЕ линии:
     1) жирная чёрная — border-top блока .t706__cartpage-totals (наша, оставляем);
     2) тонкая серая — border-top у строки «ИТОГО» внутри
        .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total
        (стиль Tilda 1px rgba(0,0,0,.1)); она то появлялась, то исчезала
        при перерисовке итогов (промокод/доставка/количество) — отсюда «дёрганье»;
     3) плюс серая тень ::after блока итогов (sticky-состояние Tilda).
   Оставляем только жирную линию, внутренние линии и тень убираем.
   Шаг оформления (v164) не меняем: там у карточки доставки линия сверху
   по-прежнему отключена, а «ИТОГО» стоит в форме после согласия.
   На десктопе (>960px) ничего не меняется.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyMobileOneLineV165) return;
  window.__stilfyMobileOneLineV165 = true;

  var CSS_ID = 'stilfy-v165-mobile-one-line-css';

  function injectCSS() {
    try {
      if (!document.getElementById(CSS_ID)) {
        var st = document.createElement('style');
        st.id = CSS_ID;
        st.type = 'text/css';
        st.appendChild(document.createTextNode([
          '@media (max-width: 960px) {',
          '  /* 1) жирная линия над итогами — оставляем (первый этап корзины) */',
          '  html body .t706 .t706__cartpage-totals {',
          '    border-top: 1px solid #000000 !important;',
          '    box-shadow: none !important;',
          '    transition: none !important;',
          '  }',
          '  /* шаг оформления: над карточкой доставки линию не рисуем (как в v164) */',
          '  html body .t706 .t706__cartpage-totals:has(.stilfy-cart-row-delivery),',
          '  html body .t706 .t706__cartpage-totals:has(.t706__cartwin-totalamount-hint_address) {',
          '    border-top: 0 !important;',
          '  }',
          '  /* 2) вторая, тонкая серая полоска — border-top у строк итогов — убрана */',
          '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row,',
          '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total {',
          '    border-top: 0 !important;',
          '    transition: none !important;',
          '  }',
          '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total {',
          '    padding-top: 0 !important;',
          '  }',
          '  /* 3) серая тень-полоска блока итогов (::after в sticky-состоянии) — убрана */',
          '  html body .t706 .t706__cartpage-totals::after,',
          '  html body .t706 .t706__cartpage-totals.is-pinned::after {',
          '    display: none !important;',
          '    opacity: 0 !important;',
          '    transition: none !important;',
          '  }',
          '}'
        ].join('\n')));
        (document.head || document.documentElement).appendChild(st);
      }
    } catch (e) {}
  }

  function start() {
    injectCSS();
    /* Tilda может заменять <style> при перерисовке — доливаем периодически */
    setInterval(injectCSS, 800);
    document.addEventListener('click', injectCSS, true);
    document.addEventListener('change', injectCSS, true);
    window.addEventListener('resize', injectCSS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v166: ПК (>=961px) — ПОЛОСКА ПЕРЕД «ИТОГО» В КОРЗИНЕ ОСТАЁТСЯ ВСЕГДА
   Причина «мигания»: Tilda рисует линию над «ИТОГО» как
   border-top: 1px solid rgba(0,0,0,.1) у .t706__cartwin-totalamount-row_total.
   Наша правка v156 делала её transparent, когда в списке есть строка доставки
   (:has(.stilfy-cart-row-delivery) / :has(.t706__cartwin-totalamount-hint_address)).
   Класс доставки вешается скриптом после перерисовки итогов Tilda — между
   отрисовкой и разметкой линия успевала показаться и пропасть.
   Теперь на ПК линия над «ИТОГО» зафиксирована видимой (как у Tilda по
   умолчанию, 1px rgba(0,0,0,.1)) и не зависит от класса доставки.
   Мобильный (<=960px) не меняется: там одна жирная линия блока итогов (v165).
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyDesktopTotalLineV166) return;
  window.__stilfyDesktopTotalLineV166 = true;

  var CSS_ID = 'stilfy-v166-desktop-total-line-css';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '@media (min-width: 961px) {',
        '  /* линия над «ИТОГО» — всегда видима (в т.ч. когда есть строка доставки) */',
        '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total,',
        '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706 .t706__cartpage-totals .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706 .t706__sidebar .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total,',
        '  html body .t706 .t706__sidebar .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706 .t706__sidebar .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total {',
        '    border-top: 1px solid rgba(0, 0, 0, 0.1) !important;',
        '    border-top-color: rgba(0, 0, 0, 0.1) !important;',
        '    padding-top: 20px !important;',
        '    transition: none !important;',
        '  }',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function start() {
    injectCSS();
    setInterval(injectCSS, 800);
    document.addEventListener('click', injectCSS, true);
    document.addEventListener('change', injectCSS, true);
    window.addEventListener('resize', injectCSS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v167: ПК (>=961px) — УБИРАЕМ ЛИНИЮ ПОД СПИСКОМ ТОВАРОВ НА 1-М ЭТАПЕ КОРЗИНЫ
   В корзине-сайдбаре у .t706__sidebar-products была border-bottom: 1px solid #000
   (задавалась нашим же блоком для сайдбара). После v166 над «ИТОГО» появилась
   наша линия (border-top у .t706__cartwin-totalamount-row_total), и внизу
   стало две полоски: под товарами и над итогом.
   Теперь при наличии товаров в корзине (1-й этап) линия под списком убрана —
   остаётся только одна линия над «ИТОГО».
   Пустая корзина — без изменений (линия под списком остаётся, как было).
   Мобильный (<=960px) не меняется.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyDesktopNoProductsBorderV167) return;
  window.__stilfyDesktopNoProductsBorderV167 = true;

  var CSS_ID = 'stilfy-v167-desktop-no-products-border-css';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '@media (min-width: 961px) {',
        '  html body .t706 .t706__sidebar-products:has(> .t706__product),',
        '  html body .t706 .t706__sidebar-products:not(:has(.t706__cartpage-products_empty)) {',
        '    border-bottom: 0 none transparent !important;',
        '  }',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function start() {
    injectCSS();
    setInterval(injectCSS, 800);
    document.addEventListener('click', injectCSS, true);
    document.addEventListener('change', injectCSS, true);
    window.addEventListener('resize', injectCSS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v168: ПК (>=961px) — ЖИРНАЯ ЛИНИЯ ПОД СПИСКОМ ТОВАРОВ ОСТАЁТСЯ ВСЕГДА,
   ТОНКАЯ ЛИНИЯ НАД «ИТОГО» УБРАНА
   v167 ошибочно убрал жирную линию (border-bottom: 1px solid #000 у
   .t706__sidebar-products) при наличии товаров. Возвращаем её всегда —
   в т.ч. с товарами и с карточкой доставки.
   Линия над «ИТОГО» (border-top у .t706__cartwin-totalamount-row_total,
   которую включал v166) убирается полностью на ПК.
   Мобильный (<=960px) не меняется.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyDesktopThickLineV168) return;
  window.__stilfyDesktopThickLineV168 = true;

  var CSS_ID = 'stilfy-v168-desktop-thick-line-css';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '@media (min-width: 961px) {',
        '  /* жирная линия под списком товаров — всегда */',
        '  html body .t706.t706 .t706__sidebar-products,',
        '  html body .t706.t706 .t706__sidebar-products:has(> .t706__product),',
        '  html body .t706.t706 .t706__sidebar-products:has(.stilfy-step1-delivery),',
        '  html body .t706.t706 .t706__sidebar-products:not(:has(.t706__cartpage-products_empty)) {',
        '    border-bottom: 1px solid #000000 !important;',
        '  }',
        '  /* тонкая линия над «ИТОГО» — убрать */',
        '  html body .t706.t706 .t706__sidebar .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__sidebar .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__sidebar .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__cartpage-totals .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__cartpage-totals .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total {',
        '    border-top: 0 none transparent !important;',
        '    border-top-color: transparent !important;',
        '    padding-top: 12px !important;',
        '    transition: none !important;',
        '  }',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function start() {
    injectCSS();
    setInterval(injectCSS, 800);
    document.addEventListener('click', injectCSS, true);
    document.addEventListener('change', injectCSS, true);
    window.addEventListener('resize', injectCSS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==========================================================================
   v169: ПК (>=961px) — «ИТОГО» И ЦЕНА В ПРЕДЕЛАХ КАРТОЧЕК ТОВАРА И ДОСТАВКИ
   Строка «ИТОГО» (.t706__cartwin-totalamount-row_total) растягивалась на всю
   ширину списка итогов без боковых отступов: подпись начиналась у внешнего
   края карточек (12px левее текста в них), а цена доходила до внешнего края
   (10px правее цены товара/доставки).
   Теперь у строки «ИТОГО» те же боковые отступы, что у карточек
   (12px слева, 10px справа, box-sizing: border-box): подпись — по левому
   краю контента карточек, цена — по правому краю колонки цен товара и доставки.
   Работает и в сайдбаре (шаг 1), и в корзине-странице (шаг 2) на ПК.
   Мобильный (<=960px) не меняется.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__stilfyDesktopTotalAlignedV169) return;
  window.__stilfyDesktopTotalAlignedV169 = true;

  var CSS_ID = 'stilfy-v169-desktop-total-aligned-css';

  function injectCSS() {
    try {
      if (document.getElementById(CSS_ID)) return;
      var st = document.createElement('style');
      st.id = CSS_ID;
      st.type = 'text/css';
      st.appendChild(document.createTextNode([
        '@media (min-width: 961px) {',
        '  html body .t706.t706 .t706__sidebar .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__cartpage-totals .t706__cartwin-totalamount-list > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__sidebar .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__cartpage-totals .t706__cartwin-totalamount-list:has(.stilfy-cart-row-delivery) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__sidebar .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total,',
        '  html body .t706.t706 .t706__cartpage-totals .t706__cartwin-totalamount-list:has(.t706__cartwin-totalamount-hint_address) > .t706__cartwin-totalamount-row_total {',
        '    box-sizing: border-box !important;',
        '    width: 100% !important;',
        '    max-width: 100% !important;',
        '    padding-left: 12px !important;',
        '    padding-right: 10px !important;',
        '  }',
        '}'
      ].join('\n')));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function start() {
    injectCSS();
    setInterval(injectCSS, 800);
    document.addEventListener('click', injectCSS, true);
    document.addEventListener('change', injectCSS, true);
    window.addEventListener('resize', injectCSS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
