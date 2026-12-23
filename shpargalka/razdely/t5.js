// docs/shpargalka/razdely/t5.js — разделы уроков Т5 (поток А).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="rs485">
        <details class="acc" data-acc="rs485">
          <summary><span class="acc-t"><span class="eyebrow">Т5.1 · разделы 1–2 из 5 · пара и линия</span>
          <h2>RS-485: два провода, цепочка и терминаторы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>RS-485 — дорога, не язык.</b> Одна витая пара на всех, сигнал — разница между A и B, говорит один.
          Линия — цепочкой, терминаторы только на двух концах: у большинства приборов «Болида» 620 Ом, между A и B при выключенных приборах — 310 Ом.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>RS-485</b></td><td>интерфейс: как передавать данные по паре проводов (вольты, длина, сколько приборов)</td></tr>
            <tr><td><b>A, B</b></td><td>провода одной пары; сигнал — разница между ними. Названия у производителей бывают наоборот</td></tr>
            <tr><td><b>«0 В»</b></td><td>общий провод — минус питания приборов (Т2.4)</td></tr>
            <tr><td><b>РИП, АКБ</b></td><td>резервированный источник питания и его аккумулятор (Т2.1)</td></tr>
            <tr><td><b>Т, терминатор</b></td><td>согласующий резистор на конце линии: гасит «эхо»</td></tr>
            <tr><td><b>«С2000-ПИ»</b></td><td>повторитель «Болида»: продлевает линию, за ним — новая со своими концами</td></tr>
            <tr><td><b>РИП, ПНР</b></td><td>резервированный источник питания; пусконаладочные работы</td></tr>
            <tr><td><b>ИМ, РЭ</b></td><td>инструкция по монтажу; руководство по эксплуатации прибора</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: цепочка, звезда, отвод</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Правильно: цепочка. Терминатор на пульте С2000М, кабель идёт через блоки 1, 2, 3, второй терминатор на блоке 3. Неправильно: звезда — от пульта три луча к трём блокам, у линии четыре конца. Отвод от магистрали к блоку — у Болида не длиннее 50 метров, по Modbus не длиннее 20 метров.">
            <text class="t b" x="10" y="24" style="fill:var(--ok)">ПРАВИЛЬНО — цепочка: кабель заходит в прибор и выходит к следующему</text>
            <line x1="60" y1="70" x2="740" y2="70" stroke="var(--fg)" stroke-width="3"/>
            <rect class="box" x="20" y="52" width="100" height="36" rx="6"/><text class="t m" x="70" y="75" text-anchor="middle">«С2000М»</text>
            <rect class="box" x="220" y="52" width="90" height="36" rx="6"/><text class="t m" x="265" y="75" text-anchor="middle">блок 1</text>
            <rect class="box" x="410" y="52" width="90" height="36" rx="6"/><text class="t m" x="455" y="75" text-anchor="middle">блок 2</text>
            <rect class="box" x="640" y="52" width="90" height="36" rx="6"/><text class="t m" x="685" y="75" text-anchor="middle">блок 3</text>
            <rect x="58" y="30" width="24" height="18" rx="3" fill="var(--gold)"/><text class="t m" x="70" y="44" text-anchor="middle" style="fill:var(--on-gold)">Т</text>
            <rect x="673" y="30" width="24" height="18" rx="3" fill="var(--gold)"/><text class="t m" x="685" y="44" text-anchor="middle" style="fill:var(--on-gold)">Т</text>
            <text class="t m mu" x="96" y="44">← Т: 620 Ом, только на двух концах</text>
            <line x1="560" y1="70" x2="560" y2="110" stroke="var(--fg)" stroke-width="3"/><rect class="box" x="520" y="110" width="80" height="30" rx="6"/><text class="t m" x="560" y="130" text-anchor="middle">блок 4</text>
            <text class="t m mu" x="510" y="132" text-anchor="end">отвод: «Болид» ≤ 50 м, Modbus ≤ 20 м, без Т</text>
            <text class="t b" x="10" y="172" style="fill:var(--bad)">НЕПРАВИЛЬНО — звезда</text>
            <rect class="box" x="20" y="190" width="100" height="32" rx="6"/><text class="t m" x="70" y="211" text-anchor="middle">«С2000М»</text>
            <line x1="120" y1="206" x2="200" y2="206" stroke="var(--fg)" stroke-width="3"/>
            <line x1="200" y1="206" x2="300" y2="182" stroke="var(--fg)" stroke-width="3"/><line x1="200" y1="206" x2="300" y2="206" stroke="var(--fg)" stroke-width="3"/><line x1="200" y1="206" x2="300" y2="232" stroke="var(--fg)" stroke-width="3"/>
            <text class="t m" x="310" y="187">блок 1</text><text class="t m" x="310" y="211">блок 2</text><text class="t m" x="310" y="237">блок 3</text>
            <text class="t" x="400" y="200">четыре конца — эхо с каждого, а Т ставят два</text>
            <text class="t mu" x="400" y="226">у «Болида» — только через «С2000-ПИ» (ИМ, п. 4.1.2)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери линию RS-485</h4></summary>
          <p class="note" style="margin:0 0 12px">Линия «Болида»: пульт и три блока. Ставь терминаторы, меняй длину, отвод и питание — увидишь, кто отвечает,
            что покажет мультиметр между A и B (всё выключено) и почему.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Как проложена</span><div class="seg" id="rlTopo">
                <button type="button" data-v="c" aria-pressed="true">Цепочка</button><button type="button" data-v="s" aria-pressed="false">Звезда</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Перемычка терминатора (нажми, чтобы поставить или снять)</span><div class="seg" id="rlT">
                <button type="button" data-v="0" aria-pressed="true">«С2000М»</button><button type="button" data-v="1" aria-pressed="false">блок 1</button><button type="button" data-v="2" aria-pressed="false">блок 2</button><button type="button" data-v="3" aria-pressed="true">блок 3</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Питание</span><div class="seg" id="rlPsu">
                <button type="button" data-v="1" aria-pressed="true">Один РИП на всех</button><button type="button" data-v="2" aria-pressed="false">Блок 3 — свой РИП</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Провода между приборами</span><div class="seg" id="rl0">
                <button type="button" data-v="1" aria-pressed="true">A, B и «0 В»</button><button type="button" data-v="0" aria-pressed="false">Только A и B</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Блок 2</span><div class="seg" id="rlAB">
                <button type="button" data-v="0" aria-pressed="true">A и B как надо</button><button type="button" data-v="1" aria-pressed="false">A и B перепутаны</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="rlL">Длина линии: <b id="rlLv"></b></label><input id="rlL" type="range" min="100" max="4000" step="100" value="1200"></div>
              <div style="margin-top:10px" id="rlBrW"><label class="lbl" for="rlBr">Отвод к блоку 2: <b id="rlBrv"></b></label><input id="rlBr" type="range" min="0" max="100" step="5" value="0"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 200" role="img" aria-label="Линия: пульт С2000М и три блока; золотые метки Т — терминаторы; рамка блока зелёная — отвечает, жёлтая — сбоит, красная — молчит."><g id="rlG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="rlR"></b><span>между A и B, всё выключено</span></div>
                <div><b class="txt" id="rlN"></b><span>терминаторов</span></div>
                <div><b class="txt" id="rlS"></b><span>связь</span></div>
              </div>
              <div class="mm-msg" id="rlMsg" aria-live="polite"></div>
              <div style="margin-top:12px"><button type="button" class="preset" id="rlRnd">🎲 Линия с ошибкой — найди её</button> <button type="button" class="preset" id="rlOk">↺ Как надо</button></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Числа линии</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сигнал</b></td><td>передатчик ≥ 1,5 В разницы на 54 Ом, приёмнику хватает 0,2 В; общий сдвиг −7…+12 В (TI SLLA272)</td></tr>
              <tr><td><b>Длина</b></td><td>«Болид», терминаторы 620 Ом: 3 000 м при 0,5 мм² и больше, 2 800 м при 0,35, 2 000 м при 0,2; с 120 Ом на конце — 2 200 и 1 200 м (РЭ «С2000М» 2022, п. 2.2.4.1; в ИМ 2017 для 0,2 мм² — сразу 1 200 м); ориентир стандарта ~1 200 м при 100 кбит/с; Modbus — 1 000 м до 9 600 бит/с</td></tr>
              <tr><td><b>Провод</b></td><td>«Болид»: каждый провод от пульта до дальнего прибора ≤ 200 Ом (руководство «С2000М», п. 2.1.2)</td></tr>
              <tr><td><b>Приборов</b></td><td>«С2000М» — до 127; стандарт — 32 единичные нагрузки (Modbus — 32 без повторителя)</td></tr>
              <tr><td><b>Отвод</b></td><td>«Болид» ≤ 50 м, длиннее и «звезда» — через «С2000-ПИ»; Modbus ≤ 20 м; на отводе Т нет</td></tr>
              <tr><td><b>Терминатор</b></td><td>у большинства приборов «Болида» 620 Ом (у блоков — перемычка у A, B: с завода стоит, снять у всех, кроме крайних; у пульта «С2000М» по РЭ 2022 встроен; у «С2000-К», «С2000-КС» — резистор из комплекта), у «С2000-Ethernet» — 150 Ом; автоматика обычно 120 Ом; Modbus — 150 Ом или 120 Ом + 1 нФ</td></tr>
              <tr><td><b>Экран</b></td><td>«Болид» — при сильных помехах (Т2.4); Modbus — обязателен, заземлён на одном конце (V1.02, п. 3.6)</td></tr>
              <tr><td><b>Кабель</b></td><td>витая пара, у «Болида» с 100 м — обязательно (ИМ, п. 4.1.1); 300 мм от силовых (СП 6.13130.2025, п. 6.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Проверка мультиметром на ПНР</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Все приборы выключены</b></td><td>иначе прибор покажет их вольты, а не омы. На ПНР — до постановки на дежурство</td></tr>
              <tr><td><b>Работающий объект</b></td><td>не сам: по согласованию с ответственным, предупредив пульт; выключать штатно — выключатель РИП и его АКБ; 230 В не трогать (Т2.1); группа не ниже II (РЭ «Сигнал-20П», п. 5.1.1)</td></tr>
              <tr><td><b>310 Ом</b></td><td>два по 620 — норма («Болид»); у 120 Ом норма ≈ 60 Ом</td></tr>
              <tr><td><b>620 Ом</b></td><td>терминатор один — на втором конце забыли перемычку</td></tr>
              <tr><td><b>≈ 207 Ом</b></td><td>три — лишний у прибора не на конце. В середине стоит пульт «С2000М» версии 3.x — в нём встроен терминатор: отсоедини от пульта A и B и перемерь, 310 Ом — всё в порядке</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Сколько терминаторов по омам: <button type="button" class="preset" data-zk="rsT">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>A и B — одна пара</b><span>иначе помеха не вычитается (Т1.7, Т2.4)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Разные РИП — «0 В» соединить</b><span>свободной парой или незаземлённым экраном (ИМ «С2000М», п. 4.1.5); сам «0 В» не заземлять, в крайнем случае — в одной точке (Т2.4). У Modbus общий провод Common — с землёй в одной точке, обычно у мастера (V1.02, п. 3.4.4); у своих приборов — по паспорту</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Перепутал A и B — не страшно</b><span>прибор просто молчит; при снятом питании поменять местами (РЭ «С2000-Ethernet», табл. 14)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Терминатор на каждом приборе</b><span>омы делятся (Т1.3), передатчик не вытягивает</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Звезда» от пульта</b><span>много концов — эхо; только через «С2000-ПИ»</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Между зданиями — развязка</b><span>«С2000-ПИ» с гальванической развязкой или оптика: у зданий разные «земли»; «0 В» по разные стороны развязки не объединять (РЭ «С2000М», п. 2.2.4.1; Т7.2)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="mbadr">
        <details class="acc" data-acc="mbadr">
          <summary><span class="acc-t"><span class="eyebrow">Т5.1 · раздел 3 из 5 · адреса и опрос</span>
          <h2>Адреса, скорость, опрос: один мастер, один язык</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Мастер спрашивает по очереди, отвечает тот, чей адрес.</b> Скорость, формат и протокол — одинаковые
          у всех, адрес — у каждого свой. Новые приборы — по одному: с завода адрес у всех один (у «Болида» 127).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Мастер, ведомый</b></td><td>кто спрашивает (пульт, контроллер, SCADA) и кто только отвечает</td></tr>
            <tr><td><b>бит/с</b></td><td>скорость: битов в секунду — 9 600, 19 200</td></tr>
            <tr><td><b>8N1, 8E1</b></td><td>8 бит данных, без чётности / с проверкой на чётность, 1 стоп-бит</td></tr>
            <tr><td><b>Протокол</b></td><td>язык линии: «Орион» у «Болида», Modbus у автоматики, свой у ОВЕН с завода</td></tr>
            <tr><td><b>SCADA</b></td><td>программа диспетчера (Т5.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: мастер опрашивает</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Мастер спрашивает прибор 3 — слышат все, отвечает только прибор 3. Мастер спрашивает прибор 4 — тишина, ждёт таймаут, спрашивает ещё раз и сообщает потерю связи. Одинаково у всех: скорость, формат, протокол. Разное: адрес.">
            <text class="t" x="10" y="30">мастер ──▶ «Прибор 3, что у тебя?»</text><text class="t m mu" x="440" y="30">слышат все, отвечает только адрес 3</text>
            <text class="t" x="10" y="58">прибор 3 ──▶ «Я 3: всё в норме»</text>
            <text class="t" x="10" y="86">мастер ──▶ «Прибор 4, что у тебя?»   … тишина … таймаут … ещё раз</text>
            <text class="t b" x="10" y="114" style="fill:var(--bad)">«потеря связи с прибором 4»</text><text class="t m mu" x="300" y="114">так «С2000М» сообщает о блоке (Т4.0)</text>
            <text class="t b" x="10" y="160" style="fill:var(--ok)">ОДИНАКОВО у всех:</text><text class="t" x="200" y="160">скорость · формат (8N1, 8E1) · протокол · один мастер</text>
            <text class="t b" x="10" y="190" style="fill:var(--warn)">РАЗНОЕ:</text><text class="t" x="200" y="190">адрес — «Болид» 1–127 (с завода 127), Modbus 1–247, 0 — «всем»</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: нет связи — что проверить</h4></summary>
          <p class="note" style="margin:0 0 12px">Что случилось на линии — выбери, где искать. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="mbqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="mbqO"></div>
          <div class="mm-msg" id="mbqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mbqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Пропала связь — где искать</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>У всех</b></td><td>общее: кабель у мастера, настройки его порта, питание, «0 В»</td></tr>
              <tr><td><b>У одного</b></td><td>его адрес, скорость, клеммы, отвод</td></tr>
              <tr><td><b>После нового прибора</b></td><td>одинаковый адрес или лишний терминатор на новом</td></tr>
              <tr><td><b>То есть, то нет</b></td><td>два прибора с одним адресом, помеха, терминаторы</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Заводские настройки — примеры</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>«Болид», «Орион»</b></td><td>классический — 9 600 бит/с, без чётности, новые версии быстрее (РЭ прибора); адрес 127 (РЭ «С2000-ПП», п. 2.3; РЭ «Сигнал-20П», табл. 5.1)</td></tr>
              <tr><td><b>Modbus RTU по спецификации</b></td><td>19 200 бит/с, 8E1; обязательны 9 600 и 19 200 (V1.02, пп. 2.5.1, 3.2)</td></tr>
              <tr><td><b>ОВЕН МВ110-224.2А</b></td><td>9 600, 8N1, адрес 16, протокол ОВЕН — Modbus включают в настройках (РЭ, табл. 7.1)</td></tr>
              <tr><td><b>Твой прибор</b></td><td>только паспорт и меню; записать в таблицу линии: прибор — адрес — скорость — формат</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Новые приборы — по одному</b><span>«другие приборы … отключены от интерфейса» (РЭ «Сигнал-20П», п. 5.1.4)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Одна линия — один мастер, один протокол</b><span>события «Болида» в Modbus — через «С2000-ПП»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Modbus-счётчик на линию «Болида»</b><span>«раз там RS-485» — языки разные, мастеров два</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сменить скорость только мастеру</b><span>приборы перестанут понимать — выглядит как обрыв</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="modbus">
        <details class="acc" data-acc="modbus">
          <summary><span class="acc-t"><span class="eyebrow">Т5.1 · раздел 4 из 5 · Modbus RTU</span>
          <h2>Modbus RTU: регистры, функции, кадр</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Регистр — ячейка с номером, в ней число 0–65 535.</b> Что это за число — карта регистров в паспорте:
          множитель и знак. 03 — прочитать, 06 и 16 — записать. Ответ-ошибка — связь есть; тишина — линия или настройки.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>RTU</b></td><td>Modbus по RS-485: адрес, функция, данные, CRC</td></tr>
            <tr><td><b>CRC</b></td><td>контрольная сумма — 2 байта в конце кадра, младший первым</td></tr>
            <tr><td><b>0x, hex</b></td><td>шестнадцатеричная запись: 0–9 и A–F; байт 00…FF (0…255)</td></tr>
            <tr><td><b>int16, uint16</b></td><td>целое со знаком (−32 768…32 767) / без знака (0…65 535)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: запрос 03 и ответ</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Запрос мастера: адрес 05, функция 03, с какого регистра 00 00, сколько 00 02, CRC. Ответ прибора: 05, 03, 04 байта, регистр 0 равен 00 E6, то есть 230, по паспорту умножить на 0,1 — 23,0 градуса; регистр 1 равен 01 2C, то есть 300 — 30,0 процента; CRC.">
            <text class="t b" x="10" y="26">ЗАПРОС мастера: прочитай у прибора 5 два регистра с 0</text>
            <rect class="box" x="10" y="38" width="90" height="34" rx="4"/><text class="t m" x="55" y="60" text-anchor="middle">05 адрес</text>
            <rect class="box" x="104" y="38" width="110" height="34" rx="4"/><text class="t m" x="159" y="60" text-anchor="middle">03 функция</text>
            <rect class="box" x="218" y="38" width="160" height="34" rx="4"/><text class="t m" x="298" y="60" text-anchor="middle">00 00 с какого</text>
            <rect class="box" x="382" y="38" width="160" height="34" rx="4"/><text class="t m" x="462" y="60" text-anchor="middle">00 02 сколько</text>
            <rect class="box" x="546" y="38" width="90" height="34" rx="4"/><text class="t m" x="591" y="60" text-anchor="middle">CRC</text>
            <text class="t b" x="10" y="108">ОТВЕТ прибора 5</text>
            <rect class="box" x="10" y="120" width="90" height="34" rx="4"/><text class="t m" x="55" y="142" text-anchor="middle">05</text>
            <rect class="box" x="104" y="120" width="110" height="34" rx="4"/><text class="t m" x="159" y="142" text-anchor="middle">03</text>
            <rect class="box" x="218" y="120" width="100" height="34" rx="4"/><text class="t m" x="268" y="142" text-anchor="middle">04 байта</text>
            <rect class="box" x="322" y="120" width="160" height="34" rx="4" style="stroke:var(--ok)"/><text class="t m" x="402" y="142" text-anchor="middle">00 E6 регистр 0</text>
            <rect class="box" x="486" y="120" width="160" height="34" rx="4" style="stroke:var(--warn)"/><text class="t m" x="566" y="142" text-anchor="middle">01 2C регистр 1</text>
            <rect class="box" x="650" y="120" width="90" height="34" rx="4"/><text class="t m" x="695" y="142" text-anchor="middle">CRC</text>
            <text class="t" x="10" y="190" style="fill:var(--ok)">00 E6 = 0 × 256 + 230 = 230 → паспорт «× 0,1 °C» → 23,0 °C</text>
            <text class="t" x="10" y="216" style="fill:var(--warn)">01 2C = 1 × 256 + 44 = 300 → «× 0,1 %» → 30,0 %</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: прочитай ответ Modbus</h4></summary>
          <p class="note" style="margin:0 0 12px">Настоящие кадры с контрольной суммой: что ответил прибор? Почему — появится сразу. Каждый раз — новые числа.</p>
          <div class="mm-msg warn" id="mbrQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="mbrO"></div>
          <div class="mm-msg" id="mbrMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mbrNext">🎲 Следующий кадр</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Таблицы и функции</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Holding registers</b></td><td>числа: читать <b>03</b> (до 125), писать <b>06</b> — один, <b>16</b> — до 123</td></tr>
              <tr><td><b>Input registers</b></td><td>числа, только читать — <b>04</b></td></tr>
              <tr><td><b>Coils</b></td><td>биты выходов: читать 01, писать 05, 15</td></tr>
              <tr><td><b>Discrete inputs</b></td><td>биты входов: только читать 02</td></tr>
              <tr><td><b>«40001»</b></td><td>= регистр хранения 0 в кадре; в спецификации — «элемент X по адресу X − 1» (V1.1b3, п. 4.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Ответ-ошибка или тишина</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>83 01</b></td><td>функции нет — 03 или 04 по паспорту</td></tr>
              <tr><td><b>83 02</b></td><td>регистра нет — «0» или «40001», карта регистров</td></tr>
              <tr><td><b>83 03 / 04</b></td><td>недопустимое значение / сбой прибора</td></tr>
              <tr><td><b>83 0A / 0B</b></td><td>отвечает шлюз: нет пути / прибор за шлюзом не ответил — линия RS-485 за шлюзом</td></tr>
              <tr><td><b>Тишина</b></td><td>линия, адрес, скорость, формат; испорченную CRC прибор молча выбрасывает (V1.02, п. 2.6)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Число из регистра и время опроса</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>hex → число</b></td><td>старший байт × 256 + младший: 01 2C = 300</td></tr>
              <tr><td><b>Со знаком</b></td><td>больше 32 767 → минус 65 536: FF F6 = 65 526 → −10</td></tr>
              <tr><td><b>Множитель</b></td><td>× 0,1 — одна цифра после запятой; у ОВЕН МВ110 — делить на 10^dP, dP — в соседнем регистре (РЭ, п. 8.3)</td></tr>
              <tr><td><b>Символ</b></td><td>11 бит (8N1 — 10, бывает часто); пауза между кадрами 3,5 символа, быстрее 19 200 — 1,75 мс</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Число из регистра: <button type="button" class="preset" data-zk="regV">Посчитать</button> · Круг опроса: <button type="button" class="preset" data-zk="mbT">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Читать (03, 04) — безопасно</b><span>ничего не меняет</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Писать (06, 16) на работающем объекте «проверить»</b><span>только по согласованию с ответственным и по карте регистров</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Число без паспорта</b><span>230 — это 23,0 °C, 230 В или 230 часов?</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Ошибка 02 — «обрыв»</b><span>ответ пришёл — значит, связь есть</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="mbtcp">
        <details class="acc" data-acc="mbtcp">
          <summary><span class="acc-t"><span class="eyebrow">Т5.1 · раздел 5 из 5 · Modbus TCP</span>
          <h2>Modbus TCP: тот же Modbus по сети, шлюз к RS-485</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>IP-адрес + порт 502 + Unit ID.</b> Регистры и функции те же, вместо адреса и CRC — заголовок из 7 байт.
          За шлюзом — обычный RS-485 со всеми его правилами. Паролей нет: 502 в интернет не выставляют.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>TCP</b></td><td>правила доставки данных в сети: сама следит, чтобы ничего не потерялось</td></tr>
            <tr><td><b>IP-адрес, порт</b></td><td>номер прибора в сети (Т3.1); номер «службы» на нём: 80, 554 (Т3.2), Modbus — 502</td></tr>
            <tr><td><b>Unit ID</b></td><td>номер прибора за шлюзом = его адрес на RS-485</td></tr>
            <tr><td><b>MBAP</b></td><td>Modbus Application Protocol header — заголовок Modbus TCP, 7 байт</td></tr>
            <tr><td><b>UDP, VLAN</b></td><td>доставка «без проверки» (быстрее, потерю никто не заметит); виртуальная сеть в коммутаторе (Т3.2)</td></tr>
            <tr><td><b>Шлюз</b></td><td>переводчик Modbus TCP ↔ RTU: в сети со своим IP, за ним — линия RS-485</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: прибор в сети и шлюз</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Ноутбук или SCADA 192.168.1.10 через коммутатор связан со счётчиком Modbus TCP 192.168.1.50 порт 502 и со шлюзом 192.168.1.60 порт 502. За шлюзом линия RS-485 с терминаторами и приборами 1, 2, 3 — их Unit ID равны адресам на линии. Кадр TCP: заголовок 7 байт с Unit ID, функция, данные, CRC нет.">
            <rect class="box" x="10" y="30" width="150" height="44" rx="6"/><text class="t m" x="85" y="50" text-anchor="middle">ноутбук / SCADA</text><text class="t m mu" x="85" y="68" text-anchor="middle">192.168.1.10</text>
            <line x1="160" y1="52" x2="260" y2="52" stroke="var(--fg)" stroke-width="3"/>
            <rect class="box" x="260" y="30" width="110" height="44" rx="6"/><text class="t m" x="315" y="57" text-anchor="middle">коммутатор</text>
            <line x1="370" y1="42" x2="470" y2="30" stroke="var(--fg)" stroke-width="3"/><line x1="370" y1="64" x2="470" y2="96" stroke="var(--fg)" stroke-width="3"/>
            <rect class="box" x="470" y="10" width="340" height="40" rx="6"/><text class="t m" x="640" y="35" text-anchor="middle">счётчик Modbus TCP 192.168.1.50 : 502</text>
            <rect class="box" x="470" y="76" width="340" height="40" rx="6"/><text class="t m" x="640" y="101" text-anchor="middle">шлюз TCP ↔ RTU 192.168.1.60 : 502</text>
            <line x1="640" y1="116" x2="640" y2="150" stroke="var(--fg)" stroke-width="3" stroke-dasharray="6 4"/><text class="t m mu" x="650" y="138">RS-485</text>
            <line x1="250" y1="160" x2="810" y2="160" stroke="var(--fg)" stroke-width="3"/>
            <text class="t m" x="270" y="185">прибор 1 · Unit ID 1</text><text class="t m" x="450" y="185">прибор 2 · Unit ID 2</text><text class="t m" x="630" y="185">прибор 3 · Unit ID 3</text>
            <text class="t" x="10" y="160">за шлюзом — RS-485:</text>
            <text class="t m" x="10" y="218">TCP: [заголовок 7 байт, Unit ID] [функция] [данные] — CRC нет · RTU: [адрес] [функция] [данные] [CRC]</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: подключись по сети</h4></summary>
          <p class="note" style="margin:0 0 12px">Ноутбук, программа-мастер и прибор в сети — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="mtQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="mtO"></div>
          <div class="mm-msg" id="mtMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="mtNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что вписать в программу-мастер</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>IP</b></td><td>прибора или шлюза; ноутбук — в той же подсети (Т3.1)</td></tr>
              <tr><td><b>Порт</b></td><td>502 (Modbus TCP V1.0b, п. 3.1.3), другой — только по паспорту</td></tr>
              <tr><td><b>Unit ID</b></td><td>за шлюзом — адрес на RS-485; прибор прямо в сети — 255 (0xFF) или 0 по спецификации (п. 4.4.1), точнее — паспорт</td></tr>
              <tr><td><b>Функция, регистр</b></td><td>из карты регистров (раздел 4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Проверка снизу вверх</h4></summary>
            <ol class="mistakes steps">
              <li><span class="n">1</span><div><b>Огонёк порта</b><span>нет — кабель, разъём (Т3.3)</span></div></li>
              <li><span class="n">2</span><div><b>Свой IP в той же подсети</b><span>Т3.1</span></div></li>
              <li><span class="n">3</span><div><b>ping прибора</b><span>нет — адрес, маска, VLAN (Т3.2, Т3.4)</span></div></li>
              <li><span class="n">4</span><div><b>Подключение к :502</b><span>нет — Modbus TCP в приборе выключен или другой порт</span></div></li>
              <li><span class="n">5</span><div><b>Запрос 03</b><span>ошибка — функция, регистр, Unit ID; ошибка 0B, 0A или тишина за шлюзом — линия RS-485</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Порт 502 в интернет</b><span>паролей нет — кто достучался, тот и запишет; доступ — как решат проект и владелец сети</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сканировать чужую сеть</b><span>только свою и с разрешения (Т3.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«С2000-Ethernet» — это Modbus TCP»</b><span>нет: TCP и порта 502 нет, он прозрачно возит байты RS-485 по UDP (РЭ, п. 1.1, табл. 1); Modbus для SCADA — «С2000-ПП»</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>За шлюзом — обычный RS-485</b><span>цепочка, терминаторы, адреса, одна скорость</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
      <section class="sec" id="dzsig">
        <details class="acc" data-acc="dzsig">
          <summary><span class="acc-t"><span class="eyebrow">Т5.2 · разделы 1–2 из 4 · диспетчер и сигналы</span>
          <h2>Диспетчеризация: что видит диспетчер и какие сигналы идут</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Регулирует контроллер в щите, диспетчер — смотрит и при необходимости командует.</b> От датчиков и насосов в
          контроллер идут DI и AI, из него — DO и AO; счётчики читают по RS-485. SCADA опрашивает контроллеры (Т5.1) и рисует мнемосхему,
          аварии, тренды и журнал.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>SCADA</b></td><td>программа диспетчера: опрос, мнемосхема, аварии, тренды, журнал (Supervisory Control And Data Acquisition)</td></tr>
            <tr><td><b>АРМ</b></td><td>автоматизированное рабочее место — компьютер диспетчера с SCADA</td></tr>
            <tr><td><b>DI, DO / AI, AO</b></td><td>дискретный вход, выход («да — нет») / аналоговый вход, выход (число) — Т8.1</td></tr>
            <tr><td><b>Тег</b></td><td>одно значение в SCADA: «T подачи ИТП-1», «Н1 авария»</td></tr>
            <tr><td><b>ИТП, ПЧ</b></td><td>индивидуальный тепловой пункт; преобразователь частоты (частотник, Т7.8)</td></tr>
            <tr><td><b>Сухой контакт</b></td><td>контакт реле без своего напряжения: вход контроллера сам подаёт ток через него</td></tr>
            <tr><td><b>НЗ, НР</b></td><td>нормально замкнутый, нормально разомкнутый контакт (Т1.8)</td></tr>
            <tr><td><b>ТС, ППКП</b></td><td>термосопротивление (Т8.4); прибор приёмно-контрольный пожарный (Т4.0)</td></tr>
            <tr><td><b>RS-485, Modbus, M-Bus</b></td><td>пара проводов и протокол обмена числами (Т5.1); M-Bus — отдельная шина счётчиков (Т8.5)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от датчика до экрана</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева поле: датчики, насосы, клапаны. Они подключены к контроллерам в щитах ИТП и вентиляции через входы и выходы DI, DO, AI, AO. Счётчики — по RS-485. Контроллеры через шлюз и сеть Modbus TCP связаны с компьютером диспетчера, где SCADA рисует мнемосхему, аварии и тренды.">
            <rect class="box" x="20" y="30" width="180" height="150" rx="6"/><text class="t b" x="110" y="58" text-anchor="middle">ПОЛЕ</text>
            <text class="t m mu" x="35" y="88">датчики → AI</text><text class="t m mu" x="35" y="112">контакты → DI</text><text class="t m mu" x="35" y="136">← DO пуск</text><text class="t m mu" x="35" y="160">← AO клапан, ПЧ</text>
            <line x1="200" y1="105" x2="260" y2="105" stroke="var(--muted)" stroke-width="3"/>
            <rect class="box" x="260" y="30" width="190" height="150" rx="6" style="stroke:var(--gold)"/><text class="t b" x="355" y="58" text-anchor="middle">КОНТРОЛЛЕР</text>
            <text class="t m mu" x="275" y="88">в щите ИТП,</text><text class="t m mu" x="275" y="112">вентиляции</text><text class="t m" x="275" y="146" style="fill:var(--gold)">регулирует сам</text>
            <line x1="450" y1="105" x2="530" y2="105" stroke="var(--muted)" stroke-width="3" stroke-dasharray="6 4"/><text class="t m mu" x="455" y="95">Modbus</text>
            <rect class="box" x="530" y="30" width="250" height="150" rx="6" style="stroke:var(--ok)"/><text class="t b" x="655" y="58" text-anchor="middle">SCADA (АРМ)</text>
            <text class="t m mu" x="545" y="88">мнемосхема, аварии,</text><text class="t m mu" x="545" y="112">тренды, журнал</text><text class="t m" x="545" y="146" style="fill:var(--ok)">смотрит, командует</text>
            <text class="t m mu" x="20" y="212">пожарная автоматика — своя, посторонних функций не выполняет (СП 484.1311500.2020, п. 5.21),</text><text class="t m mu" x="20" y="236">кроме управления через общие исполнительные устройства: водоснабжение, проветривание</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой сигнал куда</h4></summary>
          <p class="note" style="margin:0 0 12px">Какой вход или выход контроллера нужен этому сигналу? Почему — появится сразу.</p>
          <div class="mm-msg warn" id="d5sQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="d5sO"></div>
          <div class="mm-msg" id="d5sMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="d5sNext">🎲 Следующий сигнал</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Сигналы: что куда</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>DI</b></td><td>работа и авария насоса, ПЧ; реле перепада «фильтр»; термостат защиты от замерзания; затопление; дверь; «Пожар» от ППКП</td></tr>
              <tr><td><b>DO</b></td><td>пуск насоса, вентилятора (через реле → контактор, Т7.8); «больше» и «меньше» трёхпозиционному приводу (Т8.6). Транзисторный 24 В — через промежуточное реле; на релейных выходах может быть 230 В</td></tr>
              <tr><td><b>AI</b></td><td>температуры, давления 4–20 мА или ТС напрямую (Т8.2–Т8.4); положение клапана</td></tr>
              <tr><td><b>AO</b></td><td>задание частоты ПЧ, аналоговый привод клапана — 0–10 В или 4–20 мА</td></tr>
              <tr><td><b>RS-485, M-Bus</b></td><td>тепловычислитель, электросчётчик, ПЧ — много чисел по одной паре (Т5.1); M-Bus — другая шина (Т8.5)</td></tr>
              <tr><td><b>Авария — НЗ</b></td><td>обрыв провода тоже станет «аварией» (Т8.2, раздел 5)</td></tr>
              <tr><td><b>Запас</b></td><td>10–20 % свободных входов и выходов (общая практика)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Входы и выходы: <button type="button" class="preset" data-zk="ioCount">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Диспетчер регулирует»</b><span>регулирует контроллер на месте; без связи ИТП работает</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Вход и выход наоборот</b><span>направление — от контроллера: «пуск насоса» — DO, «насос работает» — DI</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сигнал «работа» с самоподхвата</b><span>230 В в слаботочной линии — нужен отдельный сухой контакт (Т7.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Авария на НР-контакте</b><span>обрыв не виден — НЗ</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Пожар» только через SCADA</b><span>вентиляцию по пожару отключает сама пожарная автоматика (СП 7.13130.2013, п. 6.24); упал сервер — пожар всё равно отработан (Т6.4)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="dzavar">
        <details class="acc" data-acc="dzavar">
          <summary><span class="acc-t"><span class="eyebrow">Т5.2 · разделы 3–4 из 4 · ИТП, вентиляция и аварии</span>
          <h2>ИТП, вентиляция, учёт и аварии на экране диспетчера</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Авария — это вопрос «что сломалось», а не «что нажать».</b> Квитировать — значит «увидел», не «починил». Серые
          цифры — нет связи, последние данные. Обрыв датчика — не «0 °C». Команды издалека — только понимая причину.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИТП</b></td><td>индивидуальный тепловой пункт: готовит отопление и горячую воду для дома (Т8.1)</td></tr>
            <tr><td><b>Мнемосхема</b></td><td>картинка объекта на экране с текущими значениями и состоянием</td></tr>
            <tr><td><b>Квитировать</b></td><td>подтвердить аварию: «увидел, принял»</td></tr>
            <tr><td><b>Тренд</b></td><td>график значения во времени из архива</td></tr>
            <tr><td><b>АВР насосов</b></td><td>автоматическое включение резервного насоса, если основной встал</td></tr>
            <tr><td><b>ГВС</b></td><td>горячее водоснабжение</td></tr>
            <tr><td><b>Калорифер</b></td><td>водяной нагреватель воздуха в приточной установке</td></tr>
            <tr><td><b>АРМ, ПЧ, КИПиА</b></td><td>компьютер диспетчера; частотник (Т7.8); контрольно-измерительные приборы и автоматика</td></tr>
            <tr><td><b>ТР ТС</b></td><td>технический регламент Таможенного союза</td></tr>
            <tr><td><b>Modbus TCP, ping, Unit ID</b></td><td>Modbus по сети; проверка связи; адрес прибора за шлюзом (Т5.1)</td></tr>
            <tr><td><b>СП 510, СП 60, СП 30</b></td><td>тепловые пункты; отопление и вентиляция; водопровод — что передают диспетчеру</td></tr>
            <tr><td><b>ПП № 1034, № 890</b></td><td>учёт тепла; «умные» электросчётчики</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что делать при аварии</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Авария на экране: сначала квитировать, затем понять, что сломалось — по значениям, трендам и журналу; потом сообщить дежурному или выехать; команды издалека — только по инструкции и понимая причину; после устранения авария уходит из списка.">
            <rect class="box" x="20" y="40" width="160" height="70" rx="6" style="stroke:var(--bad)"/><text class="t b" x="100" y="70" text-anchor="middle">АВАРИЯ</text><text class="t m mu" x="100" y="94" text-anchor="middle">звук, красный</text>
            <line x1="180" y1="75" x2="210" y2="75" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="210" y="40" width="160" height="70" rx="6"/><text class="t b" x="290" y="70" text-anchor="middle">КВИТИРОВАТЬ</text><text class="t m mu" x="290" y="94" text-anchor="middle">«увидел»</text>
            <line x1="370" y1="75" x2="400" y2="75" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="400" y="40" width="180" height="70" rx="6" style="stroke:var(--gold)"/><text class="t b" x="490" y="70" text-anchor="middle">ПОНЯТЬ</text><text class="t m mu" x="490" y="94" text-anchor="middle">значения, тренд</text>
            <line x1="580" y1="75" x2="610" y2="75" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="610" y="40" width="170" height="70" rx="6" style="stroke:var(--ok)"/><text class="t b" x="695" y="70" text-anchor="middle">СООБЩИТЬ</text><text class="t m mu" x="695" y="94" text-anchor="middle">дежурному, выезд</text>
            <text class="t m" x="20" y="150" style="fill:var(--warn)">команда издалека — только по инструкции и понимая причину</text>
            <text class="t m mu" x="20" y="180">авария уходит из списка, когда устранена причина, а не когда квитирована</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: авария на ИТП — что видит диспетчер</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ситуацию — увидишь мнемосхему и список аварий. Ответь, что делать. Сценарии учебные; на объекте порядок — по инструкции диспетчера.</p>
          <div class="seg" id="d5aS">
            <button type="button" data-v="norm" aria-pressed="true">Норма</button><button type="button" data-v="pump" aria-pressed="false">Встал насос</button><button type="button" data-v="sens" aria-pressed="false">Обрыв датчика</button><button type="button" data-v="link" aria-pressed="false">Нет связи</button><button type="button" data-v="hot" aria-pressed="false">Перегрев ГВС</button><button type="button" data-v="leak" aria-pressed="false">Падает давление</button></div>
          <div class="tbl" id="d5aSvg" style="margin-top:12px"></div>
          <div class="tbl"><table class="pick" id="d5aT"></table></div>
          <div class="mm-msg warn" id="d5aQ" style="margin:12px 0" aria-live="polite"></div>
          <div class="pd-pts" id="d5aO"></div>
          <div class="mm-msg" id="d5aMsg" aria-live="polite"></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: диспетчер и SCADA</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="d5qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="d5qO"></div>
          <div class="mm-msg" id="d5qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="d5qNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что видит диспетчер</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ИТП</b></td><td>давления и температуры теплосети и систем, водопровод, T наружного, напряжение по фазам, теплосчётчик, насосы «Работа — Стоп — Авария», «Автомат — Ручной», затопление, двери, авария ПЧ (рекомендуемый перечень: СП 510.1325800.2022, п. 12.18, прил. И; окончательный — проект)</td></tr>
              <tr><td><b>Вентиляция</b></td><td>параметры на АРМ, отклонение режима, «Включено» и «Авария» (СП 60.13330.2020, пп. 11.2.8–11.2.11); защита от замерзания обязательна при воде в калорифере (п. 11.2.21): стоп вентилятора, закрыть наружный клапан, открыть клапан теплоносителя (общая практика, алгоритм — в проекте)</td></tr>
              <tr><td><b>Пожар</b></td><td>вентиляция отключается сама (СП 7.13130.2013, п. 6.24; СП 60, п. 11.2.4); питание защиты от замерзания сохраняют (п. 11.2.3)</td></tr>
              <tr><td><b>Насосные</b></td><td>резервный включается сам, сигнал об аварии, управление и с диспетчерского узла (СП 30.13330.2020, п. 13.21)</td></tr>
              <tr><td><b>Учёт тепла</b></td><td>дистанционное снятие — если не мешает учёту, пломбы не вскрывать; верны показания с самого прибора (ПП № 1034, пп. 9, 10, 34)</td></tr>
              <tr><td><b>Электросчётчики</b></td><td>новые, допускаемые с 01.01.2022, — «умные», удалённая передача показаний (ПП № 890)</td></tr>
              <tr><td><b>Лифты</b></td><td>цепи безопасности, двери шахты, дверь устройства управления лифта без машинного помещения, связь из кабины (ТР ТС 011/2011, прил. 1, пп. 1.14, 4; ГОСТ 34441-2024)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Архив трендов: <button type="button" class="preset" data-zk="archV">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Аварии: как правильно</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Квитировать и понять</b><span>значения, тренд, журнал: что встало и почему</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сообщить дежурному</b><span>резерв включился — значит, резерва больше нет</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сбрасывать и перезапускать</b><span>повторный пуск аварийного насоса издалека может его добить</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Обрыв датчика = 0 °C</b><span>ток ≤ 3,6 мА — неисправность канала (Т8.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Серые цифры — норма</b><span>это последние данные: смотри время обновления</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пуск издалека, не зная, кто рядом</b><span>у насоса или вентилятора могут работать люди — местный режим и инструкция</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Порт 502 в интернет</b><span>у Modbus нет паролей: кто достучится — запишет регистры (Т5.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ПНР: каждый сигнал от поля до экрана</b><span>контакт → авария на экране, 12 мА → середина шкалы, команда → реле; результат — в протокол; в шкафу — по наряду, с группой</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Имитация без согласования</b><span>регулятор и защиты поверят ложному сигналу: обрыв T ГВС — кипяток, «Пожар» — вентиляция встанет. Сначала эксплуатация, ручной режим</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="plcio">
        <details class="acc" data-acc="plcio">
          <summary><span class="acc-t"><span class="eyebrow">Т5.3 · разделы 1–2 из 4 · ПЛК и цикл</span>
          <h2>ПЛК: входы, выходы и цикл программы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>ПЛК — компьютер для шкафа автоматики.</b> По кругу: прочитал все входы → выполнил программу → записал все
          выходы. Входы — кнопки, контакты, датчики; выходы — реле, контакторы через промежуточное реле, клапаны. Вместо проводов
          между реле, как в Т7.8, — строки программы.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПЛК</b></td><td>программируемый логический контроллер</td></tr>
            <tr><td><b>CPU</b></td><td>процессорный модуль: выполняет программу (central processing unit)</td></tr>
            <tr><td><b>DI, DO / AI, AO</b></td><td>дискретный вход, выход / аналоговый вход, выход (Т5.2)</td></tr>
            <tr><td><b>PNP, NPN</b></td><td>датчик «даёт плюс» / «даёт минус» на выход при срабатывании</td></tr>
            <tr><td><b>Образ входов и выходов</b></td><td>таблица в памяти: состояния входов на начало цикла и выходов к концу</td></tr>
            <tr><td><b>Watchdog</b></td><td>сторожевой таймер: цикл слишком долгий — ПЛК в STOP</td></tr>
            <tr><td><b>RUN, STOP</b></td><td>программа выполняется / остановлена</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: цикл ПЛК</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 210" role="img" aria-label="Цикл ПЛК по кругу: 1 — прочитать все входы в образ; 2 — выполнить программу сверху вниз по образу; 3 — записать выходы из образа на клеммы; 4 — связь и самодиагностика; и снова. Время одного круга — время цикла, миллисекунды.">
            <rect class="box" x="20" y="40" width="170" height="80" rx="6" style="stroke:var(--ok)"/><text class="t b" x="105" y="70" text-anchor="middle">1. ВХОДЫ</text><text class="t m mu" x="105" y="96" text-anchor="middle">прочитать в образ</text>
            <line x1="190" y1="80" x2="220" y2="80" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="220" y="40" width="190" height="80" rx="6" style="stroke:var(--gold)"/><text class="t b" x="315" y="70" text-anchor="middle">2. ПРОГРАММА</text><text class="t m mu" x="315" y="96" text-anchor="middle">сверху вниз</text>
            <line x1="410" y1="80" x2="440" y2="80" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="440" y="40" width="170" height="80" rx="6" style="stroke:var(--ok)"/><text class="t b" x="525" y="70" text-anchor="middle">3. ВЫХОДЫ</text><text class="t m mu" x="525" y="96" text-anchor="middle">записать</text>
            <line x1="610" y1="80" x2="640" y2="80" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="640" y="40" width="140" height="80" rx="6"/><text class="t b" x="710" y="70" text-anchor="middle">4. СВЯЗЬ</text><text class="t m mu" x="710" y="96" text-anchor="middle">диагностика</text>
            <path d="M710 120 V150 H105 V120" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"/><text class="t m mu" x="300" y="172">и снова — один круг = время цикла, мс</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: входы, выходы и цикл</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="p5iQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="p5iO"></div>
          <div class="mm-msg" id="p5iMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="p5iNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Входы и выходы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>DI 24 В</b></td><td>«1» — есть напряжение, «0» — нет; диапазоны — тип 1 (кнопки, контакты): «1» — 15…30 В, «0» — −3…5 В (ГОСТ IEC 61131-2-2012, табл. 8); тип — в паспорте</td></tr>
              <tr><td><b>PNP, NPN</b></td><td>датчик «даёт плюс» или «минус» — вход должен ждать то же; сверяй по схеме в паспорте</td></tr>
              <tr><td><b>DO транзистор</b></td><td>24 В пост. тока, быстрый, без износа; 230 В и катушки контакторов — через промежуточное реле</td></tr>
              <tr><td><b>DO реле</b></td><td>сухой контакт, ток и напряжение — по паспорту; медленный (~10 мс), ресурс ограничен; на клеммах может быть 230 В</td></tr>
              <tr><td><b>AI, AO</b></td><td>4–20 мА, 0–10 В, ТС (термосопротивление, Т8.4); в программе — число, его масштабируют (Т8.2)</td></tr>
              <tr><td><b>Светодиоды</b></td><td>горит у входа — напряжение на клемме есть; у выхода — программа его включила</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Цикл: что из него следует</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Вход в цикле не меняется</b><span>программа видит снимок входов на начало цикла</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Выход пишут в конце</b><span>включили и выключили внутри цикла — на клемме последнее значение</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Быстрые импульсы на обычный вход</b><span>датчик оборотов, энкодер: короче фильтра + цикла — проскочат; им — быстрые счётные входы. Медленные импульсы водо- и теплосчётчиков обычный DI видит (Т5.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Катушка 230 В на транзисторный выход</b><span>только через промежуточное реле (Т7.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>PNP-датчик на вход «для NPN»</b><span>вход не увидит срабатывание — схема подключения из паспорта</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">Реакция ПЛК: <button type="button" class="preset" data-zk="plcResp">Посчитать</button></p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="plcld">
        <details class="acc" data-acc="plcld">
          <summary><span class="acc-t"><span class="eyebrow">Т5.3 · разделы 3–4 из 4 · LD, ST и пуск — стоп</span>
          <h2>Языки LD и ST: пуск — стоп с самоподхватом</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>LD — релейная схема Т7.8, повёрнутая набок.</b> Слева и справа — шины питания (как L и N в Т7.8), между ними контакты и
          катушка. ST — то же текстом: <span style="font-family:var(--f-mono)">Motor := Stop AND (Start OR Motor);</span>. «Стоп» в поле — НЗ,
          а в программе — контакт, который проверяет «1»: обрыв провода = стоп.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>LD</b></td><td>язык релейных схем (Ladder Diagram, «лестница»)</td></tr>
            <tr><td><b>ST</b></td><td>структурированный текст (Structured Text), похож на Паскаль</td></tr>
            <tr><td><b>FBD, SFC, IL</b></td><td>функциональные блоки; шаги и переходы; список инструкций — IL устарел (ГОСТ Р МЭК 61131-3-2016, п. 7.2.1)</td></tr>
            <tr><td><b>--| |--, --|/|--</b></td><td>контакт, проводит при «1» / при «0» (НР / НЗ в программе)</td></tr>
            <tr><td><b>--( )--, (S), (R)</b></td><td>катушка; установить; сбросить</td></tr>
            <tr><td><b>TON</b></td><td>таймер задержки включения</td></tr>
            <tr><td><b>НЗ, НР</b></td><td>нормально замкнутый, нормально разомкнутый контакт (Т1.8)</td></tr>
            <tr><td><b>ПЛК, KM, SB1, SB2</b></td><td>программируемый логический контроллер; контактор и кнопки (Т7.8)</td></tr>
            <tr><td><b>KK, RETAIN</b></td><td>тепловое реле (Т7.8); энергонезависимая переменная — сохраняет значение после пропадания питания</td></tr>
            <tr><td><b>ПОТЭЭ</b></td><td>Правила по охране труда при эксплуатации электроустановок (Т8.1)</td></tr>
            <tr><td><b>I0.0, Q0.0, PT</b></td><td>адреса входа и выхода ПЛК (у производителей запись разная); уставка времени таймера</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: пуск — стоп в LD и в Т7.8</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Сверху релейная схема Т7.8: Стоп НЗ, Пуск НР, параллельно Пуску блок-контакт KM, катушка KM. Снизу та же логика в LD: контакт входа Стоп проводит при единице, контакт входа Пуск, параллельно ему контакт выхода Мотор, катушка Мотор.">
            <text class="t m mu" x="20" y="30">Т7.8, реле: «Стоп» SB1 (НЗ) → «Пуск» SB2 (НР) ‖ блок-контакт KM 13-14 → катушка KM</text>
            <text class="t m mu" x="20" y="54">ПЛК, LD — та же логика: ↓</text>
            <line x1="30" y1="90" x2="30" y2="210" stroke="var(--muted)" stroke-width="4"/><line x1="780" y1="90" x2="780" y2="210" stroke="var(--muted)" stroke-width="4"/>
            <line x1="30" y1="130" x2="110" y2="130" stroke="var(--fg)" stroke-width="2"/><line x1="110" y1="116" x2="110" y2="144" stroke="var(--fg)" stroke-width="2"/><line x1="134" y1="116" x2="134" y2="144" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="122" y="106" text-anchor="middle" style="fill:var(--gold)">I0.0 Стоп</text>
            <line x1="134" y1="130" x2="260" y2="130" stroke="var(--fg)" stroke-width="2"/><line x1="260" y1="116" x2="260" y2="144" stroke="var(--fg)" stroke-width="2"/><line x1="284" y1="116" x2="284" y2="144" stroke="var(--fg)" stroke-width="2"/><text class="t m mu" x="272" y="106" text-anchor="middle">I0.1 Пуск</text>
            <line x1="284" y1="130" x2="560" y2="130" stroke="var(--fg)" stroke-width="2"/>
            <path d="M200 130 V185 H260 M284 185 H340 V130" fill="none" stroke="var(--fg)" stroke-width="2"/><line x1="260" y1="171" x2="260" y2="199" stroke="var(--fg)" stroke-width="2"/><line x1="284" y1="171" x2="284" y2="199" stroke="var(--fg)" stroke-width="2"/><text class="t m mu" x="272" y="220" text-anchor="middle">Q0.0 самоподхват</text>
            <path d="M572 114 a22 16 0 0 0 0 32" fill="none" stroke="var(--fg)" stroke-width="2"/><path d="M608 114 a22 16 0 0 1 0 32" fill="none" stroke="var(--fg)" stroke-width="2"/><line x1="560" y1="130" x2="566" y2="130" stroke="var(--fg)" stroke-width="2"/><line x1="614" y1="130" x2="780" y2="130" stroke="var(--fg)" stroke-width="2"/><text class="t m mu" x="590" y="106" text-anchor="middle">Q0.0 Мотор</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери LD «пуск — стоп»</h4></summary>
          <p class="note" style="margin:0 0 12px">В поле, как в Т7.8: «Стоп» — НЗ-кнопка, «Пуск» — НР. Выбери, какой контакт поставить в программе в каждое место. Таблица ниже сразу прогонит шаги.</p>
          <p class="note" style="margin:0 0 6px">1. Вход «Стоп»</p>
          <div class="seg" id="p5lA"><button type="button" data-v="no" aria-pressed="false">--| |-- (проводит при 1)</button><button type="button" data-v="nc" aria-pressed="false">--|/|-- (при 0)</button></div>
          <p class="note" style="margin:10px 0 6px">2. Вход «Пуск»</p>
          <div class="seg" id="p5lB"><button type="button" data-v="no" aria-pressed="false">--| |--</button><button type="button" data-v="nc" aria-pressed="false">--|/|--</button></div>
          <p class="note" style="margin:10px 0 6px">3. Параллельно «Пуску» — контакт выхода «Мотор»</p>
          <div class="seg" id="p5lC"><button type="button" data-v="no" aria-pressed="false">--| |--</button><button type="button" data-v="nc" aria-pressed="false">--|/|--</button><button type="button" data-v="none" aria-pressed="false">нет</button></div>
          <div class="tbl" id="p5lSvg" style="margin-top:12px"></div>
          <div class="note" id="p5lST"></div>
          <div class="tbl"><table class="pick" id="p5lT"></table></div>
          <div class="mm-msg" id="p5lMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="p5lNext">🎲 Случайная схема</button></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что сделает программа</h4></summary>
          <p class="note" style="margin:0 0 12px">Кусок программы — учебный. Выбери, что будет. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="p5cQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="p5cO"></div>
          <div class="mm-msg" id="p5cMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="p5cNext">🎲 Следующая программа</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Языки: что где</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>LD</b></td><td>логика «да — нет», пуск — стоп, блокировки; читается как релейная схема — удобно электрику</td></tr>
              <tr><td><b>ST</b></td><td>расчёты, условия, циклы: <span style="font-family:var(--f-mono)">IF … THEN … ELSE … END_IF;</span> присваивание <span style="font-family:var(--f-mono)">:=</span></td></tr>
              <tr><td><b>FBD</b></td><td>блоки и провода между ними: регуляторы, таймеры</td></tr>
              <tr><td><b>SFC</b></td><td>шаги и переходы: «налил → нагрел → слил»</td></tr>
              <tr><td><b>Стандарт</b></td><td>ГОСТ Р МЭК 61131-3-2016: языки LD, FBD, ST и устаревший IL плюс элементы SFC (раздел 1, п. 7.2.1); контакты — табл. 75, катушки — табл. 76</td></tr>
              <tr><td><b>Таймер TON</b></td><td>выход 1, если вход держится дольше уставки PT; отпустили — сброс</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Пуск — стоп и безопасность</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>«Стоп» — НЗ в поле, --| |-- в программе</b><span>обрыв провода = стоп; «Стоп» последовательно перед всем — у него приоритет (ГОСТ Р МЭК 60204-1-2007, п. 9.2.5.3); в ступени сброса (R) — --|/|--: она должна сработать при 0</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>После пропадания питания — сам не пойдёт</b><span>выход 0, нужен новый «Пуск» (ГОСТ Р МЭК 60204-1-2007, п. 7.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Аварийный останов только программой</b><span>завис ПЛК — мотор не остановить: кнопка рвёт цепь катушки напрямую или через реле безопасности; цепь — по оценке риска (ГОСТ Р МЭК 60204-1-2007, пп. 9.2.5.4, 9.4.1; общая практика); тепловое реле KK 95-96 — тоже в цепи катушки</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Одна катушка в двух местах</b><span>побеждает последняя запись — «двойная катушка»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Правка программы и форсирование на ходу без согласования</b><span>выход включится по-настоящему: сначала согласовать с эксплуатацией, люди не у механизма; в шкафу с 230 В — наладчик с группой (ПОТЭЭ, пп. 4.1, 4.2)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Копия программы до и после правки</b><span>архивную копию обновляют после каждого изменения (ГОСТ Р МЭК 61131-1-2016, п. 4.6.6); дата и версия — в папку объекта</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
