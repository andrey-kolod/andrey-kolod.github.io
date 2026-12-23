// docs/shpargalka/razdely/t4.js — разделы уроков Т4 (поток В).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="sistemy">
        <details class="acc" data-acc="sistemy">
          <summary><span class="acc-t"><span class="eyebrow">Т4.0 · разделы 1–2 из 5 · системы и звенья</span>
          <h2>Какие бывают системы и из чего они состоят</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Систем много, устроены одинаково:</b> датчик замечает → линия несёт → прибор решает →
          исполнительные устройства делают → канал сообщает на пульт. Под всеми — питание с резервом. Не работает — порвалось
          <b>одно звено</b>: ищут по цепочке.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СВН</b></td><td>система видеонаблюдения: камеры и регистратор (Т4.1)</td></tr>
            <tr><td><b>ОС, ОПС</b></td><td>охранная сигнализация; охранно-пожарная — охрана и пожарка на одном приборе</td></tr>
            <tr><td><b>СПС, АПС</b></td><td>система пожарной сигнализации (в нормах — СПС, на объектах — АПС)</td></tr>
            <tr><td><b>СОУЭ</b></td><td>система оповещения и управления эвакуацией при пожаре: сирены, табло «Выход»</td></tr>
            <tr><td><b>СКУД</b></td><td>система контроля и управления доступом: считыватель, контроллер, замок</td></tr>
            <tr><td><b>СКС</b></td><td>структурированная кабельная система: витая пара и оптика от шкафа до розеток</td></tr>
            <tr><td><b>ППК, ППКП</b></td><td>прибор приёмно-контрольный (пожарный): следит за линиями, решает, что случилось</td></tr>
            <tr><td><b>ПЦН</b></td><td>пульт централизованного наблюдения — пульт охраны</td></tr>
            <tr><td><b>РИП</b></td><td>резервированный источник питания: блок 12 В⎓ + аккумулятор (Т2.1)</td></tr>
            <tr><td><b>ИБП</b></td><td>источник бесперебойного питания: на выходе 230 В~, внутри аккумулятор (Т2.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: пять звеньев любой системы</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Слева направо: датчик замечает, линия сбора, прибор решает. От прибора вниз — исполнительные устройства: сирена, табло, замок, реле. От прибора вправо — канал передачи, пульт, человек: охрана или пожарные. Внизу под всеми — питание: РИП или ИБП с аккумулятором.">
            <rect class="box" x="6" y="20" width="140" height="64" rx="8"/><text class="t b" x="76" y="46" text-anchor="middle">Датчик</text><text class="t mu" x="76" y="70" text-anchor="middle">замечает</text>
            <line x1="146" y1="52" x2="226" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t mu" x="186" y="40" text-anchor="middle">линия</text><text class="t" x="216" y="57">►</text>
            <rect class="box" x="230" y="20" width="150" height="64" rx="8"/><text class="t b" x="305" y="46" text-anchor="middle">Прибор</text><text class="t mu" x="305" y="70" text-anchor="middle">решает</text>
            <line x1="380" y1="52" x2="466" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t mu" x="423" y="40" text-anchor="middle">канал</text><text class="t" x="456" y="57">►</text>
            <rect class="box" x="470" y="20" width="140" height="64" rx="8"/><text class="t b" x="540" y="46" text-anchor="middle">Пульт</text><text class="t mu" x="540" y="70" text-anchor="middle">ПЦН</text>
            <line x1="610" y1="52" x2="676" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t" x="666" y="57">►</text>
            <rect class="box" x="680" y="20" width="144" height="64" rx="8"/><text class="t b" x="752" y="46" text-anchor="middle">Человек</text><text class="t mu" x="752" y="70" text-anchor="middle">едет на место</text>
            <line x1="305" y1="84" x2="305" y2="124" stroke="var(--fg)" stroke-width="2"/><text class="t" x="299" y="130">▼</text>
            <rect class="box" x="190" y="134" width="300" height="56" rx="8"/><text class="t b" x="340" y="158" text-anchor="middle">Исполнительные</text><text class="t mu" x="340" y="180" text-anchor="middle">сирена, табло, замок, реле</text>
            <rect class="box" x="6" y="214" width="818" height="38" rx="8"/><text class="t b" x="415" y="239" text-anchor="middle">ПИТАНИЕ под всеми: РИП или ИБП с аккумулятором (Т2.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какая система</h4></summary>
          <p class="note" style="margin:0 0 12px">Задача заказчика — выбери систему. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="syQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="syO"></div>
          <div class="mm-msg" id="syMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="syNext">🎲 Следующая задача</button></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери цепочку «дым на складе»</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай звенья по порядку — от дыма до пожарных.</p>
          <ol class="ord-done" id="szD"></ol>
          <div class="pd-pts" id="szO"></div>
          <div class="mm-msg" id="szMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="szNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Системы: кто что делает</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Видео (СВН)</b></td><td>показывает и пишет картинку — Т4.1</td></tr>
              <tr><td><b>Охрана (ОС)</b></td><td>вошли без спроса — зовёт охрану — Т4.2</td></tr>
              <tr><td><b>Пожарная (АПС)</b></td><td>замечает пожар — Т4.2–Т4.4</td></tr>
              <tr><td><b>Оповещение (СОУЭ)</b></td><td>«пожар, уходите», табло «Выход» — Т4.5</td></tr>
              <tr><td><b>СКУД</b></td><td>пускает своих — Т4.6</td></tr>
              <tr><td><b>Домофон</b></td><td>связь «дверь — квартира», «лифт — диспетчер» — Т4.7</td></tr>
              <tr><td><b>СКС</b></td><td>общие «дороги»: кабели, розетки, шкафы — Т4.8</td></tr>
              <tr><td><b>Время, АТС</b></td><td>одни часы на весь объект, внутренние телефоны — Т4.9</td></tr>
              <tr><td><b>Управление при пожаре</b></td><td>вентиляция, двери, лифты по сигналу пожара — Т4.10</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что ставят по нормам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Нужна ли АПС</b></td><td>СП 486.1311500.2020 — перечень зданий и помещений</td></tr>
              <tr><td><b>Как делать АПС</b></td><td>СП 484.1311500.2020 (изменение № 1 — с 1 сентября 2025 г.)</td></tr>
              <tr><td><b>Оповещение</b></td><td>СП 3.13130.2026 (с 1 июня 2026 г.): способ оповещения (звуковой, речевой, световой, тактильный) — по зданию, Т4.5</td></tr>
              <tr><td><b>Видео, СКУД, охрана</b></td><td>решают заказчик и проект; ГОСТ Р 51558-2014, 51241-2008 (с изм. № 1), 52435-2015</td></tr>
              <tr><td><b>Домофон</b></td><td>что обязан уметь в здании — СП 134.13330.2022, п. 5.20 (Т4.7); к устройствам — добровольные ГОСТ Р 71872-2024, 72462-2025</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Пожарное спасает жизни — строго по проекту и нормам, без самодеятельности.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Ищи по звеньям</b><span>датчик → линия → прибор → исполнительные → канал: ломается одно звено</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Охрана и пожарка — разные системы</b><span>даже на одном приборе: разные нормы и цели</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Сирена воет — пожарные знают»</b><span>сирена — на объекте; на пульт идёт другой канал, и он может молчать</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыть про питание</b><span>свет отключили — система молчит; резерв считают заранее (Т2.1)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="kanalsb">
        <details class="acc" data-acc="kanalsb">
          <summary><span class="acc-t"><span class="eyebrow">Т4.0 · раздел 3 из 5 · канал сбора</span>
          <h2>Канал сбора: провод или радио</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Прибор должен знать, что линия жива.</b> Провод он проверяет током: обрыв — тока нет, КЗ — ток
          резко вырос (до предела, который держит сам прибор, Т4.2). Радио — перекличкой: извещатель регулярно говорит «я жив», замолчал дольше срока — «потеря связи».</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ППК, АПС</b></td><td>прибор приёмно-контрольный; автоматическая пожарная сигнализация</td></tr>
            <tr><td><b>ШС</b></td><td>шлейф сигнализации: два провода от прибора через извещатели к ОР</td></tr>
            <tr><td><b>ОР</b></td><td>оконечный резистор в конце шлейфа: через него всегда течёт ток нормы</td></tr>
            <tr><td><b>КЗ</b></td><td>короткое замыкание: два провода линии соединились</td></tr>
            <tr><td><b>ДПЛС</b></td><td>двухпроводная линия связи «Болида»: адресные извещатели, у каждого номер</td></tr>
            <tr><td><b>RS-485</b></td><td>передача данных по витой паре между приборами (пульт ↔ блоки)</td></tr>
            <tr><td><b>ИКЗ</b></td><td>изолятор короткого замыкания: отрезает замкнутый участок кольца</td></tr>
            <tr><td><b>ГКРЧ</b></td><td>Государственная комиссия по радиочастотам: кому какие частоты</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: как прибор следит за проводом и за радио</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Сверху провод: прибор, шлейф через три извещателя к оконечному резистору, ток течёт всегда. Обрыв — тока нет, короткое замыкание — ток огромный, заметить за 100 секунд. Снизу радио: прибор и радиорасширитель, три извещателя на батарейках шлют «я жив». Замолчал дольше срока — потеря связи, заметить за 300 секунд.">
            <text class="t b" x="6" y="24">Провод</text>
            <rect class="box" x="6" y="36" width="110" height="50" rx="8"/><text class="t b" x="61" y="67" text-anchor="middle">ППК</text>
            <line x1="116" y1="61" x2="640" y2="61" stroke="var(--fg)" stroke-width="2"/>
            <circle cx="230" cy="61" r="14" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/><circle cx="360" cy="61" r="14" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/><circle cx="490" cy="61" r="14" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="640" y="46" width="70" height="30" rx="4"/><text class="t b" x="675" y="67" text-anchor="middle">ОР</text>
            <text class="t" x="6" y="112">обрыв → тока нет · КЗ → ток резко вырос · заметить ≤ 100 с (ГОСТ Р 53325, 7.3.1)</text>
            <text class="t b" x="6" y="148">Радио 868 МГц</text>
            <rect class="box" x="6" y="160" width="190" height="50" rx="8"/><text class="t b" x="101" y="191" text-anchor="middle">ППК + расширитель</text>
            <text class="t" x="230" y="191">)))</text><circle cx="300" cy="185" r="14" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/>
            <text class="t" x="340" y="191">)))</text><circle cx="410" cy="185" r="14" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/>
            <text class="t" x="450" y="191">)))</text><circle cx="520" cy="185" r="14" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/>
            <text class="t mu" x="560" y="191">на батарейках: «я жив»</text>
            <text class="t" x="6" y="238">замолчал дольше срока → «потеря связи» · заметить ≤ 300 с (ГОСТ Р 53325, 7.3.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что увидит прибор</h4></summary>
          <p class="note" style="margin:0 0 12px">Что случилось с линией — что покажет прибор. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="kcQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="kcO"></div>
          <div class="mm-msg" id="kcMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="kcNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Провода сбора</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Шлейф</b></td><td>ток через извещатели и ОР; знает только «сработал шлейф» (Т1.3)</td></tr>
              <tr><td><b>Адресная (ДПЛС)</b></td><td>у каждого извещателя номер; «С2000-КДЛ» — до 127 устройств; 160 м при 0,2 мм² … 1 200 м при 1,5 мм²</td></tr>
              <tr><td><b>RS-485</b></td><td>между приборами; «С2000М» — до 3 000 м при 0,5 мм², 2 800 м при 0,35 мм², 2 000 м при 0,2 мм² (резисторы 620 Ом; с 120 Ом на конце — 2 200 и 1 200 м; РЭ 2022, п. 2.2.4.1; в инструкции по монтажу 2017 г. для 0,2 мм² — 1 200 м; Т5.1), до 127 приборов (инструкция по монтажу, рис. 4). Обычно называют 1 200 м при ~100 кбит/с</td></tr>
              <tr><td><b>Ethernet</b></td><td>камеры и регистраторы, канал до 100 м (Т3.2)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Длина зависит от сечения: тоньше жила — больше потеря вольт (Т2.3). Числа — из карточек изделий bolid.ru.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Радио: плюсы и минусы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Плюс</b></td><td>без проводов: особняк, готовый ремонт, временный объект; быстрый монтаж</td></tr>
              <tr><td><b>Минус</b></td><td>батарейки; бетон, металл, зеркала глушат; глушилка злоумышленника</td></tr>
              <tr><td><b>Можно ли для АПС</b></td><td>да: СП 484, п. 3.20 и 5.10 — по объекту и документации производителя</td></tr>
              <tr><td><b>Частота</b></td><td>868 МГц — без разрешения на частоту, мощность ограничена (решение ГКРЧ № 07-20-03-001; срок — в его п. 5, проверить редакцию)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">«С2000Р-АРР125»: до 125 радиоустройств, «потеря связи» по умолчанию через 270 с (настройка 180–900 с).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Каждая линия — с автоконтролем</b><span>СП 484, п. 5.17; провод — на обрыв и КЗ, радио — на пропадание связи (ГОСТ Р 53325, п. 7.3.1); без контроля — только если обрыв сам даёт безопасное (Т4.10)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Уровень радиосигнала — с места установки</b><span>с закрытыми дверями, а не на столе у прибора (Т1.7)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Адресная линия не боится обрыва»</b><span>боится: потеряет всех за обрывом — поэтому кольцо с ИКЗ (Т2.2, Т4.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Провод надёжнее — радио нельзя»</b><span>можно, если прибор следит за связью и это решил проект</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="kanalpu">
        <details class="acc" data-acc="kanalpu">
          <summary><span class="acc-t"><span class="eyebrow">Т4.0 · разделы 4–5 из 5 · канал на пульт</span>
          <h2>Передача на пульт и выбор канала</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Наружу — два канала, и разные:</b> Ethernet + GSM ломаются от разных причин. Прибор регулярно шлёт
          «я на связи»: не пришло вовремя — пульт объявляет «потеря связи с объектом». Каждый канал проверяют тестовым
          сигналом до пульта.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный: «мозг» охраны и пожарки</td></tr>
            <tr><td><b>СПИ</b></td><td>система передачи извещений: передатчик на объекте + канал + приёмник на пульте</td></tr>
            <tr><td><b>PoE</b></td><td>питание по сетевому кабелю (Т3.2)</td></tr>
            <tr><td><b>ПЦН</b></td><td>пульт централизованного наблюдения — пульт охраны</td></tr>
            <tr><td><b>ГТС</b></td><td>городская телефонная сеть — проводная телефонная линия</td></tr>
            <tr><td><b>GSM, SIM</b></td><td>сотовая связь 2G (так говорят про любой сотовый канал); карта оператора</td></tr>
            <tr><td><b>GPRS, LTE</b></td><td>передача данных по сотовой сети: 2G и 4G</td></tr>
            <tr><td><b>Ф1.1 … Ф4.2</b></td><td>классы зданий по 123-ФЗ, ст. 32: сады и больницы, гостиницы, школы, вузы</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: четыре канала и «я на связи»</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева объект: прибор и передатчик. Четыре канала к пульту: телефонная линия, GSM, Ethernet через интернет, радио. Справа пульт: оператор, затем охрана, пожарные, ответственный. Внизу: передатчик регулярно шлёт «я на связи»; не пришло вовремя — потеря связи с объектом. Основной и резервный каналы — разного типа.">
            <rect class="box" x="6" y="70" width="170" height="70" rx="8"/><text class="t b" x="91" y="100" text-anchor="middle">ППК +</text><text class="t b" x="91" y="124" text-anchor="middle">передатчик</text>
            <rect class="box" x="640" y="70" width="184" height="70" rx="8"/><text class="t b" x="732" y="100" text-anchor="middle">Пульт (ПЦН)</text><text class="t mu" x="732" y="124" text-anchor="middle">оператор</text>
            <polyline points="176,80 250,30 570,30 636,80" fill="none" stroke="var(--fg)" stroke-width="2"/><text class="t" x="270" y="22">ГТС (телефонная линия)</text>
            <polyline points="176,98 250,80 570,80 636,96" fill="none" stroke="var(--fg)" stroke-width="2"/><text class="t" x="270" y="72">GSM: SIM, две SIM разных операторов</text>
            <polyline points="176,114 250,130 570,130 636,114" fill="none" stroke="var(--fg)" stroke-width="2"/><text class="t" x="270" y="122">Ethernet → интернет</text>
            <polyline points="176,130 250,180 570,180 636,130" fill="none" stroke="var(--fg)" stroke-width="2" stroke-dasharray="6 5"/><text class="t" x="270" y="172">радио пульта</text>
            <text class="t b" x="6" y="216" style="fill:var(--ok)">✓ «я на связи» по расписанию; не пришло → «потеря связи с объектом»</text>
            <text class="t b" x="6" y="242" style="fill:var(--ok)">✓ основной и резервный — разного типа: Ethernet + GSM</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какая система, какой канал</h4></summary>
          <p class="note" style="margin:0 0 12px">Объект и задача — выбери канал или решение. Почему — появится сразу. Окончательно канал выбирает проект.</p>
          <div class="mm-msg warn" id="kvQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="kvO"></div>
          <div class="mm-msg" id="kvMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="kvNext">🎲 Следующий объект</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Каналы на пульт</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ГТС</b></td><td>старый, понятный; линий всё меньше, провод режут</td></tr>
              <tr><td><b>GSM</b></td><td>без провода, две SIM; подвал и бетон — слабый сигнал, SIM без денег, глушилка</td></tr>
              <tr><td><b>Ethernet</b></td><td>быстро и дёшево; нет интернета или света на роутере — нет канала</td></tr>
              <tr><td><b>Радио</b></td><td>своя сеть пульта, не зависит от операторов; нужна антенна</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">GSM: по словам операторов, сворачивают 3G, 2G пока оставляют (новости, не норма). Какие сети умеет передатчик — в паспорте.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Сроки по документам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Пожарная СПИ</b></td><td>неисправность линии — ≤ 100 с (радио — 1 800 с), извещение ≤ 20 с — ГОСТ Р 53325-2012, пп. 9.2.2, 9.2.3</td></tr>
              <tr><td><b>Проект пожарной СПИ</b></td><td>сотовый — две SIM разных операторов, интернет — два независимых оператора, можно сочетать (приказ МЧС № 1173, пп. 5–6)</td></tr>
              <tr><td><b>Охрана</b></td><td>контроль шлейфов и каналов — ГОСТ Р 52435-2015, п. 5.5.1; числа задаёт охрана (Единые требования Росгвардии к СПИ, п. 3.1.4 — 120 с)</td></tr>
              <tr><td><b>Ф1.1, Ф1.2, Ф4.1, Ф4.2</b></td><td>пожарные сигналы — автоматически в пожарную охрану (123-ФЗ, ст. 83, ч. 7)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Два канала, разные операторы</b><span>пожарная СПИ — по приказу МЧС № 1173; «разного типа» (Ethernet + GSM) — общая практика: у одинаковых общая беда</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сначала предупреди пульт</b><span>и ответственного (пожарная СПИ — и приём пожарной охраны): иначе тест — ложный вызов (Т1.8)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Тест по каждому каналу до пульта</b><span>и «потеря связи» приходит, если канал отключить; после — объект снова «на связи»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Роутер и модем без резервного питания</b><span>свет пропал — пропали оба канала (Т2.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Верить огоньку «в сети»</b><span>SIM без денег или без передачи данных — сообщения не уходят</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="svn">
        <details class="acc" data-acc="svn">
          <summary><span class="acc-t"><span class="eyebrow">Т4.1 · разделы 1–2 из 5 · камера, регистратор, поток</span>
          <h2>Видеонаблюдение: камера, регистратор, RTSP, ONVIF</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Камера — фотоаппарат, который всё время шлёт снимки по сети.</b> Регистратор принимает потоки всех
          камер и пишет на диски <b>по кругу</b>: место кончилось — стирает самое старое. Сумма потоков камер — не больше
          входящего потока регистратора, ватты камер — не больше бюджета PoE (Т3.2).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СВН, СОТ</b></td><td>система видеонаблюдения; в ГОСТ Р 51558-2014 — система охранная телевизионная</td></tr>
            <tr><td><b>NVR, DVR</b></td><td>сетевой видеорегистратор (IP-камеры); регистратор для аналоговых камер по коаксиалу</td></tr>
            <tr><td><b>PoE</b></td><td>питание по сетевому кабелю от коммутатора или регистратора (Т3.2)</td></tr>
            <tr><td><b>HDD</b></td><td>жёсткий диск: на нём архив</td></tr>
            <tr><td><b>Мбит/с, к/с</b></td><td>мегабит в секунду — поток камеры; кадров в секунду</td></tr>
            <tr><td><b>H.264, H.265</b></td><td>способы сжатия видео: H.265 новее, поток при той же картинке меньше</td></tr>
            <tr><td><b>CBR, VBR</b></td><td>постоянный поток; переменный — до заданного предела</td></tr>
            <tr><td><b>RTSP</b></td><td>протокол потокового видео: «адрес видео», порт 554</td></tr>
            <tr><td><b>ONVIF</b></td><td>общий язык камер и регистраторов разных фирм</td></tr>
            <tr><td><b>NTP</b></td><td>сервер точного времени: от него часы всех приборов</td></tr>
            <tr><td><b>HDMI, ИБП</b></td><td>разъём для монитора; источник бесперебойного питания (Т2.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от камеры до телефона</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 270" role="img" aria-label="Слева три камеры, от каждой витая пара — и данные, и питание PoE — к регистратору NVR с гнёздами PoE. От регистратора: два жёстких диска с архивом по кругу, монитор по HDMI, роутер и через интернет телефон. Основной поток камеры идёт в архив, дополнительный — на телефон и в сетку камер. Внизу: регистратор и коммутатор на ИБП, камеры питаются по PoE от них.">
            <rect class="box" x="6" y="14" width="130" height="44" rx="8"/><text class="t b" x="71" y="41" text-anchor="middle">Камера 1</text>
            <rect class="box" x="6" y="74" width="130" height="44" rx="8"/><text class="t b" x="71" y="101" text-anchor="middle">Камера 2</text>
            <text class="t mu" x="71" y="140" text-anchor="middle">…</text>
            <rect class="box" x="6" y="150" width="130" height="44" rx="8"/><text class="t b" x="71" y="177" text-anchor="middle">Камера 8</text>
            <line x1="136" y1="36" x2="250" y2="80" stroke="var(--fg)" stroke-width="2"/>
            <line x1="136" y1="96" x2="250" y2="104" stroke="var(--fg)" stroke-width="2"/>
            <line x1="136" y1="172" x2="250" y2="128" stroke="var(--fg)" stroke-width="2"/>
            <text class="t mu" x="193" y="206" text-anchor="middle">витая пара:</text><text class="t mu" x="193" y="222" text-anchor="middle">данные + PoE</text>
            <rect class="box" x="250" y="56" width="200" height="96" rx="8"/><text class="t b" x="350" y="84" text-anchor="middle">NVR — регистратор</text>
            <text class="t" x="350" y="106" text-anchor="middle">8 гнёзд PoE, 80 Вт</text><text class="t" x="350" y="126" text-anchor="middle">вход до 80 Мбит/с</text>
            <line x1="450" y1="80" x2="560" y2="36" stroke="var(--fg)" stroke-width="2"/><text class="t mu" x="505" y="48" text-anchor="middle">основной</text>
            <line x1="450" y1="104" x2="560" y2="96" stroke="var(--fg)" stroke-width="2"/>
            <line x1="450" y1="128" x2="560" y2="172" stroke="var(--fg)" stroke-width="2"/><text class="t mu" x="500" y="172" text-anchor="middle">доп. поток</text>
            <rect class="box" x="560" y="14" width="264" height="44" rx="8"/><text class="t b" x="692" y="41" text-anchor="middle">HDD × 2 — архив по кругу</text>
            <rect class="box" x="560" y="74" width="264" height="44" rx="8"/><text class="t b" x="692" y="101" text-anchor="middle">Монитор (HDMI) — на месте</text>
            <rect class="box" x="560" y="150" width="264" height="44" rx="8"/><text class="t b" x="692" y="177" text-anchor="middle">Роутер → интернет → телефон</text>
            <rect class="box" x="6" y="230" width="818" height="34" rx="8"/><text class="t b" x="415" y="252" text-anchor="middle">ПИТАНИЕ: регистратор и коммутатор — на ИБП, камеры — по PoE от них (Т2.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: камера, поток, RTSP, ONVIF</h4></summary>
          <p class="note" style="margin:0 0 12px">Случай с объекта — выбери, что делать или что верно. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="vtQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="vtO"></div>
          <div class="mm-msg" id="vtMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="vtNext">🎲 Следующая задача</button></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: камера чужой фирмы — в регистратор по ONVIF</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай шаги по порядку — от новой камеры до записи в архиве.</p>
          <ol class="ord-done" id="voD"></ol>
          <div class="pd-pts" id="voO"></div>
          <div class="mm-msg" id="voMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="voNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Паспорт регистратора: что читать</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Каналы</b></td><td>сколько камер вообще: 8</td></tr>
              <tr><td><b>Входящий поток</b></td><td>сумма потоков камер ≤ 80 Мбит/с</td></tr>
              <tr><td><b>PoE</b></td><td>8 гнёзд, бюджет 80 Вт: n × P × 1,25 ≤ 80 (Т3.2)</td></tr>
              <tr><td><b>Диски</b></td><td>2 диска до 16 ТБ каждый — сколько архива влезет</td></tr>
              <tr><td><b>Кодеки</b></td><td>H.265, H.264 — понимает ли поток камеры</td></tr>
              <tr><td><b>Потребление</b></td><td>15 Вт без дисков + диски + PoE камер (до 52 Вт) — всё это из ИБП (Т2.1)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Пример — Hikvision DS-7608NXI-K2/8P/VPro, паспорт. У своего регистратора — свои числа.
              8 камер × 4 Мбит/с = 32 ≤ 80. <button type="button" class="preset" data-zk="nvrIn">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Поток, кодек, два потока</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Поток</b></td><td>из настроек камеры; 4 Мп обычно 2–6 Мбит/с, у DS-2CD2143G2-I до 8</td></tr>
              <tr><td><b>VBR</b></td><td>для расчёта — предел: ночью и в дождь поток растёт</td></tr>
              <tr><td><b>H.265</b></td><td>при той же картинке поток примерно вдвое меньше H.264 (ориентир)</td></tr>
              <tr><td><b>Основной</b></td><td>полное разрешение — в архив</td></tr>
              <tr><td><b>Дополнительный</b></td><td>маленький (до 1280 × 720; телефону обычно 640 × 360) — телефон и сетка камер</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>RTSP и ONVIF</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>RTSP Hikvision</b></td><td>rtsp://&lt;логин&gt;:&lt;пароль&gt;@IP:554/Streaming/Channels/101 (102 — доп. поток)</td></tr>
              <tr><td><b>Проверка</b></td><td>VLC → «Открыть URL»: картинка есть — камера жива</td></tr>
              <tr><td><b>ONVIF S</b></td><td>найти камеру, взять поток</td></tr>
              <tr><td><b>ONVIF T</b></td><td>поток и в H.265, больше настроек</td></tr>
              <tr><td><b>ONVIF G, M</b></td><td>запись на камере; аналитика и события</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">На новой Hikvision ONVIF выключен: включить и завести отдельного пользователя ONVIF.
              Часы камеры и регистратора — от одного NTP.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Запись по кругу</b><span>место кончилось — стёрлось самое старое (ГОСТ Р 51558-2014, п. 5.2.1)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Телефону — дополнительный поток</b><span>основной по мобильному интернету не протолкнуть</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Отдельный пользователь ONVIF</b><span>регистратору — не учётку администратора</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Адрес RTSP с паролем — в чат</b><span>пароль в нём открытым текстом; после проверки почистить историю</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«На 8 камер» — значит, любые 8</b><span>ещё входящий поток и бюджет PoE из паспорта</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="arhiv">
        <details class="acc" data-acc="arhiv">
          <summary><span class="acc-t"><span class="eyebrow">Т4.1 · раздел 3 из 5 · архив</span>
          <h2>Расчёт архива: сколько дисков нужно</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Каждый мегабит в секунду — 10,8 ГБ в сутки.</b> Архив = камер × поток × 10,8 × суток. Поток —
          предел из настроек камеры (худший случай), запись — всё время, на диски — запас около 10 %.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Мбит, МБ</b></td><td>мегабит и мегабайт: в байте 8 бит</td></tr>
            <tr><td><b>ГБ, ТБ</b></td><td>гигабайт, терабайт: 1 ТБ = 1 000 ГБ, как на коробке диска</td></tr>
            <tr><td><b>HDD</b></td><td>жёсткий диск: на нём архив</td></tr>
            <tr><td><b>VBR</b></td><td>переменный поток: в расчёт — его предел</td></tr>
            <tr><td><b>NVR</b></td><td>сетевой видеорегистратор</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: кран и бочка</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Цепочка расчёта: 8 камер по 4 мегабита в секунду дают 32 мегабита в секунду; умножить на 10,8 — 345,6 гигабайта в сутки; умножить на 30 суток — 10,4 терабайта; диски 2 по 6 терабайт, 12 терабайт, хватит. Ниже: откуда 10,8 — 1 мегабит в секунду умножить на 86 400 секунд, разделить на 8 бит и на 1000.">
            <rect class="box" x="6" y="20" width="180" height="64" rx="8"/><text class="t b" x="96" y="46" text-anchor="middle">8 камер × 4 Мбит/с</text><text class="t mu" x="96" y="70" text-anchor="middle">= 32 Мбит/с (кран)</text>
            <line x1="186" y1="52" x2="216" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t" x="208" y="57">►</text>
            <rect class="box" x="220" y="20" width="190" height="64" rx="8"/><text class="t b" x="315" y="46" text-anchor="middle">× 10,8</text><text class="t mu" x="315" y="70" text-anchor="middle">= 345,6 ГБ в сутки</text>
            <line x1="410" y1="52" x2="440" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t" x="432" y="57">►</text>
            <rect class="box" x="444" y="20" width="180" height="64" rx="8"/><text class="t b" x="534" y="46" text-anchor="middle">× 30 суток</text><text class="t mu" x="534" y="70" text-anchor="middle">= 10 368 ГБ ≈ 10,4 ТБ</text>
            <line x1="624" y1="52" x2="654" y2="52" stroke="var(--fg)" stroke-width="2"/><text class="t" x="646" y="57">►</text>
            <rect class="box" x="658" y="20" width="166" height="64" rx="8"/><text class="t b" x="741" y="46" text-anchor="middle">диски 2 × 6 ТБ</text><text class="t mu" x="741" y="70" text-anchor="middle">12 ТБ — хватит ✓</text>
            <rect class="box" x="6" y="120" width="818" height="40" rx="8"/><text class="t b" x="415" y="145" text-anchor="middle">Откуда 10,8: 1 Мбит/с × 86 400 с = 86 400 Мбит ÷ 8 = 10 800 МБ ÷ 1 000 = 10,8 ГБ в сутки</text>
            <text class="t mu" x="415" y="196" text-anchor="middle">Запись по кругу: бочка полна — выливают самое старое (ГОСТ Р 51558-2014, п. 5.2.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: хватит ли дисков на архив</h4></summary>
          <p class="note" style="margin:0 0 12px">Двигай камеры, поток, сутки и долю записи, выбери диски. Регистратор — на 8 камер, вход до 80 Мбит/с.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label class="lbl" for="vaN">Камер: <b id="vaNv"></b></label><input id="vaN" type="range" min="1" max="16" step="1" value="8"></div>
              <div style="margin-top:10px"><label class="lbl" for="vaB">Поток одной камеры: <b id="vaBv"></b></label><input id="vaB" type="range" min="0.5" max="8" step="0.5" value="4"></div>
              <div style="margin-top:10px"><label class="lbl" for="vaD">Хранить суток: <b id="vaDv"></b></label><input id="vaD" type="range" min="1" max="60" step="1" value="30"></div>
              <div style="margin-top:10px"><label class="lbl" for="vaP">Пишем, % времени: <b id="vaPv"></b></label><input id="vaP" type="range" min="10" max="100" step="10" value="100"></div>
              <div style="margin-top:10px"><label for="vaDk">Диски в регистраторе</label><select class="zk-sel" id="vaDk">
                <option value="0">1 × 2 ТБ</option><option value="1">1 × 4 ТБ</option><option value="2">2 × 4 ТБ</option>
                <option value="3" selected>2 × 6 ТБ</option><option value="4">2 × 8 ТБ</option><option value="5">2 × 16 ТБ</option></select></div>
              <div style="margin-top:10px"><span class="lbl">Примеры</span><div class="pd-pts" id="vaEx">
                <button type="button" class="preset" data-i="0">Магазин: 8 × 4, 30 суток</button><button type="button" class="preset" data-i="1">Диски уже 2 × 4 ТБ</button>
                <button type="button" class="preset" data-i="2">16 камер по 6</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="vaG"></b><span>в сутки</span></div>
                <div><b class="txt" id="vaT"></b><span>нужно с запасом</span></div>
                <div><b><span class="pill" id="vaS"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="vaMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Как считать по шагам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1. Поток всех</b></td><td>камер × Мбит/с: 8 × 4 = 32 (≤ входящего потока регистратора)</td></tr>
              <tr><td><b>2. За сутки</b></td><td>× 10,8: 32 × 10,8 = 345,6 ГБ</td></tr>
              <tr><td><b>3. За срок</b></td><td>× суток: 345,6 × 30 = 10 368 ГБ ≈ 10,4 ТБ</td></tr>
              <tr><td><b>4. Диски</b></td><td>+ запас около 10 %: 11,4 ≤ 12 ТБ (2 × 6) ✓</td></tr>
              <tr><td><b>Обратно</b></td><td>суток = ГБ дисков ÷ ГБ в сутки: 8 000 ÷ 345,6 ≈ 23, с запасом 10 % ≈ 21</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="arhV">Сколько нужно</button>
              <button type="button" class="preset" data-zk="arhD">Сколько суток влезет</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Поток — по пределу</b><span>VBR ночью и в дождь растёт до заданного предела</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Считать запись всё время</b><span>доля движения «на глаз» — ориентир; ошибся — архив короче обещанного</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Объём диска — по паспорту регистратора</b><span>DS-7608NXI-K2/8P — до 16 ТБ на диск</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыть ÷ 8</b><span>биты в байты: иначе архив в 8 раз больше</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«4 ТБ, а показывает 3,64 — брак»</b><span>коробка считает по 1 000, Windows — по 1 024</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">Сколько суток хранить — заказчик и проект; в ГОСТ Р 51558-2014 числа суток нет.</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="dori">
        <details class="acc" data-acc="dori">
          <summary><span class="acc-t"><span class="eyebrow">Т4.1 · разделы 4–5 из 5 · объектив и DORI</span>
          <h2>Объектив, угол и DORI: разглядишь ли лицо</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Пиксели на метр = точки по ширине кадра ÷ ширина сцены.</b> Ширина сцены = 2 × расстояние ×
          tg(угол ÷ 2), угол — по горизонтали из паспорта. Заметить — 25 px/м, разглядеть — 62,5, узнать — 125, опознать — 250
          (IEC 62676-4:2014).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>DORI</b></td><td>Detection, Observation, Recognition, Identification — заметить, разглядеть, узнать, опознать</td></tr>
            <tr><td><b>px/м</b></td><td>пикселей (точек кадра) на метр того, что снимаем</td></tr>
            <tr><td><b>мм</b></td><td>фокусное расстояние объектива: меньше — шире угол</td></tr>
            <tr><td><b>tg</b></td><td>тангенс — кнопка tan на калькуляторе телефона в градусах (DEG): tg 45° = 1</td></tr>
            <tr><td><b>ИК</b></td><td>инфракрасная подсветка: ночью светит на столько метров, сколько в паспорте</td></tr>
            <tr><td><b>IEC 62676-4</b></td><td>международный стандарт видеонаблюдения, часть 4 — как применять</td></tr>
            <tr><td><b>Мп</b></td><td>мегапиксель — миллион точек кадра: 4 Мп — 2688 точек по ширине</td></tr>
            <tr><td><b>ГОСТ Р, ТЗ</b></td><td>национальный стандарт России; техническое задание заказчика</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: угол, ширина сцены, пиксели на метр</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 270" role="img" aria-label="Камера слева, от неё расходятся два луча — угол 103 градуса. На расстоянии 10 метров ширина сцены около 25 метров. 2688 точек по ширине делим на 25 метров — около 107 пикселей на метр. Ниже шкала: 25 — заметить, 62,5 — разглядеть, 125 — узнать, 250 — опознать; метка 107 стоит в зоне «разглядеть».">
            <rect class="box" x="6" y="62" width="80" height="44" rx="8"/><text class="t b" x="46" y="89" text-anchor="middle">Камера</text>
            <line x1="86" y1="84" x2="420" y2="10" stroke="var(--fg)" stroke-width="2"/>
            <line x1="86" y1="84" x2="420" y2="158" stroke="var(--fg)" stroke-width="2"/>
            <line x1="420" y1="10" x2="420" y2="158" stroke="var(--fg)" stroke-width="3" stroke-dasharray="6 5"/>
            <text class="t" x="150" y="89">угол 103° (2,8 мм)</text>
            <line x1="86" y1="170" x2="420" y2="170" stroke="var(--muted)" stroke-width="1"/><text class="t mu" x="253" y="186" text-anchor="middle">расстояние 10 м</text>
            <text class="t b" x="432" y="70">ширина сцены</text><text class="t" x="432" y="88">2 × 10 × tg 51,5° ≈ 25,1 м</text>
            <text class="t b" x="432" y="114">2688 точек ÷ 25,1 м ≈ 107 px/м</text><text class="t mu" x="432" y="132">→ разглядеть ✓, узнать ✗</text>
            <rect x="6" y="206" width="90" height="26" fill="var(--muted)" opacity=".25"/><rect x="96" y="206" width="160" height="26" fill="var(--warn)" opacity=".35"/>
            <rect x="256" y="206" width="210" height="26" fill="var(--gold)" opacity=".45"/><rect x="466" y="206" width="210" height="26" fill="var(--ok)" opacity=".45"/>
            <rect x="676" y="206" width="148" height="26" fill="var(--ok)" opacity=".8"/>
            <text class="t" x="51" y="224" text-anchor="middle">&lt; 25</text><text class="t" x="176" y="224" text-anchor="middle">25 заметить</text>
            <text class="t" x="316" y="224" text-anchor="middle">62,5 разглядеть</text><text class="t" x="571" y="224" text-anchor="middle">125 узнать</text>
            <text class="t b" x="750" y="224" text-anchor="middle">250 опознать</text>
            <line x1="403" y1="196" x2="403" y2="242" stroke="var(--fg)" stroke-width="3"/><text class="t b" x="403" y="260" text-anchor="middle">107</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: разглядишь ли лицо</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери разрешение и объектив, двигай расстояние. Внизу — сколько точек на метр и какая задача решается.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Камера: точек по ширине</span><div class="seg" id="vdR">
                <button type="button" data-v="1920" aria-pressed="false">2 Мп — 1920</button><button type="button" data-v="2688" aria-pressed="true">4 Мп — 2688</button><button type="button" data-v="3840" aria-pressed="false">8 Мп — 3840</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Объектив (углы — из паспорта 4 Мп DS-2CD2143G2-I; у своей камеры — из её паспорта, ползунок ниже)</span><div class="seg" id="vdA">
                <button type="button" data-v="103" aria-pressed="true">2,8 мм — 103°</button><button type="button" data-v="84" aria-pressed="false">4 мм — 84°</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="vdAs">Свой угол: <b id="vdAv"></b></label><input id="vdAs" type="range" min="20" max="110" step="1" value="103"></div>
              <div style="margin-top:10px"><label class="lbl" for="vdD">Расстояние до человека: <b id="vdDv"></b></label><input id="vdD" type="range" min="1" max="60" step="1" value="10"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 90" role="img" aria-label="Шкала пикселей на метр: заметить 25, разглядеть 62,5, узнать 125, опознать 250. Метка показывает, сколько получилось."><g id="vdG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="vdW"></b><span>ширина сцены</span></div>
                <div><b class="txt" id="vdP"></b><span>точек на метр</span></div>
                <div><b><span class="pill" id="vdS"></span></b><span>задача</span></div>
              </div>
              <div class="mm-msg" id="vdMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какая задача у камеры</h4></summary>
          <p class="note" style="margin:0 0 12px">Что хочет заказчик — выбери уровень DORI. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="vkQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="vkO"></div>
          <div class="mm-msg" id="vkMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="vkNext">🎲 Следующая задача</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Уровни DORI (IEC 62676-4:2014)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Заметить — 25 px/м</b></td><td>«там кто-то есть»: периметр, забор</td></tr>
              <tr><td><b>Разглядеть — 62,5</b></td><td>что делает, во что одет: зал магазина (округляют до 63)</td></tr>
              <tr><td><b>Узнать — 125</b></td><td>знакомого: «это наш сотрудник»</td></tr>
              <tr><td><b>Опознать — 250</b></td><td>незнакомого: касса, вход. Это минимум, не запас</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">От ширины лица 16 см: 250 × 0,16 = 40 точек на лицо. По этим уровням паспорта пишут дальности DORI.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Угол и расстояние: формулы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Ширина сцены</b></td><td>W = 2 × D × tg(угол ÷ 2): 2,8 мм, 10 м → 25,1 м</td></tr>
              <tr><td><b>Точек на метр</b></td><td>точки ÷ W: 2688 ÷ 25,1 ≈ 107</td></tr>
              <tr><td><b>До какого расстояния</b></td><td>D = точки ÷ (px/м × 2 × tg(угол ÷ 2)): опознать с 2,8 мм ≈ 4,3 м, с 4 мм ≈ 6,0 м</td></tr>
              <tr><td><b>Паспорт DS-2CD2143G2-I</b></td><td>2,8 мм: I 6, R 13, O 26, D 67 м; 4 мм: I 8, R 16, O 31, D 80 м</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Паспорт считает своим способом, по середине кадра — выходит больше. Берут меньшее.
              <button type="button" class="preset" data-zk="doriP">Точек на метр</button> <button type="button" class="preset" data-zk="doriL">До какого расстояния</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>ГОСТ и новая редакция IEC</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ГОСТ Р 51558-2014, п. 5.2.1</b></td><td>не менее 5 % высоты или ≤ 80 мм на пиксель → 12,5 px/м</td></tr>
              <tr><td><b>Табл. 1, п. 2.2.1</b></td><td>отслеживание, по выбору: 25 % или ≤ 16 мм на пиксель → 62,5 px/м</td></tr>
              <tr><td><b>IEC 62676-4:2025</b></td><td>семь уровней 20–1 500 px/м: 250 — тип человека, поведение; 500 — подтвердить знакомого; установить личность уверенно — 1 500</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Какая задача на каждой камере — пишет проект или ТЗ заказчика.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Угол — из паспорта, по горизонтали</b><span>не по диагонали и не из фокуса: у широких объективов искажения</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Ночью — дальность ИК</b><span>у DS-2CD2143G2-I до 30 м: дальше темно</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«8 Мп — увидим всё»</b><span>растянешь на 40 м — меньше 100 px/м, лицо не опознать</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Дальность из паспорта — как гарантия</b><span>свой способ счёта; бери меньшее из паспорта и расчёта</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Подстроить камеру на столбе без допуска</b><span>риск падения с 1,8 м и более — работа на высоте: обученным и с допуском (приказ № 782н, п. 3, Т2.7)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="opsaps">
        <details class="acc" data-acc="opsaps">
          <summary><span class="acc-t"><span class="eyebrow">Т4.2 · разделы 1–2 из 5 · ОПС и АПС, прибор</span>
          <h2>ОПС и АПС: одна схема — разные правила</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Охрану ставят и снимают кодом, пожарную — никогда.</b> Шлейф один и тот же (Т1.3), но безадресный
          шлейф — либо только охранный, либо только пожарный (ГОСТ Р 53325-2012, п. 7.2.14). Прибор «Сигнал-20П» держит на
          шлейфе 19…22 В с резистором 4,7 кОм и сам ограничивает ток КЗ до 26,5 мА.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ОС, АПС, ОПС</b></td><td>охранная; автоматическая пожарная; охранно-пожарная — обе на одном приборе</td></tr>
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации (Т1.8)</td></tr>
            <tr><td><b>НЗ, ИП, Rд</b></td><td>нормально замкнутый контакт; извещатель пожарный; добавочный резистор к нему</td></tr>
            <tr><td><b>СОУЭ, РИП</b></td><td>оповещение и управление эвакуацией; резервированный источник питания (Т2.1)</td></tr>
            <tr><td><b>АЦП</b></td><td>аналого-цифровой преобразователь: превращает напряжение шлейфа в число</td></tr>
            <tr><td><b>ППКО, ППКП</b></td><td>прибор приёмно-контрольный охранный (ГОСТ Р 52436-2024) и пожарный (ГОСТ Р 53325-2012)</td></tr>
            <tr><td><b>ШС, ОР</b></td><td>шлейф сигнализации; оконечный резистор в его конце (Т1.3)</td></tr>
            <tr><td><b>КЗ</b></td><td>короткое замыкание: провода шлейфа соединились</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации прибора: числа, пороги, схемы</td></tr>
            <tr><td><b>RS-485</b></td><td>передача данных между приборами: «Сигнал-20П» ↔ пульт «С2000М» (Т4.0)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: охранный и пожарный шлейф рядом</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева охранный шлейф: прибор, последовательно контакты двери и окна, оконечный резистор 4,7 килоома; хозяин ставит на охрану кодом и снимает, тревога уходит охране. Справа пожарный шлейф: прибор, параллельно дымовые извещатели с добавочными резисторами, оконечный резистор; на охране всегда, пожар включает сирены и пожарных. Внизу: в одном безадресном шлейфе вместе нельзя, ГОСТ Р 53325, пункт 7.2.14.">
            <text class="t b" x="10" y="22">Охранный (ОС)</text>
            <rect class="box" x="10" y="34" width="80" height="60" rx="8"/><text class="t b" x="50" y="70" text-anchor="middle">ППК</text>
            <line x1="90" y1="50" x2="380" y2="50" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="120" y="38" width="80" height="24" rx="4"/><text class="t m" x="160" y="55" text-anchor="middle">дверь НЗ</text>
            <rect class="box" x="220" y="38" width="80" height="24" rx="4"/><text class="t m" x="260" y="55" text-anchor="middle">окно НЗ</text>
            <rect class="box" x="320" y="38" width="60" height="24" rx="4"/><text class="t m" x="350" y="55" text-anchor="middle">ОР 4,7k</text>
            <line x1="380" y1="50" x2="395" y2="50" stroke="var(--fg)" stroke-width="2"/><line x1="395" y1="50" x2="395" y2="82" stroke="var(--fg)" stroke-width="2"/><line x1="90" y1="82" x2="395" y2="82" stroke="var(--fg)" stroke-width="2"/>
            <text class="t" x="10" y="122">последовательно: открыли дверь — ток пропал</text>
            <text class="t" x="10" y="146">ставят и снимают кодом ≥ 4 знаков (ГОСТ Р 52436, 5.1.5)</text>
            <text class="t" x="10" y="170">«Тревога» → пульт охраны</text>
            <text class="t b" x="430" y="22">Пожарный (АПС)</text>
            <rect class="box" x="430" y="34" width="80" height="60" rx="8"/><text class="t b" x="470" y="70" text-anchor="middle">ППК</text>
            <line x1="510" y1="44" x2="810" y2="44" stroke="var(--fg)" stroke-width="2"/><line x1="510" y1="88" x2="810" y2="88" stroke="var(--fg)" stroke-width="2"/>
            <line x1="580" y1="44" x2="580" y2="88" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="550" y="54" width="60" height="24" rx="4"/><text class="t m" x="580" y="71" text-anchor="middle">ИП+Rд</text>
            <line x1="680" y1="44" x2="680" y2="88" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="650" y="54" width="60" height="24" rx="4"/><text class="t m" x="680" y="71" text-anchor="middle">ИП+Rд</text>
            <line x1="790" y1="44" x2="790" y2="88" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="760" y="54" width="60" height="24" rx="4"/><text class="t m" x="790" y="71" text-anchor="middle">ОР 4,7k</text>
            <text class="t" x="430" y="122">параллельно: сработал ИП — ток вырос</text>
            <text class="t" x="430" y="146">на охране всегда; зону только отключают</text>
            <text class="t" x="430" y="170">«Пожар» → сирены, СОУЭ, пожарные</text>
            <rect class="box" x="10" y="196" width="810" height="40" rx="8"/><text class="t b" x="415" y="221" text-anchor="middle">В одном безадресном шлейфе вместе — НЕЛЬЗЯ (ГОСТ Р 53325-2012, п. 7.2.14)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: охрана или пожар — можно или нельзя</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери, как правильно. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="aqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="aqO"></div>
          <div class="mm-msg" id="aqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="aqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Охранная и пожарная рядом</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Когда работает</b></td><td>ОС — после постановки кодом; АПС — всегда, зону можно только временно отключить</td></tr>
              <tr><td><b>Отключили зону АПС</b></td><td>видно на приборе, запись в журнал, сигналы от неё прибор не принимает (ГОСТ Р 53325, п. 7.2.13) — решает ответственный, коротко, пульт предупреждён</td></tr>
              <tr><td><b>Обрыв, КЗ</b></td><td>ОС — «неисправность» или «тревога» по настройке (ГОСТ Р 52436-2024, п. 5.1.3); АПС — неисправность ≤ 100 с, тревога ≤ 10 с (ГОСТ Р 53325, п. 7.3.1)</td></tr>
              <tr><td><b>Документы</b></td><td>ОС — ГОСТ Р 52436-2024 на прибор, проект; АПС — СП 484, СП 486, ГОСТ Р 53325</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>«Сигнал-20П»: числа с клемм</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Входов ШС</b></td><td>20 (РЭ, табл. 2.1)</td></tr>
              <tr><td><b>Без нагрузки</b></td><td>26,5…27,5 В (п. 2.1.6)</td></tr>
              <tr><td><b>С ОР 4,7 кОм</b></td><td>19…22 В (п. 2.1.36): 20,5 ÷ 4 700 ≈ 4,4 мА (по краям 4–4,7 — расчёт, в РЭ тока нет) — как 5 мА в Т1.3</td></tr>
              <tr><td><b>Ток КЗ</b></td><td>не больше 26,5 мА (п. 2.1.7): остальные шлейфы работают</td></tr>
              <tr><td><b>ОР</b></td><td>4,7 кОм ± 5 % (п. 2.1.8)</td></tr>
              <tr><td><b>Питание</b></td><td>10,2…28 В от РИП 12 или 24 В (п. 2.1.1, Т2.1)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Прибор по току и напряжению знает сопротивление (R = U ÷ I) — РЭ пишет пороги в килоомах. Проверка: ШС с 4,7 кОм, пульт «С2000» → «ЧИТАТЬ АЦП» показывает 4,7 кОм (п. 6.1.4).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Пожарный шлейф не снять случайно</b><span>у «Болида» «Снят» = «Отключен»; параметр «Без права снятия с охраны» (РЭ, табл. 4.1) — настройка, не норма. Отключить на ремонт — решает ответственный, запись, пульт предупреждён</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Монтаж — при отключённом питании блока</b><span>РЭ «Сигнал-20П», п. 5.1.1: группа не ниже II; ТО — не ниже 3 (разд. 6.1). Снял питание — выключил все 20 шлейфов: пульт предупредить</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>230 В вентиляции через реле К1–К3</b><span>контакт до 80 В и 50 мА (п. 2.1.13) — через промежуточное реле или модуль; силовое — электрик с группой III</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Дверной контакт в пожарный шлейф</b><span>ГОСТ Р 53325, п. 7.2.14: открыли дверь — «Пожар»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«27 В на шлейфе — прибор сломан»</b><span>без нагрузки так и есть; с резистором — 19…22 В</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="shlpr">
        <details class="acc" data-acc="shlpr">
          <summary><span class="acc-t"><span class="eyebrow">Т4.2 · разделы 3–4 из 5 · шлейф на приборе</span>
          <h2>Шлейф на приборе: норма, тревога, обрыв, КЗ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Прибор раскладывает сопротивление шлейфа по коридорам из РЭ.</b> «Сигнал-20П», пожарный тип 1:
          КЗ &lt; 100 Ом, два ИП 0,15…1,56 кОм, один 1,1…2,0, норма 2,4…5,4, обрыв &gt; 6,6 кОм. Охранный тип 4: норма
          2,2…10 кОм, остальное — тревога. Добавочный резистор Rд отличает «один» от «двух».</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ОР (Rок)</b></td><td>оконечный резистор 4,7 кОм в конце шлейфа</td></tr>
            <tr><td><b>Rд</b></td><td>добавочный резистор последовательно с пожарным извещателем; номинал — паспорт извещателя</td></tr>
            <tr><td><b>ИП, ИПР</b></td><td>извещатель пожарный (дымовой, тепловой); ручной — кнопка</td></tr>
            <tr><td><b>КЗ</b></td><td>короткое замыкание: провода соединились</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации: таблица порогов (у «Сигнал-20П» — табл. 4.2)</td></tr>
            <tr><td><b>ЗКСПС</b></td><td>зона контроля системы пожарной сигнализации (СП 484 с изм. № 1)</td></tr>
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы (Т6.4)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: коридоры сопротивления</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Две линейки сопротивления от нуля до бесконечности. Пожарный тип 1: меньше 100 ом — короткое замыкание; от 0,15 до 1,56 килоома — два извещателя, Пожар2; от 1,1 до 2 — один, Пожар; от 2,4 до 5,4 — норма; больше 6,6 — обрыв. Охранный тип 4: меньше 1,8 — тревога, от 2,2 до 10 — норма, больше 12 — тревога. Между коридорами — ничейные полосы.">
            <text class="t b" x="10" y="22">Пожарный дымовой, тип 1 («Сигнал-20П», РЭ табл. 4.2), кОм</text>
            <rect x="10" y="34" width="60" height="34" fill="var(--warn)" opacity=".45"/><text class="t m" x="40" y="56" text-anchor="middle">КЗ</text>
            <rect x="80" y="34" width="180" height="34" fill="var(--bad)" opacity=".5"/><text class="t m" x="170" y="56" text-anchor="middle">два ИП — Пожар2</text>
            <rect x="260" y="34" width="150" height="34" fill="var(--gold)" opacity=".55"/><text class="t m" x="335" y="56" text-anchor="middle">один ИП — Пожар</text>
            <rect x="440" y="34" width="190" height="34" fill="var(--ok)" opacity=".5"/><text class="t m" x="535" y="56" text-anchor="middle">НОРМА</text>
            <rect x="660" y="34" width="160" height="34" fill="var(--warn)" opacity=".45"/><text class="t m" x="740" y="56" text-anchor="middle">ОБРЫВ</text>
            <text class="t m mu" x="70" y="88" text-anchor="middle">0,1</text><text class="t m mu" x="260" y="88" text-anchor="middle">1,1…1,56</text><text class="t m mu" x="410" y="88" text-anchor="middle">2,0</text>
            <text class="t m mu" x="440" y="104" text-anchor="middle">2,4</text><text class="t m mu" x="630" y="88" text-anchor="middle">5,4</text><text class="t m mu" x="660" y="104" text-anchor="middle">6,6</text>
            <text class="t b" x="10" y="138">Охранный, тип 4, кОм</text>
            <rect x="10" y="150" width="250" height="34" fill="var(--bad)" opacity=".5"/><text class="t m" x="135" y="172" text-anchor="middle">ТРЕВОГА (КЗ, перемычка)</text>
            <rect x="290" y="150" width="280" height="34" fill="var(--ok)" opacity=".5"/><text class="t m" x="430" y="172" text-anchor="middle">НОРМА (ОР 4,7 + провод)</text>
            <rect x="600" y="150" width="220" height="34" fill="var(--bad)" opacity=".5"/><text class="t m" x="710" y="172" text-anchor="middle">ТРЕВОГА (дверь, обрыв)</text>
            <text class="t m mu" x="260" y="204" text-anchor="middle">1,8</text><text class="t m mu" x="290" y="220" text-anchor="middle">2,2</text><text class="t m mu" x="570" y="204" text-anchor="middle">10</text><text class="t m mu" x="600" y="220" text-anchor="middle">12</text>
          </svg></div>
          <p class="note" style="margin:8px 0 0">Между коридорами — ничейные полосы: РЭ не обещает, что покажет прибор. На ПНР туда не попадать. У другого прибора коридоры свои — смотри его РЭ.</p>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: шлейф на приборе — норма, тревога, обрыв, КЗ</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери тип шлейфа, оконечный резистор и что случилось. Прибор — «Сигнал-20П», коридоры — из его РЭ (табл. 4.2). Кабель 2 × 0,5 мм².</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Тип шлейфа</span><div class="seg" id="lpT">
                <button type="button" data-v="f" aria-pressed="true">Пожарный дымовой (тип 1)</button><button type="button" data-v="s" aria-pressed="false">Охранный (тип 4)</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Оконечный резистор</span><div class="seg" id="lpR">
                <button type="button" data-v="4.7" aria-pressed="true">4,7 кОм (по РЭ)</button><button type="button" data-v="10" aria-pressed="false">10 кОм</button><button type="button" data-v="1.5" aria-pressed="false">1,5 кОм</button><button type="button" data-v="0" aria-pressed="false">забыли</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что происходит (нажимай — включить и выключить)</span>
                <div class="seg tg" id="lpF">
                  <button type="button" data-k="d1" aria-pressed="false">Сработал ИП 1</button><button type="button" data-k="d2" aria-pressed="false">Сработал ИП 2</button>
                  <button type="button" data-k="nord" aria-pressed="false">У ИП 1 нет Rд</button><button type="button" data-k="cut" aria-pressed="false">✂ Обрыв</button><button type="button" data-k="kz" aria-pressed="false">Скоба в кабеле (КЗ)</button></div>
                <div class="seg tg" id="lpS" hidden>
                  <button type="button" data-k="door" aria-pressed="false">Дверь открыта</button><button type="button" data-k="win" aria-pressed="false">Окно открыто</button>
                  <button type="button" data-k="cut" aria-pressed="false">✂ Обрыв</button><button type="button" data-k="kz" aria-pressed="false">Перемычка вора (КЗ)</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="lpL">Длина шлейфа: <b id="lpLv"></b></label><input id="lpL" type="range" min="10" max="3000" step="10" value="100"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 90" role="img" aria-label="Шкала сопротивления шлейфа от 0,05 до 50 килоом с коридорами прибора. Метка показывает, сколько получилось."><g id="lpG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="lpRR"></b><span>сопротивление шлейфа</span></div>
                <div><b class="txt" id="lpI"></b><span>ток (модель)</span></div>
                <div><b><span class="pill" id="lpP"></span></b><span>что покажет прибор</span></div>
              </div>
              <div class="mm-msg" id="lpMsg" aria-live="polite"></div>
            </div>
          </div>
          <p class="note">Ток — оценка: прибор как 27 В через ≈ 1,5 кОм (так из РЭ выходит 27 В без нагрузки и ≈ 20,5 В на 4,7 кОм). Сработавший ИП с Rд — как Rд 1,6 кОм (ИП 212-45); без Rд — сам ИП, до 1 кОм (паспорт, п. 2.6). Настоящий даёт чуть больше, поэтому «один — два» проверяют на деле.</p>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что покажет прибор</h4></summary>
          <p class="note" style="margin:0 0 12px">Что сделали со шлейфом — что увидит «Сигнал-20П». Почему — появится сразу.</p>
          <div class="mm-msg warn" id="lfQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="lfO"></div>
          <div class="mm-msg" id="lfMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="lfNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Как считать по шагам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Один ИП сработал</b></td><td>ОР ∥ Rд: 4,7 × 1,6 ÷ (4,7 + 1,6) ≈ 1,19 кОм → «один» (1,1…2,0)</td></tr>
              <tr><td><b>Два ИП</b></td><td>Rд ∥ Rд = 0,8; 4,7 × 0,8 ÷ 5,5 ≈ 0,68 кОм → «два» (0,15…1,56)</td></tr>
              <tr><td><b>Сколько ИП в шлейф</b></td><td>по току 3 мА ÷ 0,045 мА ≈ 66 (РЭ, п. 4.1.4); по СП 484, п. 6.3.5 — не больше 24 → 24</td></tr>
              <tr><td><b>Провода</b></td><td>R = 0,0175 × 2L ÷ S: 500 м, 0,75 мм² ≈ 23 Ом ≤ 100 Ом (пожарный, РЭ п. 2.1.40)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="shlD">Что увидит прибор</button>
              <button type="button" class="preset" data-zk="shlN">Сколько извещателей</button> <button type="button" class="preset" data-zk="shlR">Сопротивление проводов</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Rд и перезапрос</h4></summary>
            <p class="note" style="margin:0"><b>Rд</b> — чтобы прибор отличил «один» от «двух»: сработавший ИП 212-45 — до 1 кОм (паспорт, п. 2.6), без Rд с ОР выходит ≈ 0,82 кОм — один принят за два — «Пожар2».
              Номинал — из паспорта извещателя под свой прибор: ИП 212-45 для «Сигнал-20П» — 1,6 кОм (паспорт, п. 1.8).
              <b>Перезапрос</b> (тип 1): «Сработка датчика» → питание шлейфа снято на 3 с → извещатель сработал повторно за 55 с —
              «Пожар», нет — «На охране»; два ИП за 120 с — «Пожар2». Это алгоритм B (СП 484, п. 6.4.3: ≤ 60 с, 55 укладываются);
              какой нужен зоне — решает проектировщик (п. 6.4.5).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Охранный: тревога и скачок</h4></summary>
            <p class="note" style="margin:0">Тип 4: норма 2,2…10 кОм; меньше 1,8 (КЗ) и больше 12 (дверь, обрыв) — «Тревога
              проникновения». Резкое изменение больше 10 % — тоже тревога: так ловят вора, который подключает резистор «под норму».
              Короче 50 мс нарушение не считается (дребезг, наводка), 70 мс и дольше — тревога (РЭ, п. 4.1.3). Провода — до 1 кОм,
              изоляция — от 20 кОм (п. 2.1.39).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Постановка: задержки и «Невзятие»</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Время на выход</b></td><td>«Задержка взятия», 0…255 с: нарушение в это время тревоги не даёт (РЭ «Сигнал-20П», табл. 4.1, п. 5.2.2)</td></tr>
              <tr><td><b>«Невзятие»</b></td><td>задержка кончилась, шлейф не в норме (дверь открыта, обрыв) — на охрану не встал, пульт видит (п. 5.2.3); «Автоперевзятие из невзятия» — сам встанет после 3 с нормы (п. 5.2.3)</td></tr>
              <tr><td><b>Время на вход</b></td><td>только тип 7 «Охранный входной»: сначала «Тревога входной зоны» (реле 1–8 и «Сирена» не включаются), не сняли за 0…255 с — «Тревога проникновения»</td></tr>
              <tr><td><b>Коридоры типа 7</b></td><td>норма 2,2…5,4 кОм, тревога &lt; 1,8 или &gt; 6,6 (табл. 4.2) — уже, чем у типа 4 (до 10): 8 кОм у типа 7 — тревога</td></tr>
              <tr><td><b>Сколько секунд</b></td><td>путь от клавиатуры до двери — решают проект и хозяин; датчик движения на этом пути — тоже во входную зону, окна и склад — тип 4, без задержки (общая практика)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>После монтажа — проверка «один — два»</b><span>один ИП → «один», два → «два»; не так — подобрать Rд (РЭ «Сигнал-20М», прил. Д). Перед тестом — пульт предупредить, пусковые цепи отключить (Т6.4); под потолком при риске падения с 1,8 м и более — работа на высоте с обучением и допуском (Т2.7)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>ИПР — по одному в безадресный шлейф</b><span>одна неисправность — не больше 1 ИПР и не ручные вместе с автоматическими (СП 484, п. 6.3.5); много кнопок — адресная линия</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>40 дымовых в шлейфе</b><span>не больше 24 автоматических на одну неисправность (СП 484, п. 6.3.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пороги одного прибора — на другой</b><span>у каждого прибора и даже у редакции РЭ свои коридоры: «Сигнал-20М» в РЭ 2016 г. — норма 2,2…5,4, в РЭ 2023 г. — 2,4…5,4</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="adresn">
        <details class="acc" data-acc="adresn">
          <summary><span class="acc-t"><span class="eyebrow">Т4.2 · раздел 5 из 5 · адресная линия</span>
          <h2>Адресная линия: ДПЛС, «С2000-КДЛ», кольцо и БРИЗ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Шлейф говорит прибору одно число, адресная линия — разговор по номерам.</b> «С2000-КДЛ» опрашивает
          до 127 адресов по двум проводам ДПЛС: и питание, и данные, оконечного резистора нет. Кольцо переживает обрыв, БРИЗ
          отрезает участок с КЗ.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ДПЛС</b></td><td>двухпроводная линия связи «Болида»: адресные извещатели, у каждого номер</td></tr>
            <tr><td><b>КДЛ</b></td><td>«С2000-КДЛ» — контроллер двухпроводной линии: к нему ДПЛС</td></tr>
            <tr><td><b>БРИЗ</b></td><td>блок разветвительно-изолирующий: при КЗ отключает свой участок</td></tr>
            <tr><td><b>RS-485</b></td><td>между приборами: КДЛ ↔ пульт «С2000М» (Т4.0)</td></tr>
            <tr><td><b>ЗКСПС</b></td><td>зона контроля системы пожарной сигнализации</td></tr>
            <tr><td><b>ОР, КЗ</b></td><td>оконечный резистор шлейфа; короткое замыкание</td></tr>
            <tr><td><b>ИП, ИПР</b></td><td>извещатель пожарный; ручной — кнопка</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: кольцо ДПЛС с БРИЗ</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Пульт С2000М по RS-485 связан с контроллером С2000-КДЛ. От выхода ДПЛС1 линия идёт через извещатели 1 и 2, блок БРИЗ, извещатели 3 и 4, второй БРИЗ, извещатели 5 и 6 и возвращается во вход ДПЛС2 — кольцо. Короткое замыкание между двумя БРИЗами отключает только этот участок, остальные извещатели слышны с двух концов.">
            <rect class="box" x="10" y="20" width="120" height="44" rx="8"/><text class="t b" x="70" y="47" text-anchor="middle">«С2000М»</text>
            <line x1="130" y1="42" x2="230" y2="42" stroke="var(--fg)" stroke-width="2" stroke-dasharray="6 4"/><text class="t m mu" x="180" y="34" text-anchor="middle">RS-485</text>
            <rect class="box" x="230" y="20" width="140" height="44" rx="8"/><text class="t b" x="300" y="47" text-anchor="middle">«С2000-КДЛ»</text>
            <line x1="260" y1="64" x2="260" y2="110" stroke="var(--fg)" stroke-width="2"/><text class="t m mu" x="226" y="92">ДПЛС1</text>
            <line x1="340" y1="64" x2="340" y2="90" stroke="var(--fg)" stroke-width="2"/><line x1="340" y1="90" x2="810" y2="90" stroke="var(--fg)" stroke-width="2"/><line x1="810" y1="90" x2="810" y2="160" stroke="var(--fg)" stroke-width="2"/><text class="t m mu" x="350" y="82">ДПЛС2</text>
            <line x1="260" y1="110" x2="260" y2="160" stroke="var(--fg)" stroke-width="2"/><line x1="260" y1="160" x2="810" y2="160" stroke="var(--fg)" stroke-width="2"/>
            <circle cx="320" cy="160" r="15" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="320" y="165" text-anchor="middle">1</text>
            <circle cx="380" cy="160" r="15" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="380" y="165" text-anchor="middle">2</text>
            <rect class="box" x="420" y="146" width="60" height="28" rx="4"/><text class="t m" x="450" y="165" text-anchor="middle">БРИЗ</text>
            <circle cx="530" cy="160" r="15" fill="var(--bad)" opacity=".5" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="530" y="165" text-anchor="middle">3</text>
            <text class="t b" x="565" y="150" text-anchor="middle" style="fill:var(--bad)">КЗ</text>
            <circle cx="600" cy="160" r="15" fill="var(--bad)" opacity=".5" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="600" y="165" text-anchor="middle">4</text>
            <rect class="box" x="640" y="146" width="60" height="28" rx="4"/><text class="t m" x="670" y="165" text-anchor="middle">БРИЗ</text>
            <circle cx="740" cy="160" r="15" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="740" y="165" text-anchor="middle">5</text>
            <text class="t" x="10" y="206">КЗ между БРИЗами — отключены только 3 и 4; 1, 2 слышны по ДПЛС1, 5 — по ДПЛС2 (РЭ «С2000-КДЛ», п. 1.3.5)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: шлейф или адресная линия</h4></summary>
          <p class="note" style="margin:0 0 12px">Что случилось с линией — что увидит прибор и что делать. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="laQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="laO"></div>
          <div class="mm-msg" id="laMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="laNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Шлейф или ДПЛС</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Что знает прибор</b></td><td>шлейф — «шлейф 3: пожар»; ДПЛС — «извещатель № 14, кабинет 12»</td></tr>
              <tr><td><b>Конец линии</b></td><td>шлейф — ОР; ДПЛС — резистора нет</td></tr>
              <tr><td><b>Сколько</b></td><td>шлейф — до 24 автоматических (СП 484, п. 6.3.5); КДЛ — до 127 адресов (РЭ, п. 1.2.8)</td></tr>
              <tr><td><b>Питание по линии</b></td><td>ДПЛС: «Питание» 8…11,8 В (РЭ КДЛ, табл. 19); всем устройствам — до 64 мА (п. 1.2.6)</td></tr>
              <tr><td><b>Длина ДПЛС</b></td><td>160 м при 0,2 мм² … 1 200 м при 1,5 мм² (п. 1.2.7, Т4.0)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Кольцо — от обрыва, БРИЗ — от КЗ</b><span>РЭ «С2000-КДЛ» требует оба (п. 2.1.5.2), как работают — п. 1.3.5; сколько БРИЗ — по их документации</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Одна неисправность — не больше 24 автоматических ИП, 1 ИПР и 1 зоны</b><span>и не ручные вместе с автоматическими (СП 484, п. 6.3.5) — участки между БРИЗ по проекту</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>ОР в конце ДПЛС «как в шлейфе»</b><span>в адресной линии его нет</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Кольцо без БРИЗ — защищены от всего»</b><span>обрыв переживёт, КЗ посадит всю линию</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="izvtip">
        <details class="acc" data-acc="izvtip">
          <summary><span class="acc-t"><span class="eyebrow">Т4.3 · раздел 1 из 4 · какой извещатель</span>
          <h2>Какой извещатель: дым, тепло, пламя или человек</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Тип выбирают по тому, чем пожар начнётся в этом помещении</b> (СП 484, п. 6.2.1): дым — дымовой,
          сразу жар — тепловой, сразу открытый огонь — пламени, увидел человек — ручной. Тип задаёт проект; монтажник его
          сам не меняет (Т6.3).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИП, ИПР</b></td><td>извещатель пожарный (автоматический); ручной — кнопка «Пожар»</td></tr>
            <tr><td><b>ГЖ, ЛВЖ</b></td><td>горючие и легковоспламеняющиеся жидкости: масло, бензин, растворители</td></tr>
            <tr><td><b>СП 484</b></td><td>СП 484.1311500.2020 с изменением № 1 (с 1 сентября 2025 г.) — как делать пожарную сигнализацию</td></tr>
            <tr><td><b>ГОСТ 34698</b></td><td>ГОСТ 34698-2020 — требования к пожарным извещателям (с 1 июля 2023 г.)</td></tr>
            <tr><td><b>ГОСТ Р 53325</b></td><td>ГОСТ Р 53325-2012 — требования к пожарной технике; по извещателям то же, что ГОСТ 34698</td></tr>
            <tr><td><b>дБ/м</b></td><td>децибел на метр: насколько дым гасит свет на каждом метре (децибелы — Т3.5)</td></tr>
            <tr><td><b>ВУИ</b></td><td>выносное устройство индикации — лампочка снаружи для спрятанного извещателя</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: чем начнётся пожар — какой извещатель</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Четыре столбца. Тлеет и дымит: бумага, мебель, кабели — дымовой извещатель, ИП 2, пункт 6.2.6. Сразу жар, дым свой: кухня, котельная — тепловой, ИП 1, класс по температуре, пункт 6.2.2. Сразу открытый огонь: масло, бензин, газ — пламени, ИП 3, класс по расстоянию, пункт 6.2.7. Пожар увидел человек — ручной, ИП 5, кнопка у выхода. Внизу: не знаешь, что будет первым, — рекомендуют комбинированный или два разных, пункт 6.2.10; комбинированный тогда размещают как тепловой, пункт 6.6.31.">
            <rect class="box" x="10" y="10" width="195" height="70" rx="8"/><text class="t b" x="107" y="38" text-anchor="middle">тлеет, дымит</text><text class="t m" x="107" y="62" text-anchor="middle">бумага, мебель, кабели</text>
            <rect class="box" x="220" y="10" width="195" height="70" rx="8"/><text class="t b" x="317" y="38" text-anchor="middle">сразу жар</text><text class="t m" x="317" y="62" text-anchor="middle">кухня, котельная, пыль</text>
            <rect class="box" x="430" y="10" width="195" height="70" rx="8"/><text class="t b" x="527" y="38" text-anchor="middle">сразу огонь</text><text class="t m" x="527" y="62" text-anchor="middle">масло, бензин, газ</text>
            <rect class="box" x="640" y="10" width="180" height="70" rx="8"/><text class="t b" x="730" y="38" text-anchor="middle">увидел человек</text><text class="t m" x="730" y="62" text-anchor="middle">бежит к выходу</text>
            <text class="t b" x="107" y="106" text-anchor="middle">↓</text><text class="t b" x="317" y="106" text-anchor="middle">↓</text><text class="t b" x="527" y="106" text-anchor="middle">↓</text><text class="t b" x="730" y="106" text-anchor="middle">↓</text>
            <rect class="box" x="10" y="116" width="195" height="62" rx="8"/><text class="t b" x="107" y="142" text-anchor="middle">ДЫМОВОЙ · ИП 2…</text><text class="t m" x="107" y="166" text-anchor="middle">п. 6.2.6</text>
            <rect class="box" x="220" y="116" width="195" height="62" rx="8"/><text class="t b" x="317" y="142" text-anchor="middle">ТЕПЛОВОЙ · ИП 1…</text><text class="t m" x="317" y="166" text-anchor="middle">A1, A2… · п. 6.2.2</text>
            <rect class="box" x="430" y="116" width="195" height="62" rx="8"/><text class="t b" x="527" y="142" text-anchor="middle">ПЛАМЕНИ · ИП 3…</text><text class="t m" x="527" y="166" text-anchor="middle">25, 17, 12 м · п. 6.2.7</text>
            <rect class="box" x="640" y="116" width="180" height="62" rx="8"/><text class="t b" x="730" y="142" text-anchor="middle">РУЧНОЙ · ИПР 5…</text><text class="t m" x="730" y="166" text-anchor="middle">п. 6.2.11</text>
            <text class="t" x="10" y="208">Не знаешь, что будет первым, — рекомендуют комбинированный или два разных (п. 6.2.10);</text><text class="t" x="10" y="232">комбинированный тогда размещают по правилам теплового — R 3,5 м (п. 6.6.31)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой извещатель сюда</h4></summary>
          <p class="note" style="margin:0 0 12px">Помещение — выбери тип извещателя. Почему — появится сразу. Окончательно тип задаёт проект.</p>
          <div class="mm-msg warn" id="ixQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="ixO"></div>
          <div class="mm-msg" id="ixMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="ixNext">🎲 Следующее помещение</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Как прочитать «ИП 212-45»</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Первая цифра</b></td><td>что чувствует: 1 — тепло, 2 — дым, 3 — пламя, 4 — газ, 5 — ручной (ГОСТ 34698, пп. 4.1.2.1–4.1.2.5; ГОСТ Р 53325, п. 4.1.2)</td></tr>
              <tr><td><b>Две следующие</b></td><td>как: 12 — оптико-электронный, 01 — по сопротивлению от температуры, 13 — электроконтактный, 29 и 30 — ультрафиолет и инфракрасный</td></tr>
              <tr><td><b>ИП 212-45</b></td><td>дымовой оптико-электронный, разработка 45 (Т4.2)</td></tr>
              <tr><td><b>ИП 101-8-А1</b></td><td>тепловой, по сопротивлению, разработка 8, класс А1</td></tr>
              <tr><td><b>ИПР 513-…</b></td><td>ручной, электроконтактный</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Тепловой: класс по температуре</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>A1</b></td><td>нормально до 50 °C, срабатывает 54…65 °C</td></tr>
              <tr><td><b>A2</b></td><td>до 50 °C, срабатывает 54…70 °C</td></tr>
              <tr><td><b>A3</b></td><td>до 60 °C, срабатывает 64…76 °C</td></tr>
              <tr><td><b>B</b></td><td>до 65 °C, срабатывает 69…85 °C</td></tr>
              <tr><td><b>C</b></td><td>до 80 °C, срабатывает 84…100 °C</td></tr>
              <tr><td><b>R, P</b></td><td>R — ещё и по быстрому росту температуры; P — температуру настраивают</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">ГОСТ 34698-2020, табл. 5.1 (тот же ряд — ГОСТ Р 53325, табл. 4.1). Класс — по самой высокой нормальной температуре помещения: технология или солнце на крыше (СП 484, п. 6.2.3). Выше 6 м — только A1, A1R или PR (там же, изм. № 1).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Дымовой и пламени: числа</h4></summary>
            <p class="note" style="margin:0"><b>Дымовой точечный</b> — 0,05…0,2 дБ/м (ГОСТ 34698, п. 7.1.1; ГОСТ Р 53325, п. 4.7.1.1; ИП 212-45 — паспорт, п. 2.1):
              10^(−0,2 ÷ 10) ≈ 0,955 — дым гасит ≈ 4,5 % света на метре, едва заметная дымка.
              <b>Пламени</b> — класс по расстоянию до тестового очага: 1-й — 25 м, 2-й — 17 м, 3-й — 12 м (п. 4.11.1.2); зону задаёт угол обзора из паспорта (СП 484, п. 6.6.6).
              <b>Индикатор</b> — дежурный и тревожный режим видно на корпусе (п. 6.2.12); спрятан за потолком — ВУИ (п. 6.2.13).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Тип — по фактору пожара</b><span>что лежит и чем начнётся пожар: дым, жар, пламя (СП 484, п. 6.2.1). Жильё: комнаты — дымовые, кухня и прихожая — тепловые (прил. Б, п. Б.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Дымовой на кухне, у душа</b><span>пар и жарка — ложные «Пожар». Тепловой — не над плитой и батареей, не у двери сауны (п. 6.5.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Тепловой надёжнее — везде»</b><span>тлеющий пожар он заметит поздно — там его не рекомендуется ставить (п. 6.2.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сам поменял тип на объекте</b><span>проект рассчитан под тип и место — только по решению проектировщика (Т6.3)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="izvrazm">
        <details class="acc" data-acc="izvrazm">
          <summary><span class="acc-t"><span class="eyebrow">Т4.3 · разделы 2–3 из 4 · где и сколько</span>
          <h2>Где ставить и сколько: круг зоны контроля</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Каждый извещатель видит круг на полу; круги должны накрыть всё помещение.</b> Дымовой — до 12 м
          высоты, радиус 6,4 м; тепловой — до 9 м, радиус 3,5 м (СП 484, пп. 6.6.15–6.6.16, изм. № 1). Адресные при A или
          B — каждую точку видит один; безадресные или алгоритм C — каждую точку двое (пп. 6.6.1–6.6.2).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИП</b></td><td>извещатель пожарный: точечный — «таблетка» на потолке</td></tr>
            <tr><td><b>ДПЛС, ВУИ</b></td><td>адресная двухпроводная линия «Болида» (Т4.2); выносное устройство индикации — лампочка спрятанного ИП</td></tr>
            <tr><td><b>R</b></td><td>радиус зоны контроля — круга, который видит один ИП (СП 484)</td></tr>
            <tr><td><b>A, B, C</b></td><td>алгоритмы «Пожара»: один ИП сразу; с перезапросом (Т4.2); два ИП в одном помещении</td></tr>
            <tr><td><b>Адресный</b></td><td>сообщает прибору свой номер и свою неисправность (ДПЛС, Т4.2)</td></tr>
            <tr><td><b>АУП</b></td><td>автоматическая установка пожаротушения — для её зон алгоритм C (п. 6.4.5)</td></tr>
            <tr><td><b>a</b></td><td>сторона клетки сетки: квадрат внутри круга, a = R × √2</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: офис 12 × 8 м сверху и сбоку</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 310" role="img" aria-label="Слева план офиса 12 на 8 метров, два дымовых извещателя в центрах половин, круги радиусом 6,4 метра накрывают каждый свою половину; от извещателя до угла половины 5 метров. Справа вид сбоку: от потолка до чувствительного элемента 25–600 миллиметров у дымового и до 150 у теплового; от стены не ближе 0,5 метра; от решётки вентиляции не ближе 1 метра; от балки до 0,25 метра — две её высоты.">
            <text class="t b" x="10" y="20">План: 12 × 8 м, дымовые адресные (A)</text>
            <defs><clipPath id="izvC"><rect x="20" y="34" width="360" height="240"/></clipPath></defs>
            <g clip-path="url(#izvC)"><circle cx="110" cy="154" r="192" fill="var(--ok)" opacity=".12"/><circle cx="290" cy="154" r="192" fill="var(--gold)" opacity=".12"/></g>
            <rect x="20" y="34" width="360" height="240" fill="none" stroke="var(--fg)" stroke-width="2"/>
            <line x1="200" y1="34" x2="200" y2="274" stroke="var(--muted)" stroke-dasharray="6 5"/>
            <circle cx="110" cy="154" r="7" fill="var(--bad)"/><circle cx="290" cy="154" r="7" fill="var(--bad)"/>
            <line x1="110" y1="154" x2="20" y2="34" stroke="var(--fg)" stroke-width="1.5"/>
            <text class="t m" x="72" y="100">5,0 м</text>
            <text class="t m" x="110" y="180" text-anchor="middle">ИП1 (3; 4)</text><text class="t m" x="290" y="180" text-anchor="middle">ИП2 (9; 4)</text>
            <text class="t" x="20" y="298">до угла 5,0 ≤ 6,4 м — накрыто</text>
            <text class="t b" x="430" y="20">Сбоку: расстояния</text>
            <line x1="430" y1="44" x2="820" y2="44" stroke="var(--fg)" stroke-width="4"/><text class="t m" x="700" y="36">перекрытие</text>
            <line x1="430" y1="44" x2="430" y2="300" stroke="var(--fg)" stroke-width="4"/>
            <rect class="box" x="530" y="58" width="50" height="16" rx="6"/>
            <line x1="434" y1="66" x2="528" y2="66" stroke="var(--bad)" stroke-width="2"/><text class="t m" x="440" y="88">≥ 0,5 м</text>
            <text class="t m" x="450" y="122">от потолка: дымовой 25…600 мм</text>
            <text class="t m" x="450" y="146">тепловой 25…150 мм</text>
            <text class="t m" x="450" y="178">от стены ≥ 0,5 м</text>
            <text class="t m" x="450" y="202">от вентиляции ≥ 1 м</text>
            <text class="t m" x="450" y="226">балка ≤ 0,25 м — две её высоты</text>
            <text class="t m" x="450" y="250">стеллаж до потолка ≤ 0,6 м — стена</text>
            <text class="t m" x="450" y="274">выше 6 м — как обслуживать</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой извещатель и сколько</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери тип, алгоритм и размеры помещения — увидишь раскладку ровной сеткой и круги. Это прикидка: балки, стеллажи и вентиляция добавят извещателей, окончательно — проект.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Тип извещателя</span><div class="seg" id="iyT">
                <button type="button" data-v="d" aria-pressed="true">Дымовой (R 6,4 м)</button><button type="button" data-v="t" aria-pressed="false">Тепловой (R 3,5 м)</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Алгоритм и извещатели</span><div class="seg" id="iyK">
                <button type="button" data-v="1" aria-pressed="true">A или B, адресные</button><button type="button" data-v="2" aria-pressed="false">A или B безадресные, или C</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="iyL">Длина: <b id="iyLv"></b></label><input id="iyL" type="range" min="2" max="40" step="0.5" value="12"></div>
              <div style="margin-top:10px"><label class="lbl" for="iyW">Ширина: <b id="iyWv"></b></label><input id="iyW" type="range" min="2" max="30" step="0.5" value="8"></div>
              <div style="margin-top:10px"><label class="lbl" for="iyH">Высота помещения: <b id="iyHv"></b></label><input id="iyH" type="range" min="2.5" max="14" step="0.1" value="3"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 260" role="img" aria-label="План помещения сверху: точки — извещатели, светлые круги — их зоны контроля."><g id="iyG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="iyN"></b><span>извещателей</span></div>
                <div><b class="txt" id="iyS"></b><span>раскладка</span></div>
                <div><b class="txt" id="iyD"></b><span>до самой дальней точки</span></div>
              </div>
              <div class="mm-msg" id="iyMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: можно так поставить?</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на потолке — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="iwQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="iwO"></div>
          <div class="mm-msg" id="iwMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="iwNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Числа размещения (СП 484, ред. изм. № 1)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Дымовой точечный</b></td><td>до 12 м высоты, R ≤ 6,4 м (п. 6.6.16)</td></tr>
              <tr><td><b>Тепловой точечный</b></td><td>до 9 м, R ≤ 3,5 м (п. 6.6.15)</td></tr>
              <tr><td><b>Выше</b></td><td>линейный дымовой — до 21 м (п. 6.6.18), аспирационный — до 30 м (п. 6.6.23)</td></tr>
              <tr><td><b>От потолка</b></td><td>25…600 мм дымовой, 25…150 мм тепловой (п. 6.6.12)</td></tr>
              <tr><td><b>От стены</b></td><td>≥ 0,5 м; до 0,1 м — только если иначе нельзя; на стене — ≥ 100 мм от углов (пп. 6.6.9, 6.6.36)</td></tr>
              <tr><td><b>Вентиляция</b></td><td>≥ 1 м от решётки (п. 6.6.32)</td></tr>
              <tr><td><b>Балка ≤ 0,25 м</b></td><td>не ближе двух её высот; выше — как стена (п. 6.6.36)</td></tr>
              <tr><td><b>Балки</b></td><td>любые: поперёк балок по табл. 6.2 (меньше 10 % высоты — дымовые ≤ 5,0 м, до стены 2,5; тепловые 3,8 и 1,9), в двух направлениях — табл. 6.3 (п. 6.6.38)</td></tr>
              <tr><td><b>Стеллажи</b></td><td>до потолка ≤ 0,6 м — как перегородка: в каждом проходе свои ИП (п. 6.6.40)</td></tr>
              <tr><td><b>Наклонный потолок</b></td><td>в самой высокой точке, R + 1 % на градус, не больше + 25 % (п. 6.6.35)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">В паспортах (ИП 212-45, табл. 4) ещё таблица первой редакции: 6,40 / 6,05 / 5,70 / 5,35 м по высоте. Новый проект — по изменению № 1.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Сколько ИП: алгоритм решает</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>A или B, адресные</b></td><td>каждую точку видит ≥ 1 ИП — минимум 1 (п. 6.6.1)</td></tr>
              <tr><td><b>A или B, безадресные</b></td><td>каждую точку видят ≥ 2 — минимум 2 (п. 6.6.1)</td></tr>
              <tr><td><b>C</b></td><td>≥ 2, каждую точку ≥ 2 (п. 6.6.2); мера против ложных — равномерно, ≥ 1,2 м друг от друга (п. 6.5.1)</td></tr>
              <tr><td><b>Комбинированный</b></td><td>дым + тепло — считают одним; фактор не определён — размещают как тепловой (R 3,5 м), фактор дым — как дымовой (п. 6.6.31)</td></tr>
              <tr><td><b>Кто выбирает</b></td><td>проектировщик или задание; для зон пожаротушения A и B нельзя (п. 6.4.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Как считать по шагам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1. Радиус</b></td><td>дымовой 6,4 м, тепловой 3,5 м</td></tr>
              <tr><td><b>2. Клетка</b></td><td>a = R × √2: 6,4 × 1,414 ≈ 9,05 м (тепловой ≈ 4,95 м)</td></tr>
              <tr><td><b>3. Штук</b></td><td>длина ÷ a и ширина ÷ a — вверх до целого, перемножить: 12 × 8 → 2 × 1 = 2</td></tr>
              <tr><td><b>4. Проверка</b></td><td>от ИП до угла клетки ≤ R: √(3² + 4²) = 5,0 ≤ 6,4</td></tr>
              <tr><td><b>Двумя</b></td><td>угол комнаты — до второго ИП ≤ R: 12 × 8 → 4 в ряд, √(4,5² + 4²) ≈ 6,0</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Сетка — общая практика прикидки (в СП 484 только круг). <button type="button" class="preset" data-zk="ipKol">Сколько извещателей в помещении</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Проверить дальний угол</b><span>от ближайшего ИП (а при «двумя» — от второго) до угла комнаты ≤ R</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Один безадресный на комнату при A</b><span>безадресных — каждую точку двумя (п. 6.6.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Два рядом «под алгоритм C»</b><span>в большом зале углы видит один; равномерно и ≥ 1,2 м — мера против ложных (п. 6.5.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>В углу, у приточки, за сплошным подвесным потолком</b><span>мёртвый воздух, дым сдувает, дым туда не попадёт</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Риск падения с 1,8 м и более — работа на высоте</b><span>обучение и допуск (приказ № 782н, п. 3); стул, ящик — случайная подставка, нельзя (п. 104); стремянка — по правилам (Т2.7); высоко — вышка или подъёмник с допуском</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="iprzona">
        <details class="acc" data-acc="iprzona">
          <summary><span class="acc-t"><span class="eyebrow">Т4.3 · раздел 4 из 4 · ручные и зона</span>
          <h2>Ручные извещатели и зона контроля</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Кнопку ставят на пути к выходу.</b> ИПР — у выходов, в холлах, на путях эвакуации: между ними
          ≤ 45 м, от выхода из любого помещения ≤ 30 м, кнопка на 1,5 ± 0,1 м (СП 484, п. 6.6.27). Зона (ЗКСПС) — ≤ 2 000 м²
          и ≤ 5 помещений на этаже (п. 6.3.4); ИПР в зоны не входят (п. 6.3.6).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИПР</b></td><td>извещатель пожарный ручной — кнопка «Пожар»</td></tr>
            <tr><td><b>СП 484, ГОСТ 34698</b></td><td>как делать пожарную сигнализацию (с изм. № 1); требования к извещателям, в том числе классы ИПР</td></tr>
            <tr><td><b>ЗКСПС</b></td><td>зона контроля системы пожарной сигнализации: прибор по ней понимает, где пожар</td></tr>
            <tr><td><b>ППКП</b></td><td>прибор приёмно-контрольный пожарный (Т4.2)</td></tr>
            <tr><td><b>АУП</b></td><td>автоматическая установка пожаротушения</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: коридор 80 м и кнопки</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Коридор 80 метров, выходы на обоих концах. Ручные извещатели у каждого выхода и посередине, на 0, 40 и 80 метров: между соседними не больше 45 метров, от двери любого кабинета до кнопки не больше 30 метров. Кнопка на высоте 1,5 плюс-минус 0,1 метра.">
            <rect x="60" y="50" width="710" height="60" fill="none" stroke="var(--fg)" stroke-width="2"/>
            <text class="t b" x="10" y="86">ВЫХОД</text><text class="t b" x="775" y="86">ВЫХОД</text>
            <line x1="148" y1="110" x2="148" y2="140" stroke="var(--fg)"/><line x1="237" y1="110" x2="237" y2="140" stroke="var(--fg)"/><line x1="326" y1="110" x2="326" y2="140" stroke="var(--fg)"/><line x1="504" y1="110" x2="504" y2="140" stroke="var(--fg)"/><line x1="593" y1="110" x2="593" y2="140" stroke="var(--fg)"/><line x1="682" y1="110" x2="682" y2="140" stroke="var(--fg)"/>
            <text class="t m mu" x="415" y="134" text-anchor="middle">двери кабинетов</text>
            <rect x="62" y="60" width="26" height="26" rx="4" fill="var(--bad)"/><rect x="402" y="60" width="26" height="26" rx="4" fill="var(--bad)"/><rect x="742" y="60" width="26" height="26" rx="4" fill="var(--bad)"/>
            <text class="t m" x="75" y="40" text-anchor="middle">ИПР 0 м</text><text class="t m" x="415" y="40" text-anchor="middle">ИПР 40 м</text><text class="t m" x="755" y="40" text-anchor="middle">ИПР 80 м</text>
            <text class="t" x="245" y="86" text-anchor="middle">≤ 45 м</text><text class="t" x="585" y="86" text-anchor="middle">≤ 45 м</text>
            <text class="t" x="10" y="168">от двери любого помещения до кнопки ≤ 30 м · кнопка на высоте 1,5 ± 0,1 м · не на лестничных клетках</text>
            <text class="t" x="10" y="196">коридор 80 м: 80 ÷ 45 ≈ 1,8 → 2 промежутка → 3 кнопки (СП 484, п. 6.6.27)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: кнопки и зоны</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация — выбери, как правильно. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="iuQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="iuO"></div>
          <div class="mm-msg" id="iuMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="iuNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>ИПР: где и как</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Где</b></td><td>пути эвакуации, у выходов из здания, вестибюли, холлы; не на лестничных клетках (кроме особых случаев)</td></tr>
              <tr><td><b>Сколько</b></td><td>внутри ≤ 45 м друг от друга, снаружи ≤ 100 м, до выхода из любого помещения ≤ 30 м</td></tr>
              <tr><td><b>Высота</b></td><td>кнопка или рычаг — 1,5 ± 0,1 м от пола; встроенный выступает ≥ 15 мм</td></tr>
              <tr><td><b>Класс</b></td><td>A — одно действие, B — два (открыл защиту, нажал); в школе, жилом доме рекомендуется B или с крышкой (п. 6.5.4; ГОСТ 34698, п. 4.1.1.10)</td></tr>
              <tr><td><b>В шлейф</b></td><td>отдельно от автоматических, в безадресный — по одному (п. 6.3.5, Т4.2)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">СП 484, п. 6.6.27 (ред. изм. № 1). Пожаротушение от ИПР не запускают, кроме модульных водяных по заданию (п. 7.1.15): кнопку могли нажать не там, где горит. <button type="button" class="preset" data-zk="iprN">Сколько ИПР в коридор</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Зона ЗКСПС</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Размер</b></td><td>≤ 2 000 м²; ≤ 5 помещений на одном этаже и в одном пожарном отсеке; изолированные — выходы ≤ 10 м друг от друга, вместе ≤ 500 м² (п. 6.3.4)</td></tr>
              <tr><td><b>Всегда отдельно</b></td><td>квартира, номер, арендатор; лестницы и шахты; коридор между отсеками; над подвесным потолком и под фальшполом; котельная с выходом наружу (п. 6.3.3)</td></tr>
              <tr><td><b>Одна неисправность</b></td><td>≤ 24 автоматических ИП, ≤ 1 ИПР, ≤ 1 зона, ИПР — не вместе с автоматическими (п. 6.3.5) — это не размер зоны</td></tr>
              <tr><td><b>На прибор</b></td><td>≤ 512 ИП и 12 000 м² (п. 6.1.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Кнопка — по дороге к выходу</b><span>человек при пожаре идёт к выходу и жмёт по пути</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>На высоте выключателя</b><span>0,9–1 м — не по норме; кнопка на 1,5 ± 0,1 м (п. 6.6.27)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Квартира и офис в одной зоне</b><span>каждая квартира и каждый арендатор — своя зона (п. 6.3.3)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«В зоне не больше 24»</b><span>24 — на одну неисправность линии (п. 6.3.5); «32 в зоне» из первой редакции изменение № 1 убрало</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="mntpor">
        <details class="acc" data-acc="mntpor">
          <summary><span class="acc-t"><span class="eyebrow">Т4.4 · раздел 1 из 4 · порядок монтажа</span>
          <h2>Порядок монтажа: восемь шагов</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сначала всё повесить, подключить без питания и проверить — питание последним.</b> Приёмка и
          входной контроль → разметка → корпуса → кабели → оконцевание и бирки → подключение без питания → проверка →
          включение по РЭ на РИП (ГОСТ Р 59638, пп. 5.2.1, 5.3.1, 5.4.11–5.4.16; РЭ «Сигнал-20П», п. 5.1.1).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ППКП</b></td><td>прибор приёмно-контрольный пожарный (Т4.2)</td></tr>
            <tr><td><b>РИП, АКБ</b></td><td>резервированный источник питания и его аккумуляторная батарея (Т2.1)</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации прибора: порядок монтажа и включения — оттуда</td></tr>
            <tr><td><b>ГОСТ Р 59638</b></td><td>ГОСТ Р 59638-2021 с изм. № 1 — монтаж, обслуживание пожарной сигнализации</td></tr>
            <tr><td><b>НШВИ</b></td><td>наконечник-гильза на многопроволочную жилу (Т2.6)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: восемь шагов</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Восемь шагов монтажа в два ряда. Первый ряд: приёмка и входной контроль, разметка, корпуса, кабели. Второй ряд: оконцевание и бирки, подключение без питания, проверка, включение по РЭ. Питание подают только на восьмом шаге. Дальше — пусконаладка и акт окончания монтажа.">
            <rect class="box" x="10" y="20" width="180" height="70" rx="8"/><text class="t b" x="100" y="48" text-anchor="middle">1. Приёмка</text><text class="t mu" x="100" y="70" text-anchor="middle">проект, место, контроль</text>
            <rect class="box" x="220" y="20" width="180" height="70" rx="8"/><text class="t b" x="310" y="48" text-anchor="middle">2. Разметка</text><text class="t mu" x="310" y="70" text-anchor="middle">высота, зазоры, стена</text>
            <rect class="box" x="430" y="20" width="180" height="70" rx="8"/><text class="t b" x="520" y="48" text-anchor="middle">3. Корпуса</text><text class="t mu" x="520" y="70" text-anchor="middle">ППКП, модули, РИП без АКБ</text>
            <rect class="box" x="640" y="20" width="180" height="70" rx="8"/><text class="t b" x="730" y="48" text-anchor="middle">4. Кабели</text><text class="t mu" x="730" y="70" text-anchor="middle">трасса, ввод, запас</text>
            <line x1="190" y1="55" x2="218" y2="55" stroke="currentColor" marker-end="url(#ah)"/><line x1="400" y1="55" x2="428" y2="55" stroke="currentColor" marker-end="url(#ah)"/><line x1="610" y1="55" x2="638" y2="55" stroke="currentColor" marker-end="url(#ah)"/>
            <path d="M730 90 V110 H100 V128" fill="none" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="10" y="130" width="180" height="70" rx="8"/><text class="t b" x="100" y="158" text-anchor="middle">5. Оконцевание</text><text class="t mu" x="100" y="180" text-anchor="middle">НШВИ, бирки (Т2.6)</text>
            <rect class="box" x="220" y="130" width="180" height="70" rx="8"/><text class="t b" x="310" y="158" text-anchor="middle">6. Подключение</text><text class="t mu" x="310" y="180" text-anchor="middle">всё БЕЗ питания</text>
            <rect class="box" x="430" y="130" width="180" height="70" rx="8"/><text class="t b" x="520" y="158" text-anchor="middle">7. Проверка</text><text class="t mu" x="520" y="180" text-anchor="middle">схема, прозвонка, изоляция</text>
            <rect x="640" y="130" width="180" height="70" rx="8" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="730" y="158" text-anchor="middle">8. Включение</text><text class="t mu" x="730" y="180" text-anchor="middle">по РЭ: АКБ → 230 В</text>
            <line x1="190" y1="165" x2="218" y2="165" stroke="currentColor" marker-end="url(#ah)"/><line x1="400" y1="165" x2="428" y2="165" stroke="currentColor" marker-end="url(#ah)"/><line x1="610" y1="165" x2="638" y2="165" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t" x="10" y="232">дальше — пусконаладка (Т6.4) и акт окончания монтажа (ГОСТ Р 59638, п. 5.4.16; Т6.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: порядок монтажа</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай шаги по порядку — от приёмки до первого включения.</p>
          <ol class="ord-done" id="mqD"></ol>
          <div class="pd-pts" id="mqO"></div>
          <div class="mm-msg" id="mqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mqNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Приёмка и входной контроль</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>До монтажа</b></td><td>проект принят и изучен, акт строительной готовности (в свободной форме), есть свет и безопасные условия (п. 5.2.1)</td></tr>
              <tr><td><b>Приборы</b></td><td>модели и количество по проекту, без сколов и оплавлений, комплект, дата выпуска, сертификаты (п. 5.3.1)</td></tr>
              <tr><td><b>Срок службы</b></td><td>кончается не раньше чем через год — иначе не монтировать</td></tr>
              <tr><td><b>Кабель</b></td><td>сечение жил — мерить, а не верить надписи; целостность, изоляция (п. 5.3.1, Т2.2)</td></tr>
              <tr><td><b>Не по проекту</b></td><td>только с документом: причина — заказчику (п. 5.2.3)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">ГОСТ Р 59638-2021 с изм. № 1. С нарушениями монтировать нельзя (п. 5.3.2). Кабельный журнал и акты — Т6.1.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему в таком порядке</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Корпуса — до кабелей</b><span>тянуть к висящему корпусу — меньше повреждений, видно запас (Т2.5)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Подключать без питания</b><span>РЭ «Сигнал-20П», п. 5.1.1; «С2000-КДЛ», п. 2.1.1: искра, ложные события, 230 В в шкафу</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Проверить до включения</b><span>соответствие проекту (п. 5.4.15), полярность, КЗ; изоляция — приборы отсоединены (Т6.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Включу — посмотрю, работает ли»</b><span>прибор шлёт «неисправность», а на пульт — тоже</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мегаомметр на подключённый прибор</b><span>сотни вольт сожгут вход шлейфа (Т2.5, Т6.1)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="mntmesto">
        <details class="acc" data-acc="mntmesto">
          <summary><span class="acc-t"><span class="eyebrow">Т4.4 · раздел 2 из 4 · где повесить</span>
          <h2>Где и как повесить прибор</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>На пожарном посту, кнопки и огоньки — 0,75…1,8 м от пола.</b> Основание и зазоры — по РЭ; РЭ
          молчит — 50 мм до углов и соседей и 600 мм спереди (СП 484, пп. 5.12–5.14). Шкаф — только если РЭ разрешает (п. 5.7).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ППКП, ППУ</b></td><td>прибор приёмно-контрольный пожарный; прибор управления (оповещение, клапаны)</td></tr>
            <tr><td><b>ИБЭ</b></td><td>источник бесперебойного электропитания — так в СП 484 называется РИП</td></tr>
            <tr><td><b>ТД, РЭ</b></td><td>документация изготовителя: руководство, паспорт, этикетка</td></tr>
            <tr><td><b>СП 484</b></td><td>свод правил по пожарной сигнализации, с изм. № 1 (с 1 сентября 2025 г.)</td></tr>
            <tr><td><b>ВУИ</b></td><td>выносное устройство индикации: огонёк скрытого извещателя там, где его видно</td></tr>
            <tr><td><b>РИП, АКБ</b></td><td>резервированный источник питания и его аккумулятор (Т2.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: стена пожарного поста</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 270" role="img" aria-label="Стена пожарного поста. Пульт, прибор и РИП в ряд, между ними и до угла стены не меньше 50 миллиметров, если в РЭ нет своего числа. Кнопки и огоньки — в полосе от 0,75 до 1,8 метра от пола. Спереди свободно не меньше 600 миллиметров. Все приборы видны из одной точки, до дальнего не больше 5 метров.">
            <line x1="60" y1="20" x2="60" y2="230" stroke="currentColor" stroke-width="3"/><text class="t mu" x="10" y="40">угол</text>
            <line x1="60" y1="230" x2="820" y2="230" stroke="currentColor" stroke-width="2"/><text class="t mu" x="20" y="235">пол</text>
            <rect x="60" y="62" width="760" height="110" fill="var(--ok)" opacity=".12"/>
            <line x1="60" y1="62" x2="820" y2="62" stroke="var(--ok)" stroke-dasharray="6 4"/><line x1="60" y1="172" x2="820" y2="172" stroke="var(--ok)" stroke-dasharray="6 4"/>
            <text class="t b" x="660" y="56">1,8 м</text><text class="t b" x="660" y="190">0,75 м</text>
            <rect class="box" x="100" y="80" width="110" height="70" rx="6"/><text class="t b" x="155" y="120" text-anchor="middle">С2000М</text>
            <rect class="box" x="250" y="70" width="170" height="90" rx="6"/><text class="t b" x="335" y="120" text-anchor="middle">ППКП</text>
            <rect class="box" x="460" y="75" width="150" height="85" rx="6"/><text class="t b" x="535" y="120" text-anchor="middle">РИП</text>
            <text class="t m" x="80" y="105" text-anchor="middle">50</text><text class="t m" x="230" y="105" text-anchor="middle">50</text><text class="t m" x="440" y="105" text-anchor="middle">50</text>
            <text class="t" x="80" y="215">органы управления и индикация — 0,75…1,8 м (СП 484, п. 5.13) · зазоры мм — из РЭ, нет в РЭ — ≥ 50 (п. 5.14)</text>
            <text class="t" x="80" y="262">спереди ≥ 600 мм свободно · все видны из одной точки, до дальнего ≤ 5 м</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: можно так повесить?</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация — выбери, как правильно. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="mwQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="mwO"></div>
          <div class="mm-msg" id="mwMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mwNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Где и на какой высоте</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Пожарный пост</b></td><td>ППКП, ППУ, модули индикации и управления, ИБЭ — там; в другом месте — уровни доступа 2 и 3 и все извещения на пост (п. 5.12, Т6.4)</td></tr>
              <tr><td><b>Высота</b></td><td>органы управления и индикация 0,75…1,8 м (п. 5.13); вне поста без органов управления — высоту задаёт РЭ</td></tr>
              <tr><td><b>«С2000М»</b></td><td>на стене 1,4…1,5 м, не на солнце, не в пыли (инструкция по монтажу, разд. 2)</td></tr>
              <tr><td><b>«Сигнал-20П», «С2000-СП1»</b></td><td>в неохраняемом помещении рекомендуется не ниже 2,2 м (РЭ, п. 5.1.2; п. 2.2.3); «С2000-СП1» — рядом с тем, чем управляет</td></tr>
              <tr><td><b>РИП</b></td><td>на стене, защищённо от осадков, ударов и посторонних (РИП-12 исп. 50, п. 3.2.1); не над батареей — АКБ любит 20–25 °C (Т2.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Основание, зазоры, шкаф</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Основание</b></td><td>«согласно ТД изготовителей» (п. 5.14, изм. № 1); «только негорючее» — из отменённого СП 5.13130 и РД 78.145-93</td></tr>
              <tr><td><b>Зазоры</b></td><td>каждый — из РЭ («Сигнал-20П» — между блоками ≥ 10 мм); о каком РЭ молчит (обычно до угла) — ≥ 50 мм; спереди ≥ 600 мм (п. 5.14)</td></tr>
              <tr><td><b>Короба рядом</b></td><td>ближе 50 мм можно, но не закрывать вентиляцию и не мешать открыть корпус</td></tr>
              <tr><td><b>Шкаф, бокс</b></td><td>только если ТД разрешает и называет шкаф; зазоры внутри — по ТД (п. 5.7)</td></tr>
              <tr><td><b>Вес</b></td><td>РИП-12 исп. 116 с АКБ — 8,5 кг, РИП-24 исп. 06 — 36 кг, стена должна выдержать (его РЭ, п. 4.1.2); закладная и крепёж под стену — общая практика</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Хватит ли стены: сумма ширин + (n − 1) × между + 2 × до угла. <button type="button" class="preset" data-zk="mntW">Хватит ли стены</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Извещатели при монтаже</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Натяжной потолок</b><span>монтажный комплект крепят к перекрытию кронштейнами или тросами (СП 484, п. 6.6.11)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Скрытые извещатели</b><span>своя зона или ВУИ в зоне видимости (п. 6.2.13)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Колпачки на время пыльных работ</b><span>рекомендация ГОСТ Р 59638, п. 5.4.4; снять до пусконаладки</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Огонёк — к двери</b><span>рекомендация (п. 5.4.13): видно с порога, какой сработал</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="mntvvod">
        <details class="acc" data-acc="mntvvod">
          <summary><span class="acc-t"><span class="eyebrow">Т4.4 · раздел 3 из 4 · кабели в корпус</span>
          <h2>Кабели в корпус и подключение</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Открыть только нужные вводы, оставить запас, оконцевать и подписать.</b> Скрутка запрещена; RS-485 —
          A к A, B к B, резистор 620 Ом только у крайних; заземление — по РЭ: РИП без PE не работает (ГОСТ Р 59638,
          пп. 5.4.5, 5.4.11, 5.4.12; СП 484, п. 5.9).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>RS-485</b></td><td>линия данных между приборами «Болида», витая пара (Т4.0)</td></tr>
            <tr><td><b>ДПЛС</b></td><td>двухпроводная адресная линия к извещателям (Т4.2)</td></tr>
            <tr><td><b>НШВИ</b></td><td>наконечник-гильза на многопроволочную жилу (Т2.6)</td></tr>
            <tr><td><b>PE</b></td><td>защитный проводник, жёлто-зелёный (Т7.2)</td></tr>
            <tr><td><b>IP</b></td><td>степень защиты корпуса от пыли и воды: IP20 — только сухое помещение</td></tr>
            <tr><td><b>РИП</b></td><td>резервированный источник питания (Т2.1)</td></tr>
            <tr><td><b>ГОСТ Р 59638, СП 484, ПУЭ</b></td><td>монтаж пожарной сигнализации; как её делать; Правила устройства электроустановок</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: ввод в корпус</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Слева корпус ППКП: кабели входят снизу через открытые вводы, остальные заглушены; внутри петля запаса, на концах гильзы и бирки. Справа корпус РИП: сетевой кабель 230 вольт с PE заходит своим вводом и подключается электриком, слаботочные — отдельным вводом.">
            <rect class="box" x="20" y="20" width="370" height="170" rx="8"/><text class="t b" x="205" y="44" text-anchor="middle">ППКП</text>
            <rect x="60" y="60" width="90" height="24" rx="3" fill="none" stroke="currentColor"/><text class="t m" x="105" y="77" text-anchor="middle">ШС</text>
            <rect x="160" y="60" width="90" height="24" rx="3" fill="none" stroke="currentColor"/><text class="t m" x="205" y="77" text-anchor="middle">RS-485</text>
            <rect x="260" y="60" width="90" height="24" rx="3" fill="none" stroke="currentColor"/><text class="t m" x="305" y="77" text-anchor="middle">+U</text>
            <path d="M90 240 V170 C90 130 140 130 140 160 C140 180 100 150 105 86" class="wire" stroke-width="3"/>
            <text class="t" x="150" y="150">петля запаса</text>
            <circle cx="90" cy="190" r="7" fill="var(--panel)" stroke="currentColor"/><circle cx="160" cy="190" r="7" fill="currentColor"/><circle cx="230" cy="190" r="7" fill="currentColor"/><circle cx="300" cy="190" r="7" fill="currentColor"/>
            <text class="t mu" x="160" y="214">● заглушены до подключения (п. 5.4.5)</text>
            <rect class="box" x="450" y="20" width="360" height="170" rx="8"/><text class="t b" x="630" y="44" text-anchor="middle">РИП</text>
            <rect x="470" y="60" width="130" height="24" rx="3" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t m" x="535" y="77" text-anchor="middle">230 В: L N PE</text>
            <rect x="620" y="60" width="70" height="24" rx="3" fill="none" stroke="currentColor"/><text class="t m" x="655" y="77" text-anchor="middle">АКБ</text>
            <rect x="700" y="60" width="90" height="24" rx="3" fill="none" stroke="currentColor"/><text class="t m" x="745" y="77" text-anchor="middle">12 В</text>
            <text class="t b" x="530" y="110">электрик</text><text class="t b" x="660" y="110">ты</text>
            <line x1="520" y1="240" x2="520" y2="86" stroke="var(--bad)" stroke-width="3"/><line x1="745" y1="240" x2="745" y2="86" class="wire" stroke-width="3"/>
            <text class="t" x="530" y="160">свой ввод для 230 В</text>
            <text class="t" x="20" y="252">кабель закрепить у ввода · гильза и бирка на каждом конце (ГОСТ Р 59638, пп. 5.4.11, 5.4.12; Т2.6)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что не так в корпусе</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация — выбери, как правильно. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="mvQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="mvO"></div>
          <div class="mm-msg" id="mvMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mvNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Ввод, запас, оконцевание</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Открыть только нужные вводы</b><span>остальные заглушены до подключения (ГОСТ Р 59638, п. 5.4.5)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Закрепить у ввода, петля запаса</b><span>рывок не тянет клемму; есть из чего переоконцевать (общая практика, Т2.5)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>230 В — своим вводом</b><span>не в пучке со шлейфами и RS-485 (общая практика, Т2.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Скрутка, две жилы под винт</b><span>скрутка запрещена; два под винт — только если позволяет прибор (п. 5.4.12); гильза НШВИ (Т2.6)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Бирки</b><span>концы, подключение к прибору, повороты, ответвления (п. 5.4.11); номер — как в журнале (Т6.1)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>RS-485, ДПЛС, выходы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>RS-485</b></td><td>A к A, B к B; «Сигнал-20П», «С2000М» — при разных источниках «0 В» объединить (п. 5.1.3); «С2000-КДЛ» — GND с нулевым проводом всегда (п. 2.1.6.1); экран как «0 В» — только незаземлённый</td></tr>
              <tr><td><b>Резистор</b></td><td>620 Ом на плате, перемычкой — только у двух крайних; у остальных снять</td></tr>
              <tr><td><b>Линия</b></td><td>шиной, ответвления ≤ 50 м; длиннее 100 м — только витая пара (инструкция «С2000М», разд. 4)</td></tr>
              <tr><td><b>ДПЛС</b></td><td>«+» к «+ДПЛС»: перепутал — линия не работает (РЭ «С2000-КДЛ», п. 2.1.5.1)</td></tr>
              <tr><td><b>Сирены</b></td><td>оконечный резистор выхода — у оповещателя, не у прибора (РЭ «Сигнал-20П», п. 5.1.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Заземление и кто подключает</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Норма</b></td><td>заземление — по ТД изготовителя (СП 484, п. 5.9)</td></tr>
              <tr><td><b>РИП</b></td><td>класс I: без заземления эксплуатировать запрещено (РИП-12 исп. 50, пп. 2.2, 2.3); PE — электрик вместе с сетью</td></tr>
              <tr><td><b>«Сигнал-20П», КДЛ</b></td><td>12–24 В, клеммы заземления в РЭ нет; защита нужна выше 50 В~ / 120 В⎓ (ПУЭ, п. 1.7.53, Т7.2)</td></tr>
              <tr><td><b>Группа</b></td><td>приборы 12–24 В — не ниже II; РИП — не ниже III (РЭ; РИП-12 исп. 50, п. 3.1)</td></tr>
              <tr><td><b>230 В к реле</b></td><td>«С2000-СП1» — до ~250 В: 7 А активная, 4 А индуктивная нагрузка (двигатель, клапан); провод 230 В — электрик с допуском (общая практика, Т1.5)</td></tr>
            </table></div>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="mntrip">
        <details class="acc" data-acc="mntrip">
          <summary><span class="acc-t"><span class="eyebrow">Т4.4 · раздел 4 из 4 · РИП и включение</span>
          <h2>РИП и первое включение</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Проверить монтаж → АКБ (красный к «+») → вставка F1 → 230 В.</b> Выключают наоборот. Сеть,
          PE и автомат — электрик с группой III и допуском (РИП-12 исп. 50, пп. 3.2, 4.1, 4.4; ПОТЭЭ, Т1.5). Потом —
          огоньки «норма» и проверка резерва 5 минут.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>РИП, АКБ («АБ»)</b></td><td>резервированный источник питания и его аккумулятор (Т2.1)</td></tr>
            <tr><td><b>F1</b></td><td>плавкая вставка 2 А в РИП-12 исп. 50: вынута — сеть до блока не доходит</td></tr>
            <tr><td><b>ПЭСПЗ</b></td><td>красный щит питания противопожарной защиты, «Не отключать!» (Т7.1)</td></tr>
            <tr><td><b>ПОТЭЭ</b></td><td>правила по охране труда в электроустановках (Т1.5)</td></tr>
            <tr><td><b>УЗО, УЗДП</b></td><td>устройство защитного отключения и защиты от дугового пробоя — в питании пожарных систем не ставят (Т7.3)</td></tr>
            <tr><td><b>PE, ППКП</b></td><td>защитный проводник (Т7.2); прибор приёмно-контрольный пожарный (Т4.2)</td></tr>
            <tr><td><b>ГОСТ Р 59638, RS-485</b></td><td>руководство по монтажу и проверкам пожарной сигнализации; линия данных между приборами (Т4.0)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: включение и выключение РИП</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Включение РИП-12 исполнения 50: проверить монтаж, подключить АКБ — красный к плюсу, вставить вставку F1, включить 230 вольт — это делает электрик. Горят СЕТЬ, АБ, 12 В. Выключение в обратном порядке: 230 вольт, вставка F1, АКБ.">
            <text class="t b" x="10" y="24">ВКЛЮЧЕНИЕ (этикетка, п. 4.1)</text>
            <rect class="box" x="10" y="40" width="180" height="60" rx="8"/><text class="t b" x="100" y="66" text-anchor="middle">1. Проверить</text><text class="t mu" x="100" y="86" text-anchor="middle">монтаж и полярность</text>
            <rect class="box" x="220" y="40" width="180" height="60" rx="8"/><text class="t b" x="310" y="66" text-anchor="middle">2. АКБ</text><text class="t plus" x="310" y="86" text-anchor="middle">красный к «+»</text>
            <rect class="box" x="430" y="40" width="180" height="60" rx="8"/><text class="t b" x="520" y="66" text-anchor="middle">3. Вставка F1</text><text class="t mu" x="520" y="86" text-anchor="middle">группа III</text>
            <rect x="640" y="40" width="180" height="60" rx="8" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="730" y="66" text-anchor="middle">4. 230 В</text><text class="t mu" x="730" y="86" text-anchor="middle">включает электрик</text>
            <line x1="190" y1="70" x2="218" y2="70" stroke="currentColor" marker-end="url(#ah)"/><line x1="400" y1="70" x2="428" y2="70" stroke="currentColor" marker-end="url(#ah)"/><line x1="610" y1="70" x2="638" y2="70" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t" x="10" y="128">норма: горят «СЕТЬ», «АБ», «12 В» (табл. 3); «АБ» мигает раз в секунду — АКБ не подключён</text>
            <text class="t b" x="10" y="166">ВЫКЛЮЧЕНИЕ (п. 4.4) — наоборот</text>
            <text class="t" x="10" y="190">230 В выключить → вынуть F1 → отсоединить АКБ · у исп. 116: 230 В → АКБ → нагрузка (п. 2.2.9)</text>
            <text class="t mu" x="10" y="216">крышку РИП открывают, только когда сеть отключена и это проверено прибором (п. 2.2; Т1.5)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: монтаж и включение РИП</h4></summary>
          <p class="note" style="margin:0 0 12px">РИП-12 исп. 50 по этикетке: нажимай шаги по порядку — от стены до 230 В.</p>
          <ol class="ord-done" id="mrD"></ol>
          <div class="pd-pts" id="mrO"></div>
          <div class="mm-msg" id="mrMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mrNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Кто что делает</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Электрик</b></td><td>группа III и допуск (ПОТЭЭ, Т1.5): свой автомат в ПЭСПЗ, кабель, L, N, PE, вставка F1; включает и выключает 230 В</td></tr>
              <tr><td><b>Весь РИП</b></td><td>монтаж и ТО РИП целиком, с АКБ и клеммами 12 В, — группа не ниже III (исп. 50, п. 3.1); с группой II — только вместе с ним, сеть отключена и проверена</td></tr>
              <tr><td><b>Автомат</b></td><td>один на один РИП или прибор (СП 6.13130.2025, п. 5.16); без УЗО, дифавтоматов и УЗДП (п. 5.13); для РИП-12 исп. 50 — ≥ 3 А, C (п. 3.2.6)</td></tr>
              <tr><td><b>Крышка</b></td><td>«запрещается вскрывать РИП без отключения от сети» (РИП-12 исп. 50, п. 2.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Огоньки в норме</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>РИП-12 исп. 50</b></td><td>«СЕТЬ», «АБ», «12 В» горят; «АБ» мигает раз в секунду — нет АКБ (табл. 3)</td></tr>
              <tr><td><b>РИП-12 исп. 116</b></td><td>«СЕТЬ», «12В», «ЗАРЯД»; пока заряжается — «ЗАРЯД» мигает раз в 1–2 с (табл. 4). Подключён ли заряженный АКБ, по огонькам не видно — проверь резервом</td></tr>
              <tr><td><b>«Сигнал-20П»</b></td><td>ровно горит «Работа»; короткие вспышки — авария питания (табл. 4.4)</td></tr>
              <tr><td><b>«С2000-КДЛ»</b></td><td>ровно горит «РАБОТА», питание больше 9,8 В (табл. 9)</td></tr>
              <tr><td><b>«С2000М»</b></td><td>«ВКЛЮЧЕНИЕ ПУЛЬТА», потом «обнаружение» и «сброс» каждого прибора (п. 5.3.6)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>После огоньков</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Резерв — 5 минут без сети</b><span>приборы работают, ППКП видит «неисправность питания»; выход РИП от сети и от АКБ — сверить с паспортом (ГОСТ Р 59638, Б.2.21); сеть отключает электрик</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Хватит ли АКБ на 24 ч + 1 ч</b><span>СП 6.13130.2025, прил. Б; расчёт — Т2.1 <button type="button" class="preset" data-zk="akbC">Ёмкость АКБ</button></span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Дойдёт ли питание до модуля</b><span>на АКБ у РИП-12 до 9,5 В, а КДЛ нужно ≥ 10,2 В: модули — два ввода от двух ИБЭ (СП 6.13130.2025, п. 5.17), по проекту (Т2.3) <button type="button" class="preset" data-zk="Sneed">Какое сечение</button></span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Работающий объект</b><span>предупредить пульт и ответственного, запись в журнал, пусковые цепи отключить (Т4.2, Т6.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Огоньки горят — сдали»</b><span>дальше пусконаладка: адреса, конфигурация, проверки (Т6.4)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="souespos">
        <details class="acc" data-acc="souespos">
          <summary><span class="acc-t"><span class="eyebrow">Т4.5 · раздел 1 из 4 · способы оповещения</span>
          <h2>СОУЭ: какой способ какому зданию</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>С 1 июня 2026 г. «типов СОУЭ» нет — есть четыре способа: звуковой, речевой, световой, тактильный.</b>
          Звуковой или речевой — по таблице Б.1 СП 3.13130.2026 (порог площади, высоты или числа людей); световой и тактильный —
          для глухих, в наушниках и в шуме выше 85 дБА. Включается автоматически за ≤ 10 с от сигнала на прибор оповещения (ППУ СОУЭ, п. 6.3.2); если между прибором «Пожара» и ППУ СОУЭ стоит ещё ППУ — плюс его реакция ≤ 3 с (Т4.10).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СОУЭ</b></td><td>система оповещения и управления эвакуацией людей при пожаре (Т4.0)</td></tr>
            <tr><td><b>СП 3</b></td><td>СП 3.13130.2026 — с 1 июня 2026 г. вместо СП 3.13130.2009 (приказ МЧС № 133)</td></tr>
            <tr><td><b>ОП</b></td><td>оповещатель пожарный: сирена, громкоговоритель, мигалка, вибробраслет</td></tr>
            <tr><td><b>ППУ</b></td><td>прибор пожарный управления: включает оповещение (Т4.4)</td></tr>
            <tr><td><b>КФПО</b></td><td>класс функциональной пожарной опасности: Ф1.1 детсады, Ф1.3 жильё, Ф3.1 магазины, Ф4.3 офисы…</td></tr>
            <tr><td><b>дБА</b></td><td>децибелы с поправкой под ухо — раздел 2</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от дыма до оповещения</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 270" role="img" aria-label="Дым замечает извещатель, прибор приёмно-контрольный выдаёт «Пожар», сигнал идёт на прибор управления оповещением, и не позже чем через 10 секунд включается оповещение. Четыре способа: звуковой — сирена, речевой — голосом говорит, куда идти, световой — мигалки 0,5–2 герца, тактильный — вибрация. Звуковой или речевой выбирают по таблице Б.1, световой и тактильный — по пунктам 6.2.9 и 6.2.10.">
            <rect class="box" x="10" y="16" width="150" height="56" rx="8"/><text class="t b" x="85" y="40" text-anchor="middle">Дым → ИП</text><text class="t mu" x="85" y="60" text-anchor="middle">Т4.3</text>
            <rect class="box" x="200" y="16" width="170" height="56" rx="8"/><text class="t b" x="285" y="40" text-anchor="middle">ППКП: «Пожар»</text><text class="t mu" x="285" y="60" text-anchor="middle">СП 484, п. 7.2.1</text>
            <rect class="box" x="410" y="16" width="190" height="56" rx="8"/><text class="t b" x="505" y="40" text-anchor="middle">ППУ СОУЭ</text><text class="t mu" x="505" y="60" text-anchor="middle">≤ 10 с (СП 3, п. 6.3.2)</text>
            <rect x="640" y="16" width="180" height="56" rx="8" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="730" y="40" text-anchor="middle">Оповещение</text><text class="t mu" x="730" y="60" text-anchor="middle">выключить — вручную</text>
            <line x1="160" y1="44" x2="198" y2="44" stroke="currentColor" marker-end="url(#ah)"/><line x1="370" y1="44" x2="408" y2="44" stroke="currentColor" marker-end="url(#ah)"/><line x1="600" y1="44" x2="638" y2="44" stroke="currentColor" marker-end="url(#ah)"/>
            <path d="M730 72 V96 H100 V112 M310 96 V112 M520 96 V112 M730 96 V112" fill="none" stroke="currentColor"/>
            <rect class="box" x="10" y="114" width="180" height="70" rx="8"/><text class="t b" x="100" y="140" text-anchor="middle">Звуковой</text><text class="t mu" x="100" y="162" text-anchor="middle">сирена, тон</text>
            <rect class="box" x="220" y="114" width="180" height="70" rx="8"/><text class="t b" x="310" y="140" text-anchor="middle">Речевой</text><text class="t mu" x="310" y="162" text-anchor="middle">говорит, куда идти</text>
            <rect class="box" x="430" y="114" width="180" height="70" rx="8"/><text class="t b" x="520" y="140" text-anchor="middle">Световой</text><text class="t mu" x="520" y="162" text-anchor="middle">вспышки 0,5–2 Гц</text>
            <rect class="box" x="640" y="114" width="180" height="70" rx="8"/><text class="t b" x="730" y="140" text-anchor="middle">Тактильный</text><text class="t mu" x="730" y="162" text-anchor="middle">вибрация, браслет</text>
            <text class="t" x="205" y="212" text-anchor="middle">какой из двух — табл. Б.1 (п. 6.2.7)</text>
            <text class="t" x="625" y="212" text-anchor="middle">кому — пп. 6.2.9, 6.2.10</text>
            <text class="t mu" x="415" y="250" text-anchor="middle">старые типы: 1–2 → звуковой, 3–5 → речевой (прил. А, табл. А.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой тип СОУЭ — какой способ</h4></summary>
          <p class="note" style="margin:0 0 12px">Здание — выбери способ оповещения по СП 3.13130.2026. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="ouQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="ouO"></div>
          <div class="mm-msg" id="ouMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="ouNext">🎲 Следующее здание</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Таблица Б.1: порог «звуковой → речевой»</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Детсады, больницы (Ф1.1)</b></td><td>речевой с 3 000 м²</td></tr>
              <tr><td><b>Гостиницы, общежития (Ф1.2)</b></td><td>речевой с 3 500 м²</td></tr>
              <tr><td><b>Жилые дома (Ф1.3)</b></td><td>речевой с высоты 28 м</td></tr>
              <tr><td><b>Театры, кино, трибуны (Ф2.1, Ф2.3)</b></td><td>речевой больше 200 человек</td></tr>
              <tr><td><b>Магазины (Ф3.1)</b></td><td>речевой с 3 500 м²</td></tr>
              <tr><td><b>Кафе (Ф3.2)</b></td><td>речевой с 800 м²</td></tr>
              <tr><td><b>Школы, вузы (Ф4.1, Ф4.2)</b></td><td>речевой с 3 000 м²</td></tr>
              <tr><td><b>Офисы (Ф4.3)</b></td><td>речевой с 5 000 м²</td></tr>
              <tr><td><b>Склады, производство (Ф5)</b></td><td>звуковой (можно речевой по заданию)</td></tr>
              <tr><td><b>Подземная стоянка</b></td><td>речевой с 50 машино-мест</td></tr>
              <tr><td><b>Иные здания и помещения, где 50 человек и больше сразу</b></td><td>речевой (строка 22 — для того, чего нет в строках 1–21)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Площадь — суммарная, всего здания (прим. 4); порог можно превысить на 5 % (прим. 2). В
              венткамерах, на чердаках, в электрощитовых, санузлах и где шум больше 85 дБА речевой можно заменить звуковым (прим. 3).
              Таблица сокращена — полная в СП 3.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Световой, тактильный, знаки «Выход»</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Световой</b></td><td>глухим (кроме жилых домов Ф1.3, Ф1.4); в наушниках и берушах; где громко нельзя; шум выше 85 дБА (п. 6.2.9). Вспышки 0,5–2 Гц (п. 6.16.1); высота — до 2,5 м по оси движения или 1,9…2,3 м на стене (п. 6.16.2)</td></tr>
              <tr><td><b>Тактильный</b></td><td>вибрация или браслет: глухим, в наушниках, в шуме выше 85 дБА, персоналу (пп. 6.2.5, 6.2.10)</td></tr>
              <tr><td><b>Знак «Выход»</b></td><td>теперь эвакуационный знак (раздел 9): над дверью 2,0…3,0 м по нижнему краю, на стене 1,5…2,0 м (пп. 9.3.6, 9.3.7)</td></tr>
              <tr><td><b>Подсветка</b></td><td>световым ОП или фотолюминесценция (п. 9.4.1); при пожаре знак горит постоянно (п. 9.5.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Как включается и выключается</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сам, за ≤ 10 с</b><span>от сигнала сигнализации или пожаротушения (СП 3, п. 6.3.2; СП 484, п. 7.2.1); радио — 10 с зона, 32 с здание</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Вручную — с ППУ</b><span>каждая зона или все сразу, с уровнем доступа (п. 6.3.4)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Музыку — выключить до оповещения</b><span>реклама, фон, концертная аппаратура (п. 6.3.7) — раздел 4</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Само замолчит через минуту»</b><span>выключают вручную (п. 6.3.5); само — только в пожаробезопасной зоне и не раньше 3 мин (п. 6.3.6)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«СОУЭ 3-го типа» на новый объект</b><span>с 1 июня 2026 г. — способ; тип — только перевести по табл. А.1</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">Что ещё включается и выключается по «Пожару» — вентиляция, лифты, двери — Т4.10.</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="souegrom">
        <details class="acc" data-acc="souegrom">
          <summary><span class="acc-t"><span class="eyebrow">Т4.5 · раздел 2 из 4 · громкость</span>
          <h2>Громкость: хватит ли</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сигнал — на 15 дБ громче шума и не тише 65 дБА, в любой точке на высоте 1,5 м</b> (СП 3, п. 6.8.2; в
          квартирах +10 и 55). Сверху — не больше 110 дБА на 1,5 м (п. 6.8.4). Уровень в точке: <b>L = S + 10 lg P − 20 lg r</b>
          (прил. В): вдвое дальше — минус 6 дБ.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>дБ</b></td><td>децибел: +3 дБ — мощность вдвое, +10 дБ — в 10 раз (как в оптике, Т3.5)</td></tr>
            <tr><td><b>дБА</b></td><td>децибелы с поправкой «А» под ухо; на 1 000 Гц поправка 0 (СП 3, табл. В.2)</td></tr>
            <tr><td><b>УЗД</b></td><td>уровень звукового давления — громкость; меряют шумомером</td></tr>
            <tr><td><b>S</b></td><td>чувствительность оповещателя из паспорта: дБ на 1 Вт и 1 м (на 1 кГц)</td></tr>
            <tr><td><b>lg</b></td><td>десятичный логарифм: lg 10 = 1, lg 100 = 2, lg 2 ≈ 0,3</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: вдвое дальше — минус 6 дБ</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Оповещатель с чувствительностью 91 децибел на 1 ватт и 1 метр включён на 3 ватта, паспортный максимум 95 децибел: 95 на 1 метре, 89 на 2 метрах, 83 на 4 метрах, 76,9 на 8 метрах. Норма для офиса с шумом 50 — 65, хватает. Для кафе с шумом 65 — 80, не хватает.">
            <circle cx="40" cy="70" r="16" fill="none" stroke="currentColor" stroke-width="2"/><text class="t b" x="40" y="75" text-anchor="middle">ОП</text>
            <text class="t mu" x="40" y="112" text-anchor="middle">91 дБ</text><text class="t mu" x="40" y="130" text-anchor="middle">3 Вт, макс. 95</text>
            <line x1="60" y1="70" x2="800" y2="70" stroke="currentColor" marker-end="url(#ah)"/>
            <line x1="130" y1="60" x2="130" y2="80" stroke="currentColor"/><text class="t" x="130" y="50" text-anchor="middle">1 м</text><text class="t b" x="130" y="102" text-anchor="middle">95</text>
            <line x1="220" y1="60" x2="220" y2="80" stroke="currentColor"/><text class="t" x="220" y="50" text-anchor="middle">2 м</text><text class="t b" x="220" y="102" text-anchor="middle">89</text>
            <line x1="400" y1="60" x2="400" y2="80" stroke="currentColor"/><text class="t" x="400" y="50" text-anchor="middle">4 м</text><text class="t b" x="400" y="102" text-anchor="middle">83</text>
            <line x1="760" y1="60" x2="760" y2="80" stroke="currentColor"/><text class="t" x="760" y="50" text-anchor="middle">8 м</text><text class="t b" x="760" y="102" text-anchor="middle">76,9</text>
            <text class="t mu" x="445" y="130" text-anchor="middle">L = min(91 + 10 lg 3; 95) − 20 lg r: по оси; «вдвое дальше» — минус 6 дБ</text>
            <rect class="box" x="60" y="156" width="340" height="70" rx="8"/><text class="t b" x="230" y="182" text-anchor="middle">Офис: шум 50 → нужно 65</text><text class="t mu" x="230" y="206" text-anchor="middle">76,9 ≥ 65 — хватает ✓</text>
            <rect x="430" y="156" width="340" height="70" rx="8" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="600" y="182" text-anchor="middle">Кафе: шум 65 → нужно 80</text><text class="t mu" x="600" y="206" text-anchor="middle">76,9 &lt; 80 — не хватает ✗</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: хватит ли громкости</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери помещение, двигай чувствительность, мощность отвода и расстояние до самой дальней точки.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label for="olRm">Помещение (шум — СП 3, табл. В.1)</label><select class="zk-sel" id="olRm">
                <option value="0" selected>Офис — 50 дБА</option><option value="1">Торговый зал — 60 дБА</option><option value="2">Класс — 60 дБА</option>
                <option value="3">Зал кафе — 65 дБА</option><option value="4">Автостоянка — 70 дБА</option><option value="5">Номер гостиницы, спят — 50 дБА</option>
                <option value="6">Комната квартиры — 40 дБА</option><option value="7">Венткамера — 80 дБА</option></select></div>
              <div style="margin-top:10px"><label for="olMx">Максимум из паспорта (на 1 м)</label><select class="zk-sel" id="olMx">
                <option value="0">не указан</option><option value="95" selected>95 дБ (ОПР-С103.1)</option><option value="100">100 дБ</option><option value="105">105 дБ</option></select></div>
              <div style="margin-top:10px"><label class="lbl" for="olS">Чувствительность S: <b id="olSv"></b></label><input id="olS" type="range" min="80" max="100" step="1" value="91"></div>
              <div style="margin-top:10px"><label class="lbl" for="olP">Отвод P: <b id="olPv"></b></label><input id="olP" type="range" min="0" max="5" step="1" value="2"></div>
              <div style="margin-top:10px"><label class="lbl" for="olR">До дальней точки r: <b id="olRv"></b></label><input id="olR" type="range" min="1" max="30" step="0.5" value="8"></div>
              <div style="margin-top:10px"><span class="lbl">Примеры</span><div class="pd-pts" id="olEx">
                <button type="button" class="preset" data-i="0">ОПР-С103.1, офис, 8 м</button><button type="button" class="preset" data-i="1">Тот же в кафе</button>
                <button type="button" class="preset" data-i="2">Номер гостиницы, 3 м</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="olL"></b><span>дойдёт</span></div>
                <div><b class="txt" id="olN"></b><span>нужно</span></div>
                <div><b><span class="pill" id="olSt"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="olMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Норма громкости — СП 3.13130.2026</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Громче шума</b></td><td>на 15 дБ, в квартирах на 10 (п. 6.8.2)</td></tr>
              <tr><td><b>Не тише</b></td><td>65 дБА, в квартирах 55 (п. 6.8.2)</td></tr>
              <tr><td><b>Где мерить</b></td><td>любая точка на 1,5 м от пола, двери закрыты</td></tr>
              <tr><td><b>Шум &gt; 85 дБА</b></td><td>≥ 105 дБА и обязательно мигалки и (или) вибрация</td></tr>
              <tr><td><b>Не громче</b></td><td>110 дБА на 1,5 м, 120 — в других доступных местах (п. 6.8.4); Ф1.1 — 95 (п. 6.8.5)</td></tr>
              <tr><td><b>Спальни</b></td><td>у головы спящего: шум + 15, от 75 до 95 дБА (п. 6.9.1)</td></tr>
              <tr><td><b>Высота ОП</b></td><td>≥ 2,3 м от пола до низа корпуса; ниже — только с защитой от снятия; в квартирах — без ограничения (п. 6.18.1). Монтаж на высоте — Т2.7</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">В старом СП 3.13130.2009 было «75 дБА на 3 м», «в спальнях ≥ 70» и «верх оповещателя ≥ 2,3 м» — теперь норма в любой точке, а 2,3 м — до низа корпуса.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Шум помещений — СП 3, табл. В.1</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>40</b></td><td>жилые комнаты квартир</td></tr>
              <tr><td><b>50</b></td><td>офисы, номера гостиниц, спальни общежитий, кабинеты врачей</td></tr>
              <tr><td><b>60</b></td><td>классы, торговые залы, зрительные залы, вокзалы</td></tr>
              <tr><td><b>65</b></td><td>залы кафе, спортзалы, серверные</td></tr>
              <tr><td><b>70</b></td><td>автостоянки, музыкальные классы, кухни ресторанов</td></tr>
              <tr><td><b>80</b></td><td>венткамеры, насосные, стадионы</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Справочно: при вводе системы шум уточняют замером (табл. В.1, прим. 2).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как считать по шагам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1. На 1 м</b></td><td>S + 10 × lg P: 91 + 4,8 = 95,8 дБ, но паспортный максимум 95 → берём 95</td></tr>
              <tr><td><b>2. До точки</b></td><td>− 20 × lg r: 95 − 20 × lg 8 = 95 − 18,1 = 76,9 дБ (по оси)</td></tr>
              <tr><td><b>3. Нужно</b></td><td>шум + 15, не меньше 65: офис 50 → 65</td></tr>
              <tr><td><b>4. Сравнить</b></td><td>76,9 ≥ 65 ✓; кафе — нужно 80 ✗</td></tr>
              <tr><td><b>Докуда хватит</b></td><td>r = 10^((95 − 80) ÷ 20) ≈ 5,6 м</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">S в паспорте диапазоном — бери меньшее (п. В.3.5). Вне оси оповещателя тише — по диаграмме направленности, на краю угла раскрыва ≈ −6 дБ (пп. В.4.1, В.4.2). Сирена: вместо S + 10 lg P — уровень на 1 м из паспорта.
              <button type="button" class="preset" data-zk="souL">Сколько дойдёт</button>
              <button type="button" class="preset" data-zk="souR">Докуда хватит</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Как меряют и где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Шумомер в 1 м по оси, на 1,5 м</b><span>в самом удалённом помещении; в спальнях — у головы; берут максимум (ГОСТ Р 59639, п. Б.4.1)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>И дальние углы</b><span>норма СП 3 — в любой точке, поэтому дальнюю точку меряют отдельно (общая практика)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Беруши у сирены</b><span>рядом больше 100 дБА (общая практика)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Уровень «на 1 м» сравнили с нормой</b><span>норма — в самой дальней точке</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Вдвое дальше — вдвое тише»</b><span>минус 6 дБ; 8 м — минус 18 дБ от первого метра</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Громче «на всякий случай»</b><span>в спальнях и детсадах потолок 95 дБА</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="soue100">
        <details class="acc" data-acc="soue100">
          <summary><span class="acc-t"><span class="eyebrow">Т4.5 · раздел 3 из 4 · линия 100 В</span>
          <h2>Речевое оповещение и линия 100 В</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Усилитель гонит звук по линии 100 В, в каждом громкоговорителе — трансформатор с отводами.</b> Высокое
          напряжение — маленький ток и малая потеря в проводах (Т2.3). Сумма потребляемых мощностей ≤ мощности усилителя;
          снятый оповещатель — «неисправность» за ≤ 100 с. 100 В — уже не сверхнизкое: монтаж — с отключённым блоком.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ОП, РО</b></td><td>оповещатель пожарный; РО — речевой оповещатель (так у «Болида»)</td></tr>
            <tr><td><b>МК</b></td><td>модуль контроля линии «Рупор-300-МК» — в конце линии</td></tr>
            <tr><td><b>Отвод</b></td><td>клемма трансформатора: 6, 3 или 1,5 Вт — громче или тише</td></tr>
            <tr><td><b>СНН</b></td><td>сверхнизкое напряжение: до 50 В переменного (ПУЭ, п. 1.7.43)</td></tr>
            <tr><td><b>FR</b></td><td>кабель, работающий в огне (Т2.2)</td></tr>
            <tr><td><b>АКБ</b></td><td>аккумуляторная батарея блока</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: блок — линия — оповещатели</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Блок речевого оповещения «Рупор-300» с усилителем до 300 ватт, питание 230 вольт и аккумуляторы, команда «Пожар» от прибора. От блока — линия 100 вольт к оповещателям на 3, 3, 1 и 6 ватт; провода заходят на клеммы каждого оповещателя. В конце линии — модуль контроля. Сумма потребляемых мощностей не больше мощности усилителя, просадка в линии не больше 10 процентов.">
            <rect x="10" y="40" width="190" height="110" rx="8" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="105" y="70" text-anchor="middle">«Рупор-300»</text><text class="t mu" x="105" y="94" text-anchor="middle">записи, усилитель</text><text class="t mu" x="105" y="116" text-anchor="middle">до 300 Вт</text><text class="t mu" x="105" y="138" text-anchor="middle">230 В + АКБ</text>
            <line x1="200" y1="80" x2="800" y2="80" stroke="currentColor" stroke-width="3"/><line x1="200" y1="110" x2="800" y2="110" stroke="currentColor" stroke-width="3"/>
            <text class="t b" x="300" y="70" text-anchor="middle">линия 100 В</text>
            <rect class="box" x="360" y="140" width="80" height="44" rx="6"/><text class="t" x="400" y="167" text-anchor="middle">3 Вт</text>
            <rect class="box" x="470" y="140" width="80" height="44" rx="6"/><text class="t" x="510" y="167" text-anchor="middle">3 Вт</text>
            <rect class="box" x="580" y="140" width="80" height="44" rx="6"/><text class="t" x="620" y="167" text-anchor="middle">1 Вт</text>
            <rect class="box" x="690" y="140" width="80" height="44" rx="6"/><text class="t" x="730" y="167" text-anchor="middle">6 Вт</text>
            <path d="M385 80 V140 M415 110 V140 M495 80 V140 M525 110 V140 M605 80 V140 M635 110 V140 M715 80 V140 M745 110 V140" stroke="currentColor"/>
            <rect class="box" x="776" y="66" width="48" height="58" rx="6"/><text class="t b" x="800" y="100" text-anchor="middle">МК</text>
            <text class="t mu" x="415" y="214" text-anchor="middle">Σ потребляемых ≤ мощности усилителя · просадка ≤ 10 % (СП 3, п. В.3.4)</text>
            <text class="t mu" x="415" y="238" text-anchor="middle">снятый ОП, обрыв, КЗ → «неисправность» за ≤ 100 с (пп. 5.4.2, 5.4.4)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что не так с линией 100 В</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери, как правильно.</p>
          <div class="mm-msg warn" id="onQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="onO"></div>
          <div class="mm-msg" id="onMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="onNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Почему 100 В — расчёт</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Нагрузка</b></td><td>40 ОПР-С103.1 на 3 Вт × 3,75 Вт потребляемых = 150 Вт</td></tr>
              <tr><td><b>Провода</b></td><td>200 м, 1,5 мм²: R = 0,0175 × 2 × 200 ÷ 1,5 = 4,67 Ом (Т2.3)</td></tr>
              <tr><td><b>При 100 В</b></td><td>I = 150 ÷ 100 = 1,5 А; потеря 1,5 × 4,67 = 7 В — 7 % ✓ (ориентир ≤ 10 % — справочное прил. В, п. В.3.4)</td></tr>
              <tr><td><b>При 24 В</b></td><td>I = 6,25 А; потеря 29 В — больше самого напряжения ✗</td></tr>
              <tr><td><b>На 0,75 мм²</b></td><td>R = 9,33 Ом, потеря 14 В — 14 % ✗: дальние тише</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Это звуковой сигнал от усилителя, а не сеть: напряжение есть, пока идёт трансляция, и меняется с громкостью.
              Прикидка: вся нагрузка в конце линии — худший случай (Т2.3). Кабель — огнестойкий FR, СОУЭ работает в огне 1,0 ч (СП 6.13130.2025, табл. 6.2; Т2.2). До силовых выше 110 В — ≥ 300 мм без защиты от помех (п. 6.4; Т2.4); с ДПЛС вместе не прокладывать (РЭ «Рупор-300», п. 2.2.4.4).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Мощность усилителя</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Правило</b></td><td>Σ (штук × потребляемая) ≤ мощность усилителя</td></tr>
              <tr><td><b>Потребляемая</b></td><td>из таблицы изготовителя: ОПР-С103.1 3 Вт → 3,75; ОПР-С106.1 6 / 3 / 1,5 → 7,5 / 3,75 / 1,9</td></tr>
              <tr><td><b>Нет таблицы</b></td><td>акустическая × 1,25 (РЭ «Рупор-300», п. 2.2.4.4): часть уходит в тепло</td></tr>
              <tr><td><b>Пример</b></td><td>40 × 3,75 = 150 ≤ 300 ✓; 90 × 3,75 = 337,5 &gt; 300 ✗</td></tr>
              <tr><td><b>Отказ усилителя</b></td><td>без речи — не больше 12 000 м², иначе резервный (СП 3, п. 6.4.3)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="souP">Хватит ли усилителя и линии</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Контроль линии и разборчивость</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Полярность</b><span>«+» к «+» на всех оповещателях — иначе противофаза, звук хуже (РЭ ОПР-С103.1, п. 2.2.4)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Через клеммы ОП</b><span>снят один оповещатель — «неисправность» (СП 3, п. 5.4.2): провода не скручивают между собой</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>≤ 100 с</b><span>неисправность на приборе (п. 5.4.4); контроль и во время музыки (п. 5.4.3)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Модуль контроля — в конце</b><span>«Рупор-300-МК»; без модулей линия не контролируется (РЭ, п. 1.4.2.5)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Разборчиво</b><span>≥ 90 % площади (п. 6.11.1); проще: шум ≤ 65, речь +10 дБ, между ОП ≤ 6 м (≤ 12 м двунаправленные) — п. 6.11.3</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сирена и речь одновременно в одном зале</b><span>нельзя — слов не разобрать (п. 6.11.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>ОП с конденсатором или своим контролем</b><span>путают контроль «Рупор-300» (РЭ, п. 2.2.4.4)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасность: 100 В — не сверхнизкое</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Граница — 50 В переменного</b><span>выше — уже не СНН (ПУЭ, п. 1.7.43): 12–24 В — СНН, 100 В — нет (ток через тело — Т1.5)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Оповещатель</b><span>монтаж — при отключённом блоке, группа не ниже II (РЭ ОПР-С103.1, п. 2.2.1)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Блок «Рупор-300»</b><span>группа не ниже III, без заземления нельзя (РЭ, п. 2.2.1); 230 В — электрик</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Порядок отключения по РЭ</b><span>сеть → автомат QF1 → сетевой кабель → клеммы X5, X6 → клеммы АКБ X1, X2, X4 (п. 2.2.4.1)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Отключил — проверь</b><span>прибором на клеммах линии 0 В (как в Т4.4). Нет группы — работаешь только с допущенным</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Это слаботочка — можно под напряжением»</b><span>на тесте оповещения на линии около 100 В, пики — выше (общая практика)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Отключили только сеть</b><span>блок с АКБ продолжит говорить — на линии снова 100 В</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="souezvuk">
        <details class="acc" data-acc="souezvuk">
          <summary><span class="acc-t"><span class="eyebrow">Т4.5 · раздел 4 из 4 · трансляция и профзвук</span>
          <h2>Трансляция, ГГС, профзвук и конференц</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Через громкоговорители СОУЭ можно играть музыку и делать объявления — но пожар главнее.</b> Приоритеты —
          СП 3, п. 6.13.2: аварийный микрофон выше всех, музыка ниже всех. Профзвук и конференц-системы — не системы
          безопасности: по «Пожару» концертную аппаратуру выключают (п. 6.3.7).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ГГС</b></td><td>громкоговорящая связь: объявления голосом по зонам; двусторонняя — с диспетчером (Т4.7)</td></tr>
            <tr><td><b>ГО и ЧС</b></td><td>гражданская оборона и чрезвычайные ситуации — сигналы оповещения населения</td></tr>
            <tr><td><b>ППУ</b></td><td>прибор пожарный управления — блок речевого оповещения</td></tr>
            <tr><td><b>Профзвук</b></td><td>концертный и театральный звук: микшер, усилители, колонки 4–8 Ом</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: кто главнее в линии</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 300" role="img" aria-label="Приоритеты по пункту 6.13.2, сверху вниз: аварийный микрофон; записи, включённые вручную с прибора; сигналы гражданской обороны и ЧС; автоматическое сообщение о пожаре и эвакуации; сообщение о подготовке к эвакуации; обычные микрофоны; музыка и фон. Справа: профзвук по сигналу пожара выключается, пункт 6.3.7.">
            <rect x="10" y="10" width="520" height="34" rx="6" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="24" y="32">1. Аварийный микрофон (пожарный пост)</text>
            <rect class="box" x="10" y="50" width="520" height="34" rx="6"/><text class="t" x="24" y="72">2. Записи и сообщения, включённые вручную с ППУ</text>
            <rect class="box" x="10" y="90" width="520" height="34" rx="6"/><text class="t" x="24" y="112">3. Сигналы ГО и ЧС, угроза теракта</text>
            <rect class="box" x="10" y="130" width="520" height="34" rx="6"/><text class="t" x="24" y="152">4. Автоматически: «Пожар, эвакуация»</text>
            <rect class="box" x="10" y="170" width="520" height="34" rx="6"/><text class="t" x="24" y="192">5. «Готовьтесь к эвакуации» (поэтапная)</text>
            <rect class="box" x="10" y="210" width="520" height="34" rx="6"/><text class="t" x="24" y="232">6. Обычные микрофоны — объявления, ГГС</text>
            <rect class="box" x="10" y="250" width="520" height="34" rx="6"/><text class="t mu" x="24" y="272">7. Музыка и фоновое озвучивание</text>
            <line x1="560" y1="20" x2="560" y2="274" stroke="currentColor" marker-end="url(#ah)"/><text class="t mu" x="572" y="150">ниже — уступает</text>
            <rect class="box" x="660" y="90" width="160" height="110" rx="8"/><text class="t b" x="740" y="120" text-anchor="middle">Профзвук</text><text class="t mu" x="740" y="144" text-anchor="middle">по «Пожару»</text><text class="t mu" x="740" y="166" text-anchor="middle">выключить</text><text class="t mu" x="740" y="188" text-anchor="middle">п. 6.3.7</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: кто главнее в линии</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай источники от самого главного к самому слабому — как в п. 6.13.2.</p>
          <ol class="ord-done" id="ooD"></ol>
          <div class="pd-pts" id="ooO"></div>
          <div class="mm-msg" id="ooMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="ooNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Музыка и аварийный микрофон</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Можно через СОУЭ</b></td><td>музыка, реклама, объявления, сигналы ГО и ЧС, антитеррор (п. 6.13.1)</td></tr>
              <tr><td><b>Условия</b></td><td>приоритеты (п. 6.13.2); контроль линии и во время музыки (п. 5.4.3); плеер и микрофоны не мешают оповещению (п. 6.13.3)</td></tr>
              <tr><td><b>Аварийный микрофон</b></td><td>на пожарном посту, высший приоритет: пожарным, при неисправностях, на учениях (п. 6.12.1)</td></tr>
              <tr><td><b>Обязателен</b></td><td>высотные; зрелищные (Ф2) &gt; 1 000 мест; вокзалы &gt; 1 000 м²; многофункциональные здания и комплексы; где оповещают персонал; где эвакуация поэтапная (п. 6.12.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>ГГС, профзвук, конференц — узнать на объекте</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ГГС</b></td><td>«подойдите на склад 3», посадка на вокзале — то же оборудование, приоритет «обычные микрофоны». Двусторонняя экстренная связь — СП 3, раздел 8: кнопки вызова в пожаробезопасных зонах, в 3 м от выходов из залов на 50+ мест (пп. 8.3.3, 8.3.4) — Т4.7</td></tr>
              <tr><td><b>Профзвук</b></td><td>микшер, усилители, колонки 4–8 Ом без трансформатора: большой ток, короткие толстые провода (общая практика)</td></tr>
              <tr><td><b>Конференц</b></td><td>пульты делегатов, «прошу слова», очередь, перевод, голосование; часто по Ethernet (Т3)</td></tr>
              <tr><td><b>Чем не СОУЭ</b></td><td>нет требований к огню, резерву, контролю линии — оповещать о пожаре вместо СОУЭ не годятся (общая практика)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Музыка важнее</b><span>не настроили приоритеты — при пожаре в зале реклама (п. 6.13.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Концерт не замолчал</b><span>голос СОУЭ тонет — аппаратуру выключают до оповещения (п. 6.3.7, Т4.10)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Колонку 8 Ом — на линию 100 В</b><span>почти КЗ: 100 В на 8 Ом — 12,5 А; на 100 В — только с трансформатором (РЭ «Рупор-300»)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="skudtoch">
        <details class="acc" data-acc="skudtoch">
          <summary><span class="acc-t"><span class="eyebrow">Т4.6 · раздел 1 из 4 · точка прохода</span>
          <h2>СКУД: из чего состоит дверь</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Точка прохода — это считыватель, контроллер, замок, кнопка выхода, датчик двери, доводчик и аварийная
          разблокировка, а под ними — РИП с АКБ.</b> Считыватель читает карту, контроллер сверяет со своим списком и реле
          отпирает замок; изнутри выходят по кнопке. Связь с пультом пропала — контроллер пускает своих сам.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СКУД</b></td><td>система контроля и управления доступом: двери, турникеты, шлагбаумы с картами (Т4.0)</td></tr>
            <tr><td><b>КД</b></td><td>контроллер доступа — «мозг» двери: список карт, решение, реле, журнал (ГОСТ Р 51241, п. 3.12)</td></tr>
            <tr><td><b>УПУ</b></td><td>устройство преграждающее управляемое: дверь, турникет, ворота (п. 3.35)</td></tr>
            <tr><td><b>УИ</b></td><td>устройство исполнительное: замок, защёлка, привод (п. 3.36)</td></tr>
            <tr><td><b>Геркон</b></td><td>датчик двери: магнит на полотне, контакт на коробке (Т1.3)</td></tr>
            <tr><td><b>РИП, АКБ</b></td><td>резервированный источник питания и его аккумулятор (Т2.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: точка прохода</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 300" role="img" aria-label="Дверь. Снаружи на стене — считыватель, по линии Wiegand до 100 метров он передаёт номер карты контроллеру. На коробке сверху — электромагнитный замок, якорь на полотне; на полотне — доводчик; на коробке — геркон, датчик двери. Внутри у двери — кнопка выхода и кнопка аварийной разблокировки, которая рвёт питание замка. Контроллер внутри: принимает номер, решает, реле подаёт или снимает питание замка от РИП с аккумулятором. Контроллер связан с пультом по RS-485 или Ethernet. Сигнал «Пожар» от пожарной сигнализации разблокирует дверь.">
            <rect class="box" x="20" y="120" width="140" height="56" rx="8"/><text class="t b" x="90" y="144" text-anchor="middle">Считыватель</text><text class="t mu" x="90" y="164" text-anchor="middle">вход</text>
            <rect x="200" y="40" width="90" height="230" fill="none" stroke="currentColor" stroke-width="3"/><text class="t mu" x="245" y="258" text-anchor="middle">дверь</text>
            <rect x="196" y="40" width="98" height="20" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="245" y="80" text-anchor="middle">замок</text>
            <text class="t" x="245" y="112" text-anchor="middle">доводчик</text><text class="t" x="245" y="140" text-anchor="middle">геркон</text>
            <path d="M90 120 V28 H605 V54" fill="none" stroke="currentColor" marker-end="url(#ah)"/><text class="t mu" x="400" y="20" text-anchor="middle">Wiegand ≤ 100 м</text>
            <rect class="box" x="330" y="56" width="150" height="44" rx="8"/><text class="t" x="405" y="83" text-anchor="middle">Кнопка выхода</text>
            <line x1="480" y1="78" x2="518" y2="78" stroke="currentColor" marker-end="url(#ah)"/>
            <rect x="330" y="116" width="150" height="44" rx="8" fill="none" stroke="var(--ok)" stroke-width="2"/><text class="t" x="405" y="143" text-anchor="middle">Аварийная</text>
            <rect class="box" x="520" y="56" width="170" height="100" rx="8"/><text class="t b" x="605" y="84" text-anchor="middle">Контроллер</text><text class="t mu" x="605" y="106" text-anchor="middle">список карт,</text><text class="t mu" x="605" y="126" text-anchor="middle">решает, реле</text>
            <rect class="box" x="520" y="196" width="170" height="56" rx="8"/><text class="t b" x="605" y="220" text-anchor="middle">РИП 12 В + АКБ</text><text class="t mu" x="605" y="240" text-anchor="middle">резерв ≥ 1 ч</text>
            <path d="M605 196 V158 M520 138 H482 M330 138 H310 V50 H296" fill="none" stroke="var(--bad)" stroke-width="2"/>
            <text class="t mu" x="405" y="186" text-anchor="middle">питание замка:</text><text class="t mu" x="405" y="206" text-anchor="middle">РИП → реле → аварийная → замок</text>
            <line x1="690" y1="80" x2="820" y2="80" stroke="currentColor"/><text class="t mu" x="755" y="70" text-anchor="middle">RS-485, Ethernet</text><text class="t mu" x="755" y="100" text-anchor="middle">→ пульт</text>
            <line x1="820" y1="130" x2="692" y2="130" stroke="var(--bad)" marker-end="url(#ah)"/><text class="t mu" x="755" y="152" text-anchor="middle">«Пожар» от СПС</text>
            <text class="t mu" x="90" y="292" text-anchor="middle">СНАРУЖИ</text><text class="t mu" x="420" y="292" text-anchor="middle">ВНУТРИ</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери точку прохода</h4></summary>
          <p class="note" style="margin:0 0 12px">Для каждого места выбери, что туда ставят, и нажми «Проверить». Почему — появится у каждого места.</p>
          <div id="dtT"></div>
          <div class="mm-msg" id="dtMsg" aria-live="polite"></div>
          <div style="margin-top:12px" class="pd-pts"><button type="button" class="preset" id="dtGo">Проверить</button><button type="button" class="preset" id="dtNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Звенья СКУД — как в Т4.0</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Датчик</b></td><td>считыватель (и кнопка выхода, геркон): «Proxy-3A», «С2000-Proxy» («Болид»)</td></tr>
              <tr><td><b>Линия сбора</b></td><td>Wiegand или Touch Memory: до 100 м у «С2000-2» (РЭ, п. 1.2.5)</td></tr>
              <tr><td><b>Прибор</b></td><td>контроллер доступа: «С2000-2» — 2 считывателя, до 32 768 карт (п. 1.2.6)</td></tr>
              <tr><td><b>Исполнительные</b></td><td>замок через реле контроллера: до 7 А, 30 В (п. 1.2.7)</td></tr>
              <tr><td><b>Канал на пульт</b></td><td>RS-485 к «С2000М» или Ethernet к компьютеру</td></tr>
              <tr><td><b>Питание</b></td><td>РИП с АКБ; резерв — по проекту, ориентир 1 ч (ГОСТ Р 51241, п. 5.8.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Карта приложена — что дальше</h4></summary>
            <ol class="mistakes steps">
              <li><span class="n">1</span><div><b>Считыватель</b><span>прочитал карту, отправил номер — 26 бит по Wiegand</span></div></li>
              <li><span class="n">2</span><div><b>Контроллер</b><span>нашёл номер в памяти, время разрешено — «пустить»</span></div></li>
              <li><span class="n">3</span><div><b>Реле</b><span>на несколько секунд: магнитному замку — снять питание, защёлке — подать</span></div></li>
              <li><span class="n">4</span><div><b>Геркон</b><span>«открыта» → «проход» в журнал; без карты — «взлом», долго открыта — «дверь не закрыта» (п. 1.14)</span></div></li>
              <li><span class="n">5</span><div><b>Доводчик</b><span>закрыл дверь — замок снова заперт</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">Связь с пультом пропала — контроллер сам пускает карты из своей памяти (ГОСТ Р 51241, п. 5.3.3); карты только из базы пульта не пройдут, события он передаст потом (РЭ «С2000-2», пп. 1.11, 1.2.13).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Доводчик к магнитному замку</b><span>магнит держит только прижатый якорь (общая практика)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Геркон с резистором</b><span>у «С2000-2» — 8,2 кОм: обрыв или замыкание провода прибор видит как «дверь открыта» и даёт тревогу (п. 1.14; Т1.3)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Магнитный замок без кнопки выхода</b><span>гость без карты заперт; в режиме «две двери на вход» кнопка — единственный выход (п. 1.15.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Без геркона «и так работает»</b><span>нет проходов в журнале и тревоги «взлом»</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="skudzam">
        <details class="acc" data-acc="skudzam">
          <summary><span class="acc-t"><span class="eyebrow">Т4.6 · раздел 2 из 4 · замок</span>
          <h2>Замок: что будет без питания</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Электромагнитный замок без тока открыт (НО), защёлка НЗ без тока заперта.</b> Эвакуационный выход
          изнутри открывается без ключа (ППР, п. 26) — туда магнитный замок с кнопкой выхода и аварийной разблокировкой в цепи
          питания. На катушку — диод «против» питания на клеммах замка (РЭ «С2000-2», п. 2.1.2).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>НО</b></td><td>нормально открытый: без питания открыт (fail-safe — люди не заперты)</td></tr>
            <tr><td><b>НЗ</b></td><td>нормально закрытый: без питания заперт (fail-secure — имущество под замком). Не путай с НЗ-контактом (Т1.8) — там «нормально замкнутый»</td></tr>
            <tr><td><b>ЭДС</b></td><td>здесь — всплеск напряжения катушки замка в момент выключения</td></tr>
            <tr><td><b>ППР</b></td><td>Правила противопожарного режима (постановление № 1479)</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации прибора</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: два замка и диод</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 290" role="img" aria-label="Электромагнитный замок, нормально открытый: ток есть — заперто, тока нет — открыто, ток берёт всё время, реле — выключить на время. Электромеханическая защёлка нормально закрытая: ток есть — открыто, тока нет — заперто, ток только при открывании, реле — включить на время. Внизу: катушка замка, параллельно ей диод катодом к плюсу, прямо на клеммах замка.">
            <rect class="box" x="10" y="10" width="395" height="150" rx="8"/><text class="t b" x="207" y="36" text-anchor="middle">Электромагнитный (НО)</text>
            <text class="t" x="24" y="64">ток есть → магнит держит → заперто</text><text class="t" x="24" y="88">тока нет → <tspan style="fill:var(--ok);font-weight:600">дверь свободна</tspan></text>
            <text class="t mu" x="24" y="114">ток всё время: ST-EL360L — 0,5 А</text><text class="t mu" x="24" y="138">реле: «выключить на время»</text>
            <rect class="box" x="425" y="10" width="395" height="150" rx="8"/><text class="t b" x="622" y="36" text-anchor="middle">Защёлка НЗ</text>
            <text class="t" x="439" y="64">ток есть → язычок свободен → открыто</text><text class="t" x="439" y="88">тока нет → <tspan style="fill:var(--bad);font-weight:600">заперто снаружи</tspan></text>
            <text class="t mu" x="439" y="114">ток при открывании: ST-SL130NC — 0,45 А</text><text class="t mu" x="439" y="138">реле: «включить на время»</text>
            <line x1="120" y1="200" x2="420" y2="200" stroke="currentColor"/><line x1="120" y1="260" x2="420" y2="260" stroke="currentColor"/>
            <text class="t" x="70" y="205" text-anchor="middle">+12 В</text><text class="t" x="70" y="265" text-anchor="middle">−</text>
            <rect x="230" y="212" width="60" height="36" fill="none" stroke="currentColor" stroke-width="2"/><text class="t mu" x="260" y="235" text-anchor="middle">катушка</text>
            <path d="M260 200 V212 M260 248 V260" stroke="currentColor"/>
            <path d="M360 200 V218 M360 242 V260" stroke="currentColor"/><path d="M346 242 L374 242 L360 220 Z" fill="none" stroke="var(--ok)" stroke-width="2"/><line x1="346" y1="219" x2="374" y2="219" stroke="var(--ok)" stroke-width="2"/>
            <text class="t" x="450" y="210">диод катодом к «+», на клеммах замка</text><text class="t mu" x="450" y="236">ток диода ≥ тока замка («С2000-2», п. 2.1.2)</text><text class="t mu" x="450" y="262">без него — сотни вольт искрой в реле</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой замок и как подключить</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери, как правильно. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="zqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="zqO"></div>
          <div class="mm-msg" id="zqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="zqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Какой замок на какую дверь</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Эвакуационный выход без ручки изнутри</b></td><td>магнитный (НО) + кнопка выхода + аварийная разблокировка: изнутри без ключа (ППР, п. 26)</td></tr>
              <tr><td><b>Кабинет, серверная, склад</b></td><td>защёлка НЗ с механическим замком: без питания снаружи заперто, изнутри — ручкой</td></tr>
              <tr><td><b>Особый режим охраны</b></td><td>эвакуационные двери — автоматически по сигналу противопожарной защиты и (или) охранником дистанционно (ППР, п. 26)</td></tr>
              <tr><td><b>Улица</b></td><td>по паспорту: ST-EL360L — от −10 °C, не для мороза</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Какой замок — решает проект; монтажник понимает почему (общая практика). Электромагнитные замки — ГОСТ Р 58822-2020: 12 или 24 В (п. 5.6), без питания держат не больше 1 % силы (п. 5.3.1).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Реле, диод, аварийная кнопка</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Реле — сухой контакт</b><span>«С2000-2»: до 7 А, 30 В, 100 Вт (п. 1.2.7); оно только разрывает провод от РИП к замку (Т1.8)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Диод на клеммах замка</b><span>катодом к «+», ток ≥ тока замка (п. 2.1.2); у «Proxy-3A» — ≥ 1 А (п. 4.4.3). Встроенная защита в паспорте — не нужен</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Аварийная кнопка — в цепь питания замка</b><span>открывает мимо контроллера (Parsec NC-2000-D, п. 3.2.2.3; ГОСТ Р 58822, п. 3.17)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Замок с клемм контроллера</b><span>питание — отдельной парой от РИП (п. 2.1.2; Parsec, п. 3.2.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Диод наоборот</b><span>катодом к «−» — короткое замыкание источника, пока подано питание: РИП в защите, диод сгорел</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Аварийная кнопка мимо контроллера — контроль взлома включён</b><span>ложные «взломы»: выключить контроль взлома и удержания у этой двери (РЭ «С2000-2», п. 2.1.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Защёлка НЗ на эвакуационном выходе без ручки</b><span>без питания люди заперты</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="skudpit">
        <details class="acc" data-acc="skudpit">
          <summary><span class="acc-t"><span class="eyebrow">Т4.6 · раздел 3 из 4 · питание замка</span>
          <h2>Питание замка: вольты и резерв</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Тот же расчёт, что у камеры на заборе: Uзамка = Uист − I × 0,0175 × 2L ÷ S ≥ Umin.</b> Ток — паспорт
          замка, минимум — паспорт или −15 % по ГОСТ Р 51241 (10,2 В для 12 В). Замок — отдельной парой от РИП, резерв — по проекту
          (ориентир 1 ч, п. 5.8.4). Подключают всё без питания.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ΔU</b></td><td>потеря напряжения в проводах: I × R (Т1.1)</td></tr>
            <tr><td><b>ИЭПВР</b></td><td>источник электропитания вторичный с резервом — так РИП называет ГОСТ Р 51241</td></tr>
            <tr><td><b>Umin</b></td><td>меньше всего, на чём замок работает: паспорт или −15 % (ГОСТ Р 51241, п. 5.8.3)</td></tr>
            <tr><td><b>А·ч</b></td><td>ёмкость АКБ: ампер × час (Т2.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: РИП — провод — замок</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="РИП-12 от сети даёт не меньше 13,0 вольта. Две жилы по 30 метров сечением 0,75 мм²: сопротивление 1,4 ома, потеря 0,7 вольта при токе замка 0,5 ампера. На замке 12,3 вольта, нужно не меньше 10,2 — хватает. По жилам кабеля считывателя 0,2 мм²: 5,25 ома, потеря 2,6 вольта, на замке 10,4 — впритык, и так делать нельзя.">
            <rect class="box" x="10" y="30" width="170" height="70" rx="8"/><text class="t b" x="95" y="58" text-anchor="middle">РИП-12</text><text class="t mu" x="95" y="80" text-anchor="middle">от сети ≥ 13,0 В</text>
            <line x1="180" y1="50" x2="620" y2="50" stroke="currentColor" stroke-width="2"/><line x1="180" y1="80" x2="620" y2="80" stroke="currentColor" stroke-width="2"/>
            <text class="t" x="400" y="40" text-anchor="middle">2 × 30 м, 0,75 мм²: R = 0,0175 × 60 ÷ 0,75 = 1,4 Ом</text>
            <text class="t" x="400" y="104" text-anchor="middle">ΔU = 0,5 × 1,4 = 0,7 В</text>
            <rect class="box" x="620" y="30" width="200" height="70" rx="8"/><text class="t b" x="720" y="58" text-anchor="middle">Замок 0,5 А</text><text class="t mu" x="720" y="80" text-anchor="middle">нужно ≥ 10,2 В</text>
            <text class="t b" x="415" y="146" text-anchor="middle">на замке 13,0 − 0,7 = <tspan style="fill:var(--ok)">12,3 В ✓</tspan></text>
            <text class="t mu" x="415" y="180" text-anchor="middle">по жилам считывателя 0,2 мм²: 5,25 Ом, ΔU 2,6 В → 10,4 В — впритык, и запрещено паспортами</text>
            <text class="t mu" x="415" y="210" text-anchor="middle">как камера на заборе (Т1.1, Т2.3) — только ток замка не меняется днём и ночью</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: хватит ли замку вольт</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери замок, источник, сечение и двигай длину — как камеру на заборе в Т1.1.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label for="zvLk">Замок (паспорт Smartec)</label><select class="zk-sel" id="zvLk">
                <option value="0" selected>ST-EL360L магнитный — 0,5 А</option><option value="1">ST-EL140L магнитный — 0,4 А</option>
                <option value="2">ST-SL130NC защёлка НЗ — 0,45 А</option><option value="3">ST-SL361NC защёлка НЗ — 0,3 А</option></select></div>
              <div style="margin-top:10px"><label for="zvSr">Источник — худший случай</label><select class="zk-sel" id="zvSr">
                <option value="0" selected>РИП-12 от сети — 13,0 В</option><option value="1">БП 12 В без АКБ — 12,0 В</option>
                <option value="2">РИП-12 на АКБ, конец разряда — 9,5 В</option></select></div>
              <div style="margin-top:10px"><label for="zvS">Сечение жилы</label><select class="zk-sel" id="zvS">
                <option value="0.2">0,2 мм² (жилы кабеля считывателя)</option><option value="0.5">0,5 мм²</option><option value="0.75" selected>0,75 мм²</option>
                <option value="1">1,0 мм²</option><option value="1.5">1,5 мм²</option></select></div>
              <div style="margin-top:10px"><label class="lbl" for="zvL">До замка L: <b id="zvLv"></b></label><input id="zvL" type="range" min="1" max="100" step="1" value="30"></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="zvD"></b><span>потеря</span></div>
                <div><b class="txt" id="zvU"></b><span>на замке</span></div>
                <div><b><span class="pill" id="zvSt"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="zvMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Откуда числа</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Ток замка</b></td><td>паспорт: ST-EL360L 0,5 А, ST-EL140L 0,4 А, ST-SL130NC 0,45 А, ST-SL361NC 0,3 А (Smartec)</td></tr>
              <tr><td><b>Umin</b></td><td>диапазон из паспорта; нет — −15 % от номинала: 12 × 0,85 = 10,2 В (ГОСТ Р 51241, п. 5.8.3 — для питания от РИП; ориентир)</td></tr>
              <tr><td><b>Сверху</b></td><td>+15 %: 13,8 В; РИП-12 от сети бывает до 14,2 — смотри паспорт замка (как в Т2.3)</td></tr>
              <tr><td><b>Источник</b></td><td>РИП-12 исп. 50: от сети ≥ 13,0 В; на АКБ в конце разряда до 9,5 В (Т2.1, Т4.4)</td></tr>
              <tr><td><b>Провод</b></td><td>R = 0,0175 × 2L ÷ S, ΔU = I × R (Т1.1); запас &lt; 0,3 В — сечение больше (Т2.3)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="skdU">Сколько дойдёт до замка</button>
              <button type="button" class="preset" data-zk="Sneed">Какое сечение нужно</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Резерв: АКБ на 1 час</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Норма</b></td><td>≥ 1 ч для приборов от сети со встроенным резервом (ГОСТ Р 51241, изм. № 1, п. 5.8.4); для СКУД на РИП 1 ч — ориентир, точное время — проект (общая практика)</td></tr>
              <tr><td><b>Формула</b></td><td>C = (Iзамков + Iконтроллера + Iсчитывателей + Iрип) × часы × 1,25 (запас на старение, Т2.1)</td></tr>
              <tr><td><b>Пример</b></td><td>0,5 + 0,12 («С2000-2») + 2 × 0,12 («Proxy-3A») + 0,085 (РИП) = 0,945 А → × 1 × 1,25 ≈ 1,2 А·ч → 7 А·ч хватит</td></tr>
              <tr><td><b>Сам РИП</b></td><td>ток нагрузки × 1,25 ≤ номинал (Т2.1): пять замков 2,5 × 1,25 ≈ 3,1 А &gt; 3 А РИП-12 исп. 50 — нужен мощнее</td></tr>
              <tr><td><b>Магнит или защёлка</b></td><td>магнитный берёт ток всё время, защёлка НЗ — секунды при открывании (в прикидке часто не ставят — общая практика); в «свободном проходе» при пожаре защёлка под током постоянно (РЭ «С2000-2», п. 1.4.3)</td></tr>
              <tr><td><b>Без резерва можно</b></td><td>УПУ 100 ВА и больше — турникеты, ворота (п. 5.8.8)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="skdA">Какой АКБ на резерв СКУД</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Отдельная пара от РИП</b><span>«Болид»: замок отдельным проводом (Proxy-3A, п. 4.4.3; «С2000-2», п. 2.1.2)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Считыватель ≥ 1 м от магнитного замка</b><span>и ≥ 0,5 м от другого считывателя (Proxy-3A, п. 4.4.3)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Замок по жилам кабеля считывателя</b><span>тонко и запрещено (Parsec NC-2000-D, п. 3.2.1): ток замка сбивает сигнал</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Расчёт от «12 В»</b><span>к концу разряда РИП даёт до 9,5 В — замок держит слабее</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>БП без АКБ</b><span>пропала сеть — магнитные замки открыты всю ночь</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасность: всё — без питания</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Снять питание</b><span>считыватель — перед монтажом («Proxy-3A», п. 4.1); контроллер — перед подключением проводов («С2000-2», п. 3.1.3)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Группа (Т1.5)</b><span>монтаж считывателя — не ниже II; обслуживание считывателя и контроллера — не ниже III («Proxy-3A», пп. 4.1, 8.1; «С2000-2», п. 3.1.1)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>230 В к РИП — электрик</b><span>с группой не ниже III и допуском; АКБ и сеть — в порядке из РЭ (Т4.4)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Замок на верху коробки — стремянка</b><span>риск падения с 1,8 м и более — работа на высоте: обучение и допуск (782н, п. 3; Т2.7)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="skudsvyaz">
        <details class="acc" data-acc="skudsvyaz">
          <summary><span class="acc-t"><span class="eyebrow">Т4.6 · раздел 4 из 4 · связи и пожар</span>
          <h2>Wiegand, RS-485 и пожар</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Wiegand — 26 бит: чётность, 8 бит кода объекта, 16 бит номера, нечётность.</b> Длина линии — по
          паспорту (у «С2000-2» до 100 м), контроля линии нет. К пульту — RS-485 или Ethernet. При пожаре замки эвакуационных
          дверей открываются автоматически за ≤ 10 с (СП 3.13130.2026, п. 7.2.9).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>D0, D1, GND</b></td><td>провода Wiegand: импульс на D0 — «0», на D1 — «1»; GND — общий</td></tr>
            <tr><td><b>P</b></td><td>бит чётности — проверка, что посылку не исказила помеха</td></tr>
            <tr><td><b>Код объекта</b></td><td>facility code: 8 бит, 0–255 — «свои» карты</td></tr>
            <tr><td><b>RS-485</b></td><td>линия «цепочкой» к пульту «С2000М», 620 Ом на крайних (Т4.4, Т5.1)</td></tr>
            <tr><td><b>СПС, ППКП</b></td><td>пожарная сигнализация и её прибор (Т4.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: 26 бит и цепочка связи</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="26 бит Wiegand: первый — бит чётности, затем 8 бит кода объекта, затем 16 бит номера карты, последний — бит нечётности. Карта 123,45678 — это 7B B26E. Считыватель по Wiegand до 100 метров соединён с контроллером, контроллер по RS-485 с пультом С2000М. Прибор пожарной сигнализации по «Пожару» через шлейф «Открыть доступ» разблокирует дверь не позже чем за 10 секунд.">
            <rect x="10" y="20" width="40" height="44" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="30" y="48" text-anchor="middle">P</text>
            <rect class="box" x="50" y="20" width="240" height="44"/><text class="t b" x="170" y="40" text-anchor="middle">код объекта · 8 бит</text><text class="t mu" x="170" y="58" text-anchor="middle">123 → 7B</text>
            <rect class="box" x="290" y="20" width="480" height="44"/><text class="t b" x="530" y="40" text-anchor="middle">номер карты · 16 бит</text><text class="t mu" x="530" y="58" text-anchor="middle">45678 → B26E</text>
            <rect x="770" y="20" width="40" height="44" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="790" y="48" text-anchor="middle">P</text>
            <text class="t mu" x="415" y="88" text-anchor="middle">первый P — чётность по битам 1–13, последний — нечётность по битам 14–26</text>
            <rect class="box" x="10" y="116" width="170" height="50" rx="8"/><text class="t b" x="95" y="146" text-anchor="middle">Считыватель</text>
            <rect class="box" x="330" y="116" width="170" height="50" rx="8"/><text class="t b" x="415" y="146" text-anchor="middle">«С2000-2»</text>
            <rect class="box" x="650" y="116" width="170" height="50" rx="8"/><text class="t b" x="735" y="146" text-anchor="middle">«С2000М»</text>
            <line x1="180" y1="141" x2="328" y2="141" stroke="currentColor" marker-end="url(#ah)"/><text class="t mu" x="255" y="132" text-anchor="middle">Wiegand ≤ 100 м</text>
            <line x1="500" y1="141" x2="648" y2="141" stroke="currentColor"/><text class="t mu" x="575" y="132" text-anchor="middle">RS-485</text>
            <rect x="10" y="196" width="170" height="50" rx="8" fill="none" stroke="var(--bad)" stroke-width="2"/><text class="t b" x="95" y="226" text-anchor="middle">ППКП «Пожар»</text>
            <path d="M180 221 H415 V168" fill="none" stroke="var(--bad)" marker-end="url(#ah)"/><text class="t mu" x="300" y="212" text-anchor="middle">шлейф «Открыть доступ»</text>
            <text class="t b" x="620" y="226" text-anchor="middle">дверь свободна за ≤ 10 с (СП 3, п. 7.2.9)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: 26 бит Wiegand</h4></summary>
          <p class="note" style="margin:0 0 12px">Двигай код объекта и номер карты — увидишь все 26 бит и биты чётности. «Помеха» переворачивает случайный бит.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label class="lbl" for="wbF">Код объекта: <b id="wbFv"></b></label><input id="wbF" type="range" min="0" max="255" step="1" value="123"></div>
              <div style="margin-top:10px"><label class="lbl" for="wbN">Номер карты: <b id="wbNv"></b></label><input id="wbN" type="range" min="0" max="65535" step="1" value="45678"></div>
              <div style="margin-top:10px" class="pd-pts"><button type="button" class="preset" id="wbE">⚡ Помеха</button><button type="button" class="preset" id="wbR">↺ Без помехи</button></div>
            </div>
            <div>
              <div class="mm-msg" id="wbB" style="font-family:var(--f-mono)" aria-live="polite"></div>
              <div class="mm-msg" id="wbMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: связь и пожар</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери, как правильно.</p>
          <div class="mm-msg warn" id="ksQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="ksO"></div>
          <div class="mm-msg" id="ksMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="ksNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Длина линии считывателя — по паспорту</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>«С2000-2»</b></td><td>≤ 100 м (п. 1.2.5); питать с клемм контроллера — если считыватель ≤ 100 мА и линия ≤ 50 м (п. 1.13)</td></tr>
              <tr><td><b>Sigur</b></td><td>гарантированно 100 м, до 150 м; 50–100 м — 0,75–1,0 мм² хотя бы на питании (п. 6.3.2, прил. 4)</td></tr>
              <tr><td><b>Parsec</b></td><td>50 м при 0,22 мм²; 100 м проверено на 4 × 2 × 0,5 (PNR-P26, п. 1.3)</td></tr>
              <tr><td><b>Правило</b></td><td>паспорт контроллера и считывателя — берёшь меньшее</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Почему предел: сопротивление (питание просядет, Т2.3) и ёмкость проводов. Контроля линии у Wiegand нет — обрыв прибор не покажет (общая практика). Не рядом с силовыми 230 В (Т2.4).
              <button type="button" class="preset" data-zk="skdW">Разложить номер карты</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Пожар: что обязана СКУД</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сигнал от СПС</b><span>пожарная сигнализация выдаёт сигналы в СКУД (СП 484, п. 7.1.3)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>≤ 10 с</b><span>замки эвакуационных дверей СКУД, калитки, турникеты на путях эвакуации — открыть автоматически (СП 3.13130.2026, п. 7.2.9)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>«С2000-2»</b><span>шлейф «Открыть доступ» от выхода прибора или сценарий «С2000М»; пока шлейф в тревоге, режим не снять (п. 1.16.14)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Турникеты</b><span>вручную открыть и зафиксировать открытыми: на пути эвакуации без другого пути (ППР, п. 27 «а»), в вестибюле — всегда, больше 50 человек — ещё распашные калитки (СП 1.13130.2020, п. 4.2.28)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Только программой на компьютере</b><span>компьютер выключен — двери заперты</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">Что ещё делает пожарка с дверями, лифтами, вентиляцией — Т4.10.</p>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="domsost">
        <details class="acc" data-acc="domsost">
          <summary><span class="acc-t"><span class="eyebrow">Т4.7 · раздел 1 из 3 · домофон</span>
          <h2>Домофон: из чего состоит</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Вызывная панель у двери, блоки коммутации на этажах, трубка в квартире, блок питания и замок.</b> Набрали номер — панель шлёт его в стояк, откликается блок своей квартиры, в трубке звонок; «открыть» — панель снимает питание с магнитного замка на несколько секунд. Что домофон обязан уметь — СП 134, пп. 5.20.1–5.20.3.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>БВД, БУД</b></td><td>блок вызова (вызывная панель) и блок управления домофона VIZIT</td></tr>
            <tr><td><b>БК</b></td><td>блок коммутации на этаже: БК-4MV — на 4 квартиры</td></tr>
            <tr><td><b>УКП</b></td><td>устройство квартирное переговорное — трубка в квартире</td></tr>
            <tr><td><b>БП (БПД)</b></td><td>блок питания домофона от 230 В</td></tr>
            <tr><td><b>СП 134</b></td><td>СП 134.13330.2022 «Системы электросвязи зданий» с изменением № 1</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: домофон подъезда</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Слева вызывная панель на двери подъезда. От неё шина по стояку к блокам коммутации на этажах, от каждого блока по паре проводов в четыре квартиры к трубкам. Снизу блок питания от 230 вольт не дальше 30 метров от панели, через панель питает электромагнитный замок двери; рядом кнопка выхода изнутри.">
            <rect class="box" x="20" y="30" width="170" height="70" rx="8"/><text class="t b" x="105" y="52" text-anchor="middle">Вызывная панель</text><text class="t mu" x="105" y="74" text-anchor="middle">кнопки, ключи</text>
            <line x1="190" y1="65" x2="330" y2="65" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="260" y="55" text-anchor="middle">шина стояка</text>
            <rect class="box" x="330" y="30" width="170" height="70" rx="8"/><text class="t b" x="415" y="52" text-anchor="middle">БК-4MV, этаж 4</text><text class="t mu" x="415" y="74" text-anchor="middle">кв. 69–72</text>
            <line x1="500" y1="50" x2="620" y2="40" stroke="currentColor" marker-end="url(#ah)"/>
            <line x1="500" y1="80" x2="620" y2="90" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="620" y="20" width="190" height="40" rx="8"/><text class="t b" x="715" y="46" text-anchor="middle">трубка кв. 69</text>
            <rect class="box" x="620" y="70" width="190" height="40" rx="8"/><text class="t b" x="715" y="96" text-anchor="middle">трубка кв. 70</text>
            <text class="t mu" x="560" y="130" text-anchor="middle">по 2 провода, полярность</text>
            <rect class="box" x="20" y="170" width="170" height="70" rx="8"/><text class="t b" x="105" y="192" text-anchor="middle">Блок питания</text><text class="t mu" x="105" y="214" text-anchor="middle">от 230 В</text>
            <line x1="105" y1="170" x2="105" y2="102" stroke="var(--bad)" marker-end="url(#ah)"/>
            <text class="t mu" x="250" y="160" text-anchor="middle">≤ 30 м до панели</text>
            <rect class="box" x="330" y="170" width="170" height="70" rx="8"/><text class="t b" x="415" y="192" text-anchor="middle">Замок на двери</text><text class="t mu" x="415" y="214" text-anchor="middle">магнитный, Т4.6</text>
            <line x1="190" y1="205" x2="330" y2="205" stroke="var(--bad)" marker-end="url(#ah)"/>
            <text class="t mu" x="260" y="230" text-anchor="middle">12 В через панель</text>
            <rect class="box" x="620" y="180" width="190" height="50" rx="8"/><text class="t b" x="715" y="211" text-anchor="middle">Кнопка выхода</text>
            <text class="t mu" x="715" y="255" text-anchor="middle">изнутри, Т4.6</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери домофон подъезда</h4></summary>
          <p class="note" style="margin:0 0 12px">Для каждого места выбери, что туда ставят, и нажми «Проверить». Почему — появится у каждого места.</p>
          <div id="dkT"></div>
          <div class="mm-msg" id="dkMsg" aria-live="polite"></div>
          <div style="margin-top:12px" class="pd-pts"><button type="button" class="preset" id="dkGo">Проверить</button><button type="button" class="preset" id="dkNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Звенья домофона — как в Т4.0</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Датчик</b></td><td>вызывная панель: кнопки, считыватель ключей, микрофон</td></tr>
              <tr><td><b>Прибор</b></td><td>та же панель: ищет квартиру, сверяет ключ, считает время</td></tr>
              <tr><td><b>Линия</b></td><td>шина стояка → блок коммутации → 2 провода до квартиры</td></tr>
              <tr><td><b>Исполнительное</b></td><td>замок двери подъезда</td></tr>
              <tr><td><b>Питание</b></td><td>блок питания от 230 В, ≤ 30 м от панели (паспорт БВД-М200)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Номер набран — что дальше</h4></summary>
            <ol class="mistakes steps">
              <li><span class="n">1</span><div><b>Панель</b><span>шлёт номер в стояк — слышат все блоки коммутации</span></div></li>
              <li><span class="n">2</span><div><b>Свой БК</b><span>откликается тот, у кого перемычками выставлен этот номер (паспорт БК-4MV)</span></div></li>
              <li><span class="n">3</span><div><b>Трубка</b><span>БК подключает 2 провода квартиры — звонок, разговор</span></div></li>
              <li><span class="n">4</span><div><b>«Открыть»</b><span>панель снимает питание с магнитного замка на несколько секунд (CCD-2094 — 1–8 с)</span></div></li>
              <li><span class="n">5</span><div><b>Отбой</b><span>линия свободна: одновременно говорит одна квартира (общая практика)</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>Замок и питание — правила</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Обмотка замка ≥ 20 Ом, с искрогашением и перемагничиванием</b><span>так требует паспорт панели БВД-М200; причину он не называет (реле панели — до 1,5 А), но запрещает — не ставим</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Замок VIZIT-ML400M</b><span>9–15 В, 400 ± 60 кг при 12 В, ≤ 7,2 Вт → 7,2 ÷ 12 = 0,6 А (паспорт)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Панель и замок — на второй двери, в тамбуре</b><span>меньше мороза и инея; дождь и снег на панель — нельзя (БВД-М200)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Монтаж — без питания, 230 В — электрик</b><span>паспорт БК-4MV; у блока управления внутри 220 В, вставку меняют после отключения от сети (БУД-302М); блок вызова VIZIT зануляют (БВД-М200); блок питания «Цифрал» — в розетку с заземляющим контактом, не на металлическую дверь (CCD-2094); стремянка — Т2.7</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Блок питания в подвале «где розетка», 50 м</b><span>по паспорту — не дальше 30 м от панели, иначе замок держит слабо</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="domvid">
        <details class="acc" data-acc="domvid">
          <summary><span class="acc-t"><span class="eyebrow">Т4.7 · раздел 2 из 3 · виды и провода</span>
          <h2>Домофон: координатный, цифровой, IP</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Координатный — номер квартиры это место трубки в «сетке» проводов, цифровой — номер записан перемычками, IP — панель в сети.</b> От блока до трубки почти всегда 2 провода, а докуда тянуть — только по таблице паспорта: у VIZIT 75 / 200 / 300 м для жилы 0,07 / 0,2 / 0,5 мм².</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>КМГ-100</b></td><td>коммутатор координатно-матричный «Цифрал»: 2 провода от панели → сетка на 100 квартир</td></tr>
            <tr><td><b>БК-4MV</b></td><td>блок коммутации VIZIT на 4 квартиры, номера — перемычками</td></tr>
            <tr><td><b>Линейная адресация</b></td><td>все трубки на одной паре, номер 1–255 перемычками в трубке (ДАКСИС, Laskomex, Keyman)</td></tr>
            <tr><td><b>PoE, SIP</b></td><td>питание по витой паре (Т3.2); протокол IP-телефонии (Т4.9)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: три вида домофонов</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 280" role="img" aria-label="Сверху координатный: панель, 2 провода до коммутатора КМГ-100, от него сетка — 10 проводов десятков и 10 проводов единиц, квартира 37 — на пересечении провода D3 и провода E7. В середине цифровой: панель, шина по стояку, блоки коммутации на этажах, от блока 2 провода до трубки, номер — перемычками. Внизу IP: панель по витой паре с PoE в коммутатор и сеть, монитор или телефон по SIP.">
            <text class="t b" x="20" y="24" text-anchor="start">КООРДИНАТНЫЙ</text>
            <rect class="box" x="20" y="34" width="120" height="50" rx="8"/><text class="t b" x="80" y="65" text-anchor="middle">Панель</text>
            <line x1="140" y1="59" x2="230" y2="59" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="185" y="50" text-anchor="middle">2 провода</text>
            <rect class="box" x="230" y="34" width="150" height="50" rx="8"/><text class="t b" x="305" y="65" text-anchor="middle">КМГ-100</text>
            <line x1="380" y1="50" x2="470" y2="50" stroke="currentColor" marker-end="url(#ah)"/>
            <line x1="380" y1="70" x2="470" y2="70" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="560" y="46" text-anchor="middle">десятки D0…D9 (10)</text>
            <text class="t mu" x="560" y="76" text-anchor="middle">единицы E0…E9 (10)</text>
            <text class="t b" x="735" y="62" text-anchor="middle">кв. 37 = D3 + E7</text>
            <text class="t b" x="20" y="120" text-anchor="start">ЦИФРОВОЙ (VIZIT)</text>
            <rect class="box" x="20" y="130" width="120" height="50" rx="8"/><text class="t b" x="80" y="161" text-anchor="middle">Панель</text>
            <line x1="140" y1="155" x2="230" y2="155" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="185" y="146" text-anchor="middle">шина</text>
            <rect class="box" x="230" y="130" width="150" height="50" rx="8"/><text class="t b" x="305" y="161" text-anchor="middle">БК на этаже</text>
            <line x1="380" y1="155" x2="470" y2="155" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="425" y="146" text-anchor="middle">2 пр.</text>
            <rect class="box" x="470" y="130" width="140" height="50" rx="8"/><text class="t b" x="540" y="161" text-anchor="middle">трубка</text>
            <text class="t mu" x="720" y="160" text-anchor="middle">номер — перемычками</text>
            <text class="t b" x="20" y="216" text-anchor="start">IP-ДОМОФОН</text>
            <rect class="box" x="20" y="226" width="120" height="46" rx="8"/><text class="t b" x="80" y="255" text-anchor="middle">Панель</text>
            <line x1="140" y1="249" x2="230" y2="249" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="185" y="240" text-anchor="middle">PoE</text>
            <rect class="box" x="230" y="226" width="150" height="46" rx="8"/><text class="t b" x="305" y="255" text-anchor="middle">Коммутатор</text>
            <line x1="380" y1="249" x2="470" y2="249" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="470" y="226" width="140" height="46" rx="8"/><text class="t b" x="540" y="255" text-anchor="middle">монитор, SIP</text>
            <text class="t mu" x="720" y="254" text-anchor="middle">адрес, VLAN — Т3</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой домофон и сколько проводов</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация в подъезде — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="dmQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="dmO"></div>
          <div class="mm-msg" id="dmMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="dmNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Три вида — коротко</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Координатный</b></td><td>панель → 2 провода → КМГ-100 (100 кв.) → сетка: десятки ⌈N ÷ 10⌉ + единицы до 10; на каждые 100 квартир — свой КМГ-100 и своя сетка; трубка без адреса</td></tr>
              <tr><td><b>Цифровой VIZIT</b></td><td>шина LINE, GND, Ek, SEL по стояку → БК-4MV на 4 кв. → 2 провода с полярностью; БВД-М200 — до 200 абонентов, БК-4 — до 50 шт.</td></tr>
              <tr><td><b>Линейная адресация</b></td><td>все трубки на одной паре, номер 1–255 перемычками в трубке; координатная трубка сюда не подойдёт</td></tr>
              <tr><td><b>IP</b></td><td>PoE 802.3af или 12 В (BAS-IP AV-03BD — 6,5 Вт), SIP; замок — от своего РИП через реле панели</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="domK">Сколько проводов и блоков на подъезд</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Докуда тянуть (паспорт БВД-М200, табл. 2)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Панель → БК → трубка</b></td><td>75 м (0,07 мм²) · 200 м (0,2) · 300 м (0,5)</td></tr>
              <tr><td><b>Блок питания → панель</b></td><td>20 м (0,2 мм²) · 30 м (0,5); по 0,07 — нельзя</td></tr>
              <tr><td><b>Блок питания → панель → замок</b></td><td>20 м (0,2 мм²) · 30 м (0,5)</td></tr>
              <tr><td><b>Почему</b></td><td>R = 0,0175 × 2L ÷ S (Т1.1): тонкая жила съедает больше</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="domL">Хватит ли длины линии домофона</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Координатную трубку — в цифровую систему</b><span>у неё нет адреса — молчит; сначала узнать вид системы</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пара к трубке VIZIT без полярности</b><span>«+» трубки — к LN, «−» — к FA…FD (паспорт БК-4MV)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>0,07 мм² на 150 м</b><span>по паспорту на такой жиле — только 75 м</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Замок IP-панели от PoE</b><span>порт — для панели; замок 0,6 А — от своего РИП (Т4.6)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="dispsv">
        <details class="acc" data-acc="dispsv">
          <summary><span class="acc-t"><span class="eyebrow">Т4.7 · раздел 3 из 3 · лифт и экстренная связь</span>
          <h2>Диспетчерская и экстренная связь</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Человек в беде нажимает одну кнопку — и его слышат.</b> Лифт: жёлтая кнопка на 850–1 200 мм, резерв связи ≥ 60 мин (ГОСТ 34441-2024). Пожар: абонентские устройства в пожаробезопасных зонах и в 3 м от выходов из залов на 50+ мест, пульт — на пожарном посту (СП 3.13130.2026, раздел 8).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>АУ</b></td><td>абонентское устройство экстренной связи: кнопка (или трубка), динамик, микрофон (СП 3, п. 3.1)</td></tr>
            <tr><td><b>Диспетчерский пульт</b></td><td>принимает вызовы со всех АУ; стоит на пожарном посту (п. 8.4.1)</td></tr>
            <tr><td><b>ГОСТ 34441</b></td><td>ГОСТ 34441-2024 «Лифты. Диспетчерский контроль» (с 1 января 2025 г.)</td></tr>
            <tr><td><b>ТР ТС 011</b></td><td>технический регламент «Безопасность лифтов»</td></tr>
            <tr><td><b>МГН</b></td><td>маломобильные группы населения: колясочники, пожилые, с детскими колясками</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: две «тревожные кнопки»</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева кабина лифта: жёлтая кнопка вызова на 850–1200 миллиметрах, связь идёт в диспетчерскую лифтов, резерв не меньше 60 минут. Справа пожаробезопасная зона и выход из зала на 50 мест: абонентское устройство, кнопка для колясочника на 0,85–1,1 метра, линия к диспетчерскому пульту на пожарном посту; пульт видит неисправность линии и принимает вызов не больше чем в два действия.">
            <rect class="box" x="20" y="20" width="220" height="70" rx="8"/><text class="t b" x="130" y="42" text-anchor="middle">Кабина лифта</text><text class="t mu" x="130" y="64" text-anchor="middle">жёлтая кнопка 850–1200 мм</text>
            <line x1="130" y1="90" x2="130" y2="160" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="20" y="160" width="220" height="70" rx="8"/><text class="t b" x="130" y="182" text-anchor="middle">Диспетчерская лифтов</text><text class="t mu" x="130" y="204" text-anchor="middle">резерв ≥ 60 мин</text>
            <text class="t mu" x="150" y="130" text-anchor="start">ГОСТ 34441, пп. 4.1.3, 4.2.3</text>
            <rect class="box" x="440" y="20" width="370" height="70" rx="8"/><text class="t b" x="625" y="42" text-anchor="middle">Пожаробезопасная зона, выход из зала</text><text class="t mu" x="625" y="64" text-anchor="middle">АУ; кнопка 0,85–1,1 м (п. 8.3.5)</text>
            <line x1="625" y1="90" x2="625" y2="160" stroke="var(--bad)" marker-end="url(#ah)"/>
            <rect class="box" x="440" y="160" width="370" height="70" rx="8"/><text class="t b" x="625" y="182" text-anchor="middle">Пульт на пожарном посту</text><text class="t mu" x="625" y="204" text-anchor="middle">приём ≤ 2 действий, видна неисправность</text>
            <text class="t mu" x="615" y="130" text-anchor="end">линия под контролем (п. 8.4.5)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: нужна ли здесь экстренная связь</h4></summary>
          <p class="note" style="margin:0 0 12px">Место в здании или ситуация — выбери, как по норме. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="deQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="deO"></div>
          <div class="mm-msg" id="deMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="deNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Лифт — ГОСТ 34441-2024</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Основание</b></td><td>ТР ТС 011/2011, прил. 1, п. 1.14: кабина — с двусторонней переговорной связью</td></tr>
              <tr><td><b>Связь</b></td><td>всё время, пока лифт доступен (п. 4.1.1); проверка — не реже раза в день (п. 4.1.2)</td></tr>
              <tr><td><b>Резерв</b></td><td>питание независимо от лифта, связь без сети ≥ 60 минут (п. 4.1.3)</td></tr>
              <tr><td><b>Кнопка</b></td><td>на 850–1 200 мм, жёлтая (пп. 4.2.3, 4.2.7); после нажатия ничего делать не надо (п. 4.2.1)</td></tr>
              <tr><td><b>Кто</b></td><td>оборудование в шахте и машинном — лифтовая организация (п. 4.1.8); слаботочник — до шкафа диспетчеризации</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Экстренная связь — СП 3, раздел 8</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Где АУ</b></td><td>все помещения пожаробезопасных зон (п. 8.3.3); ≤ 3 м от выходов из залов на 50+ мест (п. 8.3.4); насосные пожаротушения (п. 8.3.10)</td></tr>
              <tr><td><b>Оповещают персонал</b></td><td>АУ на путях эвакуации, ≥ 1 на этаж, до АУ ≤ 60 м (п. 8.3.7)</td></tr>
              <tr><td><b>Высота</b></td><td>в зоне для колясочника кнопка 0,85–1,1 м (п. 8.3.5); вне зон — около 1,4 м (п. 8.3.6)</td></tr>
              <tr><td><b>Пульт</b></td><td>на пожарном посту (п. 8.4.1); каждое АУ отдельно; видно, откуда вызов и пропущенные; приём ≤ 2 действий (пп. 8.4.2–8.4.7)</td></tr>
              <tr><td><b>Неисправность</b></td><td>одна ошибка пульта — не больше 256 АУ без связи (п. 8.2.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Связь для МГН</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>СП 59, п. 6.5.8</b></td><td>доступные уборные, душевые, лифт, примерочные, пожаробезопасные зоны — двусторонняя связь; над дверью — звук и свет</td></tr>
              <tr><td><b>Высоты</b></td><td>кнопки 0,85–1,1 м (СП 59, п. 6.4.2); вызывная панель у входа — сбоку 0,3–1,4 м, спереди 0,4–1,2 м (п. 8.1.7)</td></tr>
              <tr><td><b>Подъёмная платформа</b></td><td>связь с диспетчером с площадок и платформы, без сети ≥ 60 мин (СП 134, п. 5.19.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>АУ для колясочника на 1,5 м</b><span>не дотянуться: 0,85–1,1 м (СП 3, п. 8.3.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пульт — у охраны на входе</b><span>по норме — на пожарном посту (п. 8.4.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Кнопка с фиксацией, «наберите 1»</b><span>наборные кнопки не рекомендуются (прил. Д, п. Д.3); кнопка вызова — одна, без фиксации (п. Д.4)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Кабель экстренной связи — огнестойкий</b><span>это пожарная автоматика (п. 3.1); линии СПЗ работают при пожаре (123-ФЗ, ст. 82, ч. 2): тип — по СП 6.13130.2025 и проекту, как у СОУЭ (Т4.5)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="edvrem">
        <details class="acc" data-acc="edvrem">
          <summary><span class="acc-t"><span class="eyebrow">Т4.9 · раздел 1 из 3 · единое время</span>
          <h2>Единое время: первичные и вторичные часы, NTP</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Одна часовая станция раздаёт время всем:</b> приборам — по сети (NTP, UDP 123), стрелочным часам — импульсами по паре проводов. Тогда журналы пожарной сигнализации, СКУД и видео сходятся, а ONVIF не ругается на часы (Т4.1).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>NTP</b></td><td>протокол точного времени по сети, UDP, порт 123 (RFC 5905)</td></tr>
            <tr><td><b>Страта</b></td><td>ступень от источника: 1 — сервер с GPS, 2–15 — дальше, 16 — не синхронизирован</td></tr>
            <tr><td><b>Первичные часы</b></td><td>часовая станция: время от GPS, ГЛОНАСС или NTP; раздаёт его</td></tr>
            <tr><td><b>Вторичные часы</b></td><td>часы на стенах: шаг только по импульсу станции</td></tr>
            <tr><td><b>ГОСТ 27576-87</b></td><td>сигналы хронометрических систем — на него ссылается руководство ПИК-М (статус не проверен)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: часовая станция раздаёт время</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Сверху GPS-приёмник или сигналы точного времени по радиотрансляционной сети. Под ними первичные часы — часовая станция ПИК-М-2105. Влево по локальной сети NTP, порт 123: регистратор, камеры, пульт пожарной сигнализации, СКУД, компьютеры. Вправо две линии стрелочных часов: разнополярные импульсы 12 вольт у ПИК-М-2105 или 24 вольта у ПИК-М-2100 по 2 секунды раз в минуту, все часы линии параллельно, до 0,6 или 0,5 ампера на линию.">
            <rect class="box" x="250" y="10" width="330" height="46" rx="8"/><text class="t b" x="415" y="39" text-anchor="middle">GPS или радиотрансляционная сеть</text>
            <line x1="415" y1="56" x2="415" y2="90" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="250" y="90" width="330" height="60" rx="8"/><text class="t b" x="415" y="112" text-anchor="middle">Часовая станция (ПИК-М-2105)</text><text class="t mu" x="415" y="134" text-anchor="middle">первичные часы</text>
            <line x1="250" y1="130" x2="120" y2="170" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="10" y="170" width="260" height="66" rx="8"/><text class="t b" x="140" y="192" text-anchor="middle">Регистратор, камеры,</text><text class="t mu" x="140" y="214" text-anchor="middle">АПС, СКУД — NTP, UDP 123</text>
            <line x1="580" y1="130" x2="700" y2="170" stroke="var(--bad)" marker-end="url(#ah)"/>
            <rect class="box" x="560" y="170" width="260" height="66" rx="8"/><text class="t b" x="690" y="192" text-anchor="middle">Стрелочные часы ×N</text><text class="t mu" x="690" y="214" text-anchor="middle">±12 или ±24 В, 2 с, раз в мин</text>
            <text class="t mu" x="415" y="190" text-anchor="middle">≤ 0,6 А (2105) / 0,5 А (2100)</text>
            <text class="t mu" x="415" y="214" text-anchor="middle">подгон — 1 шаг в 4 с</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что с часами</h4></summary>
          <p class="note" style="margin:0 0 12px">Симптом на объекте — выбери причину или действие. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="evQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="evO"></div>
          <div class="mm-msg" id="evMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="evNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Линия стрелочных часов</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сигнал ПИК-М-2100</b></td><td>разнополярные импульсы 24 ± 3 В по 2 с (руководство, п. 2.1), 1 шаг в минуту (разд. 5); у ПИК-М-2105 — 12 ± 0,5 В</td></tr>
              <tr><td><b>Линии</b></td><td>две, до 0,5 А каждая, защита от КЗ (пп. 2.2–2.4); у ПИК-М-2105 — 0,6 А</td></tr>
              <tr><td><b>Подключение</b></td><td>все часы линии параллельно на одну пару, полярность одинаково; часы отстают на минуту — поменять полярность и подвести их на минуту вперёд (ПИК-М-2100, п. 5.7)</td></tr>
              <tr><td><b>Сколько часов</b></td><td>ток линии ÷ (ток механизма × 1,25): 0,5 ÷ (0,006 × 1,25) ≈ 66 (NU 90 — 6 мА при 24 В; при 12 В — 12 мА)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="chN">Сколько часов на линию</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Пропало питание станции</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Что делает ПИК-М</b></td><td>помнит время и где стрелки; после включения подгоняет: 1 шаг в 4 с (руководство)</td></tr>
              <tr><td><b>Цифры</b></td><td>стояли 2 ч → 120 шагов; за минуту подгона 15 шагов, время уходит на 1 — чистыми 14: 120 ÷ 14 ≈ 8,6 мин</td></tr>
              <tr><td><b>Максимум</b></td><td>720 шагов (12 часов циферблата) ÷ 14 ≈ 51 мин (общая практика)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="chD">За сколько часы догонят</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Время всех приборов — от одного NTP</b><span>иначе журналы не сходятся, ONVIF даёт «неверный пароль» (Т4.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Брандмауэр закрыл UDP 123</b><span>регистратор не берёт время — открыть порт до NTP-сервера</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>120 часов на линию 0,5 А</b><span>120 × 6 мА = 0,72 А — больше предельной нагрузки (п. 2.3); что сделает станция, паспорт не пишет; две линии или усилитель</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Переводят стрелки руками во время автоподгона</b><span>станция тоже подгоняет — «убегают»; ждать подгона</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Вскрывают станцию — шнур из сети</b><span>внутри 220 В, станция коммутирует 220 В на звонки (руководство ПИК-М, разд. 4, п. 2.10); звонки подключает электрик; часы на стене — со стремянки, Т2.7</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="atsan">
        <details class="acc" data-acc="atsan">
          <summary><span class="acc-t"><span class="eyebrow">Т4.9 · раздел 2 из 3 · офисная АТС</span>
          <h2>Офисная АТС: аналоговые линии</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>К аналоговому телефону — одна пара: в покое у порта офисной АТС 20–72 В, на городской линии 48 или 60 В; звонок на городской — до 110 В переменного.</b> Городские линии — в порты FXO, телефоны — в FXS. Трубку сняли — пошёл ток 18–70 мА, станция это видит, как прибор видит ток шлейфа (Т1.3).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>АТС</b></td><td>автоматическая телефонная станция: внутренние номера, выход в город</td></tr>
            <tr><td><b>FXS</b></td><td>порт, который «даёт» линию телефону: питание и звонок</td></tr>
            <tr><td><b>FXO</b></td><td>порт, который «берёт» линию у станции оператора, как телефон</td></tr>
            <tr><td><b>Мост питания</b></td><td>резисторы, через которые станция питает линию: 2 × 500 Ом при 60 В</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: офисная АТС</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 240" role="img" aria-label="Слева городские линии оператора приходят в порты FXO офисной АТС. Справа из портов FXS по одной паре к телефонам 101 и 102. В покое у порта АТС 20–72 вольта постоянного, на городской линии 48 или 60; звонок 25 или 50 герц, на городской линии до 110 вольт; при разговоре ток 18–70 миллиампер.">
            <rect class="box" x="10" y="80" width="180" height="60" rx="8"/><text class="t b" x="100" y="102" text-anchor="middle">Город</text><text class="t mu" x="100" y="124" text-anchor="middle">оператор связи</text>
            <line x1="190" y1="110" x2="300" y2="110" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="245" y="100" text-anchor="middle">→ FXO</text>
            <rect class="box" x="300" y="50" width="230" height="120" rx="8"/><text class="t b" x="415" y="72" text-anchor="middle">Офисная АТС</text><text class="t mu" x="415" y="94" text-anchor="middle">101, 102, …</text>
            <line x1="530" y1="80" x2="640" y2="50" stroke="currentColor" marker-end="url(#ah)"/>
            <line x1="530" y1="140" x2="640" y2="170" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="585" y="110" text-anchor="middle">FXS, 1 пара</text>
            <rect class="box" x="640" y="25" width="170" height="50" rx="8"/><text class="t b" x="725" y="56" text-anchor="middle">☎ 101</text>
            <rect class="box" x="640" y="145" width="170" height="50" rx="8"/><text class="t b" x="725" y="176" text-anchor="middle">☎ 102</text>
            <text class="t mu" x="415" y="210" text-anchor="middle">покой 20–72 В (город 48/60) · звонок 25/50 Гц · ток 18–70 мА</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: аналоговая линия и АТС</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с телефоном — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="taQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="taO"></div>
          <div class="mm-msg" id="taMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="taNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Напряжения линии — по правилам применения</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>В покое</b></td><td>60 В через 2 × 500 Ом или 48 В через 2 × 400 Ом (приказ № 102, п. 3)</td></tr>
              <tr><td><b>Звонок</b></td><td>25 или 50 Гц, до 110 В действующего (п. 6.3); телефон звонит уже от (20 ± 5) В (п. 6.2)</td></tr>
              <tr><td><b>Порт офисной АТС</b></td><td>20–72 В в покое, ток 18–70 мА при снятой трубке (приказ № 113, прил. 12)</td></tr>
              <tr><td><b>Трубка лежит</b></td><td>аппарат ≥ 200 кОм — тока нет (приказ № 102, п. 9.2); сняли — ток пошёл</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что тянет монтажник</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Аналоговый телефон</b></td><td>одна пара (общая практика)</td></tr>
              <tr><td><b>Системный телефон АТС</b></td><td>по паспорту АТС: одна или две пары</td></tr>
              <tr><td><b>Сопротивление пары</b></td><td>жила 0,4 мм, 200 м: 0,0175 × 400 ÷ 0,126 ≈ 56 Ом — мелочь рядом с 2 × 500 Ом</td></tr>
              <tr><td><b>Кросс, розетки</b></td><td>это СКС — Т4.8</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасность и ошибки</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Подключаться при отключённом порте</b><span>при звонке до 110 В переменного — выше сверхнизких 50 В (Т1.2); снять напряжение (867н, п. 63), инструмент с изолирующими рукоятками (п. 564)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Держать зачищенную пару пальцами</b><span>в этот момент может прийти звонок</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Городскую линию — в FXS</b><span>две станции «давят» навстречу — не работает: город — в FXO</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>230 В к АТС — электрик</b><span>группа не ниже III (Т1.5); стремянка — Т2.7</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="atsip">
        <details class="acc" data-acc="atsip">
          <summary><span class="acc-t"><span class="eyebrow">Т4.9 · раздел 3 из 3 · IP-АТС и SIP</span>
          <h2>IP-АТС и SIP: телефон в сети</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>SIP-телефон — сетевое устройство: витая пара, PoE, IP-адрес, VLAN «голос».</b> SIP набирает и кладёт трубку (порт 5060, TLS — 5061), голос идёт отдельно по RTP. Разговор G.711 — 64 кбит/с, с заголовками ≈ 87,2 кбит/с в каждую сторону.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>IP-АТС</b></td><td>телефонная станция — программа на сервере</td></tr>
            <tr><td><b>SIP</b></td><td>протокол звонка: набрать, ответить, положить (RFC 3261)</td></tr>
            <tr><td><b>RTP</b></td><td>протокол, по которому идёт сам голос (RFC 3550)</td></tr>
            <tr><td><b>G.711</b></td><td>кодек без сжатия: 8 000 × 8 бит = 64 кбит/с</td></tr>
            <tr><td><b>Шлюз FXS / FXO</b></td><td>подключить старый аналоговый телефон / городскую пару к IP-АТС</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: IP-телефония</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="SIP-телефон и IP-домофон по витой паре с PoE подключены к коммутатору, голосу отдана отдельная VLAN. Коммутатор связан с IP-АТС на сервере: SIP порт 5060. От IP-АТС — SIP-оператор через интернет или шлюз FXO к городской паре, шлюз FXS для старых аналоговых телефонов и факса. Голос идёт по RTP, G.711 — около 87 килобит в секунду в каждую сторону.">
            <rect class="box" x="10" y="20" width="170" height="50" rx="8"/><text class="t b" x="95" y="51" text-anchor="middle">SIP-телефон</text>
            <rect class="box" x="10" y="100" width="170" height="50" rx="8"/><text class="t b" x="95" y="131" text-anchor="middle">IP-домофон</text>
            <line x1="180" y1="45" x2="300" y2="80" stroke="currentColor" marker-end="url(#ah)"/>
            <line x1="180" y1="125" x2="300" y2="100" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="240" y="160" text-anchor="middle">PoE, VLAN «голос»</text>
            <rect class="box" x="300" y="60" width="190" height="60" rx="8"/><text class="t b" x="395" y="96" text-anchor="middle">Коммутатор PoE</text>
            <line x1="490" y1="90" x2="600" y2="90" stroke="currentColor" marker-end="url(#ah)"/>
            <rect class="box" x="600" y="50" width="210" height="80" rx="8"/><text class="t b" x="705" y="72" text-anchor="middle">IP-АТС</text><text class="t mu" x="705" y="94" text-anchor="middle">SIP 5060, RTP</text>
            <rect class="box" x="600" y="160" width="210" height="50" rx="8"/><text class="t b" x="705" y="191" text-anchor="middle">шлюз FXS / FXO</text>
            <line x1="705" y1="130" x2="705" y2="160" stroke="currentColor" marker-end="url(#ah)"/>
            <text class="t mu" x="400" y="210" text-anchor="middle">G.711 ≈ 87,2 кбит/с в каждую сторону</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: IP-телефония</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация в офисе — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="twQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="twO"></div>
          <div class="mm-msg" id="twMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="twNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Порты и числа</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>SIP</b></td><td>5060 — UDP и TCP, 5061 — TLS (RFC 3261, п. 18)</td></tr>
              <tr><td><b>RTP</b></td><td>голос: чётный порт, следующий — RTCP; диапазон задаёт АТС (RFC 3550, п. 11)</td></tr>
              <tr><td><b>G.711</b></td><td>8 000 × 8 = 64 кбит/с (RFC 3551); с IP, UDP, RTP и Ethernet — 87,2 кбит/с (Cisco)</td></tr>
              <tr><td><b>Канал</b></td><td>разговоров × 87,2 кбит/с в каждую сторону: 10 → 0,87 Мбит/с</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="voipB">Сколько канала на разговоры</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Что меняется для монтажника</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Телефон</b></td><td>витая пара до коммутатора, PoE, IP-адрес (Т3.1–Т3.2)</td></tr>
              <tr><td><b>Компьютер</b></td><td>часто через второе гнездо телефона: одна розетка на место (общая практика)</td></tr>
              <tr><td><b>Голос</b></td><td>своя VLAN и приоритет в коммутаторе (общая практика)</td></tr>
              <tr><td><b>Старые аппараты, факс</b></td><td>через шлюз FXS; городская пара — через шлюз FXO</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Открыли в роутере только 5060</b><span>звонок есть, голоса нет — нужны и порты RTP</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>IP-АТС «на 5060» в интернет</b><span>сканеры подбирают пароль и звонят за ваш счёт; через оператора, VPN или фильтр адресов</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Канал по 64 кбит/с</b><span>забыли заголовки: ≈ 87,2 кбит/с на разговор</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>IP-домофон звонит на ту же IP-АТС</b><span>отвечают с SIP-телефона (Т4.7)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="sksstr">
        <details class="acc" data-acc="sksstr">
          <summary><span class="acc-t"><span class="eyebrow">Т4.8 · раздел 1 из 4 · состав СКС</span>
          <h2>Из чего состоит СКС: розетка, кабель, кросс</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>СКС — проводка для данных: кабель в стене от розетки до патч-панели в шкафу кладут на годы, а приборы включают шнуром.</b> Любую розетку подключают к любому порту шнуром в шкафу — стену не трогают. Прибор — только в розетку, не в точку консолидации (ГОСТ Р 53246-2025, п. 5.2).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СКС</b></td><td>структурированная кабельная система: витая пара и оптика здания от шкафа до розеток</td></tr>
            <tr><td><b>ИР</b></td><td>информационная розетка RJ45 на рабочем месте</td></tr>
            <tr><td><b>Кросс</b></td><td>коммутационный узел: шкаф с патч-панелями, где кабели соединяют шнурами (п. 3.1.30)</td></tr>
            <tr><td><b>Горизонталь, магистраль</b></td><td>кабели от этажного шкафа до розеток; кабели между шкафами и зданиями</td></tr>
            <tr><td><b>U (юнит)</b></td><td>единица высоты в шкафу 19″: 44,45 мм</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: розетка → кабель → кросс</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Слева рабочее место: компьютер или камера, шнур до 5 метров к информационной розетке. От розетки горизонтальный кабель в стене до 90 метров идёт в этажный шкаф. В шкафу патч-панель и коммутатор соединены коротким шнуром. Из шкафа вниз магистраль к кроссовой здания, куда приходит ввод оператора связи.">
            <rect class="box" x="10" y="60" width="130" height="60" rx="8"/><text class="t b" x="75" y="86" text-anchor="middle">ПК, камера</text><text class="t mu" x="75" y="108" text-anchor="middle">рабочее место</text>
            <line x1="140" y1="90" x2="190" y2="90" stroke="currentColor"/><text class="t mu" x="165" y="78" text-anchor="middle">шнур</text>
            <rect class="box" x="190" y="65" width="80" height="50" rx="8"/><text class="t b" x="230" y="96" text-anchor="middle">ИР</text>
            <line x1="270" y1="90" x2="440" y2="90" stroke="currentColor" stroke-width="4" marker-end="url(#ah)"/>
            <text class="t mu" x="355" y="78" text-anchor="middle">горизонталь ≤ 90 м</text><text class="t mu" x="355" y="114" text-anchor="middle">кабель в стене</text>
            <rect class="box" x="440" y="20" width="380" height="140" rx="8"/><text class="t b" x="630" y="42" text-anchor="middle">Этажный шкаф (кросс)</text>
            <rect class="box" x="460" y="60" width="340" height="32" rx="4"/><text class="t" x="630" y="81" text-anchor="middle">патч-панель 24 порта · 1U</text>
            <rect class="box" x="460" y="112" width="340" height="32" rx="4"/><text class="t" x="630" y="133" text-anchor="middle">коммутатор · 1U</text>
            <line x1="520" y1="92" x2="520" y2="112" stroke="currentColor"/><text class="t mu" x="560" y="106" text-anchor="middle">шнур</text>
            <line x1="630" y1="160" x2="630" y2="200" stroke="currentColor" marker-end="url(#ah)"/><text class="t mu" x="640" y="186">магистраль</text>
            <rect class="box" x="440" y="200" width="380" height="50" rx="8"/><text class="t b" x="630" y="231" text-anchor="middle">Кроссовая здания</text>
            <line x1="260" y1="225" x2="440" y2="225" stroke="currentColor" marker-end="url(#ah)"/><text class="t mu" x="250" y="230" text-anchor="end">ввод оператора</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что где в СКС</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="ssQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="ssO"></div>
          <div class="mm-msg" id="ssMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="ssNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Звенья по ГОСТ Р 53246-2025</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Горизонталь</b></td><td>кабель от этажного кросса до розетки, розетки, панели, шнуры в кроссе, точка консолидации (п. 5.3.1)</td></tr>
              <tr><td><b>Магистраль</b></td><td>здания — между кроссами этажей и кроссовой здания; кампуса — между зданиями (пп. 5.3.2, 5.3.3)</td></tr>
              <tr><td><b>Шнур к прибору</b></td><td>в подсистему не входит: его выбирают под прибор (п. 5.3.1)</td></tr>
              <tr><td><b>Точка консолидации</b></td><td>коробка в потолке или полу между длинным кабелем и розетками; прибор в неё нельзя (п. 5.2)</td></tr>
              <tr><td><b>Интерконнект, кросс-коннект</b></td><td>шнур из коммутатора прямо в панель; или порты коммутатора на своей панели и шнур между панелями (п. 5.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Шкаф: сколько юнитов</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1U</b></td><td>44,45 мм (стойки 19″, IEC 60297)</td></tr>
              <tr><td><b>Панель 24 порта</b></td><td>1U; организатор шнуров — 1U; коммутатор — по паспорту, часто 1U</td></tr>
              <tr><td><b>Порядок</b></td><td>панель — организатор — коммутатор; шнуры короткие, без петель (общая практика)</td></tr>
              <tr><td><b>Пример</b></td><td>48 линий: 2 + 2 + 2 + ИБП и полка 3 = 9U; запас половина → 13,5 → шкаф 15U</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="sksU">Сколько юнитов в шкаф</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Кабель в стене — в модуль</b><span>одножильный заделывают ножом в розетку и панель, к прибору — шнур (Т3.3)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Вилка на кабеле из стены прямо в коммутатор</b><span>жёсткая жила в вилке держится плохо, линию не сдать как постоянную</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Камера в точку консолидации</b><span>она не интерфейс (ГОСТ Р 53246-2025, п. 5.2) — только в розетку</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Шкаф «в притык»</b><span>новые линии ставить некуда; запас на рост — общая практика</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="skskat">
        <details class="acc" data-acc="skskat">
          <summary><span class="acc-t"><span class="eyebrow">Т4.8 · раздел 2 из 4 · длины и категории</span>
          <h2>Длины и категории: 90 + 10 = 100 м</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Постоянная линия — до 90 м, шнуры в сумме — до 10 м, канал — до 100 м (ГОСТ Р 53245-2008, п. 3.1.2.1).</b> Выше 20 °C предел короче: U/UTP — минус 0,4 % на градус (ГОСТ Р 53246-2025, табл. 68; ISO/IEC 11801). Категория 5e — 1 Гбит/с и PoE, 6A — 10 Гбит/с на 100 м; линия — по самому слабому звену.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Постоянная линия</b></td><td>Permanent Link: от панели до розетки без шнуров, до 90 м</td></tr>
            <tr><td><b>Канал</b></td><td>Channel, в ГОСТ — тракт: от коммутатора до прибора со шнурами, до 100 м</td></tr>
            <tr><td><b>Категория, класс</b></td><td>5e, 6, 6A — у компонентов; D, E, EA — у линии: 100, 250, 500 МГц</td></tr>
            <tr><td><b>U/UTP</b></td><td>витая пара без экрана (Т2.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: линия и канал</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Канал от коммутатора до прибора не длиннее 100 метров. Внутри: шнур в шкафу до 5 метров, постоянная линия от панели до розетки до 90 метров, шнур к прибору до 5 метров. Шнуры в сумме не больше 10 метров. Выше 20 градусов предел линии короче.">
            <rect class="box" x="10" y="80" width="110" height="50" rx="8"/><text class="t b" x="65" y="111" text-anchor="middle">коммутатор</text>
            <line x1="120" y1="105" x2="170" y2="105" stroke="currentColor"/><text class="t mu" x="145" y="150" text-anchor="middle">≤ 5 м</text>
            <rect class="box" x="170" y="80" width="80" height="50" rx="8"/><text class="t b" x="210" y="111" text-anchor="middle">панель</text>
            <line x1="250" y1="105" x2="580" y2="105" stroke="currentColor" stroke-width="4"/>
            <text class="t b" x="415" y="95" text-anchor="middle">постоянная линия ≤ 90 м</text><text class="t mu" x="415" y="128" text-anchor="middle">её сдают тестом</text>
            <rect class="box" x="580" y="80" width="80" height="50" rx="8"/><text class="t b" x="620" y="111" text-anchor="middle">розетка</text>
            <line x1="660" y1="105" x2="710" y2="105" stroke="currentColor"/><text class="t mu" x="685" y="150" text-anchor="middle">≤ 5 м</text>
            <rect class="box" x="710" y="80" width="110" height="50" rx="8"/><text class="t b" x="765" y="111" text-anchor="middle">прибор</text>
            <line x1="10" y1="40" x2="820" y2="40" stroke="currentColor" marker-start="url(#ah)" marker-end="url(#ah)"/>
            <text class="t b" x="415" y="30" text-anchor="middle">канал ≤ 100 м · шнуры в сумме ≤ 10 м</text>
            <text class="t mu" x="415" y="190" text-anchor="middle">жара: U/UTP −0,4 % на °C выше 20 (до 40), −0,6 % от 40 до 60; экран −0,2 %</text>
            <text class="t mu" x="415" y="212" text-anchor="middle">40 °C: 90 × 0,92 = 82,8 м</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: длина и категория</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с линией — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="cgQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="cgO"></div>
          <div class="mm-msg" id="cgMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="cgNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Длины — по ГОСТ</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Линия</b></td><td>до 90 м, без шнуров (ГОСТ Р 53245-2008, п. 3.1.2.1; TIA-568)</td></tr>
              <tr><td><b>Шнуры</b></td><td>в сумме до 10 м: в шкафу до 5 м (TIA-568); экранированные и тонкие 26 AWG — до 8 м (п. 3.1.3.4)</td></tr>
              <tr><td><b>Канал</b></td><td>до 100 м (ГОСТ Р 53245-2008, пп. 3.1.2.1, 3.1.3.3); многопользовательская розетка — шнуры до 27 м, только по проекту</td></tr>
              <tr><td><b>Почему шнурам мало</b></td><td>гибкий шнур теряет больше: UTP на 20 %, экранированный на 50 % (п. 3.1.3.4)</td></tr>
              <tr><td><b>Жара</b></td><td>U/UTP −0,4 %/°C до 40 °C, дальше −0,6 %/°C до 60; экран −0,2 %/°C (ГОСТ Р 53246-2025, табл. 68, прим. 2 — магистраль; горизонталь — ISO/IEC 11801)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="sksL">Пройдёт ли линия по длине</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Категории: что потянут</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>5e → класс D</b></td><td>100 МГц: 1 Гбит/с на 100 м, PoE всех типов (ГОСТ Р 53246-2025, табл. Д.1)</td></tr>
              <tr><td><b>6 → класс E</b></td><td>250 МГц: 1 Гбит/с с запасом; 10 Гбит/с не обещан: по TSB-155 до 37 м обычно работает, 37–55 м — после проверки наводок</td></tr>
              <tr><td><b>6A → класс EA</b></td><td>500 МГц: 10 Гбит/с на 100 м; ГОСТ рекомендует для новых установок</td></tr>
              <tr><td><b>Линия</b></td><td>по самому слабому звену: кабель 6 в розетках 5e — линия 5e (TIA-568-B.1, п. 10.2.3)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="sksV">Потянет ли кабель скорость</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Канал 96 м — меньше 100»</b><span>а линия 93 м — больше 90: не по норме</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Шнур 15 м до камеры</b><span>шнуры в сумме больше 10 м — сигнал теряется сильнее</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>10 Гбит/с по категории 6 на 80 м</b><span>не обещано — нужна 6A</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Горячий чердак — считать поправку</b><span>40 °C: предел линии 82,8 м, не 90</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="sksmont">
        <details class="acc" data-acc="sksmont">
          <summary><span class="acc-t"><span class="eyebrow">Т4.8 · раздел 3 из 4 · монтаж и маркировка</span>
          <h2>Монтаж, чтобы линия прошла тест, и маркировка</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Раскрутка пар — не больше 13 мм, изгиб — по паспорту, стяжки не перетягивать, все компоненты одной категории.</b> Кабели горизонтали маркируют с двух концов биркой, каждый порт панели — тем же именем (ГОСТ Р 58468-2019, пп. 8.2.2, 8.3.2).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>NEXT</b></td><td>наводка с пары на соседнюю у ближнего конца — растёт от раскрутки</td></tr>
            <tr><td><b>RL</b></td><td>обратные потери: эхо от смятого или перегнутого кабеля</td></tr>
            <tr><td><b>D</b></td><td>диаметр кабеля: «8 D» — восемь диаметров радиуса изгиба (Т2.5)</td></tr>
            <tr><td><b>Идентификатор</b></td><td>имя линии, розетки, порта: Р-214-02 — вторая розетка кабинета 214 (ГОСТ Р 58469-2019)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: заделка и одно имя на обоих концах</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Слева заделка в модуль: оболочка доведена почти до контактов, пары раскручены не больше чем на 13 миллиметров. Справа маркировка: на розетке кабинета 214 имя Р-214-02, на бирке кабеля и на порте патч-панели то же имя.">
            <text class="t b" x="10" y="24">Заделка в модуль</text>
            <rect class="box" x="10" y="50" width="220" height="40" rx="6"/><text class="t" x="120" y="75" text-anchor="middle">оболочка кабеля</text>
            <line x1="230" y1="58" x2="290" y2="58" stroke="currentColor"/><line x1="230" y1="70" x2="290" y2="70" stroke="currentColor"/><line x1="230" y1="82" x2="290" y2="82" stroke="currentColor"/>
            <rect class="box" x="290" y="40" width="70" height="60" rx="6"/><text class="t b" x="325" y="75" text-anchor="middle">модуль</text>
            <text class="t mu" x="260" y="125" text-anchor="middle">≤ 13 мм</text>
            <text class="t mu" x="10" y="160">больше — растёт NEXT</text><text class="t mu" x="10" y="184">изгиб — по паспорту (Cabeus 8 D)</text><text class="t mu" x="10" y="208">стяжки не перетягивать — эхо (RL)</text>
            <text class="t b" x="430" y="24">Одно имя на обоих концах</text>
            <rect class="box" x="430" y="50" width="160" height="50" rx="8"/><text class="t b" x="510" y="72" text-anchor="middle">Р-214-02</text><text class="t mu" x="510" y="92" text-anchor="middle">розетка, каб. 214</text>
            <line x1="590" y1="75" x2="650" y2="75" stroke="currentColor" stroke-width="4"/>
            <rect class="box" x="650" y="50" width="170" height="50" rx="8"/><text class="t b" x="735" y="72" text-anchor="middle">Р-214-02</text><text class="t mu" x="735" y="92" text-anchor="middle">порт панели</text>
            <text class="t mu" x="620" y="140" text-anchor="middle">бирка на кабеле — с двух концов (ГОСТ Р 58468, п. 8.2.2)</text>
            <text class="t mu" x="620" y="166" text-anchor="middle">каждый порт панели (п. 8.3.2); шнуры — не нужно (п. 8.2.1)</text>
            <text class="t mu" x="620" y="192" text-anchor="middle">голубой — горизонталь, жёлтый — системы безопасности</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: монтаж и бирки</h4></summary>
          <p class="note" style="margin:0 0 12px">Что сделал монтажник — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="smQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="smO"></div>
          <div class="mm-msg" id="smMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="smNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Руками: чтобы прошла тест</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Раскрутка</b></td><td>≤ 13 мм (TIA-568; ГОСТ Р 53246-2025, п. 10.2.1 — «минимальная»; Т3.3)</td></tr>
              <tr><td><b>Изгиб</b></td><td>не меньше паспорта (СП 76, п. 6.3.1.11; Cabeus — 8 D при монтаже, Т2.5); TIA без нагрузки: U/UTP — 4 D, экран — 8 D</td></tr>
              <tr><td><b>Протяжка</b></td><td>≤ 110 Н (паспорт Cabeus, Т2.5)</td></tr>
              <tr><td><b>Стяжки</b></td><td>без напряжений от натяжения, изгиба, жгутирования (п. 10.1.6); липучки — общая практика</td></tr>
              <tr><td><b>Разнос, экран</b></td><td>от силовых — Т2.4 (200 мм без перегородки); экран F/UTP: горизонталь — в этажном шкафу, магистраль — с обоих концов (ГОСТ Р 70303, пп. 9.3, 9.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Маркировка по ГОСТ</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Кабель</b></td><td>с двух концов, лучше биркой (ГОСТ Р 58468-2019, п. 8.2.2)</td></tr>
              <tr><td><b>Порт панели, розетка</b></td><td>каждый порт (п. 8.3.2); гнёзда розеток (ГОСТ Р 58469-2019, п. 6.2)</td></tr>
              <tr><td><b>Шнуры</b></td><td>не администрируют (ГОСТ Р 58468-2019, п. 8.2.1)</td></tr>
              <tr><td><b>Имя</b></td><td>А-Б-В, опорный элемент — номер помещения: Р-214-02, КБ-…, К-… (ГОСТ Р 58469-2019, разд. 5, прил. А)</td></tr>
              <tr><td><b>Цвета</b></td><td>голубой — горизонталь, жёлтый — безопасность, оранжевый — ввод оператора (п. 6.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Раскрутили 3 см «чтобы удобно»</b><span>провал NEXT у этого конца</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Стяжки «до хруста»</b><span>обратные потери на грани</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Маркер на оболочке, бирка с одной стороны</b><span>через год линию не найти</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Одно имя везде</b><span>розетка, бирка, порт панели, кабельный журнал (Т6.1)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="skstest">
        <details class="acc" data-acc="skstest">
          <summary><span class="acc-t"><span class="eyebrow">Т4.8 · раздел 4 из 4 · тестирование</span>
          <h2>Тестирование: прозвонка или сертификация</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Простой тестер видит только, куда пришли жилы. Сдают СКС сертифицирующим: схема, длина, затухание, NEXT, обратные потери, задержка — на 100 % линий (ГОСТ Р 53245-2008).</b> PASS со звёздочкой по ГОСТ Р 53245-2008, п. 4.2.2.1 — линия не прошла.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>IL</b></td><td>затухание (вносимые потери), дБ: растёт с длиной, частотой и жарой</td></tr>
            <tr><td><b>NEXT, PSNEXT</b></td><td>наводка с пары на пару у ближнего конца; то же от трёх пар сразу</td></tr>
            <tr><td><b>RL</b></td><td>обратные потери — эхо</td></tr>
            <tr><td><b>NVP</b></td><td>скорость сигнала в кабеле в долях скорости света — из паспорта кабеля</td></tr>
            <tr><td><b>PASS*</b></td><td>результат внутри погрешности прибора</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: два тестера</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Слева простой тестер: главная и ответная коробки, огоньки с первого по восьмой; видит обрыв, короткое замыкание, перепутанные жилы, не видит разбитую пару, длину и затухание. Справа сертифицирующий тестер: основной и удалённый блоки на концах постоянной линии, меряет схему, длину, затухание, NEXT, обратные потери и задержку, пишет PASS или FAIL.">
            <text class="t b" x="10" y="24">Простой тестер (Т3.3)</text>
            <rect class="box" x="10" y="40" width="110" height="44" rx="6"/><text class="t" x="65" y="67" text-anchor="middle">главная</text>
            <line x1="120" y1="62" x2="250" y2="62" stroke="currentColor"/>
            <rect class="box" x="250" y="40" width="110" height="44" rx="6"/><text class="t" x="305" y="67" text-anchor="middle">ответная</text>
            <text class="t mu" x="10" y="114">видит: обрыв, КЗ, перепутанные жилы</text>
            <text class="t mu" x="10" y="138">не видит: разбитую пару, длину, IL</text>
            <text class="t b" x="430" y="24">Сертифицирующий</text>
            <rect class="box" x="430" y="40" width="110" height="44" rx="6"/><text class="t" x="485" y="67" text-anchor="middle">основной</text>
            <line x1="540" y1="62" x2="710" y2="62" stroke="currentColor" stroke-width="4"/><text class="t mu" x="625" y="54" text-anchor="middle">линия ≤ 90 м</text>
            <rect class="box" x="710" y="40" width="110" height="44" rx="6"/><text class="t" x="765" y="67" text-anchor="middle">удалённый</text>
            <text class="t mu" x="430" y="114">схема и экран · длина · IL · NEXT</text>
            <text class="t mu" x="430" y="138">RL · задержка ≤ 498 нс, разброс ≤ 44 нс</text>
            <text class="t b" x="430" y="170">PASS / FAIL / PASS* + запас, дБ</text>
            <text class="t mu" x="415" y="214" text-anchor="middle">режим теста — по категории и модели (например, Cat 6 Permanent Link) до замера</text>
          </svg></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что меряет анализатор</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Схема</b></td><td>обрыв, КЗ, перевёрнутая, перекрещённая, разбитая пара (п. 3.1.3.2)</td></tr>
              <tr><td><b>Длина</b></td><td>по времени и NVP; допуск 10 %: FAIL линии — после 99 м; для сдачи — по меткам на оболочке (п. 3.1.3.3)</td></tr>
              <tr><td><b>IL на 100 МГц</b></td><td>канал 5e ≤ 24,0 дБ, 6 ≤ 21,3; линия 5e ≤ 21,0, 6 ≤ 18,6 (табл. 1)</td></tr>
              <tr><td><b>NEXT, ELFEXT</b></td><td>наводки на ближнем и дальнем конце; NEXT — 12 значений: 6 сочетаний пар × 2 конца (п. 3.1.3.5); провал — раскрутка, разбитая пара</td></tr>
              <tr><td><b>Тестер</b></td><td>норма и NVP до замера, заводские настройки, калибровка не просрочена — иначе результат недействителен (пп. 3.1.4.2, 3.1.4.3)</td></tr>
              <tr><td><b>Задержка</b></td><td>канал ≤ 555 нс, линия ≤ 498; разброс ≤ 50 и 44 нс (пп. 3.1.3.10, 3.1.3.11)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>PASS, FAIL и звёздочка</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>PASS*, FAIL*</b></td><td>внутри погрешности прибора (ГОСТ Р 53245-2008, п. 3.1.5.1)</td></tr>
              <tr><td><b>По ГОСТ</b></td><td>прошла только чистый PASS; PASS* — исправить и перетестировать (п. 4.2.2.1)</td></tr>
              <tr><td><b>По TIA-1152</b></td><td>PASS* — прошла, если договор не требует иного (Fluke)</td></tr>
              <tr><td><b>На объекте</b></td><td>как в договоре и у производителя; обычно: перемерить, опять на грани — переделать заделку (Т6.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасность и ошибки</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Линия отключена от коммутатора</b><span>тестер — не в работающий порт PoE (инструкция тестера, Т3.3)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>230 В в шкафу — электрик</b><span>группа не ниже III и допуск (Т1.5); риск падения с 1,8 м и более — работа на высоте с обучением и допуском (Т2.7)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Прозвонили — сдали»</b><span>разбитая пара и затухание не видны</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Тестер на 5e, сдают 6; NVP чужого кабеля</b><span>отчёт не годится, длина врёт</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что показал анализатор</h4></summary>
          <p class="note" style="margin:0 0 12px">Отчёт тестера — выбери, что делать. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="txQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="txO"></div>
          <div class="mm-msg" id="txMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="txNext">🎲 Следующий отчёт</button></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: пройдёт ли линия тест</h4></summary>
          <p class="note" style="margin:0 0 12px">Собери линию и выбери, по какой норме тестируем. Тестер покажет каждый параметр и итог.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что тестируем</span><div class="seg" id="ltM">
                <button type="button" data-v="pl" aria-pressed="true">Постоянная линия</button><button type="button" data-v="ch" aria-pressed="false">Канал</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Норма в тестере</span><div class="seg" id="ltK">
                <button type="button" data-v="0" aria-pressed="false">Cat 5e</button><button type="button" data-v="1" aria-pressed="true">Cat 6</button><button type="button" data-v="2" aria-pressed="false">Cat 6A</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Кабель и розетки (самое слабое звено)</span><div class="seg" id="ltC">
                <button type="button" data-v="0" aria-pressed="false">5e</button><button type="button" data-v="1" aria-pressed="true">6</button><button type="button" data-v="2" aria-pressed="false">6A</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="ltL">Линия по меткам на оболочке: <b id="ltLv"></b></label><input id="ltL" type="range" min="10" max="110" step="1" value="85"></div>
              <div style="margin-top:10px"><label class="lbl" for="ltS">Шнуры в сумме (для канала): <b id="ltSv"></b></label><input id="ltS" type="range" min="0" max="20" step="1" value="5"></div>
              <div style="margin-top:10px"><label class="lbl" for="ltT">Температура на трассе: <b id="ltTv"></b></label><input id="ltT" type="range" min="20" max="60" step="1" value="20"></div>
              <div style="margin-top:10px"><label class="lbl" for="ltU">Раскрутка у разъёма: <b id="ltUv"></b></label><input id="ltU" type="range" min="0" max="50" step="1" value="10"></div>
              <div style="margin-top:10px"><span class="lbl">Ошибки монтажа (нажимай — включить и выключить)</span>
                <div class="seg tg" id="ltF">
                  <button type="button" data-k="split" aria-pressed="false">Разбитая пара</button><button type="button" data-k="tie" aria-pressed="false">Стяжки перетянуты</button></div></div>
            </div>
            <div>
              <div class="tbl"><table class="pick" id="ltR"></table></div>
              <div class="readout" aria-live="polite">
                <div><b><span class="pill" id="ltP"></span></b><span>итог тестера</span></div>
                <div><b class="txt" id="ltLen"></b><span>длина на экране</span></div>
              </div>
              <div class="mm-msg" id="ltMsg" aria-live="polite"></div>
            </div>
          </div>
          <p class="note">Модель для тренировки: пороги звёздочек по раскрутке и стяжкам придуманы, чтобы показать связь «причина → параметр»; настоящий тестер считает по частотам; кабель в модели — U/UTP. Нормы: 90 / 100 м, шнуры 10 м и допуск длины 10 % — ГОСТ Р 53245-2008; жара — ГОСТ Р 53246-2025, табл. 68; 13 мм — TIA-568.</p>
        </details>
          </div>
        </details>
      </section>
      <section class="sec" id="upzcep">
        <details class="acc" data-acc="upzcep">
          <summary><span class="acc-t"><span class="eyebrow">Т4.10 · раздел 1 из 5 · цепочка</span>
          <h2>Пожар — кто кого включает</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Извещатели → прибор решает «Пожар» → прибор управления по алгоритму проекта командует оповещением, вентиляцией, дымоудалением, лифтами, дверями и тушением.</b> Сами вентиляторы, лифты и баллоны — чужие системы: слаботочник ведёт сигнал до их клемм и проверяет, что команда дошла (СП 484.1311500.2020 с изм. № 1, раздел 7).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ППКП, ППУ</b></td><td>прибор приёмно-контрольный (решает «пожар»); прибор управления (включает и следит за линией, ГОСТ Р 53325-2012, п. 3.48)</td></tr>
            <tr><td><b>ЗКСПС, ЗПЗ</b></td><td>зона контроля сигнализации («пожар здесь»); зона защиты — оповещения, ДУ, тушения, включается целиком</td></tr>
            <tr><td><b>ИПР, УДП</b></td><td>ручной извещатель «Пожар» (красный, домик); кнопка пуска одной системы — «Пуск дымоудаления», не красная</td></tr>
            <tr><td><b>СОУЭ, АУП, СКУД, СПИ</b></td><td>оповещение; установка тушения; контроль доступа; передача извещений на пульт</td></tr>
            <tr><td><b>ПАЗ</b></td><td>противоаварийная защита: автоматика, которая останавливает опасное производство</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от извещателя до команд</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 270" role="img" aria-label="Извещатели и ручные извещатели по линии в прибор приёмно-контрольный, он по алгоритму A, B или C решает Пожар. Дальше прибор управления не позже 3 секунд выдаёт команды: оповещение, вентиляция стоп, дымоудаление и подпор, лифты на основной этаж, двери открыть, тушение по алгоритму C. Наружу — система передачи извещений на пульт. Под всеми линиями — контроль обрыва и короткого замыкания.">
            <rect class="box" x="10" y="40" width="130" height="70" rx="6"/><text class="t b" x="75" y="70" text-anchor="middle">ИП, ИПР</text><text class="t mu" x="75" y="94" text-anchor="middle">видят дым</text>
            <line x1="140" y1="75" x2="190" y2="75" stroke="currentColor" stroke-width="3"/>
            <rect class="box" x="190" y="40" width="170" height="70" rx="6"/><text class="t b" x="275" y="70" text-anchor="middle">ППКП</text><text class="t mu" x="275" y="94" text-anchor="middle">A, B, C → «Пожар»</text>
            <line x1="360" y1="75" x2="410" y2="75" stroke="currentColor" stroke-width="3"/>
            <rect class="box" x="410" y="40" width="150" height="70" rx="6"/><text class="t b" x="485" y="70" text-anchor="middle">ППУ</text><text class="t mu" x="485" y="94" text-anchor="middle">реакция ≤ 3 с</text>
            <line x1="560" y1="75" x2="590" y2="75" stroke="currentColor"/>
            <text class="t" x="596" y="30">СОУЭ: говорит</text>
            <text class="t" x="596" y="56">вентиляция: СТОП</text>
            <text class="t" x="596" y="82">ДУ, через 20–30 с подпор</text>
            <text class="t" x="596" y="108">лифты: на основной этаж</text>
            <text class="t" x="596" y="134">двери: открыть ≤ 10 с</text>
            <text class="t" x="596" y="160">тушение: только по C</text>
            <line x1="275" y1="110" x2="275" y2="160" stroke="currentColor"/><text class="t mu" x="275" y="182" text-anchor="middle">СПИ → пульт (приказ № 1173)</text>
            <text class="t b" x="10" y="226">«Внимание» (один ИП при C) — стартовый сигнал ППУ запрещён (ГОСТ Р 53325, п. 7.3.3)</text>
            <text class="t mu" x="10" y="254">каждая линия к исполнительному — под контролем: обрыв, КЗ → «Неисправность» (раздел 5)</text>
          </svg></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Куда уходят сигналы (п. 7.1.3)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Кто решает</b></td><td>прибор по алгоритму A, B или C из проекта (СП 484, п. 6.4; Т4.3); в «Внимании» системы не пускают</td></tr>
              <tr><td><b>Куда</b></td><td>СОУЭ, АУП, противодымная защита, СПИ, СКУД, инженерные системы (вентиляция, лифты), АСУ ТП и ПАЗ</td></tr>
              <tr><td><b>И от тушения</b></td><td>сработал спринклер — по сигналу СПЖ тоже включаются оповещение и ДУ (пп. 7.1.4, 7.2.1, 7.7.1)</td></tr>
              <tr><td><b>Зоны</b></td><td>зона контроля лежит целиком в своей зоне защиты и не командует двумя однотипными (п. 7.1.5)</td></tr>
              <tr><td><b>Логика</b></td><td>что, где и в каком порядке — в проекте (п. 7.1.13); наладчик не придумывает (Т6.4)</td></tr>
              <tr><td><b>Сроки прибора</b></td><td>ППУ — ≤ 3 с (ГОСТ Р 53325, п. 7.4.4); выходы «Пуск», «Неисправность» — ≤ 10 с (п. 7.4.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>ИПР и УДП</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ИПР — «пожар здесь»</b><span>но нажать могли не там, где горит (п. 7.1.14)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Тушение от ИПР</b><span>нельзя, кроме модульных водяных по заданию (п. 7.1.15)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ИПР на лестнице</b><span>только сигналы, которые по проекту и так идут от любой зоны отсека: например, вентиляция стоп, лифты; оповещение — по сценарию, зонную ДУ — нет (п. 7.1.16)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>УДП — одна система, одна зона</b><span>«Пуск дымоудаления» (п. 7.1.9); не красный, с надписью (ГОСТ Р 53325, п. 7.4.6); вне шкафов кранов — как ИПР, 1,5 ± 0,1 м (п. 7.1.10); для ВПВ — в шкафу крана или ≤ 0,5 м от него (п. 7.5.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Логика «как удобнее» на ПНР</b><span>система не по проекту — комиссия не примет (Т6.4)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Пример: офис, алгоритм C</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>10:00:00</b></td><td>первый дымовой — «Внимание»: ничего не пускается</td></tr>
              <tr><td><b>10:00:40</b></td><td>второй дымовой того же помещения — «Пожар»</td></tr>
              <tr><td><b>≤ 10:00:43</b></td><td>ППУ отработал (≤ 3 с)</td></tr>
              <tr><td><b>≤ 10 с</b></td><td>СОУЭ (СП 3.13130.2026, п. 6.3.2), двери СКУД (п. 7.2.9)</td></tr>
              <tr><td><b>ДУ</b></td><td>вытяжка коридора этажа, через 20–30 с подпор (раздел 2)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="upzT">Хронометраж «Пожара»</button></p>
          </details>
        </div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: пожар — что сработает</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери помещение, что случилось и какие системы есть в здании. Справа — что сработает, что ждёт и что не сработает, с пунктом нормы.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Где</span><div class="seg" id="fwP">
                <button type="button" data-v="of" aria-pressed="true">Офис 3-го этажа</button><button type="button" data-v="srv" aria-pressed="false">Серверная с газом</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что случилось</span><div class="seg" id="fwE">
                <button type="button" data-v="a1" aria-pressed="false">Один дымовой, алгоритм A</button><button type="button" data-v="c1" aria-pressed="false">Один дымовой, алгоритм C</button><button type="button" data-v="c2" aria-pressed="true">Второй дымовой (C)</button><button type="button" data-v="ipr" aria-pressed="false">ИПР в коридоре</button><button type="button" data-v="iprl" aria-pressed="false">ИПР на лестнице</button><button type="button" data-v="spr" aria-pressed="false">Сработал спринклер</button><button type="button" data-v="door" aria-pressed="false">Открыли дверь серверной</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что есть в здании (нажимай — включить и выключить)</span>
                <div class="seg tg" id="fwS">
                  <button type="button" data-k="soue" aria-pressed="true">СОУЭ</button><button type="button" data-k="ven" aria-pressed="true">Общеобменная вентиляция</button><button type="button" data-k="du" aria-pressed="true">ДУ и подпор</button><button type="button" data-k="duN" aria-pressed="false">Несколько зон ДУ в отсеке</button><button type="button" data-k="lift" aria-pressed="true">Лифты</button><button type="button" data-k="skud" aria-pressed="true">СКУД</button></div></div>
            </div>
            <div>
              <div class="tbl"><table class="pick" id="fwR"></table></div>
              <div class="mm-msg" id="fwMsg" aria-live="polite"></div>
            </div>
          </div>
          <p class="note">Модель для тренировки: на объекте всё решает таблица алгоритма в проекте (СП 484, п. 7.1.13). Нормы — СП 484 с изм. № 1, раздел 7; ГОСТ Р 53325-2012, пп. 7.3.3, 7.4.4; СП 7.13130.2013, пп. 6.24, 7.20; СП 3.13130.2026, пп. 6.3.2, 7.2.4, 7.2.9; ГОСТ 34442-2018; СП 485, п. 9.7.1.</p>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: кто кого включает</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="fcQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="fcO"></div>
          <div class="mm-msg" id="fcMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="fcNext">🎲 Следующая ситуация</button></div>
        </details>
          </div>
        </details>
      </section>
      <section class="sec" id="upzdym">
        <details class="acc" data-acc="upzdym">
          <summary><span class="acc-t"><span class="eyebrow">Т4.10 · раздел 2 из 5 · вентиляция</span>
          <h2>Вентиляция и дымоудаление</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>По «Пожару» общеобменная вентиляция выключается и нормально открытые клапаны закрываются; дымоудаление включается раньше подпора на 20–30 с.</b> СП 7.13130.2013 с изм. № 3, пп. 6.24, 7.20. Шкаф вентилятора с 400 В — электрик (Т7.8).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Общеобменная</b></td><td>обычная вентиляция и кондиционирование: свежий воздух людям</td></tr>
            <tr><td><b>ПДВ, ДУ, подпор</b></td><td>противодымная вентиляция: вытяжная — дымоудаление, приточная — подпор воздуха</td></tr>
            <tr><td><b>Клапан НО</b></td><td>нормально открытый, огнезадерживающий: в дежурном режиме открыт, при пожаре закрывается (СП 7.13130, п. 3.8)</td></tr>
            <tr><td><b>НО, НЗ — не как в Т8.6</b></td><td>у противопожарного клапана это положение без пожара, а не без питания: смотри паспорт привода и проект</td></tr>
            <tr><td><b>Клапан НЗ, дымовой</b></td><td>нормально закрытый: при пожаре открывается, через него тянут дым (п. 3.9)</td></tr>
            <tr><td><b>Н2, тамбур-шлюз</b></td><td>незадымляемая лестница с подпором; маленький тамбур перед лестницей или лифтом</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что и когда</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Шкала времени. Ноль секунд: общеобменная вентиляция стоп, нормально открытые клапаны закрыты, дымовой нормально закрытый клапан этажа открыт, вытяжной вентилятор пущен. Через 20–30 секунд пущен подпор: лифтовые шахты, лестница Н2, тамбур-шлюзы.">
            <line x1="40" y1="130" x2="800" y2="130" stroke="currentColor" stroke-width="2"/>
            <line x1="60" y1="118" x2="60" y2="142" stroke="currentColor" stroke-width="3"/><text class="t b" x="60" y="164" text-anchor="middle">0 с</text>
            <line x1="420" y1="118" x2="420" y2="142" stroke="currentColor" stroke-width="3"/><text class="t b" x="420" y="164" text-anchor="middle">+20–30 с</text>
            <text class="t" x="60" y="30">общеобменная — СТОП, НО клапаны — закрыть</text>
            <text class="t" x="60" y="56">НЗ дымовой клапан этажа — открыть</text>
            <text class="t" x="60" y="82">вытяжной вентилятор ДУ — пуск</text>
            <text class="t" x="420" y="196">подпор: шахты лифтов, лестница Н2,</text>
            <text class="t" x="420" y="220">тамбур-шлюзы, безопасные зоны (п. 7.14)</text>
            <text class="t mu" x="440" y="110">СП 7.13130, п. 7.20</text>
          </svg></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Общеобменная и клапаны НО</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Выключить</b></td><td>при пожаре — автоматически, по сигналу сигнализации или тушения; НО клапаны — закрыть (п. 6.24)</td></tr>
              <tr><td><b>Почему</b></td><td>иначе подаёт воздух огню и разносит дым по воздуховодам всего здания</td></tr>
              <tr><td><b>Весь объект</b></td><td>проект не решил частично — выключают всё от «Пожара» из любой зоны (СП 484, п. 7.7.4)</td></tr>
              <tr><td><b>Клапан с пружиной</b></td><td>питание держит открытым, сняли питание — закрылся (общая практика; Т8.6); положение прибор видит по концевикам (СП 484, п. 7.7.7). Частный случай: у венткамеры с общим с подпором воздухозабором — закрытие обесточиванием, контроль линий и положения обязателен (СП 7.13130, п. 6.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Дымоудаление и подпор</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Порядок</b></td><td>вытяжка раньше подпора на 20–30 с (п. 7.20): сначала тянет дым в шахту, потом подпор (объяснение — общая практика)</td></tr>
              <tr><td><b>Пуск</b></td><td>автоматически — от сигнализации или тушения; дистанционно — с пульта пожарной системы на посту (не с экрана диспетчеризации здания, Т5.2 — общая практика) и от УДП у эвакуационных выходов или в пожарных шкафах (п. 7.20)</td></tr>
              <tr><td><b>Где ДУ</b></td><td>коридоры без проветривания длиннее 15 м, коридоры зданий выше 28 м, у незадымляемых лестниц, атриумы (п. 7.2)</td></tr>
              <tr><td><b>Где подпор</b></td><td>шахты лифтов — в зданиях с незадымляемыми лестницами; шахты лифтов для пожарных — всегда; лестницы Н2, тамбур-шлюзы (п. 7.14); лифты 20–70 Па, Н2 20–150 Па (п. 7.16 б)</td></tr>
              <tr><td><b>НЗ клапаны</b></td><td>без питания остаются в положении «пожар» (п. 7.19)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="upzT">Хронометраж «Пожара»</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Зоны ДУ и безопасность</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ДУ — по первому сигналу</b><span>вторая зона сама — только если так в проекте, зоны независимы или вентиляторов хватает на обе и это не разнесёт дым; иначе — вручную или после сброса (СП 484, п. 7.7.6)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>ДУ от ИПР при нескольких зонах ДУ</b><span>нельзя (п. 7.7.9): кнопку нажали не там — откроется чужой клапан</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Обрыв одной линии</b><span>отказ не больше одного клапана, люка или вентилятора (п. 7.7.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Подпор вместе с вытяжкой</b><span>опережение вытяжки 20–30 с (п. 7.20)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Шкаф 400 В — электрик</b><span>группа не ниже III; слаботочник — сигнал 24 В на клеммы «Автомат», события на приборе (Т7.8); тепловые расцепители в ПДВ нельзя (п. 7.22)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: вентиляция при пожаре</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на наладке — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="fvQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="fvO"></div>
          <div class="mm-msg" id="fvMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="fvNext">🎲 Следующая ситуация</button></div>
        </details>
          </div>
        </details>
      </section>
      <section class="sec" id="upzlift">
        <details class="acc" data-acc="upzlift">
          <summary><span class="acc-t"><span class="eyebrow">Т4.10 · раздел 3 из 5 · лифты и двери</span>
          <h2>Лифты, двери, свет</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Лифт по «Пожару» едет на основной этаж, открывает двери и стоит; двери СКУД и турникеты открываются не дольше 10 с; эвакуационный свет включается.</b> ГОСТ 34442-2018; СП 3.13130.2026, пп. 7.2.4, 7.2.9. В станцию лифта — только лифтовая организация.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>«Пожарная опасность»</b></td><td>режим лифта: на основной назначенный этаж (обычно этаж главного входа; из подземной парковки — вверх), двери открыть, вызовы не принимать (ГОСТ 34442-2018)</td></tr>
            <tr><td><b>Основной посадочный этаж</b></td><td>этаж главного входа в здание (ГОСТ 34305-2017, п. 3.5); не всегда нижний — из подземной парковки лифт едет вверх</td></tr>
            <tr><td><b>Лифт для пожарных</b></td><td>фаза 1 — на основной этаж по сигналу, фаза 2 — пожарный управляет ключом из кабины (ГОСТ 34305-2017)</td></tr>
            <tr><td><b>СКУД, ППР</b></td><td>контроль доступа (Т4.6); Правила противопожарного режима (постановление № 1479)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: лифт по сигналу пожара</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Прибор выдаёт сухой контакт на клеммы станции управления лифтом. Лифт сбрасывает вызовы, без остановок едет на основной назначенный этаж, открывает двери и стоит. Обрыв провода тоже включает этот режим. Ехавший вверх лифт останавливается на ближайшем этаже, не открывая двери, и едет обратно к основному этажу.">
            <rect class="box" x="10" y="30" width="150" height="60" rx="6"/><text class="t b" x="85" y="57" text-anchor="middle">прибор</text><text class="t mu" x="85" y="80" text-anchor="middle">сухой контакт</text>
            <line x1="160" y1="60" x2="300" y2="60" stroke="currentColor" stroke-width="3"/><text class="t mu" x="230" y="50" text-anchor="middle">до клемм</text>
            <rect class="box" x="300" y="30" width="200" height="60" rx="6"/><text class="t b" x="400" y="57" text-anchor="middle">станция лифта</text><text class="t mu" x="400" y="80" text-anchor="middle">лифтовая организация</text>
            <rect class="box" x="600" y="20" width="60" height="200" rx="4"/>
            <rect class="box" x="610" y="180" width="40" height="34" rx="3"/><text class="t b" x="630" y="203" text-anchor="middle">1</text>
            <text class="t" x="690" y="200">основной этаж:</text><text class="t" x="690" y="222">двери открыты</text>
            <text class="t" x="10" y="140">вызовы и приказы — сброшены (п. 5.3.2)</text>
            <text class="t" x="10" y="166">едет без остановок на основной этаж; ехал вверх — встал, двери не открыл</text>
            <text class="t" x="10" y="192">на месте — двери открыты, команд не принимает (п. 5.3.6)</text>
            <text class="t b" x="10" y="226">обрыв провода = тоже «Пожарная опасность» (п. 5.2)</text>
          </svg></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Лифт: ГОСТ 34442-2018</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сигнал</b></td><td>сигнализация здания даёт электрический сигнал в систему управления лифта (п. 5.1.1); можно и ключом (пп. 5.1.3, 5.1.4)</td></tr>
              <tr><td><b>Куда</b></td><td>основной назначенный этаж, обычно посадочный; пожар на нём — альтернативный (п. 5.1.2)</td></tr>
              <tr><td><b>Обрыв</b></td><td>тоже включает режим (п. 5.2) — поэтому линия к лифту может быть без контроля (СП 484, п. 5.17)</td></tr>
              <tr><td><b>Вернуть</b></td><td>сняли сигнал пожара, лифтовая организация убедилась в исправности (п. 5.3.8)</td></tr>
              <tr><td><b>Почему на основной</b></td><td>шахта тянет дым, может пропасть питание — застрять в дыму; на основном этаже — выход наружу (общая практика; ТР ТС 011/2011, прил. 1, п. 1.31)</td></tr>
              <tr><td><b>Для пожарных</b></td><td>фаза 1 — на основной этаж, двери открыты; фаза 2 — ключ в кабине (ГОСТ 34305-2017, пп. 5.6.1, 5.6.2); подпор шахты (СП 7.13130, п. 7.14 б); линии — 2 ч в огне (СП 6.13130.2025, табл. 6.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Двери и свет</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Двери СКУД</b></td><td>открыть автоматически не дольше 10 с: эвакуационные двери, калитки, турникеты (СП 3.13130.2026, п. 7.2.9)</td></tr>
              <tr><td><b>Особый режим</b></td><td>разблокировка с пожарного поста не больше чем в два действия (п. 7.2.10)</td></tr>
              <tr><td><b>Изнутри без ключа</b></td><td>ППР, п. 26; турникеты, если нет другого пути, — с ручным открытием и фиксацией открытыми (п. 27 «а»; Т4.6)</td></tr>
              <tr><td><b>Противопожарные двери</b></td><td>держатель отпускает — доводчик закрывает (общая практика); линия без контроля, если обрыв закрывает (п. 5.17)</td></tr>
              <tr><td><b>Свет</b></td><td>эвакуационное включается само, рабочее не выключать (СП 3, п. 7.2.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Кто что делает</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Слаботочник — до клемм</b><span>сухой контакт прибора до клемм, указанных лифтовой организацией (общая практика)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>В станцию, шахту, машинное</b><span>только лифтовая организация: сигнализация — не её зона, а лифт — не твоя (ГОСТ 34442, сноска к п. 5.1.1; Т4.7)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Лифт пусть стоит, где был»</b><span>едет на назначенный этаж (п. 5.1.2)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Проверка дверей</b><span>вместе с охраной: от «Пожара» дверь открылась за ≤ 10 с, без «Пожара» — снова на замке (Т4.6)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: лифты и двери</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="fdQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="fdO"></div>
          <div class="mm-msg" id="fdMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="fdNext">🎲 Следующая ситуация</button></div>
        </details>
          </div>
        </details>
      </section>
      <section class="sec" id="upztush">
        <details class="acc" data-acc="upztush">
          <summary><span class="acc-t"><span class="eyebrow">Т4.10 · раздел 4 из 5 · тушение</span>
          <h2>Пуск тушения — обзорно</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Спринклер срабатывает сам, сигнализация ему для пуска не нужна. Газ, порошок, аэрозоль — только после алгоритма C, с табло «Газ — уходи!» и задержкой не меньше 10 с.</b> СП 484, раздел 7.6; СП 485.1311500.2020, п. 9.7.1. Баллоны и пусковые цепи — только обслуживающая организация.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>АУП</b></td><td>автоматическая установка пожаротушения</td></tr>
            <tr><td><b>Спринклер, дренчер</b></td><td>ороситель с тепловым замком — вскрывается сам; дренчер — открыт всегда, воду пускает прибор</td></tr>
            <tr><td><b>СПЖ</b></td><td>сигнализатор потока жидкости: пошла вода по трубе</td></tr>
            <tr><td><b>ГОТВ</b></td><td>газовое огнетушащее вещество</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: газ в серверной</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Первый извещатель — Внимание, ничего. Второй извещатель того же помещения — Пожар по алгоритму C. Включаются оповещение, табло Газ уходи, вентиляция стоп, клапаны закрыть. Задержка не меньше 10 секунд, потом выпуск газа. Если дверь открыта — Автоматика отключена, автоматического пуска нет.">
            <rect class="box" x="10" y="30" width="150" height="56" rx="6"/><text class="t b" x="85" y="54" text-anchor="middle">1-й ИП</text><text class="t mu" x="85" y="76" text-anchor="middle">«Внимание»</text>
            <rect class="box" x="190" y="30" width="150" height="56" rx="6"/><text class="t b" x="265" y="54" text-anchor="middle">2-й ИП</text><text class="t mu" x="265" y="76" text-anchor="middle">«Пожар» (C)</text>
            <line x1="340" y1="58" x2="370" y2="58" stroke="currentColor" stroke-width="3"/>
            <rect class="box" x="370" y="30" width="230" height="56" rx="6"/><text class="t b" x="485" y="54" text-anchor="middle">«Газ — уходи!»</text><text class="t mu" x="485" y="76" text-anchor="middle">СОУЭ, вентиляция стоп</text>
            <line x1="600" y1="58" x2="630" y2="58" stroke="currentColor" stroke-width="3"/>
            <rect class="box" x="630" y="30" width="190" height="56" rx="6"/><text class="t b" x="725" y="54" text-anchor="middle">задержка ≥ 10 с</text><text class="t mu" x="725" y="76" text-anchor="middle">→ выпуск</text>
            <text class="t b" x="10" y="140">дверь открыта → «Автоматика отключена»: автоматического пуска нет (СП 484, п. 7.6.3)</text>
            <text class="t" x="10" y="172">задержка = не меньше 10 с, эвакуации и закрытия клапанов (СП 485, п. 9.7.1)</text>
            <text class="t mu" x="10" y="204">от ИПР газ не пускают (п. 7.1.15); на ТО — блокировка пуска и имитаторы (Т6.4)</text>
            <text class="t mu" x="10" y="232">спринклер: тепловой замок вскрылся → вода → давление, СПЖ → насос (сигнализация не нужна)</text>
          </svg></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Вода: спринклер и дренчер</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Спринклер</b></td><td>срабатывает от тепла сам (СП 485, пп. 3.77, 3.88); сигналы сигнализации для пуска не нужны (СП 484, п. 7.3.1)</td></tr>
              <tr><td><b>Насос</b></td><td>перед пуском проверяет давление; достаточное — пуск отменяется (СП 485, п. 6.10.33); СПЖ — с задержкой, две контактные группы (п. 6.8.6)</td></tr>
              <tr><td><b>Сигнал от АУП</b></td><td>включает оповещение и ДУ (СП 484, пп. 7.1.4, 7.2.1, 7.7.1), открывает обводную задвижку (п. 7.3.3)</td></tr>
              <tr><td><b>Дренчер</b></td><td>пуск прибором — после алгоритма C или от своих средств обнаружения установки (пп. 7.4.1, 7.4.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Газ, порошок, аэрозоль</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Пуск</b></td><td>по зоне внутри зоны тушения, после алгоритма C (СП 484, пп. 7.6.1, 7.6.2); от ИПР — нет (п. 7.1.15)</td></tr>
              <tr><td><b>Дверь открыта</b></td><td>«Автоматика отключена» + табло над входом (п. 7.6.3); у модульных водяных и пенных табло только рекомендуются (п. 7.6.12)</td></tr>
              <tr><td><b>Табло</b></td><td>снаружи «Автоматика отключена», «Газ — не входить!»; изнутри «Газ — уходи!» (п. 7.6.5); СОУЭ здания нужна всё равно (п. 7.6.8)</td></tr>
              <tr><td><b>УДП</b></td><td>у каждого входа (п. 7.6.13); после нажатия — пуск после задержки (п. 7.6.14)</td></tr>
              <tr><td><b>Задержка</b></td><td>≥ 10 с от включения оповещения, на эвакуацию, вентиляцию, клапаны (СП 485, п. 9.7.1); прибор умеет ≥ 30 с шагом ≤ 10 с (ГОСТ Р 53325, п. 7.4.2 б)</td></tr>
              <tr><td><b>Режимы</b></td><td>автоматический, ручной, блокировка — по каждому направлению (п. 7.4.2 а)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><button type="button" class="preset" data-zk="upzG">Задержка пуска газа</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасность</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Баллоны, модули, пиропатроны</b><span>только обслуживающая организация (лицензия МЧС, Т6.4)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Проверки — на имитаторах</b><span>пуск заблокирован прибором, пусковые цепи отсоединены (Т6.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Ручной» насовсем</b><span>только на время ТО и ремонта, с мерами защиты (ППР, п. 55; Т6.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Задержка 10 с при клапанах 25 с</b><span>газ уйдёт в воздуховод: задержка не меньше закрытия клапанов (СП 485, п. 9.7.1)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: пуск тушения</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="fuQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="fuO"></div>
          <div class="mm-msg" id="fuMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="fuNext">🎲 Следующая ситуация</button></div>
        </details>
          </div>
        </details>
      </section>
      <section class="sec" id="upzlin">
        <details class="acc" data-acc="upzlin">
          <summary><span class="acc-t"><span class="eyebrow">Т4.10 · раздел 5 из 5 · контроль линий</span>
          <h2>Контроль линий и огнестойкость</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Каждую линию к исполнительному устройству прибор проверяет на обрыв и КЗ — «Неисправность» не дольше 100 с. Без контроля можно только линии, обрыв которых сам даёт безопасное состояние.</b> СП 484, п. 5.17 (изм. № 1); ГОСТ Р 53325-2012, п. 7.4.1 в; время в огне — СП 6.13130.2025, табл. 6.2.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Контроль линии</b></td><td>прибор всё время меряет ток через оконечный элемент: пропал — обрыв, большой — КЗ</td></tr>
            <tr><td><b>Оконечный элемент</b></td><td>резистор, диод или модуль в конце линии (у «Сигнал-20П» — 4,7 кОм и диод; у «С2000-КПБ» — модуль МПН)</td></tr>
            <tr><td><b>FR</b></td><td>огнестойкий кабель; время работы линии с крепежом — по ГОСТ Р 53316 (Т2.2)</td></tr>
            <tr><td><b>МПН, РЭ</b></td><td>модуль подключения нагрузки «Болида» (Т7.8); руководство по эксплуатации прибора</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: контроль и исключения</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Прибор управления, линия, исполнительное устройство и оконечный элемент. Обрыв или короткое замыкание — Неисправность не дольше 100 секунд, по радио 300 секунд. Без контроля можно: линии к нормально открытым клапанам, воротам и держателям дверей, если обрыв их закрывает; отключение вентиляции, музыки, бытового водоснабжения и энергоснабжения, если обрыв их выключает; сигнал лифтам, если обрыв переводит их в режим пожарной опасности. Пиропатроны — допускается контроль только на обрыв.">
            <rect class="box" x="10" y="30" width="110" height="56" rx="6"/><text class="t b" x="65" y="64" text-anchor="middle">ППУ</text>
            <line x1="120" y1="45" x2="560" y2="45" stroke="currentColor" stroke-width="2"/><line x1="120" y1="72" x2="560" y2="72" stroke="currentColor" stroke-width="2"/>
            <rect class="box" x="560" y="30" width="150" height="56" rx="6"/><text class="t" x="635" y="64" text-anchor="middle">нагрузка</text>
            <rect class="box" x="730" y="40" width="80" height="36" rx="4"/><text class="t b" x="770" y="64" text-anchor="middle">ОЭ</text>
            <text class="t mu" x="340" y="104" text-anchor="middle">обрыв ✂ или КЗ ═ → «Неисправность» ≤ 100 с (радио ≤ 300 с)</text>
            <text class="t b" x="10" y="146">Без контроля — только если обрыв сам даёт безопасное (СП 484, п. 5.17):</text>
            <text class="t" x="10" y="174">НО клапан, ворота, держатель двери → закрылись</text>
            <text class="t" x="10" y="200">отключение вентиляции, кондиционера, музыки, бытовой воды, энергоснабжения → выключились</text>
            <text class="t" x="10" y="226">сигнал лифтам, эскалаторам → «Пожарная опасность»</text>
            <text class="t mu" x="10" y="252">пиропатроны — допускается только на обрыв; пуск ДУ — всегда с контролем</text>
          </svg></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что требует норма</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>СП 484, п. 5.17</b></td><td>линии между приборами, к исполнительным и к инженерным системам — с автоматическим контролем; исключения — три случая со схемы</td></tr>
              <tr><td><b>Старая редакция</b></td><td>до 1 сентября 2025 г. без контроля можно было любые «нормально-замкнутые» линии управления — теперь нет</td></tr>
              <tr><td><b>ГОСТ Р 53325, п. 7.4.1 в</b></td><td>провод — обрыв и КЗ, радио и цифра — пропадание связи; ≤ 100 с, радио ≤ 300 с; пиропатроны и выше 150 В — можно только обрыв</td></tr>
              <tr><td><b>Единичная неисправность</b></td><td>пост не теряет контроль и ручное управление (п. 5.3); отказать может автоматическое или ручное управление только одной однотипной зоны, ручной пуск с прибора и УДП остаётся (п. 5.4)</td></tr>
              <tr><td><b>Как проверяют</b></td><td>у «Сигнал-20П» выключенную линию — малым током обратной полярности через 4,7 кОм (РЭ, п. 4.2.3); положение клапанов вентиляции — концевиками (СП 484, п. 7.7.7), задвижек тушения — п. 7.3.4</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Сколько работать в огне (табл. 6.2)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>СОУЭ</b></td><td>1,0 ч (меньше — не меньше расчётного времени эвакуации)</td></tr>
              <tr><td><b>Клапан, дымовой люк</b></td><td>0,25 ч</td></tr>
              <tr><td><b>Вентиляторы ДУ, подпора</b></td><td>как предел огнестойкости воздуховода (СП 7.13130)</td></tr>
              <tr><td><b>Лифты для пожарных</b></td><td>2,0 ч</td></tr>
              <tr><td><b>Эвакуационное освещение</b></td><td>1,0 ч — встроенная АКБ; проводка — не меньше предела огнестойкости конструкций (сноска 2)</td></tr>
              <tr><td><b>Без FR (п. 6.3)</b></td><td>безадресный шлейф; кольцо с ИКЗ; цепи НО клапанов с возвратной пружиной (г); питание приборов со своей АКБ</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Ошибки</h4></summary>
            <ul class="mistakes" aria-label="Правила и ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пуск ДУ без контроля</b><span>обрыв — вентилятор не пустится: опасное состояние (п. 5.17; Т7.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Без оконечного элемента</b><span>прибор видит «обрыв» или ничего (РЭ прибора; Т4.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>FR на пластиковых дюбелях</b><span>линия по ГОСТ Р 53316 не огнестойкая (Т2.2, Т2.5)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>На ПНР — обрыв и КЗ руками</b><span>только линии прибора 12–24 В, вдвоём со связью, пульт предупреждён (Т6.4); 230/400 В — электротехнический персонал (Т1.5, Т7.9); пуск тушения — на имитаторах</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>НО клапан без контроля линии</b><span>положение заслонки прибор всё равно видит по концевикам (СП 484, п. 7.7.7)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: нужен ли контроль и FR</h4></summary>
          <p class="note" style="margin:0 0 12px">Линия из проекта — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="fkQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="fkO"></div>
          <div class="mm-msg" id="fkMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="fkNext">🎲 Следующая линия</button></div>
        </details>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
