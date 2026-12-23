// docs/shpargalka/razdely/t6.js — разделы уроков Т6 (поток Б).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="ispdok">
        <details class="acc" data-acc="ispdok">
          <summary><span class="acc-t"><span class="eyebrow">Т6.1 · разделы 1–2 из 5 · ИД и скрытые работы</span>
          <h2>Исполнительная документация и акт скрытых работ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Проект — как задумали, исполнительная документация (ИД) — как сделали на самом деле.</b> Её ведут по
          ходу работ и хранят весь срок жизни здания. Что прячется в стену, показывают и подписывают акт <b>до</b> того, как закрыть.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИД</b></td><td>исполнительная документация: как сделано на самом деле — акты, журналы, схемы, протоколы</td></tr>
            <tr><td><b>РД</b></td><td>рабочая документация (проект): чертежи, по которым монтируют</td></tr>
            <tr><td><b>АОСР</b></td><td>акт освидетельствования скрытых работ: показали спрятанное — подписали — закрыли</td></tr>
            <tr><td><b>Стройконтроль</b></td><td>проверка работ заказчиком и подрядчиком: их представители подписывают акты</td></tr>
            <tr><td><b>Техзаказчик</b></td><td>тот, кого застройщик нанял вести стройку от своего имени</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от проекта к ИД, акт скрытых работ</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева направо: проект — как задумали, монтаж — по ходу записывают акты, журнал и схемы, исполнительная документация — как сделали, хранится весь срок эксплуатации. Ниже: проложил кабель в штробе, позвал стройконтроль, подписали акт скрытых работ, только потом штукатурят. Заштукатурили до акта — вскрывать.">
            <rect class="box" x="10" y="20" width="200" height="66" rx="8"/><text class="t b" x="110" y="46" text-anchor="middle">Проект (РД)</text><text class="t mu" x="110" y="70" text-anchor="middle">как задумали</text>
            <rect class="box" x="290" y="20" width="200" height="66" rx="8"/><text class="t b" x="390" y="46" text-anchor="middle">Монтаж</text><text class="t mu" x="390" y="70" text-anchor="middle">акты, журнал, схемы</text>
            <rect class="box" x="570" y="20" width="210" height="66" rx="8"/><text class="t b" x="675" y="46" text-anchor="middle">ИД</text><text class="t mu" x="675" y="70" text-anchor="middle">как сделали — навсегда</text>
            <line x1="210" y1="53" x2="286" y2="53" stroke="var(--fg)" stroke-width="2"/><text class="t" x="276" y="58">►</text>
            <line x1="490" y1="53" x2="566" y2="53" stroke="var(--fg)" stroke-width="2"/><text class="t" x="556" y="58">►</text>
            <text class="t b" x="10" y="130">Скрытые работы:</text>
            <text class="t" x="10" y="158">кабель в штробе → позвал стройконтроль → сверили с проектом → АОСР подписан → штукатурят</text>
            <text class="t b" x="10" y="196" style="fill:var(--ok)">✓ показал → подписали → закрыл</text>
            <text class="t b" x="10" y="226" style="fill:var(--bad)">✗ заштукатурил до акта — стену вскрывают</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: нужен ли акт скрытых работ</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="skrQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="skrO"></div>
          <div class="mm-msg" id="skrMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="skrNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что входит в ИД (для слаботочки)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Акты скрытых работ</b></td><td>кабель в штробе, труба в стяжке, кабель в земле</td></tr>
              <tr><td><b>Чертежи с отметками</b></td><td>«сделано по проекту» или изменения</td></tr>
              <tr><td><b>Исполнительные схемы</b></td><td>шлейфы с реальными адресами извещателей</td></tr>
              <tr><td><b>Акты испытаний</b></td><td>комплексные испытания, протоколы замеров</td></tr>
              <tr><td><b>Качество материалов</b></td><td>сертификаты, паспорта, входной контроль</td></tr>
              <tr><td><b>Журналы</b></td><td>общий журнал работ, кабельный журнал</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Приказ Минстроя № 344/пр (с 01.09.2023), приложение 1. Ведут по ходу работ (п. 6), хранят весь срок эксплуатации (п. 8).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Кто подписывает акт скрытых работ</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Заказчик</b></td><td>застройщик или техзаказчик</td></tr>
              <tr><td><b>Подрядчик</b></td><td>и его представитель по стройконтролю</td></tr>
              <tr><td><b>Проектировщик</b></td><td>если его привлекли к контролю</td></tr>
              <tr><td><b>Исполнитель</b></td><td>кто непосредственно сделал работы</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Приказ Минстроя № 344/пр, Порядок, п. 3. Форма — приложение 3 к приказу. Прикладывают схему участка и сертификаты.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Данные — в тот же день</b><span>где лёг кабель, длина, что поменяли. Через неделю не вспомнишь</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Спроси, что скрытое, до начала</b><span>подвесной потолок обычно нет, но решают проект и стройконтроль (общая практика)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Закрыть, а акт «потом»</b><span>подписать то, чего не видел, контроль не вправе — вскрывать</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Копия проекта вместо ИД</b><span>проект — как задумали, а ремонтник ищет по тому, как сделано</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="kabzhur">
        <details class="acc" data-acc="kabzhur">
          <summary><span class="acc-t"><span class="eyebrow">Т6.1 · раздел 3 из 5 · журнал, схемы, таблицы</span>
          <h2>Кабельный журнал, исполнительные схемы, таблицы адресов и портов</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Кабельный журнал — «список контактов» проводов:</b> по номеру на бирке находишь марку, откуда, куда,
          длину и как проложен. Для сетей — таблицы адресов, портов и VLAN и «что открыто наружу». Пароли — отдельно.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Кабельный журнал</b></td><td>таблица кабелей: номер, марка, откуда — куда, длина, способ прокладки (ГОСТ Р 70444-2022)</td></tr>
            <tr><td><b>РД / ИД</b></td><td>стадия журнала: «сколько проложить» по проекту или «сколько проложили» по факту</td></tr>
            <tr><td><b>Исполнительная схема</b></td><td>чертёж с отметками, что сделано иначе: трасса, адрес, место</td></tr>
            <tr><td><b>VLAN</b></td><td>виртуальная сеть внутри коммутатора (Т3.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: строка журнала, бирка, таблица адресов</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Строка кабельного журнала: номер 12, марка U/UTP 4×2×0,52, откуда — шкаф ШТ-1 панель 2 порт 7, куда — камера К-7, длина 64 метра, лоток и гофра. На кабеле бирка 12 с двух концов. В таблице адресов: К-7 — 192.168.10.37, VLAN 10.">
            <rect class="box" x="10" y="14" width="770" height="34" rx="4"/>
            <text class="t b" x="22" y="37">№</text><text class="t b" x="62" y="37">марка</text><text class="t b" x="262" y="37">откуда</text><text class="t b" x="432" y="37">куда</text><text class="t b" x="572" y="37">длина</text><text class="t b" x="652" y="37">как</text>
            <rect class="box" x="10" y="48" width="770" height="36" rx="4"/>
            <text class="t" x="22" y="72">12</text><text class="t" x="62" y="72">U/UTP 4×2×0,52</text><text class="t" x="262" y="72">ШТ-1, пан. 2, п. 7</text><text class="t" x="432" y="72">камера К-7</text><text class="t" x="572" y="72">64 м</text><text class="t" x="652" y="72">лоток, гофра</text>
            <rect x="40" y="120" width="44" height="26" rx="4" fill="none" stroke="var(--warn)" stroke-width="2"/><text class="t b" x="62" y="139" text-anchor="middle">12</text>
            <line x1="84" y1="133" x2="320" y2="133" stroke="var(--fg)" stroke-width="3"/>
            <rect x="320" y="120" width="44" height="26" rx="4" fill="none" stroke="var(--warn)" stroke-width="2"/><text class="t b" x="342" y="139" text-anchor="middle">12</text>
            <text class="t mu" x="40" y="172">бирка с двух концов — номер из журнала</text>
            <rect class="box" x="430" y="112" width="350" height="70" rx="8"/>
            <text class="t b" x="446" y="138">Таблица адресов</text><text class="t" x="446" y="166">К-7 → 192.168.10.37, VLAN 10, порт 7</text>
            <text class="t mu" x="40" y="214">Длина — по меткам на оболочке: метка в конце − метка в начале (общая практика)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что не так в журнале и таблицах</h4></summary>
          <p class="note" style="margin:0 0 12px">Запись из документов объекта — найди ошибку. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="kjQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="kjO"></div>
          <div class="mm-msg" id="kjMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="kjNext">🎲 Следующая запись</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Строка кабельного журнала</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Номер</b></td><td>тот же, что на бирках с двух концов</td></tr>
              <tr><td><b>Марка</b></td><td>с оболочки кабеля (Т2.2)</td></tr>
              <tr><td><b>Откуда — куда</b></td><td>шкаф, панель, порт → устройство, место</td></tr>
              <tr><td><b>Длина</b></td><td>в журнале ИД — фактическая</td></tr>
              <tr><td><b>Способ прокладки</b></td><td>лоток, гофра, штроба, короб</td></tr>
              <tr><td><b>Оптика</b></td><td>ещё тип коннектора (п. 5.5)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">ГОСТ Р 70444-2022, раздел 4; стадия РД или ИД — в названии (п. 5.1).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Таблицы для сетей (общая практика)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Адреса</b></td><td>устройство, место, IP, маска, шлюз, MAC (Т3.1)</td></tr>
              <tr><td><b>Порты и VLAN</b></td><td>коммутатор, порт, кабель №, устройство, VLAN (Т3.2)</td></tr>
              <tr><td><b>«Наружу»</b></td><td>какой сервис, какой порт проброшен, кто разрешил</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Пароли и конфигурации передают заказчику (ГОСТ Р 59638-2021, п. 5.5.3); отдельно и под подпись ответственного — общая практика.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Изменения — на схеме</b><span>другая трасса или адрес — отметка и согласование с проектировщиком</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Бирки с двух концов</b><span>начало и конец обозначают (ГОСТ Р 70444, п. 5.1); маркер на оболочке стирается — кабель «ничей»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Длина «по проекту»</b><span>в ИД — сколько проложили на самом деле</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пароли в таблице адресов</b><span>её распечатывают — пароли станут общими</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Проброс «на время наладки» не записан</b><span>вход из интернета остаётся годами (Т3.2)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="protokol">
        <details class="acc" data-acc="protokol">
          <summary><span class="acc-t"><span class="eyebrow">Т6.1 · раздел 4 из 5 · протоколы</span>
          <h2>Протоколы: изоляция мегаомметром, тестирование СКС, оптика</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Протокол — анализы с цифрами, а не «прозвонил — работает».</b> Изоляция шлейфа — мегаомметр 500 В,
          не меньше 0,5 МОм (ПУЭ), прибор обесточен и отсоединён. СКС и оптика — отчёт на каждую линию и каждое волокно.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>МОм</b></td><td>мегаом — миллион ом: в них меряют сопротивление изоляции</td></tr>
            <tr><td><b>Мегаомметр</b></td><td>подаёт сотни вольт (обычно 100–2500 В; для шлейфа — 500 В) и показывает, течёт ли ток сквозь изоляцию. Не «тестер посильнее»</td></tr>
            <tr><td><b>ПУЭ</b></td><td>Правила устройства электроустановок: в табл. 1.8.34 — нормы изоляции</td></tr>
            <tr><td><b>903н</b></td><td>Правила по охране труда при эксплуатации электроустановок (приказ Минтруда № 903н)</td></tr>
            <tr><td><b>СКС</b></td><td>структурированная кабельная система: витая пара и оптика по стандарту</td></tr>
            <tr><td><b>Permanent Link</b></td><td>постоянная линия: от панели до розетки, без шнуров, до 90 м</td></tr>
            <tr><td><b>Channel</b></td><td>канал вместе со шнурами, до 100 м</td></tr>
            <tr><td><b>PASS / FAIL</b></td><td>вердикт кабельного анализатора; со звёздочкой — внутри погрешности прибора, по ГОСТ Р 53245-2008 — не прошла</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что меряют, чем, какая норма</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Три строки. Изоляция шлейфа — мегаомметр 500 вольт, прибор обесточен и отсоединён, норма не меньше 0,5 мегаом, протокол замера. Линия СКС — кабельный анализатор, PASS или FAIL и запас, отчёт на каждую линию. Оптика — источник и измеритель, потери не больше расчёта, на каждое волокно.">
            <text class="t b" x="10" y="26">что</text><text class="t b" x="190" y="26">чем</text><text class="t b" x="430" y="26">норма</text><text class="t b" x="640" y="26">документ</text>
            <rect class="box" x="6" y="40" width="776" height="48" rx="6"/>
            <text class="t b" x="14" y="70">изоляция</text><text class="t" x="190" y="62">мегаомметр 500 В</text><text class="t" x="190" y="80" style="fill:var(--bad)">прибор обесточен, отсоединён!</text><text class="t" x="430" y="70">≥ 0,5 МОм (ПУЭ)</text><text class="t" x="640" y="70">протокол замера</text>
            <rect class="box" x="6" y="98" width="776" height="48" rx="6"/>
            <text class="t b" x="14" y="128">линия СКС</text><text class="t" x="190" y="128">кабельный анализатор</text><text class="t" x="430" y="128">PASS + запас</text><text class="t" x="640" y="128">на каждую линию</text>
            <rect class="box" x="6" y="156" width="776" height="48" rx="6"/>
            <text class="t b" x="14" y="186">оптика</text><text class="t" x="190" y="186">источник + измеритель</text><text class="t" x="430" y="186">≤ расчёта (Т3.5)</text><text class="t" x="640" y="186">каждое волокно</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: порядок замера изоляции</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай шаги по порядку. Мерит обученный электротехнический персонал с допуском — ты учишься понимать, что он делает и зачем.</p>
          <ol class="ord-done" id="mgD"></ol>
          <div class="pd-pts" id="mgO"></div>
          <div class="mm-msg" id="mgMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mgNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Изоляция: норма и почему</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Норма</b></td><td>шлейф — цепь до 60 В: мегаомметр 500 В, ≥ 0,5 МОм (ПУЭ, табл. 1.8.34); для БСНН/ЗСНН ГОСТ Р 50571.16-2019 (табл. 6.1) даёт 250 В — какое, решает проект (Т7.7)</td></tr>
              <tr><td><b>ГОСТ Р 59638</b></td><td>нормы изоляции нет. Та же цифра для автоматики производства — СП 77.13330.2016, п. 6.7.26 (на пожарную сигнализацию он не распространяется)</td></tr>
              <tr><td><b>Приборы</b></td><td>500 В пробивают электронику на 12–24 В: ответственный обесточивает прибор и РИП, потом линию отсоединяют</td></tr>
              <tr><td><b>Замеры шлейфа с экраном</b></td><td>жила — жила, жила 1 — экран, жила 2 — экран</td></tr>
              <tr><td><b>«≥ 1 МОм»</b></td><td>РД 78.145-93 (1993), статус спорный; проект или паспорт строже — по ним</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Кто мерит и безопасность</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Обученный электротехнический персонал</b><span>до 1000 В — по распоряжению или в порядке текущей эксплуатации (903н, п. 39.28). Новичку без допуска — смотреть и записывать</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Только на отключённом</b><span>заряд перед замером снять заземлением, заземление убрать после подключения прибора (п. 39.29)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Второй конец линии — под присмотром</b><span>он в другом помещении: предупредить людей или поставить своего (общая практика)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Изолирующие держатели</b><span>провода прибора присоединять ими (п. 39.30)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Касаться линии во время и сразу после замера</b><span>кабель держит заряд, как конденсатор. После — кратковременно заземлить (п. 39.31)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>СКС и оптика</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сдают</b></td><td>Permanent Link: шнуры поменяют, постоянная линия останется</td></tr>
              <tr><td><b>Отчёт</b></td><td>на каждую линию, из программы анализатора; методы — ГОСТ Р 53245-2008</td></tr>
              <tr><td><b>Гарантия 25 лет</b></td><td>производитель даёт по отчётам тестов, планам и схемам</td></tr>
              <tr><td><b>PASS*</b></td><td>внутри погрешности прибора: по ГОСТ Р 53245-2008, п. 4.2.2.1 — не прошла (по TIA-1152 — по договору); перемерить, опять на грани — переделать заделку модуля или панели</td></tr>
              <tr><td><b>Оптика</b></td><td>потери каждого волокна против расчёта + рефлектограмма (Т3.5)</td></tr>
            </table></div>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="sdacha">
        <details class="acc" data-acc="sdacha">
          <summary><span class="acc-t"><span class="eyebrow">Т6.1 · раздел 5 из 5 · сдача и нормы</span>
          <h2>Сдача объекта: акты, комплект заказчику, где искать нормы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Без документов систему не примут — как машину без ПТС.</b> Акт окончания монтажа → ПНР → акт
          комплексных испытаний → акт ввода в эксплуатацию. Нормы — только действующей редакции: проверяй у первоисточника.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы: включить, настроить, проверить (Т6.4)</td></tr>
            <tr><td><b>ТО</b></td><td>техническое обслуживание: начинается в день сдачи — своя служба или сторонняя организация по договору</td></tr>
            <tr><td><b>СПС, АПС</b></td><td>система пожарной сигнализации (на объектах — АПС)</td></tr>
            <tr><td><b>СОУЭ</b></td><td>система оповещения и управления эвакуацией</td></tr>
            <tr><td><b>СП, ГОСТ Р</b></td><td>свод правил (МЧС, Минстрой) и национальный стандарт</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: акты по порядку</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Монтаж, акт окончания монтажа по приложению А.2 ГОСТ Р 59638, пусконаладочные работы, акт комплексных испытаний по приложению В ГОСТ Р 59638, акт ввода в эксплуатацию по приложению А.3. К акту ввода — исполнительная документация, паспорта, сертификаты, конфигурации, пароли, договор на ТО.">
            <rect class="box" x="6" y="20" width="140" height="60" rx="8"/><text class="t b" x="76" y="46" text-anchor="middle">Монтаж</text><text class="t mu" x="76" y="68" text-anchor="middle">акт, прил. А.2</text>
            <rect class="box" x="166" y="20" width="140" height="60" rx="8"/><text class="t b" x="236" y="46" text-anchor="middle">ПНР</text><text class="t mu" x="236" y="68" text-anchor="middle">настройка</text>
            <rect class="box" x="326" y="20" width="200" height="60" rx="8"/><text class="t b" x="426" y="46" text-anchor="middle">Комплексные</text><text class="t mu" x="426" y="68" text-anchor="middle">ГОСТ Р 59638, прил. В</text>
            <rect class="box" x="546" y="20" width="236" height="60" rx="8"/><text class="t b" x="664" y="46" text-anchor="middle">Ввод в эксплуатацию</text><text class="t mu" x="664" y="68" text-anchor="middle">п. 6.2.7, прил. А.3</text>
            <text class="t" x="148" y="56">►</text><text class="t" x="308" y="56">►</text><text class="t" x="528" y="56">►</text>
            <text class="t b" x="6" y="122">К акту ввода:</text>
            <text class="t" x="6" y="150">ИД · паспорта и сертификаты · конфигурации и пароли · инструкция</text>
            <text class="t" x="6" y="178">приказ об ответственном · допущенные лица · <tspan style="fill:var(--warn);font-weight:700">договор на ТО (сторонняя организация)</tspan></text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой документ нужен</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери документ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="kdQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="kdO"></div>
          <div class="mm-msg" id="kdMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="kdNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Где искать нормы (декабрь 2026)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>СП 484.1311500.2020</b></td><td>проект пожарной сигнализации; изменение № 1 — с 01.09.2025</td></tr>
              <tr><td><b>СП 486.1311500.2020</b></td><td>что защищать сигнализацией и пожаротушением</td></tr>
              <tr><td><b>СП 3.13130.2026</b></td><td>оповещение (СОУЭ), с 01.06.2026 вместо редакции 2009</td></tr>
              <tr><td><b>СП 6.13130.2025</b></td><td>питание и кабели противопожарных систем, с 29.06.2026</td></tr>
              <tr><td><b>СП 134.13330.2022</b></td><td>электросвязь зданий: СКС, видео, связь</td></tr>
              <tr><td><b>ГОСТ Р 59638, 59639</b></td><td>монтаж, ТО, испытания пожарной сигнализации и СОУЭ</td></tr>
              <tr><td><b>СП 77.13330.2016</b></td><td>автоматика производства; на пожарную сигнализацию не распространяется. Формы актов — в ГОСТ Р 59638 (изменение № 1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Обязательные и добровольные</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Обязательные</b></td><td>перечень ПП РФ № 815 (к 384-ФЗ, безопасность зданий)</td></tr>
              <tr><td><b>Добровольные</b></td><td>пожарные СП — перечень приказа Росстандарта № 2594 (к 123-ФЗ)</td></tr>
              <tr><td><b>«Добровольный»</b></td><td>не выполнил — доказывай расчётом пожарного риска. На практике выполняют</td></tr>
              <tr><td><b>Проверить редакцию</b></td><td>МЧС и ВНИИПО, ФАУ ФЦС, Росстандарт и ФГИС «Береста»: «действует», дата, изменения</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Пароли и конфигурации — заказчику</b><span>иначе он не обслужит систему (ГОСТ Р 59638, п. 5.5.3)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Кто обслуживает — решить до сдачи</b><span>сторонняя организация — договор к акту ввода (ГОСТ Р 59638, п. 6.2.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сдать «на словах»</b><span>всё работает, а актов нет — не примут и не заплатят</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>СП по памяти</b><span>редакция сменилась, пункт другой: СП 3.13130 2009 → 2026</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="obekt">
        <details class="acc" data-acc="obekt">
          <summary><span class="acc-t"><span class="eyebrow">Т6.2 · раздел 1 из 3 · документы на объекте</span>
          <h2>Пожарная сигнализация в эксплуатации: кто отвечает, какие документы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Отвечает руководитель объекта, обслуживает организация с лицензией МЧС — по договору и в журнал.</b>
          На объекте: ИД, приказ об ответственном, инструкция, регламент и график ТО, журнал эксплуатации, архив прибора за год.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ТО</b></td><td>техническое обслуживание: плановые осмотры и проверки</td></tr>
            <tr><td><b>ППР</b></td><td>Правила противопожарного режима в РФ (ПП РФ № 1479)</td></tr>
            <tr><td><b>ППКП</b></td><td>прибор приёмно-контрольный пожарный — «мозг» системы</td></tr>
            <tr><td><b>ИД, ПНР</b></td><td>исполнительная документация (Т6.1); пусконаладочные работы (Т6.4)</td></tr>
            <tr><td><b>Правообладатель</b></td><td>собственник или арендатор: отвечает за пожарную безопасность</td></tr>
            <tr><td><b>Лицензия МЧС</b></td><td>разрешение на монтаж, ТО и ремонт средств пожарной безопасности (99-ФЗ, ст. 12)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: кто отвечает и что хранится</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Слева правообладатель — отвечает за исправность. Справа обслуживающая организация с лицензией МЧС — делает ТО и ремонт. Между ними договор на ТО. Внизу документы на объекте: исполнительная документация и результаты ПНР, приказ об ответственном, инструкция, регламент и график ТО, журнал эксплуатации, архив прибора не меньше года.">
            <rect class="box" x="10" y="20" width="260" height="64" rx="8"/><text class="t b" x="140" y="46" text-anchor="middle">Правообладатель</text><text class="t mu" x="140" y="70" text-anchor="middle">отвечает за исправность</text>
            <rect class="box" x="510" y="20" width="270" height="64" rx="8"/><text class="t b" x="645" y="46" text-anchor="middle">Обслуживающая орг.</text><text class="t mu" x="645" y="70" text-anchor="middle">лицензия МЧС, ТО и ремонт</text>
            <line x1="270" y1="52" x2="510" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t b" x="390" y="44" text-anchor="middle">договор на ТО</text>
            <text class="t b" x="10" y="122">На объекте:</text>
            <text class="t" x="10" y="150">· ИД и результаты ПНР · приказ об ответственном, допущенные лица · инструкция</text>
            <text class="t" x="10" y="178">· регламент и график ТО · журнал эксплуатации (ППР, п. 17(1))</text>
            <text class="t" x="10" y="206">· архив событий прибора — не меньше 1 года (ГОСТ Р 59638, п. 6.3.2)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: документы и ответственность</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="dk6Q" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="dk6O"></div>
          <div class="mm-msg" id="dk6Msg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="dk6Next">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Документы на объекте</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ИД, результаты ПНР</b></td><td>ППР, п. 54 (Т6.1)</td></tr>
              <tr><td><b>Приказ, допущенные лица</b></td><td>кто имеет право трогать систему (ГОСТ Р 59638, п. 6.2.8)</td></tr>
              <tr><td><b>Инструкция</b></td><td>что делать при «Пожаре» и «Неисправности»</td></tr>
              <tr><td><b>Регламент и график ТО</b></td><td>утверждает руководитель (п. 6.4.5)</td></tr>
              <tr><td><b>Журнал эксплуатации</b></td><td>форму определяет руководитель, можно электронный (ППР, п. 17(1))</td></tr>
              <tr><td><b>Архив извещений</b></td><td>все извещения — у дежурного или в памяти прибора, не меньше 1 года (п. 6.3.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>В журнал — перечень работ</b><span>что проверили, что нашли, что заменили, подписи</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Работать в организации с лицензией</b><span>ТО и ремонт — лицензируемые работы (99-ФЗ, ст. 12, ч. 1, п. 15; ПП РФ № 1128)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«ТО проведено» одной строкой</b><span>не доказать, что проверяли</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Стереть архив прибора</b><span>после пожара не узнать, что он показывал</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="reglament">
        <details class="acc" data-acc="reglament">
          <summary><span class="acc-t"><span class="eyebrow">Т6.2 · разделы 2–3 из 3 · регламент и неисправности</span>
          <h2>Регламент ТО, сроки устранения, отключение, срок службы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>ППКП и РИП — осмотр раз в месяц, извещатели — проверка раз в год, вся система — раз в год.</b>
          Неисправность: сообщить за 8 ч, устранить за 24 ч. Отключать зону «чтобы не пищала» нельзя.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Осмотр</b></td><td>глазами: цело, чисто, горит «норма»</td></tr>
            <tr><td><b>Контроль функционирования</b></td><td>в работе: «дым» — прибор показал «Пожар» (Т6.3)</td></tr>
            <tr><td><b>ИБЭ, РИП</b></td><td>источник бесперебойного электропитания — так в ГОСТ называют РИП (резервированный источник питания, Т2.1)</td></tr>
            <tr><td><b>СОУЭ</b></td><td>оповещение и управление эвакуацией: свой ГОСТ Р 59639-2021</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: регламент ТО (ГОСТ Р 59638, табл. 1)</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Таблица регламента. ППКП: осмотр раз в месяц, контроль раз в 3 месяца. РИП: осмотр раз в месяц, контроль раз в 6 месяцев. Извещатели: осмотр раз в 6 месяцев, контроль раз в год, можно частями. Модули: раз в год. Вся система — комплексные испытания раз в год, не реже чем через 15 месяцев. Паспорт требует чаще — берём чаще.">
            <text class="t b" x="14" y="26">что</text><text class="t b" x="320" y="26">осмотр</text><text class="t b" x="520" y="26">контроль функционирования</text>
            <rect class="box" x="6" y="36" width="776" height="34" rx="5"/><text class="t" x="14" y="59">ППКП</text><text class="t" x="320" y="59">раз в месяц</text><text class="t" x="520" y="59">раз в 3 месяца</text>
            <rect class="box" x="6" y="74" width="776" height="34" rx="5"/><text class="t" x="14" y="97">РИП (ИБЭ)</text><text class="t" x="320" y="97">раз в месяц</text><text class="t" x="520" y="97">раз в 6 месяцев</text>
            <rect class="box" x="6" y="112" width="776" height="34" rx="5"/><text class="t" x="14" y="135">извещатели</text><text class="t" x="320" y="135">раз в 6 месяцев</text><text class="t" x="520" y="135">раз в год, можно частями</text>
            <rect class="box" x="6" y="150" width="776" height="34" rx="5"/><text class="t" x="14" y="173">модули</text><text class="t" x="320" y="173">раз в год</text><text class="t" x="520" y="173">раз в год</text>
            <text class="t b" x="14" y="214">Вся система — раз в год (≤ 15 мес.). Паспорт строже — по паспорту; реже — нельзя (п. 6.4.5)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: как часто и сколько ждать</h4></summary>
          <p class="note" style="margin:0 0 12px">Вопрос о регламенте и сроках — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="rgQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="rgO"></div>
          <div class="mm-msg" id="rgMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="rgNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Неисправность: сроки</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сообщить</b></td><td>ответственному и обслуживающей организации — не позже 8 ч (ГОСТ Р 59638, п. 6.3.3)</td></tr>
              <tr><td><b>Устранить</b></td><td>за 24 ч; до 72 ч — если единичная и не влияет на систему (п. 6.5.1)</td></tr>
              <tr><td><b>Пока чинят</b></td><td>дежурный сам смотрит незащищённые помещения (п. 6.5.2)</td></tr>
              <tr><td><b>Отключить зону</b></td><td>только на ТО и ремонт, с мерами защиты (ППР, п. 55)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Срок службы и замена</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Извещатель</b></td><td>по паспорту (ДИП-34А-04 — не менее 10 лет), заменять не позже 10 лет</td></tr>
              <tr><td><b>Прибор, РИП</b></td><td>10 лет (ГОСТ Р 59638, п. 6.6.4)</td></tr>
              <tr><td><b>АКБ</b></td><td>по документации («Болид»: К — 5, С — 12, М — 15 лет), не позже 10 лет или ёмкость &lt; 80 %</td></tr>
              <tr><td><b>Сверх срока</b></td><td>решение правообладателя с участием изготовителя (п. 6.6.1) + ежегодные испытания (ППР, п. 54)</td></tr>
              <tr><td><b>СОУЭ</b></td><td>работоспособность 2 раза в год, перерыв ≤ 7 мес.; громкость — шумомером; сверх срока службы — нельзя (ГОСТ Р 59639, п. 6.7.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Извещатели — частями за год</b><span>например, четверть в квартал (п. 6.4.4): к концу года — все</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Из ГОСТ и паспорта — строже</b><span>чаще можно, реже — нельзя (п. 6.4.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Отключить зону, «чтобы не пищала»</b><span>ППР, п. 55: только на ТО и ремонт. При пожаре в ней — тишина</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Починим на плановом ТО»</b><span>на устранение — 24 ч</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="toaps">
        <details class="acc" data-acc="toaps">
          <summary><span class="acc-t"><span class="eyebrow">Т6.3 · раздел 1 из 3 · что делают на ТО</span>
          <h2>ТО пожарной сигнализации: осмотр и проверка извещателей</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Проверяют, дойдёт ли дым до датчика и сигнал до прибора.</b> Дымовой — аэрозолем способом
          производителя, одно впрыскивание. Кнопка и магнит — только вспомогательно. Огнём — никогда.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИП, ИПР</b></td><td>извещатель пожарный (дымовой, тепловой); ИПР — ручной, кнопка «Пожар»</td></tr>
            <tr><td><b>Аэрозоль-тестер</b></td><td>баллончик с имитатором дыма — тот, что указал производитель извещателя</td></tr>
            <tr><td><b>АУП</b></td><td>автоматическая установка пожаротушения: запуск на время проверок отключают</td></tr>
            <tr><td><b>ППКП</b></td><td>прибор приёмно-контрольный пожарный: на нём смотрят «Пожар»</td></tr>
            <tr><td><b>РИП, АКБ</b></td><td>резервированный источник питания и его аккумулятор (Т2.1)</td></tr>
            <tr><td><b>ППР</b></td><td>Правила противопожарного режима (ПП РФ № 1479)</td></tr>
            <tr><td><b>Прил. Б, Г</b></td><td>приложения ГОСТ Р 59638-2021: Б — методы проверки, Г — осмотр</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: проверка извещателя</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Аэрозоль, одно впрыскивание, дым через сетку в камеру извещателя, сигнал по шлейфу на прибор, на приборе Пожар на нужном адресе. Кнопка и магнит проверяют только электронику. Огонь и сигарета — нельзя.">
            <rect class="box" x="10" y="30" width="150" height="60" rx="8"/><text class="t b" x="85" y="56" text-anchor="middle">Аэрозоль</text><text class="t mu" x="85" y="78" text-anchor="middle">1 впрыск</text>
            <rect class="box" x="220" y="30" width="170" height="60" rx="8"/><text class="t b" x="305" y="56" text-anchor="middle">Камера ИП</text><text class="t mu" x="305" y="78" text-anchor="middle">сквозь сетку и пыль</text>
            <rect class="box" x="450" y="30" width="120" height="60" rx="8"/><text class="t b" x="510" y="56" text-anchor="middle">Шлейф</text><text class="t mu" x="510" y="78" text-anchor="middle">сигнал</text>
            <rect class="box" x="630" y="30" width="150" height="60" rx="8"/><text class="t b" x="705" y="56" text-anchor="middle">ППКП</text><text class="t mu" x="705" y="78" text-anchor="middle">«Пожар», адрес</text>
            <text class="t" x="166" y="66">►</text><text class="t" x="396" y="66">►</text><text class="t" x="576" y="66">►</text>
            <text class="t b" x="10" y="140" style="fill:var(--ok)">✓ дым до датчика — ГОСТ Р 59638, Б.2.1, Б.2.7</text>
            <text class="t b" x="10" y="168" style="fill:var(--warn)">~ кнопка, магнит, лазер — только электроника (Б.2.2)</text>
            <text class="t b" x="10" y="196" style="fill:var(--bad)">✗ зажигалка, сигарета — сажа в камере, огонь у потолка</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: проверка извещателя по шагам</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай шаги по порядку. Ошибёшься — скажу, какой нужен сейчас и почему.</p>
          <ol class="ord-done" id="dpD"></ol>
          <div class="pd-pts" id="dpO"></div>
          <div class="mm-msg" id="dpMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="dpNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Как проверяют</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Дымовой</b></td><td>дым или аэрозоль способом производителя, сигнал — на ППКП (Б.2.7)</td></tr>
              <tr><td><b>Тепловой</b></td><td>источник тепла, который не повредит и не подожжёт (Б.2.8); плавкие так не проверяют</td></tr>
              <tr><td><b>Ручной (ИПР)</b></td><td>осмотр; срабатывание — при комплексных испытаниях (Б.4.5)</td></tr>
              <tr><td><b>Не сработал</b></td><td>ТО, ремонт или замена — и проверить снова (Б.2.6)</td></tr>
              <tr><td><b>Питание</b></td><td>РИП без сети 5 минут, вольты у ППКП (Т2.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Предупредить пульт и дежурного</b><span>проверка даёт настоящий «Пожар»</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Выходы на АУП и оповещение — отключить и вернуть</b><span>пожаротушение — ДИП-34А-04, п. 2.6.1; оповещение — общая практика; ППР, п. 55 — только на ТО</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Много аэрозоля</b><span>маслянистый осадок притягивает пыль — потом ложные (System Sensor)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Внутрь ППКП и РИП без допуска</b><span>там 230 В и аккумулятор: группа не ниже III, сеть отключена (руководство РИП-12 исп. 116, п. 3.2; Т1.5)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="neispr">
        <details class="acc" data-acc="neispr">
          <summary><span class="acc-t"><span class="eyebrow">Т6.3 · разделы 2–3 из 3 · неисправности и ложные</span>
          <h2>Типовые неисправности, ложные срабатывания, ремонт</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сначала прибор, потом замер, потом осмотр — не гадать.</b> Обрыв — бесконечность, КЗ — ноль,
          не тот резистор — «неисправность». Ложные считают и убирают причину, а не жмут «Сброс».</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ШС</b></td><td>шлейф сигнализации: от прибора через извещатели до оконечного резистора (Т1.3)</td></tr>
            <tr><td><b>КЗ</b></td><td>короткое замыкание: провода шлейфа соединились, сопротивление ≈ 0</td></tr>
            <tr><td><b>Адресный</b></td><td>у извещателя свой номер — прибор называет, какой именно</td></tr>
            <tr><td><b>Перезапрос</b></td><td>прибор сбрасывает извещатель и ждёт повтора — защита от ложных (алгоритм B, СП 484, п. 6.4)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что показал прибор → что мерить</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Обрыв шлейфа — сопротивление бесконечность, искать делим пополам. КЗ — около нуля, скоба или саморез. Внимание или обрыв без причины — сопротивление не то, не тот резистор. Требуется обслуживание — запылён. Потеря связи — снят с базы. Авария сети или батареи — РИП, Т2.1. Шлейф меряют, отсоединив прибор.">
            <text class="t b" x="14" y="26">на приборе</text><text class="t b" x="300" y="26">замер / осмотр</text><text class="t b" x="560" y="26">частая причина</text>
            <text class="t" x="14" y="56">Обрыв ШС</text><text class="t" x="300" y="56">R = ∞ («OL»)</text><text class="t" x="560" y="56">разрыв: делим пополам</text>
            <text class="t" x="14" y="84">КЗ ШС</text><text class="t" x="300" y="84">R ≈ 0</text><text class="t" x="560" y="84">скоба, саморез, вода</text>
            <text class="t" x="14" y="112">«Внимание» без причины</text><text class="t" x="300" y="112">R ≠ оконечного</text><text class="t" x="560" y="112">не тот резистор</text>
            <text class="t" x="14" y="140">Требуется обслуживание</text><text class="t" x="300" y="140">пыль на сетке</text><text class="t" x="560" y="140">чистка или замена</text>
            <text class="t" x="14" y="168">Потеря связи</text><text class="t" x="300" y="168">нет на базе</text><text class="t" x="560" y="168">сняли маляры</text>
            <text class="t" x="14" y="196">Авария сети / АКБ</text><text class="t" x="300" y="196">вольты без сети</text><text class="t" x="560" y="196">автомат, старый АКБ</text>
            <text class="t mu" x="14" y="222">Шлейф меряют, отсоединив от прибора — иначе меряешь прибор (Т1.4)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: найди неисправность</h4></summary>
          <p class="note" style="margin:0 0 12px">Неисправность загадана. Читай, что случилось, делай проверки и ставь диагноз.</p>
          <div class="mm-msg warn" id="apCase" style="margin:0 0 12px" aria-live="polite"></div>
          <span class="lbl">Проверки</span>
          <div class="pd-pts" id="apChk">
            <button type="button" class="preset" data-v="1">1. Что на приборе</button><button type="button" class="preset" data-v="2">2. Сопротивление шлейфа</button>
            <button type="button" class="preset" data-v="3">3. Питание без сети</button><button type="button" class="preset" data-v="4">4. Осмотр места</button></div>
          <ol class="nf-log" id="apLog" aria-live="polite"></ol>
          <span class="lbl" style="margin-top:12px">Диагноз</span>
          <div class="pd-pts" id="apDx">
            <button type="button" class="preset" data-v="obr">Обрыв шлейфа</button><button type="button" class="preset" data-v="kz">КЗ шлейфа</button>
            <button type="button" class="preset" data-v="rez">Не тот резистор</button><button type="button" class="preset" data-v="pyl">Запылён извещатель</button>
            <button type="button" class="preset" data-v="svz">Извещатель снят</button><button type="button" class="preset" data-v="akb">Старый АКБ</button>
            <button type="button" class="preset" data-v="lozh">Не то место: пар</button></div>
          <div class="mm-msg" id="apMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="apNew">🎲 Загадай другую</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Ложные срабатывания</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Причины</b></td><td>пар, пыль, курилка, насекомые, наводки (Т1.7)</td></tr>
              <tr><td><b>Учёт</b></td><td>каждое — в журнал; при ТО архив прибора сверяют с журналом (ГОСТ Р 59638, п. 6.5)</td></tr>
              <tr><td><b>30 минут</b></td><td>несколько извещателей от одной причины за 1800 с — одно (п. 6.5.9); при проверках — не считают</td></tr>
              <tr><td><b>Норма</b></td><td>не больше 1 в год на 500 м² и не больше 4 в год на зону или помещение (п. 6.5.10)</td></tr>
              <tr><td><b>Больше 4 в год</b></td><td>категории «неисправность» (и насекомые, вода, помехи) — заменить извещатель (п. 6.5.12)</td></tr>
              <tr><td><b>Не уходят</b></td><td>модернизация системы (п. 6.5.13)</td></tr>
              <tr><td><b>Алгоритмы</b></td><td>A — по одному; B — перезапрос, повтор за 60 с; C — два в помещении (СП 484, п. 6.4). Выбирает проектировщик (п. 6.4.5); автопуск тушения от извещателей — только C (п. 7.6.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Замена — на такой же по проекту</b><span>другой тип или место — решает проектировщик</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>После замены — проверить</b><span>адрес, аэрозоль, «норма» на приборе (п. 6.6.5); в журнал и схему (Т6.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Сброс» и уйти</b><span>причина осталась — через неделю зону отключат</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Авария сети» — сам в щит</b><span>230 В — электрик с допуском (Т1.5)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="pnr">
        <details class="acc" data-acc="pnr">
          <summary><span class="acc-t"><span class="eyebrow">Т6.4 · разделы 1–2 из 4 · ПНР, адреса, конфигурация</span>
          <h2>ПНР пожарной сигнализации: подготовка, адреса, конфигурация</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Монтаж — «провода на месте», ПНР — «система думает правильно».</b> Сначала документация изготовителя
          и отключённые пусковые цепи, потом адреса, зоны, алгоритмы и выходы — строго по проекту.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы: настроить и проверить систему после монтажа</td></tr>
            <tr><td><b>ТД</b></td><td>техническая документация изготовителя: руководства, этикетки</td></tr>
            <tr><td><b>ППКП</b></td><td>прибор приёмно-контрольный пожарный</td></tr>
            <tr><td><b>ИП</b></td><td>извещатель пожарный</td></tr>
            <tr><td><b>ДПЛС, БРИЗ</b></td><td>адресная линия «Болид»; изолятор КЗ (короткого замыкания) — в ДИП-34А-04 встроен</td></tr>
            <tr><td><b>Конфигурация</b></td><td>настройки прибора: зоны, алгоритмы, что делать по «Пожару»</td></tr>
            <tr><td><b>СОУЭ, АУПТ</b></td><td>оповещение и управление эвакуацией; автоматическая установка пожаротушения</td></tr>
            <tr><td><b>Имитатор</b></td><td>заглушка вместо пускового устройства: команда видна, но ничего не запускается</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: адрес и конфигурация</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Адрес извещателя: заводской 127, задают свой от 1 до 127 на линии, пишут на наклейку на основании. Конфигурация: зона кабинет 12 — извещатели 5, 6, 7, алгоритм B. По пожару в зоне: включить оповещение 1 этажа, отключить вентиляцию, сообщить на пост.">
            <rect class="box" x="10" y="20" width="230" height="70" rx="8"/><text class="t b" x="125" y="46" text-anchor="middle">Адрес: 127 → 5</text><text class="t mu" x="125" y="72" text-anchor="middle">наклейка на основание</text>
            <rect class="box" x="290" y="20" width="230" height="70" rx="8"/><text class="t b" x="405" y="46" text-anchor="middle">Зона «Кабинет 12»</text><text class="t mu" x="405" y="72" text-anchor="middle">ИП 5, 6, 7 · алгоритм B</text>
            <text class="t" x="250" y="60">►</text><text class="t" x="530" y="60">►</text>
            <rect class="box" x="560" y="20" width="220" height="190" rx="8"/><text class="t b" x="670" y="46" text-anchor="middle">По «Пожару»</text>
            <text class="t" x="576" y="84">→ оповещение 1 эт.</text><text class="t" x="576" y="118">→ вентиляция: стоп</text><text class="t" x="576" y="152">→ пост: «Пожар,</text><text class="t" x="590" y="174">кабинет 12»</text>
            <text class="t b" x="10" y="140" style="fill:var(--ok)">✓ всё — из проекта, в прибор — программой изготовителя</text>
            <text class="t b" x="10" y="172" style="fill:var(--bad)">✗ два одинаковых адреса на линии</text>
            <text class="t b" x="10" y="204" style="fill:var(--bad)">✗ логика «как удобнее», не по проекту</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: адреса и конфигурация</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на наладке — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="adrQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="adrO"></div>
          <div class="mm-msg" id="adrMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="adrNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что говорит ГОСТ Р 59638 о ПНР</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>п. 5.5.1</b></td><td>по ТД изготовителя, проекту и стандарту; лицензия; допуск — изучивших ТД</td></tr>
              <tr><td><b>п. 5.5.2</b></td><td>исключить нежелательные последствия срабатывания</td></tr>
              <tr><td><b>п. 5.5.3</b></td><td>настройка всех средств, отработка алгоритма с другими системами</td></tr>
              <tr><td><b>п. 5.4.16</b></td><td>акт окончания монтажа можно оформить после ПНР</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Нумерация — с изменением № 1 (с 1 декабря 2024 г.).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Адрес и алгоритм</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Заводской адрес</b></td><td>ДИП-34А-04 — 127; задают с пульта или программатором С2000-АПА (этикетка, п. 2.5)</td></tr>
              <tr><td><b>Наклейка</b></td><td>адрес — на основание: ремонтник поставит такой же</td></tr>
              <tr><td><b>Сколько на линии</b></td><td>до 127 адресов, но ДИП-34А-04 (со встроенным БРИЗ) — не больше 80 (этикетка, п. 2.4)</td></tr>
              <tr><td><b>Алгоритм</b></td><td>выбирает проектировщик (СП 484, п. 6.4.5); пуск пожаротушения — только C (пп. 6.4.5, 7.6.2)</td></tr>
              <tr><td><b>Выходы</b></td><td>оповещение (СП 484, раздел 7.2), вентиляция (пп. 7.7.3–7.7.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сначала ТД и предупреждение служб и пульта</b><span>проверка отключит вентиляцию, включит сирены; тестовый «Пожар» уйдёт в пожарную охрану</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Пусковые цепи пожаротушения — на имитаторы</b><span>иначе реальный выпуск огнетушащего вещества</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Алгоритм A вместо C «чтобы быстрее»</b><span>ложный пуск на всё здание</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Внутрь прибора с сетью без допуска</b><span>230 В — группа и допуск (Т1.5)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="ispyt">
        <details class="acc" data-acc="ispyt">
          <summary><span class="acc-t"><span class="eyebrow">Т6.4 · раздел 3 из 4 · проверки и испытания</span>
          <h2>Проверки на ПНР и комплексные испытания</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Каждый извещатель — аэрозолем, каждая линия — обрыв и КЗ (короткое замыкание), все системы — вместе.</b>
          Потом комиссия: каждая зона, хотя бы раз от резерва, пожаротушение — на имитаторах; в конце имитаторы снять.
          Заказчику — конфигурации, идентификаторы доступа, инструкция.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИП</b></td><td>извещатель пожарный</td></tr>
            <tr><td><b>Зона (ЗКСПС)</b></td><td>зона контроля пожарной сигнализации: проверяют каждую</td></tr>
            <tr><td><b>Рабочая комиссия</b></td><td>заказчик, монтажная и наладочная, обслуживающая организации (ГОСТ Р 59638, пп. 6.2.1, 6.2.4)</td></tr>
            <tr><td><b>РИП</b></td><td>резервированный источник питания (Т2.1): испытания — и от него</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от проверок к акту</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Каждый извещатель аэрозолем, линии обрыв и КЗ, совместная работа систем, конец ПНР, рабочая комиссия, комплексные испытания по программе, акт комплексных испытаний по приложению В, акт ввода. Испытания: каждая зона, хотя бы раз от резервного питания, пожаротушение на имитаторах. В конце — снять имитаторы и подключить пусковые цепи.">
            <rect class="box" x="6" y="20" width="170" height="60" rx="8"/><text class="t b" x="91" y="46" text-anchor="middle">Каждый ИП</text><text class="t mu" x="91" y="68" text-anchor="middle">аэрозоль (Б.2)</text>
            <rect class="box" x="206" y="20" width="170" height="60" rx="8"/><text class="t b" x="291" y="46" text-anchor="middle">Вместе</text><text class="t mu" x="291" y="68" text-anchor="middle">п. 5.5.3</text>
            <rect class="box" x="406" y="20" width="170" height="60" rx="8"/><text class="t b" x="491" y="46" text-anchor="middle">Комиссия</text><text class="t mu" x="491" y="68" text-anchor="middle">пп. 6.2.4–6.2.5</text>
            <rect class="box" x="606" y="20" width="176" height="60" rx="8"/><text class="t b" x="694" y="46" text-anchor="middle">Акт</text><text class="t mu" x="694" y="68" text-anchor="middle">прил. В, п. 6.2.6</text>
            <text class="t" x="180" y="56">►</text><text class="t" x="380" y="56">►</text><text class="t" x="580" y="56">►</text>
            <text class="t b" x="6" y="122">Комплексные испытания (прил. Б.4):</text>
            <text class="t" x="6" y="150">· каждая зона (Б.4.5) · хотя бы раз от резерва при максимальной нагрузке (Б.4.4)</text>
            <text class="t" x="6" y="178">· пожаротушение — на имитаторах (Б.4.8) · только после окончания ПНР (Б.4.1)</text>
            <text class="t b" x="6" y="204" style="fill:var(--warn)">В конце — снять имитаторы, подключить пуск, сообщить службам и пульту</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: порядок ПНР</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай шаги по порядку — от готового монтажа до акта. Ошибёшься — скажу, какой нужен сейчас и почему.</p>
          <ol class="ord-done" id="pnD"></ol>
          <div class="pd-pts" id="pnO"></div>
          <div class="mm-msg" id="pnMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="pnNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что проверяют</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Извещатели</b></td><td>каждый — дымом или аэрозолем, «Пожар» или «Тест» на нужном адресе (Б.2.7); кнопка, лазер — вспомогательно; под потолком — штанга или стремянка со вторым человеком</td></tr>
              <tr><td><b>Линии</b></td><td>делают обрыв и КЗ — прибор должен показать (Б.3); вдвоём, с двусторонней связью</td></tr>
              <tr><td><b>Совместно</b></td><td>«Пожар» → оповещение, вентиляция, пост — как в проекте (п. 5.5.3)</td></tr>
              <tr><td><b>Оповещение</b></td><td>шумомер: 1 м от оповещателя, 1,5 м от пола, в дальнем помещении (ГОСТ Р 59639, Б.4.1); протокол соответствия (п. 5.6.12)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Заказчику после ПНР</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Конфигурации</b></td><td>копии — чтобы восстановить систему после поломки прибора (п. 5.5.3)</td></tr>
              <tr><td><b>Идентификаторы доступа</b></td><td>пароли, ключи уровней 2 и 3 — чтобы систему могли обслуживать (п. 5.5.3)</td></tr>
              <tr><td><b>Инструкция</b></td><td>эксплуатационная, с уровнями доступа (п. 5.5.7)</td></tr>
              <tr><td><b>Акты</b></td><td>комплексных испытаний (прил. В), ввода (п. 6.2.7)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Проверка от резерва</b><span>при пожаре сеть отключат — система живёт на РИП (Б.4.4); сетевой автомат отключает работник с допуском (Т1.5)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>После испытаний — снять имитаторы</b><span>подключить пусковые цепи, сообщить службам и пульту; иначе объект без пожаротушения</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Проверить «выборочно»</b><span>непроверенный и окажется неработающим</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не отдать конфигурации и пароли</b><span>заказчик зависит от наладчика</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="dispetch">
        <details class="acc" data-acc="dispetch">
          <summary><span class="acc-t"><span class="eyebrow">Т6.4 · раздел 4 из 4 · пост и пульт</span>
          <h2>Пожарный пост и вывод «Пожара» в пожарную охрану</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>На посту — контроль и ручное управление, в пожарную охрану — автоматически через СПИ.</b> Для детских
          садов, больниц, гостиниц, общежитий, школ и вузов дублирование обязательно (123-ФЗ, ст. 83, ч. 7).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Пожарный пост</b></td><td>место (помещение или его часть) для контроля и ручного управления пожарной автоматикой (СП 484, п. 3.22)</td></tr>
            <tr><td><b>ИП, ППКП</b></td><td>извещатель пожарный; прибор приёмно-контрольный пожарный</td></tr>
            <tr><td><b>ПОО, ППИ</b></td><td>прибор объектовый оконечный (на объекте); пункт приёма извещений (у пожарной охраны)</td></tr>
            <tr><td><b>СПИ</b></td><td>система передачи извещений о пожаре: «автодозвон» в пожарную охрану</td></tr>
            <tr><td><b>Ф1.1, Ф1.2, Ф4.1, Ф4.2</b></td><td>классы зданий (123-ФЗ, ст. 32): сады и больницы, гостиницы и общежития, школы и колледжи, вузы</td></tr>
            <tr><td><b>ПЦН</b></td><td>пульт централизованного наблюдения (Т1.8); у пожарных — пульт подразделения пожарной охраны</td></tr>
            <tr><td><b>GSM</b></td><td>сотовая связь: канал СПИ — при устойчивом приёме и с двумя SIM разных операторов</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: прибор, пост, пожарная охрана</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Извещатель, прибор, пожарный пост — контроль и ручное управление. От прибора — система передачи извещений: прибор объектовый оконечный, канал радио, GSM или интернет, пульт пожарной охраны. Обязательно для классов Ф1.1, Ф1.2, Ф4.1, Ф4.2.">
            <rect class="box" x="6" y="20" width="120" height="56" rx="8"/><text class="t b" x="66" y="53" text-anchor="middle">ИП</text>
            <rect class="box" x="166" y="20" width="140" height="56" rx="8"/><text class="t b" x="236" y="53" text-anchor="middle">ППКП</text>
            <rect class="box" x="346" y="20" width="200" height="56" rx="8"/><text class="t b" x="446" y="44" text-anchor="middle">Пожарный пост</text><text class="t mu" x="446" y="66" text-anchor="middle">контроль, управление</text>
            <text class="t" x="132" y="54">►</text><text class="t" x="312" y="54">►</text>
            <line x1="236" y1="76" x2="236" y2="122" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="166" y="122" width="140" height="56" rx="8"/><text class="t b" x="236" y="146" text-anchor="middle">СПИ</text><text class="t mu" x="236" y="168" text-anchor="middle">ПОО</text>
            <text class="t" x="320" y="156">радио · GSM · Интернет ►</text>
            <rect class="box" x="560" y="122" width="222" height="56" rx="8"/><text class="t b" x="671" y="146" text-anchor="middle">Пожарная охрана</text><text class="t mu" x="671" y="168" text-anchor="middle">ППИ</text>
            <text class="t b" x="6" y="208" style="fill:var(--warn)">Обязательно для Ф1.1, Ф1.2, Ф4.1, Ф4.2 (123-ФЗ, ст. 83, ч. 7)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: пост и пульт</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="psQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="psO"></div>
          <div class="mm-msg" id="psMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="psNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Пост и СПИ по нормам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Приборы</b></td><td>на посту; в других местах — с уровнями доступа и передачей всех извещений на пост (СП 484, п. 5.12)</td></tr>
              <tr><td><b>Где пост</b></td><td>цокольный, 1-й или 2-й этаж; до выхода ≤ 25 м (со 2-го — ≤ 10 м до лестницы) (п. 5.15); можно в диспетчерской, холле, вестибюле (п. 5.16)</td></tr>
              <tr><td><b>Требования к СПИ</b></td><td>приказ МЧС № 1173: GSM — устойчивый приём и две SIM разных операторов (п. 5); Интернет — два оператора (п. 6); линия до ППКП с контролем (п. 12)</td></tr>
              <tr><td><b>Лицензия</b></td><td>СПИ — п. 6 перечня ПП РФ № 1128</td></tr>
              <tr><td><b>Подключение</b></td><td>по региональному порядку: заявка объекта, проверка с пожарной охраной (общая практика)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Проверить приём GSM на месте</b><span>модуль в подвале без сигнала пожар не передаст</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Прибор в подсобке без поста</b><span>«Пожар» никто не видит</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«У нас охранник есть» в школе</b><span>для Ф4.1 дублирование в пожарную охрану обязательно</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пожар — только в диспетчерскую здания</b><span>нужен пост с прибором или передача на него (СП 484, п. 5.12); упал сервер — пожар не видно (общая практика)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
