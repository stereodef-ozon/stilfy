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
 *    <script src="https://cdn.jsdelivr.net/gh/stereodef-ozon/stilfy@main/stilfy-docs-v12.js?v=1"></script>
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
'<h2>Публичная оферта интернет-магазина STILFY</h2>' +
              '<p class="sfd-doc-sub">(договор розничной купли-продажи товаров дистанционным способом)</p>' +
              '<p class="sfd-doc-meta">Версия 1.0 · действует с 18 декабря 2026 г.</p>' +
              '<h3>1. Термины и определения</h3>' +
              '<p>В настоящей Публичной оферте (далее — «Оферта») используются следующие термины:</p>' +
              '<p>1.1. Интернет-магазин — сайт Продавца, расположенный в сети Интернет по адресу: <a href="https://stilfy.ru">https://stilfy.ru</a>, через который осуществляется продажа Товаров дистанционным способом, а также размещена информация об ассортименте, условиях оплаты, доставки, возврата и обмена.</p>' +
              '<p>1.2. Продавец — Индивидуальный предприниматель Лебедев Илья Евгеньевич, ОГРНИП 322120000018647, ИНН 121605143964.</p>' +
              '<p>1.3. Покупатель — полностью дееспособное физическое лицо, оформившее Заказ в Интернет-магазине Продавца и приобретающее Товар для личных, семейных, домашних и иных нужд, не связанных с предпринимательской деятельностью.</p>' +
              '<p>1.4. Получатель — Покупатель или иное лицо, указанное Покупателем при оформлении Заказа, принимающее Товар.</p>' +
              '<p>1.5. Товар — одежда, аксессуары и иные изделия, представленные на Сайте и предназначенные для продажи.</p>' +
              '<p>1.6. Заказ — оформленный запрос Покупателя на приобретение и доставку выбранных Товаров по указанному адресу.</p>' +
              '<p>1.7. Служба доставки — сторонняя организация, осуществляющая доставку Товара по поручению Продавца.</p>' +
              '<p>1.8. Акцепт оферты — полное и безоговорочное согласие Покупателя с условиями настоящей Оферты, выраженное путем оформления Заказа на Сайте.</p>' +
              '<h3>2. Общие положения</h3>' +
              '<p>2.1. Настоящая Оферта регулирует порядок розничной купли-продажи товаров дистанционным способом между Продавцом и Покупателем.</p>' +
              '<p>2.2. Оформление Заказа в Интернет-магазине означает, что Покупатель ознакомился и согласен с условиями Оферты, а также с Политикой конфиденциальности и условиями оплаты, доставки, возврата и обмена.</p>' +
              '<p>2.3. Продавец вправе вносить изменения в Оферту без предварительного уведомления. Новая редакция вступает в силу с момента её публикации на Сайте.</p>' +
              '<h3>3. Предмет договора</h3>' +
              '<p>3.1. Продавец обязуется передать в собственность Покупателя Товар, а Покупатель — принять и оплатить его на условиях настоящей Оферты.</p>' +
              '<p>3.2. Продажа осуществляется по территории Российской Федерации.</p>' +
              '<h3>4. Оформление заказа</h3>' +
              '<p>4.1. Заказ оформляется Покупателем самостоятельно через Сайт.</p>' +
              '<p>4.2. При оформлении Заказа Покупатель обязан указать достоверные данные:</p>' +
              '<ul><li>ФИО;</li><li>номер телефона;</li><li>e-mail;</li><li>адрес доставки.</li></ul>' +
              '<p>4.3. Продавец не несёт ответственности за последствия, вызванные неверным указанием данных Покупателем.</p>' +
              '<p>4.4. Заказ считается принятым автоматически после успешной оплаты на Сайте.</p>' +
              '<h3>5. Цена и оплата</h3>' +
              '<p>5.1. Цена Товара указана на Сайте в рублях РФ и включает все налоги.</p>' +
              '<p>5.2. Стоимость доставки указывается отдельно и зависит от региона.</p>' +
              '<p>5.3. Оплата возможна онлайн банковскими картами и через Систему быстрых платежей (СБП) через платёжный сервис Т-Банк Эквайринг.</p>' +
              '<h3>6. Доставка</h3>' +
              '<p>6.1. Доставка осуществляется службой Ozon Доставка. Доступные способы отправки отображаются при оформлении заказа: со склада Ozon (отправка до 7 рабочих дней), со склада STILFY (отправка до 7 рабочих дней), предзаказ (изготовление до 20 рабочих дней).</p>' +
              '<p>6.2. Сроки и стоимость доставки зависят от региона и выбранного способа.</p>' +
              '<p>6.3. Риск случайной утраты или повреждения Товара переходит к Покупателю с момента передачи Товара Службе доставки.</p>' +
              '<p>6.4. При получении Товара Покупатель обязан проверить его внешний вид, количество и комплектность.</p>' +
              '<h3>7. Возврат и обмен</h3>' +
              '<p>7.1. Возврат и обмен Товара надлежащего качества возможен в течение 14 календарных дней с момента получения, при сохранении товарного вида, ярлыков и упаковки.</p>' +
              '<p>7.2. Возврат Товара ненадлежащего качества осуществляется в соответствии с Законом РФ «О защите прав потребителей».</p>' +
              '<h3>8. Порядок возврата денежных средств</h3>' +
              '<p>8.1. При возврате Товара надлежащего качества Покупателю возвращается стоимость Товара за вычетом расходов на доставку, в течение 10 календарных дней с момента получения Товара Продавцом.</p>' +
              '<p>8.2. При возврате Товара ненадлежащего качества возвращается стоимость Товара и расходы на доставку/обратную пересылку.</p>' +
              '<p>8.3. Если заказ был оформлен с бесплатной доставкой по акции на Сайте, при возврате удерживается стоимость доставки до клиента, исходя из фактических затрат по накладным транспортной компании при оформлении доставки.</p>' +
              '<p>8.4. Возврат денежных средств осуществляется тем же способом, которым была произведена оплата, если иное не согласовано сторонами.</p>' +
              '<p>8.5. При оплате банковской картой возврат возможен только на ту же карту, с которой производилась оплата.</p>' +
              '<h3>9. Права и обязанности сторон</h3>' +
              '<p>9.1. Продавец обязуется:</p>' +
              '<ul><li>предоставлять достоверную информацию о Товаре;</li><li>передать Товар в срок и в соответствии с Заказом;</li><li>соблюдать Политику конфиденциальности в отношении персональных данных Покупателя.</li></ul>' +
              '<p>9.2. Покупатель обязуется:</p>' +
              '<ul><li>предоставить достоверные контактные и адресные данные;</li><li>оплатить и принять Заказ в соответствии с условиями Оферты;</li><li>соблюдать правила пользования Сайтом.</li></ul>' +
              '<h3>10. Персональные данные</h3>' +
              '<p>10.1. Оформляя Заказ, Покупатель даёт согласие на обработку своих персональных данных в соответствии с Политикой конфиденциальности Продавца.</p>' +
              '<h3>11. Ответственность сторон</h3>' +
              '<p>11.1. Стороны несут ответственность за нарушение условий настоящей Оферты в соответствии с законодательством РФ.</p>' +
              '<p>11.2. Продавец не несёт ответственности за несоответствие ожиданиям Покупателя внешнего вида или характеристик Товара, если они соответствуют описанию на Сайте.</p>' +
              '<h3>12. Форс-мажор</h3>' +
              '<p>12.1. Стороны освобождаются от ответственности за невыполнение обязательств в случае наступления обстоятельств непреодолимой силы (форс-мажора).</p>' +
              '<h3>13. Заключительные положения</h3>' +
              '<p>13.1. Настоящая Оферта действует бессрочно и размещена в свободном доступе на Сайте Продавца.</p>' +
              '<h3>Реквизиты Продавца</h3>' +
              '<p class="sfd-req">ИП Лебедев Илья Евгеньевич<br>ОГРНИП: 322120000018647<br>ИНН: 121605143964<br>Email: <a href="mailto:stilfy.shop@yandex.ru">stilfy.shop@yandex.ru</a><br>Сайт: <a href="https://stilfy.ru">https://stilfy.ru</a></p>'
            ]
          },
          {
            id: 'privacy',
            title: 'Политика конфиденциальности',
            blocks: [
'<h2>Политика конфиденциальности и обработки персональных данных</h2>' +
              '<p class="sfd-doc-meta">Версия 1.0 · действует с 18 декабря 2026 г.</p>' +
              '<h3>1. Общие положения</h3>' +
              '<p>1.1. Настоящая Политика конфиденциальности (далее — Политика) действует в отношении всей информации, которую Интернет-магазин STILFY, расположенный на доменном имени <a href="https://stilfy.ru">https://stilfy.ru</a>, может получить о Пользователе в процессе использования сайта, сервисов, услуг, программ и продуктов Продавца.</p>' +
              '<p>1.2. Используя Сайт и оформляя Заказ, Пользователь выражает согласие с условиями настоящей Политики и даёт согласие на обработку персональных данных в порядке, предусмотренном Федеральным законом РФ №152-ФЗ «О персональных данных».</p>' +
              '<h3>2. Персональные данные и цели их обработки</h3>' +
              '<p>2.1. Продавец может обрабатывать следующие персональные данные Пользователя:</p>' +
              '<ul><li>ФИО;</li><li>номер телефона;</li><li>адрес электронной почты;</li><li>адрес доставки;</li><li>сведения о заказанных товарах и способах оплаты;</li><li>технические данные (IP-адрес, cookies, сведения о браузере и устройстве).</li></ul>' +
              '<p>2.2. Персональные данные обрабатываются в целях:</p>' +
              '<ul><li>оформления, оплаты и доставки заказов;</li><li>предоставления персонализированных предложений и уведомлений;</li><li>обработки обращений и запросов Пользователя;</li><li>выполнения требований законодательства;</li><li>проведения маркетинговых акций, рассылок (при согласии Пользователя).</li></ul>' +
              '<h3>3. Передача данных третьим лицам</h3>' +
              '<p>3.1. Продавец вправе передать персональные данные третьим лицам только в следующих случаях:</p>' +
              '<ul><li>для исполнения договора купли-продажи (курьерские и транспортные компании, платёжные системы);</li><li>по запросам государственных органов в рамках законодательства;</li><li>для защиты прав и законных интересов Продавца.</li></ul>' +
              '<p>3.2. Продавец не продаёт и не передаёт персональные данные третьим лицам в коммерческих целях.</p>' +
              '<h3>4. Хранение и защита данных</h3>' +
              '<p>4.1. Продавец принимает все необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, уничтожения, изменения, блокирования, копирования, распространения, а также иных неправомерных действий третьих лиц.</p>' +
              '<p>4.2. Персональные данные хранятся в течение срока, необходимого для достижения целей их обработки, если иной срок не предусмотрен законодательством.</p>' +
              '<h3>5. Права Пользователя</h3>' +
              '<p>5.1. Пользователь имеет право:</p>' +
              '<ul><li>получать информацию о своих персональных данных;</li><li>требовать уточнения, блокирования или удаления своих персональных данных;</li><li>отозвать согласие на обработку персональных данных.</li></ul>' +
              '<p>5.2. Для реализации своих прав Пользователь может направить письменное обращение на электронную почту Продавца: <a href="mailto:stilfy.shop@yandex.ru">stilfy.shop@yandex.ru</a>.</p>' +
              '<h3>6. Cookies и автоматический сбор данных</h3>' +
              '<p>6.1. Сайт может использовать cookies для улучшения работы, анализа поведения пользователей и предоставления персонализированных предложений.</p>' +
              '<p>6.2. Пользователь может в любой момент отключить cookies в настройках браузера, однако это может повлиять на функциональность сайта.</p>' +
              '<h3>7. Изменение Политики</h3>' +
              '<p>7.1. Продавец вправе вносить изменения в настоящую Политику без предварительного уведомления Пользователя.</p>' +
              '<p>7.2. Новая редакция Политики вступает в силу с момента её публикации на Сайте.</p>' +
              '<h3>Контакты для связи по вопросам Политики конфиденциальности</h3>' +
              '<p class="sfd-req">Email: <a href="mailto:stilfy.shop@yandex.ru">stilfy.shop@yandex.ru</a><br>Сайт: <a href="https://stilfy.ru">https://stilfy.ru</a></p>'
            ]
          },
          {
            id: 'consent',
            title: 'Согласие на обработку персональных данных',
            blocks: [
              '<h2>Согласие на обработку персональных данных</h2>' +
              '<p>Здесь будет текст раздела «Согласие на обработку персональных данных».</p>'
            ]
          },
          {
            id: 'cookies',
            title: 'Уведомление об использовании cookie',
            blocks: [
              '<h2>Уведомление об использовании cookie</h2>' +
              '<p>Здесь будет текст раздела «Уведомление об использовании cookie».</p>'
            ]
          },
          {
            id: 'terms',
            title: 'Пользовательское соглашение',
            blocks: [
              '<h2>Пользовательское соглашение</h2>' +
              '<p>Здесь будет текст раздела «Пользовательское соглашение».</p>'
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
            title: 'Условия доставки',
            blocks: [
              '<h2>Условия доставки</h2>' +
              '<p>Здесь будет текст раздела «Условия доставки».</p>'
            ]
          },
          {
            id: 'payment',
            title: 'Условия оплаты',
            blocks: [
              '<h2>Условия оплаты</h2>' +
              '<p>Здесь будет текст раздела «Условия оплаты».</p>'
            ]
          },
          {
            id: 'return',
            title: 'Условия возврата и обмена',
            blocks: [
              '<h2>Условия возврата и обмена</h2>' +
              '<p>Здесь будет текст раздела «Условия возврата и обмена».</p>'
            ]
          },
          {
            id: 'requisites',
            title: 'Реквизиты продавца',
            blocks: [
              '<h2>Реквизиты продавца</h2>' +
              '<p class="sfd-req">ИП Лебедев Илья Евгеньевич<br>' +
              'ОГРНИП: 322120000018647<br>' +
              'ИНН: 121605143964<br>' +
              'Email: <a href="mailto:stilfy.shop@yandex.ru">stilfy.shop@yandex.ru</a><br>' +
              'Сайт: <a href="https://stilfy.ru">https://stilfy.ru</a></p>'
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
    '.sfd .sfd-block .sfd-doc-sub { margin: -8px 0 6px !important; text-align: center !important; font-size: 15px !important; color: #555555 !important; }',
    '.sfd .sfd-block .sfd-doc-meta { margin: 0 0 24px !important; text-align: center !important; font-size: 13px !important; color: #888888 !important; }',
    '.sfd .sfd-block .sfd-req { line-height: 1.8 !important; }',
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
    '  .sfd .sfd-block .sfd-doc-sub { font-size: 13px !important; }',
    '  .sfd .sfd-block .sfd-doc-meta { font-size: 12px !important; margin-bottom: 18px !important; }',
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
