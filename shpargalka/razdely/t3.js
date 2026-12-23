// docs/shpargalka/razdely/t3.js — разделы уроков Т3 (поток Б).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="ipadr">
        <details class="acc" data-acc="ipadr">
          <summary><span class="acc-t"><span class="eyebrow">Т3.1 · разделы 1–2 из 5 · адрес и маска</span>
          <h2>IP-адрес и маска: кто на одной улице</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>IP-адрес — номер прибора в сети, маска — где кончается улица.</b> Регистратор находит камеру только по
          номеру и только на своей улице. При маске 255.255.255.0 улица — первые три числа: 192.168.1.64 и 192.168.0.10 — уже разные улицы.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>IP-адрес</b></td><td>номер прибора в сети (IP — Internet Protocol, правила пересылки данных): 4 числа от 0 до 255, 192.168.1.64</td></tr>
            <tr><td><b>Маска</b></td><td>второе число рядом с адресом: 255.255.255.0. 255 — «часть улицы», 0 — «номер дома»</td></tr>
            <tr><td><b>/24</b></td><td>та же маска короче: 24 флажка из 32 отданы улице. /24 = 255.255.255.0</td></tr>
            <tr><td><b>Подсеть</b></td><td>улица: приборы с одинаковой частью «улица». Видят друг друга напрямую</td></tr>
            <tr><td><b>MAC-адрес</b></td><td>заводской номер сетевой платы, как VIN машины: 44:19:B6:2A:7C:01, на наклейке. Вписывать не нужно</td></tr>
            <tr><td><b>NVR</b></td><td>сетевой видеорегистратор — пишет видео с IP-камер</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: адрес, маска, улица</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Адрес 192.168.1.23 над маской 255.255.255.0: первые три числа — улица, последнее — номер дома. Ниже три прибора: камера и регистратор на улице 192.168.1 видят друг друга, новая камера на улице 192.168.0 — нет.">
            <text class="t mu" x="20" y="44">адрес</text><text class="t mu" x="20" y="88">маска</text>
            <g class="t m">
              <rect class="box" x="90" y="22" width="110" height="34" rx="6"/><text class="t big" x="145" y="46" text-anchor="middle">192</text>
              <rect class="box" x="215" y="22" width="110" height="34" rx="6"/><text class="t big" x="270" y="46" text-anchor="middle">168</text>
              <rect class="box" x="340" y="22" width="110" height="34" rx="6"/><text class="t big" x="395" y="46" text-anchor="middle">1</text>
              <rect class="box" x="480" y="22" width="110" height="34" rx="6" style="stroke:var(--gold)"/><text class="t big" x="535" y="46" text-anchor="middle">23</text>
              <rect class="box" x="90" y="66" width="110" height="34" rx="6"/><text class="t big" x="145" y="90" text-anchor="middle">255</text>
              <rect class="box" x="215" y="66" width="110" height="34" rx="6"/><text class="t big" x="270" y="90" text-anchor="middle">255</text>
              <rect class="box" x="340" y="66" width="110" height="34" rx="6"/><text class="t big" x="395" y="90" text-anchor="middle">255</text>
              <rect class="box" x="480" y="66" width="110" height="34" rx="6" style="stroke:var(--gold)"/><text class="t big" x="535" y="90" text-anchor="middle">0</text>
            </g>
            <path d="M90 112 V120 H450 V112" fill="none" stroke="currentColor" stroke-width="2"/><text class="t b" x="270" y="138" text-anchor="middle">улица: 192.168.1 (255 — «это улица»)</text>
            <path d="M480 112 V120 H590 V112" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t b" x="535" y="138" text-anchor="middle">дом: 23 (0)</text>
            <text class="t" x="620" y="46">/24 — 24 флажка</text><text class="t" x="620" y="64">отданы улице</text><text class="t mu" x="620" y="90">254 прибора на улице</text>
            <line x1="20" y1="156" x2="810" y2="156" stroke="var(--line)" stroke-width="1"/>
            <text class="t m" x="20" y="184">камера 192.168.1.23</text><text class="t m" x="250" y="184">NVR 192.168.1.10</text>
            <text class="t b" x="470" y="184" style="fill:var(--ok)">✓ улица одна — видят друг друга</text>
            <text class="t m" x="20" y="222">новая 192.168.0.64</text><text class="t m" x="250" y="222">NVR 192.168.1.10</text>
            <text class="t b" x="470" y="222" style="fill:var(--bad)">✗ 0 ≠ 1 — разные улицы, не видит</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: калькулятор подсети — одна ли улица</h4></summary>
          <p class="note" style="margin:0 0 12px">Впиши адрес камеры и регистратора, выбери маску — или нажми пример. Полоса — последнее число
            адреса, от 0 до 255: на ней видно, где кончается улица.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div class="qf"><label for="ipcA">Камера</label><div class="qbox"><input id="ipcA" inputmode="decimal" autocomplete="off" spellcheck="false" value="192.168.1.64"></div></div>
              <div class="qf" style="margin-top:10px"><label for="ipcB">Второй прибор (регистратор)</label><div class="qbox"><input id="ipcB" inputmode="decimal" autocomplete="off" spellcheck="false" value="192.168.0.10"></div></div>
              <div style="margin-top:10px"><label for="ipcM">Маска — у обоих одна</label><select class="zk-sel" id="ipcM">
                <option value="16">255.255.0.0 · /16</option><option value="24" selected>255.255.255.0 · /24</option>
                <option value="25">255.255.255.128 · /25</option><option value="26">255.255.255.192 · /26</option>
                <option value="27">255.255.255.224 · /27</option><option value="28">255.255.255.240 · /28</option>
                <option value="30">255.255.255.252 · /30</option></select></div>
              <div style="margin-top:10px"><span class="lbl">Примеры</span><div class="pd-pts" id="ipcEx">
                <button type="button" class="preset" data-i="0">Новая Hikvision и NVR объекта</button>
                <button type="button" class="preset" data-i="1">Обе на одной улице</button>
                <button type="button" class="preset" data-i="2">/25: .100 и .130</button>
                <button type="button" class="preset" data-i="3">/16: третье число разное</button>
                <button type="button" class="preset" data-i="4">Камере дали .255</button>
                <button type="button" class="preset" data-i="5">Две новые камеры</button>
                <button type="button" class="preset" data-i="6">Опечатка .300</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 160" role="img" aria-label="Две полосы от 0 до 255 — последнее число адреса камеры и регистратора. Подсвечена улица каждого и место прибора на ней."><g id="ipcG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="ipcSa"></b><span>улица камеры</span></div>
                <div><b class="txt" id="ipcSb"></b><span>улица регистратора</span></div>
                <div><b><span class="pill" id="ipcP"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="ipcMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Адрес: 4 числа от 0 до 255</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>4 числа</b></td><td>всегда четыре: 192.168.1.23. Три или пять — опечатка</td></tr>
              <tr><td><b>от 0 до 255</b></td><td>каждое число внутри прибора — 8 флажков (бит), а 8 флажков дают 256 значений. 300 — опечатка</td></tr>
              <tr><td><b>улица + дом</b></td><td>у приборов одного склада первые три числа одинаковые, последнее — своё</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">RFC 791 (документ, где описан IP), разд. 3.1: адрес — 32 бита.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Откуда адрес и чем он не MAC</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Заводской</b></td><td>новая камера: Hikvision — 192.168.1.64, Dahua — 192.168.1.108 (руководство на модель)</td></tr>
              <tr><td><b>Выдал DHCP</b></td><td>служба в роутере, адрес на время — раздел «Шлюз, DHCP, статика»</td></tr>
              <tr><td><b>Вписали руками</b></td><td>статический: камеры, регистраторы, контроллеры на объекте</td></tr>
              <tr><td><b>MAC</b></td><td>заводской номер платы, на наклейке. Регистратор подключает камеру по <b>IP</b>; MAC помогает отличить двух «двойников»</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Частные адреса: 192.168.x.x</h4></summary>
            <p class="note" style="margin:0">192.168.x.x, 10.x.x.x и 172.16.x.x–172.31.x.x — для сетей внутри зданий: в интернете они ничего не значат,
              и на каждом объекте их используют заново (RFC 1918, разд. 3). Поэтому с телефона из дома напрямую на 192.168.1.64 не зайти — как
              попадают снаружи, Т3.2.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Сколько приборов влезет на улицу</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Маска</b></td><td><b>Адресов</b></td><td><b>Приборов</b></td></tr>
              <tr><td>255.255.0.0 · /16</td><td>65 536</td><td>65 534</td></tr>
              <tr><td><b>255.255.255.0 · /24</b></td><td><b>256</b></td><td><b>254</b> — почти любой объект</td></tr>
              <tr><td>255.255.255.128 · /25</td><td>128</td><td>126</td></tr>
              <tr><td>255.255.255.192 · /26</td><td>64</td><td>62</td></tr>
              <tr><td>255.255.255.252 · /30</td><td>4</td><td>2</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Адресов = 2^(32 − N)</b>, приборов — на 2 меньше: .0 — адрес самой улицы, .255 — «всем на улице»
              (RFC 1122, разд. 3.2.1.3). /24: 2⁸ = 256 − 2 = 254. <button type="button" class="preset" data-zk="ipN">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Маска не 255.255.255.0: длина улицы</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Длина улицы = 256 − последнее число маски</b><span>255.255.255.128 → 256 − 128 = 128</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Улицы идут подряд с 0</b><span>.0–.127 и .128–.255</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Где адрес?</b><span>.100 — на первой улице, .130 — на второй: напрямую не видят, хотя первые три числа одинаковые</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">Правило «сравни первые три числа» — только для маски 255.255.255.0. Маска у всех приборов улицы одна.
              <button type="button" class="preset" data-zk="ipBlk">Посчитать</button></p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сравнивают по последнему числу</b><span>важна улица: 192.168.1.64 и 192.168.0.64 — разные подсети.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Первые три числа» при маске /25</b><span>улица короче: считай 256 − 128 = 128.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Прибору дают .0 или .255 при /24</b><span>это адрес улицы и «всем на улице».</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Маску вписывают «пошире, для надёжности»</b><span>у соседей маска одна, иначе связь ломается непонятно.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут камеру по MAC с наклейки</b><span>регистратор подключает по IP.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="shluz">
        <details class="acc" data-acc="shluz">
          <summary><span class="acc-t"><span class="eyebrow">Т3.1 · разделы 3–4 из 5 · шлюз, DHCP, статика</span>
          <h2>Шлюз, DHCP и статический адрес</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Шлюз — дверь с улицы наружу, DHCP — выдача адресов на время.</b> Регистратору на той же улице шлюз не нужен,
          а телефону снаружи — нужен. Камере дают постоянный адрес: регистратор помнит её по номеру.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Шлюз</b></td><td>адрес роутера (маршрутизатора) на этой улице — дверь наружу: к телефону, в облако, в интернет</td></tr>
            <tr><td><b>DHCP</b></td><td>Dynamic Host Configuration Protocol — служба в роутере: раздаёт адрес, маску и шлюз на время (аренда)</td></tr>
            <tr><td><b>Пул DHCP</b></td><td>диапазон, из которого роутер раздаёт адреса, например .100–.200</td></tr>
            <tr><td><b>Статический</b></td><td>адрес, вписанный в прибор руками. Сам не меняется</td></tr>
            <tr><td><b>Резервирование</b></td><td>в роутере: «прибору с таким MAC (заводским номером сетевой платы) — всегда этот адрес»</td></tr>
            <tr><td><b>169.254.x.x</b></td><td>адрес, который прибор дал себе сам: DHCP не ответил</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: шлюз и DHCP — что случится</h4></summary>
          <p class="note" style="margin:0 0 12px">Склад: улица 192.168.1, маска /24, роутер .1, регистратор .10. Камеру добавили в регистратор
            в первый день по тому адресу, что у неё был. Телефон смотрит саму камеру — через её облако или проброс на неё (Т3.2).
            Меняй настройки и события.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Шлюз камеры</span><div class="seg" id="gwG">
                <button type="button" data-v="ok" aria-pressed="true">192.168.1.1</button><button type="button" data-v="bad" aria-pressed="false">192.168.0.1</button><button type="button" data-v="none" aria-pressed="false">пусто</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Адрес камеры</span><div class="seg" id="gwA">
                <button type="button" data-v="st" aria-pressed="true">Статический .23</button><button type="button" data-v="dhcp" aria-pressed="false">DHCP</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что случилось</span><div class="seg" id="gwE">
                <button type="button" data-v="day" aria-pressed="true">Обычный день</button><button type="button" data-v="reboot" aria-pressed="false">Моргнул свет, роутер перезагрузился</button><button type="button" data-v="new" aria-pressed="false">Роутер заменили</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 170" role="img" aria-label="Регистратор и камера на одной улице, роутер — дверь наружу, за ним телефон. Зелёная линия — связь есть, красная — нет."><g id="gwSv"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="gwIp"></b><span>адрес камеры сейчас</span></div>
                <div><b><span class="pill" id="gwNv"></span></b><span>регистратор</span></div>
                <div><b><span class="pill" id="gwPh"></span></b><span>телефон снаружи</span></div>
              </div>
              <div class="mm-msg" id="gwMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: постоянный адрес или DHCP</h4></summary>
          <p class="note" style="margin:0 0 12px">Правило: к кому <b>обращаются по адресу</b> — тому постоянный. Кто сам ходит к другим — DHCP.</p>
          <div class="readout" style="grid-template-columns:1fr" aria-live="polite"><div><b class="txt" id="sdDev"></b><span>прибор</span></div></div>
          <div class="pd-pts" style="margin-top:12px" id="sdAns">
            <button type="button" class="preset" data-v="st">Постоянный адрес</button><button type="button" class="preset" data-v="dhcp">DHCP</button>
            <button type="button" class="preset" id="sdNext">🎲 Следующий прибор</button></div>
          <div class="mm-msg" id="sdMsg" aria-live="polite"></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Шлюз: что меняет, а что нет</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Шлюз камеры</b></td><td><b>Регистратор (та же улица)</b></td><td><b>Телефон смотрит камеру напрямую</b></td></tr>
              <tr><td>192.168.1.1 — роутер этой улицы</td><td>видит</td><td>видит, если настроен доступ (Т3.2)</td></tr>
              <tr><td>192.168.0.1 — чужая улица</td><td><b>видит</b></td><td><b>нет</b></td></tr>
              <tr><td>пусто</td><td><b>видит</b></td><td><b>нет</b></td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>«В регистраторе есть, с телефона нет» — ищи шлюз.</b> Шлюз — на той же улице, что и прибор:
              до двери он идёт пешком (RFC 1122, разд. 3.3.1.1; RFC 2132, разд. 3.5). Шлюз — роутер, не регистратор.</p>
            <p class="note" style="margin:8px 0 0"><b>Чей шлюз — того, кого смотрит телефон.</b> Чаще приложение подключается к регистратору — проверяй шлюз
              регистратора. Телефон смотрит саму камеру (её облако, проброс на неё) — шлюз камеры. Камеры в PoE-гнёздах регистратора
              живут в его внутренней сети (руководство на модель).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Проверка шлюза — 3 шага</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Улица камеры</b><span>192.168.1.23, маска /24 → 192.168.1</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Улица шлюза</b><span>192.168.0.1 → 192.168.0</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Сравни</b><span>1 ≠ 0 — дверь на чужой улице, наружу не выйти. Верно: адрес роутера этой улицы, 192.168.1.1</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>DHCP и статический адрес</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>DHCP</b> — гостиница</td><td>адрес дают на время (аренда, RFC 2131, разд. 1). Служба старается дать прежний, но вправе другой (разд. 4.3.1). Чаще всего адрес «уезжает» после замены или сброса роутера, у простых — и после перезагрузки</td></tr>
              <tr><td><b>Статический</b> — своя квартира</td><td>вписан руками, сам не меняется</td></tr>
              <tr><td><b>Кому постоянный</b></td><td>камеры, регистраторы, контроллеры, роутер — к ним обращаются по адресу (общая практика). Ноутбуки и телефоны — DHCP</td></tr>
              <tr><td><b>Резервирование</b></td><td>все адреса в роутере. Заменили роутер и не перенесли список — адреса поплыли</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>План адресов: статические — вне пула</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>.1</b></td><td>роутер (шлюз)</td></tr>
              <tr><td><b>.10</b></td><td>NVR, статический</td></tr>
              <tr><td><b>.21 … .28</b></td><td>8 камер, статические</td></tr>
              <tr><td><b>.100 … .200</b></td><td>пул DHCP: ноутбуки, телефоны</td></tr>
              <tr><td><b>.201 … .254</b></td><td>запас</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Статический из пула (.150) — однажды роутер выдаст его ноутбуку: конфликт. Пул смотрят в настройках
              DHCP роутера, все адреса записывают в таблицу (общая практика).</p>
          </details>
          <details class="panel fold">
            <summary><h4>169.254.x.x — DHCP не ответил</h4></summary>
            <p class="note" style="margin:0">Ноутбук на DHCP не получил адреса и дал его себе сам (RFC 3927; у Windows это APIPA). Камеру с такого адреса
              не найти: сначала разберись, почему ноутбуку никто не выдал адрес — роутер выключен, кабель, в сети нет DHCP.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Шлюз остался от старой улицы</b><span>адрес 192.168.5.23, шлюз 192.168.1.1 — дверь не найти.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Не видно с телефона» ищут в регистраторе</b><span>регистратор видит — улица в порядке, дело в двери.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Камеры на DHCP: «и так работает»</b><span>до первой замены или сброса роутера, у простых — и до перезагрузки.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Статический из пула DHCP</b><span>через неделю тот же адрес у ноутбука.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Адреса не записали</b><span>через год никто не знает, где какая камера.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="nevid">
        <details class="acc" data-acc="nevid">
          <summary><span class="acc-t"><span class="eyebrow">Т3.1 · раздел 5 из 5 · поиск неисправности</span>
          <h2>«Камера не видна»: ищем по шагам</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>От простого и физического — к настройкам.</b> Огонёк на порту → какой адрес → та же улица → двойник → не сменился ли
          адрес → шлюз. Каждый шаг отрезает свою причину.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>IP-адрес</b></td><td>номер прибора в сети: 192.168.1.25. Регистратор ищет камеру по нему</td></tr>
            <tr><td><b>MAC</b></td><td>заводской номер сетевой платы, на наклейке: отличает двух «двойников» с одним IP</td></tr>
            <tr><td><b>DHCP</b></td><td>служба в роутере: раздаёт адреса на время — адрес может смениться</td></tr>
            <tr><td><b>Огонёк порта</b></td><td>лампочка у гнезда коммутатора: горит — связь по проводу есть</td></tr>
            <tr><td><b>Утилита производителя</b></td><td>программа завода для поиска его камер: SADP у Hikvision, ConfigTool у Dahua</td></tr>
            <tr><td><b>Конфликт адресов</b></td><td>два прибора с одним IP: связь то есть, то нет (RFC 5227, разд. 2.4)</td></tr>
            <tr><td><b>ping</b></td><td>команда «ты тут?»: прибор отвечает, если он в сети и до него есть дорога (Т3.4)</td></tr>
            <tr><td><b>NVR</b></td><td>сетевой видеорегистратор</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: почему камера не видна — загадай неисправность</h4></summary>
          <p class="note" style="margin:0 0 12px">Неисправность загадана. Читай жалобу, делай проверки (лучше по порядку) и ставь диагноз.</p>
          <div class="mm-msg warn" id="nfCase" style="margin:0 0 12px" aria-live="polite"></div>
          <span class="lbl">Проверки</span>
          <div class="pd-pts" id="nfChk">
            <button type="button" class="preset" data-v="1">1. Огонёк порта</button><button type="button" class="preset" data-v="2">2. Утилита: адрес камеры</button>
            <button type="button" class="preset" data-v="3">3. Улица камеры и NVR</button><button type="button" class="preset" data-v="4">4. Нет ли двойника</button>
            <button type="button" class="preset" data-v="5">5. Адрес в NVR и в утилите</button><button type="button" class="preset" data-v="6">6. Шлюз и телефон</button></div>
          <ol class="nf-log" id="nfLog" aria-live="polite"></ol>
          <span class="lbl" style="margin-top:12px">Диагноз</span>
          <div class="pd-pts" id="nfDx">
            <button type="button" class="preset" data-v="link">Питание или кабель</button><button type="button" class="preset" data-v="net">Чужая подсеть</button>
            <button type="button" class="preset" data-v="dup">Конфликт адресов</button><button type="button" class="preset" data-v="dhcp">Адрес сменился (DHCP)</button>
            <button type="button" class="preset" data-v="gw">Шлюз</button></div>
          <div class="mm-msg" id="nfMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="nfNew">🎲 Загадай другую</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Порядок поиска — 6 шагов</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Огонёк порта, питание</b><span>не горит — питание, кабель, разъём (Т3.2, Т3.3). До адресов не дошли</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Утилита: какой адрес</b><span>адрес, маска, шлюз, MAC камеры</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Та же улица, что у NVR?</b><span>нет — вписать адрес своей улицы</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Нет ли двойника?</b><span>то видна, то нет; два прибора с одним адресом — каждому свой</span></div></li>
              <li><span class="n" aria-hidden="true">5</span><div><b>Адрес сменился?</b><span>в NVR один, в утилите другой — была на DHCP. Дать постоянный</span></div></li>
              <li><span class="n" aria-hidden="true">6</span><div><b>В NVR видна, с телефона нет</b><span>шлюз; верный — доступ снаружи (Т3.2)</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>Утилита производителя</h4></summary>
            <p class="note" style="margin:0">SADP (Hikvision), ConfigTool (Dahua): находит камеры, показывает адрес, маску, шлюз, MAC и меняет адрес
              (Hikvision «Activate and Access», разд. 1.1; Dahua, краткое руководство, разд. 3). Регистратор стучится по номеру, а утилита
              кричит «всем, кто тут есть» — поэтому видит и камеру с чужой улицы в тех же проводах: один коммутатор, без роутера между и без деления
              на VLAN — виртуальные сети, Т3.2 (общая практика).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Новые камеры — по одной</h4></summary>
            <p class="note" style="margin:0">У всех новых камер одной марки заводской адрес один (Hikvision — 192.168.1.64). Включил разом — конфликт,
              регистратор увидит одну, и то через раз. Включил одну → дал свой адрес → записал в таблицу → следующая (общая практика).
              Пароль задают при первом включении (у Hikvision — «активация»), пустым не оставляют и на корпусе не пишут.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Камера на чужой улице: как вписать адрес</h4></summary>
            <ul class="mistakes" aria-label="Как">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Через утилиту</b><span>она умеет менять адрес камеры</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Ноутбук временно на улицу камеры</b><span>192.168.1.200, маска 255.255.255.0, шлюз пустой → браузер на 192.168.1.64 → поменять → ноутбуку вернуть DHCP</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не в сети объекта наугад</b><span>.200 может быть занят: подключайся к камере напрямую или через отдельный коммутатор (общая практика)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасность</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Проверки — где разрешили</b><span>сеть объекта, где ты работаешь, и свой стенд</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Чужую сеть не сканировать</b><span>офисную и любую, где не разрешали, — ни утилитой, ни сканером (общая практика, Т3.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пароль камеры не пустой и не на корпусе</b><span>камера в сети — дверь в неё</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Начинают с настроек регистратора</b><span>сначала огонёк порта: нет связи по проводу — адрес не поможет.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Включают все новые камеры разом</b><span>заводские адреса одинаковые — конфликт.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Регистратор видит — сеть в порядке»</b><span>а жалоба — «не видно с телефона»: проверь шлюз.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Не ответил на ping — значит, нет прибора»</b><span>может быть чужая улица или ответ на ping выключен (так у Windows по умолчанию).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Починили и не записали</b><span>следующий наладчик начнёт с нуля.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>
      <section class="sec" id="kommut">
        <details class="acc" data-acc="kommut">
          <summary><span class="acc-t"><span class="eyebrow">Т3.2 · раздел 1 из 5 · коммутатор и роутер</span>
          <h2>Коммутатор и роутер: почтальон улицы и дверь наружу</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Коммутатор разносит данные по одной улице, роутер выводит с неё.</b> Коммутатор знает приборы по MAC
          и несёт кадр только в нужное гнездо. Роутер соединяет разные улицы и интернет — его адрес и есть шлюз.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Коммутатор</b></td><td>switch — коробка с гнёздами: соединяет приборы одной сети, несёт данные тому, кому адресованы</td></tr>
            <tr><td><b>Роутер</b></td><td>маршрутизатор: соединяет разные подсети и интернет. Его адрес — шлюз</td></tr>
            <tr><td><b>Порт</b></td><td>гнездо RJ45 — разъём сетевого кабеля</td></tr>
            <tr><td><b>MAC</b></td><td>заводской номер сетевой платы: по нему коммутатор знает, в каком гнезде прибор</td></tr>
            <tr><td><b>NVR</b></td><td>сетевой видеорегистратор — пишет видео с IP-камер</td></tr>
            <tr><td><b>Uplink</b></td><td>гнездо и кабель «к старшему»: к роутеру или следующему коммутатору</td></tr>
            <tr><td><b>Мбит/с</b></td><td>мегабит в секунду — скорость гнезда (100 или 1 000) и поток камеры (например, 4)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: коммутатор, роутер или гигабит</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="kqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="kqO"></div>
          <div class="mm-msg" id="kqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="kqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Коммутатор и роутер: как отличить</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Коммутатор</b></td><td><b>Роутер</b></td></tr>
              <tr><td>Соединяет</td><td>приборы одной улицы</td><td>разные улицы, интернет</td></tr>
              <tr><td>Везёт по</td><td>MAC (номер платы)</td><td>IP (номер в сети)</td></tr>
              <tr><td>Свой IP</td><td>простому не нужен</td><td>обязательно — это шлюз</td></tr>
              <tr><td>На корпусе</td><td>много одинаковых гнёзд</td><td>гнездо WAN + несколько LAN</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Домашний «роутер» — три прибора в одной коробке: роутер + коммутатор на 4 гнезда + Wi-Fi.
              Коммутатор учит MAC сам и носит кадр только в нужное гнездо (IEEE 802.1Q, п. 8.7–8.8).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Хватит ли скорости гнезда</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Поток камеры — из паспорта</b><span>например, 4 Мбит/с</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Сложи все камеры, что идут через гнездо</b><span>16 × 4 = 64 Мбит/с — к NVR и через uplink</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Сравни со скоростью гнезда</b><span>100 Мбит/с — занято 64 %, впритык. 1 000 — 6 %, спокойно</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">Гнездо к регистратору и uplink — гигабитные, камере хватает 100 Мбит/с (общая практика).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Неуправляемый, управляемый, хаб</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Неуправляемый</b></td><td>включил и работает: настроек и своего IP нет</td></tr>
              <tr><td><b>Управляемый</b></td><td>свой IP (постоянный, Т3.1), VLAN, PoE по гнёздам, журнал</td></tr>
              <tr><td><b>Хаб</b></td><td>старый предок: шлёт всё во все гнёзда. Встретил — кандидат на замену</td></tr>
            </table></div>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Второй роутер вместо коммутатора</b><span>получается вторая улица — регистратор камер не видит (Т3.1).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>NVR с 16 камерами через гнездо 100 Мбит/с</b><span>64 Мбит/с — впритык, на телефон уже не влезет.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут IP у неуправляемого коммутатора</b><span>его нет.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="poe">
        <details class="acc" data-acc="poe">
          <summary><span class="acc-t"><span class="eyebrow">Т3.2 · разделы 2–3 из 5 · PoE и бюджет</span>
          <h2>PoE: питание по сетевому кабелю и бюджет коммутатора</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Коммутатор кормит камеру по тому же кабелю — 48 В⎓.</b> Сначала проверяет «подпись», потом даёт питание.
          У гнезда свой предел, у коммутатора — общий бюджет: Σ ватт × 1,25 ≤ бюджет, как ампер у блока питания (Т1.1).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>PoE</b></td><td>Power over Ethernet — питание по сетевому кабелю, около 48 В⎓</td></tr>
            <tr><td><b>PSE</b></td><td>тот, кто даёт питание: коммутатор PoE или инжектор</td></tr>
            <tr><td><b>PD</b></td><td>тот, кто берёт: камера, точка Wi-Fi</td></tr>
            <tr><td><b>Инжектор</b></td><td>переходник: обычный порт + блок питания → кабель с PoE</td></tr>
            <tr><td><b>Бюджет PoE</b></td><td>сколько ватт коммутатор отдаёт на все гнёзда вместе — в паспорте</td></tr>
            <tr><td><b>802.3af / at</b></td><td>стандарты PoE (IEEE — институт инженеров, 802.3 — стандарт Ethernet): гнездо даёт 15,4 / 30 Вт</td></tr>
            <tr><td><b>ИК</b></td><td>инфракрасная подсветка: ночью включается и добавляет ватт</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: данные и питание в одном кабеле</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Коммутатор PoE слева, камера справа, между ними кабель до 100 метров. По кабелю идут данные и 48 вольт. Ниже — проверка подписи: у камеры есть резистор 25 килоом, питание подаётся; у ноутбука подписи нет, питание не подаётся.">
            <rect class="box" x="20" y="30" width="170" height="80" rx="8"/><text class="t b" x="105" y="58" text-anchor="middle">Коммутатор PoE</text><text class="t mu" x="105" y="80" text-anchor="middle">PSE — даёт</text><text class="t m" x="105" y="100" text-anchor="middle">+48 В⎓</text>
            <rect class="box" x="640" y="30" width="170" height="80" rx="8"/><text class="t b" x="725" y="58" text-anchor="middle">Камера</text><text class="t mu" x="725" y="80" text-anchor="middle">PD — берёт</text><text class="t m" x="725" y="100" text-anchor="middle">6 Вт</text>
            <line x1="190" y1="58" x2="640" y2="58" stroke="var(--minus)" stroke-width="4"/><text class="t" x="415" y="50" text-anchor="middle">данные</text>
            <line x1="190" y1="86" x2="640" y2="86" stroke="var(--plus)" stroke-width="4"/><text class="t" x="415" y="106" text-anchor="middle">питание по тем же парам · до 100 м</text>
            <line x1="20" y1="132" x2="810" y2="132" stroke="var(--line)"/>
            <text class="t b" x="20" y="160">Сначала проверка «подписи»:</text>
            <text class="t" x="20" y="188">камера: внутри резистор ≈ 25 кОм →</text><text class="t b" x="330" y="188" style="fill:var(--ok)">✓ подпись есть — даю 48 В</text>
            <text class="t" x="20" y="216">ноутбук: подписи нет →</text><text class="t b" x="330" y="216" style="fill:var(--ok)">✓ не даю ничего — работают только данные</text>
            <text class="t b" x="610" y="216" style="fill:var(--bad)">✗ пассивный PoE не проверяет</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: PoE — включится ли прибор</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери, кто даёт питание, кого включаем и какой длины кабель. Внизу — что дойдёт до прибора.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Кто даёт питание</span><div class="seg" id="poS">
                <button type="button" data-v="af" aria-pressed="true">Коммутатор 802.3af</button><button type="button" data-v="at" aria-pressed="false">Коммутатор 802.3at</button><button type="button" data-v="pas" aria-pressed="false">Пассивный инжектор 24 В</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Кого включаем</span><div class="seg" id="poD">
                <button type="button" data-v="cam" aria-pressed="true">Камера 6 Вт (PoE af)</button><button type="button" data-v="ptz" aria-pressed="false">Поворотная 20 Вт (PoE at)</button><button type="button" data-v="pc" aria-pressed="false">Ноутбук без PoE</button><button type="button" data-v="ap" aria-pressed="false">Точка Wi-Fi «пассивный 24 В»</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="poL">Длина кабеля: <b id="poLv"></b></label>
                <input id="poL" type="range" min="10" max="150" step="10" value="100"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 120" role="img" aria-label="Источник питания, кабель и прибор. Цвет кабеля показывает, идёт ли питание."><g id="poG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="poU"></b><span>вольт у прибора</span></div>
                <div><b class="txt" id="poW"></b><span>потеря в кабеле</span></div>
                <div><b><span class="pill" id="poP"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="poMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: калькулятор бюджета PoE</h4></summary>
          <p class="note" style="margin:0 0 12px">Набери камеры кнопками «+» и «−», выбери коммутатор. Мощность камер — максимальная, с ИК, как в паспорте.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label for="pbSw">Коммутатор (числа — из его паспорта)</label><select class="zk-sel" id="pbSw">
                <option value="0">4 гнезда 802.3at, бюджет 35 Вт</option><option value="1" selected>8 гнёзд 802.3at, бюджет 65 Вт</option>
                <option value="2">8 гнёзд 802.3at, бюджет 120 Вт</option><option value="3">16 гнёзд 802.3at, бюджет 230 Вт</option></select></div>
              <div class="pb-list" id="pbL" style="margin-top:10px"></div>
              <div style="margin-top:10px"><span class="lbl">Примеры</span><div class="pd-pts" id="pbEx">
                <button type="button" class="preset" data-i="0">Склад: 8 камер по 9,6 Вт</button><button type="button" class="preset" data-i="1">+ одна поворотная</button>
                <button type="button" class="preset" data-i="2">Магазин: 4 купола</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="pbS"></b><span>сумма × 1,25</span></div>
                <div><b class="txt" id="pbB"></b><span>бюджет</span></div>
                <div><b><span class="pill" id="pbP"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="pbMsg" aria-live="polite"></div>
            </div>
          </div>
          <p class="note" style="margin:12px 0 0">Посчитать своими числами: <button type="button" class="preset" data-zk="poeB">Хватит ли бюджета PoE</button></p>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Почему 48 В, а не 12</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td>Камера 6 Вт, 100 м, R ≈ 8,8 Ом</td><td><b>12 В</b></td><td><b>48 В</b></td></tr>
              <tr><td>Ток I = P ÷ U</td><td>0,5 А</td><td>0,125 А</td></tr>
              <tr><td>Потеря ΔU = I × R</td><td>4,4 В</td><td>≈ 1,1 В</td></tr>
              <tr><td>До камеры</td><td><b>7,6 В</b> — не включится</td><td><b>≈ 47 В</b> — с запасом</td></tr>
              <tr><td>Потеря в ваттах I × ΔU</td><td>2,2 Вт</td><td>≈ 0,14 Вт</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">R — формула Т1.1: 0,0175 × 2L ÷ S. Жила сетевого кабеля 0,2 мм², в PoE ток в каждую сторону идёт по двум
              жилам — S = 0,4. Вольт вчетверо больше — потеря вольт вчетверо меньше, ватт — в 16 раз.
              <button type="button" class="preset" data-zk="poeL">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Стандарты PoE: сколько на гнездо</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Стандарт</b></td><td><b>Даёт гнездо</b></td><td><b>Дойдёт до прибора</b></td></tr>
              <tr><td>802.3af (PoE)</td><td>15,4 Вт</td><td><b>12,95 Вт</b></td></tr>
              <tr><td>802.3at (PoE+)</td><td>30 Вт</td><td><b>25,5 Вт</b></td></tr>
              <tr><td>802.3bt тип 3</td><td>60 Вт</td><td><b>51 Вт</b></td></tr>
              <tr><td>802.3bt тип 4</td><td>90 Вт</td><td><b>71,3 Вт</b></td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Камеру сравнивают с правой колонкой: часть ватт теряется в кабеле. Мощность камеры — максимальная, с ИК
              и подогревом. До 100 м (IEEE 802.3, разделы 33 и 145).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Подпись и пассивный PoE</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Стандартный PoE сначала проверяет</b><span>у прибора с PoE «подпись» ≈ 25 кОм. Нет подписи — питание не даёт</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>В стандартное гнездо PoE можно что угодно</b><span>ноутбук получит только данные</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пассивный инжектор — только «своему» прибору</b><span>даёт 24 или 48 В всегда: прибор без PoE может сгореть. Подписать на объекте</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не дальше 100 м</b><span>дальше — промежуточный коммутатор или удлинитель PoE</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Бюджет PoE — 4 шага</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Каждая камера ≤ предел гнезда</b><span>9,6 Вт (ночью) ≤ 12,95 — хватит 802.3af</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Сложи максимальные мощности</b><span>8 × 9,6 = 76,8 Вт — уже больше 65: ночью гнёзда отключатся</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>× 1,25 — запас (Т1.1)</b><span>76,8 × 1,25 = 96 Вт: часть ватт уходит в кабель, блок стареет, добавят камеру</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Сравни с бюджетом из паспорта</b><span>96 > 65 — мало: коммутатор на 120 Вт или по 4 камеры на два (48 ≤ 65)</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">Не хватит — коммутатор отключает гнёзда, обычно ночью, когда включается ИК. Некоторые коммутаторы
              откладывают на гнездо весь класс камеры (15,4 Вт) — смотри паспорт. Из розетки (ИБП) коммутатор берёт PoE + себя + потери 10–15 %: 5 + 4 × 9,6 ночью (Т2.1).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Пассивный инжектор в ноутбук «на проверку»</b><span>24 В на жилах без спроса.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Камеру сравнивают с 15,4 Вт</b><span>до прибора доходит 12,95.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Типовая» мощность без ИК</b><span>ночью камера ест больше и перезагружается.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«8 гнёзд × 30 Вт = 240 Вт»</b><span>бюджет в паспорте, например 65.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>PoE дальше 100 м</b><span>90 м кабеля + 10 м шнуров. Дальше первыми отваливаются данные.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="vlan">
        <details class="acc" data-acc="vlan">
          <summary><span class="acc-t"><span class="eyebrow">Т3.2 · разделы 4–5 из 5 · обзорно</span>
          <h2>VLAN и удалённый доступ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>VLAN — две сети в одних проводах, доступ снаружи — дверь, которую открывают осторожно.</b> Гнёзда управляемого
          коммутатора не одинаковые. Смотреть камеры из дома — через облако производителя или VPN, а не пробросом.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>VLAN</b></td><td>Virtual LAN — виртуальная сеть: управляемый коммутатор делит гнёзда на отдельные сети</td></tr>
            <tr><td><b>Trunk</b></td><td>магистраль: гнездо, которое носит кадры нескольких VLAN — к роутеру или коммутатору, не к прибору</td></tr>
            <tr><td><b>NAT</b></td><td>Network Address Translation — роутер выпускает улицу под одним внешним адресом и не пускает чужих снаружи</td></tr>
            <tr><td><b>Проброс порта</b></td><td>правило в роутере: «пришло на порт 8000 — отдай 192.168.1.10»</td></tr>
            <tr><td><b>P2P-облако</b></td><td>сервис производителя (Hik-Connect, DMSS): регистратор сам держит связь с облаком</td></tr>
            <tr><td><b>VPN</b></td><td>Virtual Private Network — защищённый туннель в сеть объекта</td></tr>
            <tr><td><b>SADP</b></td><td>утилита Hikvision для поиска камер в сети (Т3.1)</td></tr>
            <tr><td><b>RTSP</b></td><td>правила передачи видеопотока, порт 554 (Т4.1)</td></tr>
            <tr><td><b>CVE / CVSS</b></td><td>номер уязвимости в общем реестре / её опасность от 0 до 10</td></tr>
            <tr><td><b>NVR</b></td><td>сетевой видеорегистратор</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: VLAN и доступ снаружи — как правильно</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="vqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="vqO"></div>
          <div class="mm-msg" id="vqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="vqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>VLAN: что нужно монтажнику</h4></summary>
            <ul class="mistakes" aria-label="VLAN">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Гнездо — по проекту или таблице портов</b><span>гнёзда не одинаковые: офисное — другая сеть, камера там «не видна»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Прибор не включают в trunk</b><span>это гнездо к роутеру или следующему коммутатору</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Утилита ищет только в своём VLAN</b><span>SADP не найдёт камеру из другого (Т3.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Настраивает администратор или наладчик по проекту</b><span>не «на глаз»</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">Номер VLAN — от 1 до 4094: метка 12 битов (IEEE 802.1Q). Зачем: вирус с офисного ПК не доберётся
              до камер, видео не тормозит офис, гость Wi-Fi не видит регистратор.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Три способа смотреть из дома</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>① Проброс порта</b></td><td>просто, но регистратор виден <b>всему интернету</b>: подбор пароля, дыры в прошивке</td></tr>
              <tr><td><b>② P2P-облако</b></td><td>в роутере ничего не открыто; доверяем облаку производителя</td></tr>
              <tr><td><b>③ VPN</b></td><td>открыт один вход — туннель с ключом, а не регистратор; надёжнее всего, сложнее настроить</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Почему просто так не зайти: 192.168.x.x в интернете нет, а NAT роутера выбрасывает всё, что пришло
              снаружи без спроса (RFC 3022).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Если доступ снаружи всё-таки нужен</h4></summary>
            <ol class="mistakes steps" aria-label="Правила">
              <li><span class="n" aria-hidden="true">1</span><div><b>Решает заказчик</b><span>монтажник не открывает сеть объекта «для удобства»</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Облако или VPN, а не проброс</b><span>облако ничего не открывает, VPN — один вход с ключом, а не регистратор</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Свой сложный пароль</b><span>не заводской, не пустой</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Свежая прошивка</b><span>пример дыры — CVE-2021-36260 в камерах Hikvision (CVSS 9,8): команды без пароля</span></div></li>
              <li><span class="n" aria-hidden="true">5</span><div><b>Только регистратор, не каждую камеру; всё записать</b><span>что открыто, какой порт, у кого доступ (Т6.1)</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">Порты по умолчанию: 80 — веб, 554 — видеопоток (RTSP), 8000 — служебный у Hikvision. Нестандартный
              внешний порт — меньше «шума», но не защита. Камеры снимают людей: требования к таким данным (152-ФЗ) — забота заказчика.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Камеру в «любое» гнездо управляемого коммутатора</b><span>оно в другом VLAN.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Проброс на каждую камеру</b><span>каждая — открытая дверь в сеть объекта.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Заводской пароль, старая прошивка</b><span>на открытом регистраторе — находка для сканеров.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Открыли доступ без заказчика</b><span>решает и отвечает он.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="obzhim">
        <details class="acc" data-acc="obzhim">
          <summary><span class="acc-t"><span class="eyebrow">Т3.3 · разделы 1–2 из 3 · разъём и обжимка</span>
          <h2>Витая пара: раскладка T568B и обжимка RJ45</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Каждая пара — на свою пару контактов.</b> По T568B: оранжевая 1-2, синяя в середине 4-5, зелёная
          разбита вокруг неё — 3 и 6, коричневая 7-8. Раскрутка у вилки — не больше 13 мм, оболочка — под фиксатор.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>RJ45</b></td><td>так все зовут разъём сетевого кабеля; правильно — 8P8C: 8 мест, 8 контактов</td></tr>
            <tr><td><b>T568B, T568A</b></td><td>два порядка цветов из американского стандарта кабельных систем TIA-568. На объекте — одна, чаще B</td></tr>
            <tr><td><b>Прямой кабель</b></td><td>на обоих концах одна раскладка: B — B</td></tr>
            <tr><td><b>Кроссовер</b></td><td>A на одном конце, B на другом. Сегодня почти не нужен: гнёзда сами меняют пары (Auto MDI-X)</td></tr>
            <tr><td><b>Обжимник</b></td><td>инструмент для вилок 8P8C: ножи контактов прорезают изоляцию жил</td></tr>
            <tr><td><b>Патч-корд</b></td><td>короткий гибкий шнур с вилками: от розетки к прибору</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: вилка T568B — восемь жил, четыре пары</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Вилка RJ45, контакты с 1 по 8 слева направо по T568B: бело-оранжевый, оранжевый, бело-зелёный, синий, бело-синий, зелёный, бело-коричневый, коричневый. Оранжевая пара на 1 и 2, синяя на 4 и 5, зелёная разбита — на 3 и 6, коричневая на 7 и 8.">
            <rect class="box" x="175" y="20" width="480" height="150" rx="10"/>
            <text class="t mu" x="20" y="50">контакты сверху,</text><text class="t mu" x="20" y="72">носик от тебя,</text><text class="t mu" x="20" y="94">кабель к тебе</text>
            <text class="t b" x="207" y="42" text-anchor="middle">1</text><rect x="190" y="52" width="34" height="110" rx="4" fill="#ffffff" stroke="#888"/><rect x="201" y="52" width="12" height="110" fill="#f08a24"/><text class="t b" x="267" y="42" text-anchor="middle">2</text><rect x="250" y="52" width="34" height="110" rx="4" fill="#f08a24" stroke="#888"/><text class="t b" x="327" y="42" text-anchor="middle">3</text><rect x="310" y="52" width="34" height="110" rx="4" fill="#ffffff" stroke="#888"/><rect x="321" y="52" width="12" height="110" fill="#2e9d48"/><text class="t b" x="387" y="42" text-anchor="middle">4</text><rect x="370" y="52" width="34" height="110" rx="4" fill="#2f6fd6" stroke="#888"/><text class="t b" x="447" y="42" text-anchor="middle">5</text><rect x="430" y="52" width="34" height="110" rx="4" fill="#ffffff" stroke="#888"/><rect x="441" y="52" width="12" height="110" fill="#2f6fd6"/><text class="t b" x="507" y="42" text-anchor="middle">6</text><rect x="490" y="52" width="34" height="110" rx="4" fill="#2e9d48" stroke="#888"/><text class="t b" x="567" y="42" text-anchor="middle">7</text><rect x="550" y="52" width="34" height="110" rx="4" fill="#ffffff" stroke="#888"/><rect x="561" y="52" width="12" height="110" fill="#8a5a2b"/><text class="t b" x="627" y="42" text-anchor="middle">8</text><rect x="610" y="52" width="34" height="110" rx="4" fill="#8a5a2b" stroke="#888"/>
            <text class="t b" x="237" y="205" text-anchor="middle">оранжевая 1-2</text>
            <text class="t b" x="417" y="210" text-anchor="middle">синяя 4-5</text>
            <text class="t b" x="597" y="205" text-anchor="middle">коричневая 7-8</text>
            <path d="M327 168 V190 H507 V168" fill="none" stroke="#2e9d48" stroke-width="3"/>
            <text class="t b" x="417" y="238" text-anchor="middle" style="fill:#2e9d48">зелёная — разбита: 3 и 6</text>
            <text class="t mu" x="672" y="70">белая — первой</text><text class="t mu" x="672" y="92">в паре, кроме</text><text class="t mu" x="672" y="114">синей: 4 — синий,</text><text class="t mu" x="672" y="136">5 — бело-синий</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери разъём T568B</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай жилы по порядку — они встают в вилку слева, с контакта 1. Нажми на занятый контакт — жила вернётся.</p>
          <div class="rj-plug" id="rjP" aria-label="Вилка: контакты с 1 по 8"></div>
          <span class="lbl">Жилы</span>
          <div class="rj-wires" id="rjW"></div>
          <div class="pd-pts" style="margin-top:12px"><button type="button" class="preset" id="rjChk">✔ Проверить</button><button type="button" class="preset" id="rjClr">↺ Сначала</button></div>
          <div class="mm-msg" id="rjMsg" aria-live="polite"></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Обжимка по шагам</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Колпачок — на кабель заранее</b><span>после обжимки его не надеть</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Снять оболочку ≈ 3 см</b><span>жилы не надрезать: надрезанная ломается через месяц</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Раскрутить, выпрямить, разложить по T568B</b><span>плотно, без перехлёста</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Обрезать ровно — по инструкции вилки</b><span>у вилок TE — 14,3 мм открытых жил. Раскрутка пар — не больше 13 мм (TIA-568; так было в ГОСТ Р 53246-2008, п. 8.2.5, — заменён с 01.02.2026)</span></div></li>
              <li><span class="n" aria-hidden="true">5</span><div><b>Завести до упора</b><span>контакты сверху, носик от тебя. В торце видны концы всех 8 жил; оболочка — внутри, под фиксатором</span></div></li>
              <li><span class="n" aria-hidden="true">6</span><div><b>Обжать до щелчка, проверить</b><span>глазами — порядок цветов, потом тестер</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Все 8 жил</b><span>гигабит идёт по четырём парам, PoE — бывает по свободным</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Одна раскладка на весь объект</b><span>и она записана в документации</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Вилка под свой кабель</b><span>для одножильного и многожильного — разные</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Обжимать под питанием</b><span>другой конец — отключить: пассивный PoE даёт 24–48 В всегда, по виду его не отличить</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Лезть к камере под потолком без допуска</b><span>риск падения с 1,8 м и более — работа на высоте: только обученным и с допуском (приказ Минтруда № 782н, п. 3; Т2.7)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Жилы без оболочки внутри вилки</b><span>фиксатор держит оболочку; без неё жилы дёргаются за контакты</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Перегнуть или дёрнуть кабель</b><span>радиус — не меньше паспорта (Cabeus — 8 диаметров при монтаже), тянуть — не сильнее 110 Н (Т2.5): иначе линия может не пройти тест по категории</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Пары подряд: оранжевая, зелёная, синяя, коричневая</b><span>зелёная встаёт на 3 и 4 — пара разбита, тестер молчит.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>В синей паре первым бело-синий</b><span>в B на 4 — сплошной синий, на 5 — бело-синий.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Раскрутка 3 см</b><span>раскрученный кусок ловит помеху (Т1.7), кабель «плавает».</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Обжали 4 жилы «для 100 Мбит/с»</b><span>гигабит и PoE по свободным парам не заработают.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="tester">
        <details class="acc" data-acc="tester">
          <summary><span class="acc-t"><span class="eyebrow">Т3.3 · раздел 3 из 3 · тестер</span>
          <h2>Проверка тестером: что значат огоньки</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Тестер — прозвонка сразу на восемь жил.</b> Огоньки на ответной коробке бегут в том же порядке,
          что на главной, — жилы пришли куда надо. Но разбитую пару простой тестер не видит: цвета в вилке проверяй глазами.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Главная, ответная</b></td><td>две коробки тестера: главная «звонит» в жилы по очереди, ответная показывает, где звонок вышел</td></tr>
            <tr><td><b>G</b></td><td>экран кабеля FTP (с фольгой): загорелся — экран целый</td></tr>
            <tr><td><b>Разбитая пара</b></td><td>жилы двух разных пар на контактах одной пары: огоньки «норма», а связь плохая</td></tr>
            <tr><td><b>PoE</b></td><td>питание по сетевому кабелю (Т3.2): стандартный без «подписи» не включится, пассивный даёт 24–48 В всегда — тестер в такое гнездо не включают</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: норма и перепутанные жилы</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева норма: каждая жила с 1 по 8 главной коробки приходит на тот же номер ответной. Справа ошибка: жилы 3 и 6 поменялись местами, на ответной огоньки идут 1, 2, 6, 4, 5, 3, 7, 8.">
            <text class="t b" x="205" y="22" text-anchor="middle">норма: все 8 по порядку</text><text class="t mu" x="90" y="44" text-anchor="middle">главная</text><text class="t mu" x="320" y="44" text-anchor="middle">ответная</text><line x1="98" y1="61" x2="312" y2="61" stroke="#f08a24" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="70" y="66" text-anchor="end">1</text><circle cx="90" cy="61" r="6" fill="var(--ok)"/><circle cx="320" cy="61" r="6" fill="var(--ok)"/><text class="t" x="340" y="66">1</text><line x1="98" y1="83" x2="312" y2="83" stroke="#f08a24" stroke-width="3"/><text class="t" x="70" y="88" text-anchor="end">2</text><circle cx="90" cy="83" r="6" fill="var(--ok)"/><circle cx="320" cy="83" r="6" fill="var(--ok)"/><text class="t" x="340" y="88">2</text><line x1="98" y1="105" x2="312" y2="105" stroke="#2e9d48" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="70" y="110" text-anchor="end">3</text><circle cx="90" cy="105" r="6" fill="var(--ok)"/><circle cx="320" cy="105" r="6" fill="var(--ok)"/><text class="t" x="340" y="110">3</text><line x1="98" y1="127" x2="312" y2="127" stroke="#2f6fd6" stroke-width="3"/><text class="t" x="70" y="132" text-anchor="end">4</text><circle cx="90" cy="127" r="6" fill="var(--ok)"/><circle cx="320" cy="127" r="6" fill="var(--ok)"/><text class="t" x="340" y="132">4</text><line x1="98" y1="149" x2="312" y2="149" stroke="#2f6fd6" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="70" y="154" text-anchor="end">5</text><circle cx="90" cy="149" r="6" fill="var(--ok)"/><circle cx="320" cy="149" r="6" fill="var(--ok)"/><text class="t" x="340" y="154">5</text><line x1="98" y1="171" x2="312" y2="171" stroke="#2e9d48" stroke-width="3"/><text class="t" x="70" y="176" text-anchor="end">6</text><circle cx="90" cy="171" r="6" fill="var(--ok)"/><circle cx="320" cy="171" r="6" fill="var(--ok)"/><text class="t" x="340" y="176">6</text><line x1="98" y1="193" x2="312" y2="193" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="70" y="198" text-anchor="end">7</text><circle cx="90" cy="193" r="6" fill="var(--ok)"/><circle cx="320" cy="193" r="6" fill="var(--ok)"/><text class="t" x="340" y="198">7</text><line x1="98" y1="215" x2="312" y2="215" stroke="#8a5a2b" stroke-width="3"/><text class="t" x="70" y="220" text-anchor="end">8</text><circle cx="90" cy="215" r="6" fill="var(--ok)"/><circle cx="320" cy="215" r="6" fill="var(--ok)"/><text class="t" x="340" y="220">8</text><text class="t b" x="605" y="22" text-anchor="middle" style="fill:var(--bad)">перепутаны 3 и 6</text><text class="t mu" x="490" y="44" text-anchor="middle">главная</text><text class="t mu" x="720" y="44" text-anchor="middle">ответная</text><line x1="498" y1="61" x2="712" y2="61" stroke="#f08a24" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="470" y="66" text-anchor="end">1</text><circle cx="490" cy="61" r="6" fill="var(--ok)"/><circle cx="720" cy="61" r="6" fill="var(--ok)"/><text class="t" x="740" y="66">1</text><line x1="498" y1="83" x2="712" y2="83" stroke="#f08a24" stroke-width="3"/><text class="t" x="470" y="88" text-anchor="end">2</text><circle cx="490" cy="83" r="6" fill="var(--ok)"/><circle cx="720" cy="83" r="6" fill="var(--ok)"/><text class="t" x="740" y="88">2</text><line x1="498" y1="105" x2="712" y2="171" stroke="#2e9d48" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="470" y="110" text-anchor="end">3</text><circle cx="490" cy="105" r="6" fill="var(--ok)"/><circle cx="720" cy="171" r="6" fill="var(--bad)"/><text class="t" x="740" y="176">6</text><line x1="498" y1="127" x2="712" y2="127" stroke="#2f6fd6" stroke-width="3"/><text class="t" x="470" y="132" text-anchor="end">4</text><circle cx="490" cy="127" r="6" fill="var(--ok)"/><circle cx="720" cy="127" r="6" fill="var(--ok)"/><text class="t" x="740" y="132">4</text><line x1="498" y1="149" x2="712" y2="149" stroke="#2f6fd6" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="470" y="154" text-anchor="end">5</text><circle cx="490" cy="149" r="6" fill="var(--ok)"/><circle cx="720" cy="149" r="6" fill="var(--ok)"/><text class="t" x="740" y="154">5</text><line x1="498" y1="171" x2="712" y2="105" stroke="#2e9d48" stroke-width="3"/><text class="t" x="470" y="176" text-anchor="end">6</text><circle cx="490" cy="171" r="6" fill="var(--ok)"/><circle cx="720" cy="105" r="6" fill="var(--bad)"/><text class="t" x="740" y="110">3</text><line x1="498" y1="193" x2="712" y2="193" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="6 4"/><text class="t" x="470" y="198" text-anchor="end">7</text><circle cx="490" cy="193" r="6" fill="var(--ok)"/><circle cx="720" cy="193" r="6" fill="var(--ok)"/><text class="t" x="740" y="198">7</text><line x1="498" y1="215" x2="712" y2="215" stroke="#8a5a2b" stroke-width="3"/><text class="t" x="470" y="220" text-anchor="end">8</text><circle cx="490" cy="215" r="6" fill="var(--ok)"/><circle cx="720" cy="215" r="6" fill="var(--ok)"/><text class="t" x="740" y="220">8</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что показал тестер</h4></summary>
          <p class="note" style="margin:0 0 12px">Главная коробка «звонит» в жилы 1–8 по очереди. Под каждым номером — какой огонёк загорелся на ответной. Что с кабелем?</p>
          <div class="mm-msg warn" id="tsQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="tsO"></div>
          <div class="mm-msg" id="tsMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="tsNext">🎲 Следующий кабель</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что видишь — что это</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Все 8 по порядку</b></td><td>жилы на месте — можно включать</td></tr>
              <tr><td><b>Номер не горит</b></td><td>обрыв: жила не дошла до ножа или надрезана</td></tr>
              <tr><td><b>Два номера местами</b></td><td>перепутаны жилы в одной из вилок</td></tr>
              <tr><td><b>1 и 2 местами</b></td><td>перевёрнута пара: белая и цветная поменялись</td></tr>
              <tr><td><b>Два горят вместе</b></td><td>замыкание: жилы касаются</td></tr>
              <tr><td><b>1→3, 2→6, 3→1, 6→2</b></td><td>A на одном конце, B на другом — кроссовер</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Как показываются обрыв и замыкание — зависит от модели: смотри инструкцию своего тестера.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Чего простой тестер не видит</h4></summary>
            <ul class="mistakes" aria-label="Не видит">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Разбитую пару</b><span>зелёные на 3 и 4 в обеих вилках — огоньки по порядку. Видят тестеры с функцией «разбитая пара» (Fluke MicroScanner PoE, LinkIQ) и сертифицирующие (Т4.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Плохой контакт «чуть-чуть»</b><span>маленький ток тестера проходит, гигабит сыплет ошибками</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Длину и категорию линии</b><span>«пройдёт ли линия по категории 5e» — сертифицирующий тестер. Линия до 90 м, канал со шнурами до 100 м (Т4.8)</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">Подозрение изнутри: гнездо гигабитное, а скорость 100 — пары 4-5, 7-8 или разбитая пара (общая практика).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Тестер сказал норма»</b><span>и не смотрят цвета в вилке — разбитая пара прошла.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Тестер — в коммутатор PoE</b><span>тестер — для кабеля без напряжения (так пишет инструкция), а пассивный PoE даёт его всегда. Только в кабель без приборов.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Переобжимают обе вилки</b><span>хватит той, где порядок не B.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Подёргали — «заработало»</b><span>не переобжали после обрыва — через неделю снова.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="ping">
        <details class="acc" data-acc="ping">
          <summary><span class="acc-t"><span class="eyebrow">Т3.4 · разделы 1–2 из 4 · порядок и ping</span>
          <h2>Диагностика снизу вверх и ping: как читать ответы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Спрашивай сеть по ступенькам, снизу вверх:</b> огонёк и кабель → свой адрес (ipconfig) → ping →
          сканер и SADP → Wireshark. «Нет» на ступеньке — ищи здесь, выше не поднимайся. Только своя сеть.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ipconfig</b></td><td>команда Windows: свой адрес, маска, шлюз (Win + R → cmd)</td></tr>
            <tr><td><b>ping</b></td><td>«ты тут?»: эхо-запрос и эхо-ответ служебного протокола ICMP (RFC 792)</td></tr>
            <tr><td><b>мс</b></td><td>миллисекунда: за сколько пришёл ответ. В своей сети — меньше 1–2</td></tr>
            <tr><td><b>TTL</b></td><td>Time To Live, «сколько прыжков ещё можно». 64 — Linux и камеры, 128 — Windows</td></tr>
            <tr><td><b>ARP</b></td><td>«у кого такой IP? скажи свой MAC» — так приборы одной улицы находят друг друга</td></tr>
            <tr><td><b>Потери</b></td><td>сколько запросов из отправленных остались без ответа, %</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: ступеньки диагностики</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Пять ступенек снизу вверх: 1 огонёк и кабель, 2 ipconfig — свой адрес, 3 ping, 4 сканер и SADP, 5 Wireshark. Нет на ступеньке — ищем здесь.">
            <rect class="box" x="20" y="186" width="260" height="34" rx="6"/><text class="t b" x="34" y="209">1  огонёк и кабель (Т3.3)</text><rect class="box" x="145" y="146" width="260" height="34" rx="6"/><text class="t b" x="159" y="169">2  ipconfig: мой адрес?</text><rect class="box" x="270" y="106" width="260" height="34" rx="6"/><text class="t b" x="284" y="129">3  ping: отвечает?</text><rect class="box" x="395" y="66" width="260" height="34" rx="6"/><text class="t b" x="409" y="89">4  сканер, SADP: кто есть?</text><rect class="box" x="520" y="26" width="260" height="34" rx="6"/><text class="t b" x="534" y="49">5  Wireshark: что говорит?</text>
            <text class="t b" x="20" y="240" style="fill:var(--bad)">«нет» на ступеньке → ищем здесь, выше не поднимаемся</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: ответил ли ping</h4></summary>
          <p class="note" style="margin:0 0 12px">Вот что написала командная строка. Что это значит и куда смотреть?</p>
          <div class="mm-msg warn" id="pgQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="pgO"></div>
          <div class="mm-msg" id="pgMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="pgNext">🎲 Следующий ответ</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Ответы ping: что значат</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Ответ от … время&lt;1мс TTL=64</b></td><td>прибор тут, дорога есть</td></tr>
              <tr><td><b>Превышен интервал ожидания</b></td><td>ответа нет: на своей улице прибор есть, но молчит на ping (брандмауэр, настройка) — или ответ потерялся за шлюзом</td></tr>
              <tr><td><b>Ответ от <i>своего</i> адреса: Заданный узел недоступен</b></td><td>на улице никто не откликнулся на ARP: выключен, кабель, адрес другой</td></tr>
              <tr><td><b>Общий сбой</b></td><td>беда у ноутбука: плата, кабель, защита</td></tr>
              <tr><td><b>TTL=128 на адресе камеры</b></td><td>там Windows — двойник IP</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Потери и плохой кабель</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Не 4 запроса, а сотня</b><span><code>ping -n 100 192.168.1.27</code> — редкие потери видно только так</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Потери = (отправлено − получено) ÷ отправлено × 100</b><span>(100 − 88) ÷ 100 × 100 = 12 %. В своей проводной сети — 0 %</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Есть потери — <code>ping -t</code> и шевелить кабель</b><span>где запросы пропадают — там плохая вилка (Т3.3)</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Ping по дороге: шлюз → коммутатор → регистратор → камера</b><span>где ответы кончились — там и ищем</span></div></li>
            </ol>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут наверху, а внизу нет огонька</b><span>ping и программы без линка ничего не скажут.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Не смотрят свой адрес</b><span>ноутбук на 169.254 или на другой улице — «никто не отвечает».</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Не пингуется — значит, нет»</b><span>прибор может не отвечать на ping по настройке — проверь сканером или SADP.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Четыре запроса — и успокоились</b><span>редкие потери видно на сотне.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="skaner">
        <details class="acc" data-acc="skaner">
          <summary><span class="acc-t"><span class="eyebrow">Т3.4 · разделы 3–4 из 4 · сканер и Wireshark</span>
          <h2>Сканер IP, SADP и Wireshark: кто есть в сети и что говорит</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сканер видит свою улицу, SADP — свои камеры с любым адресом, Wireshark — разговоры через твою плату.</b>
          Всё это — только в сети объекта с разрешения хозяина и на своём стенде. Чужую сеть не сканировать и не слушать.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Сканер IP</b></td><td>спрашивает все адреса улицы по очереди: IP, MAC, производитель (Advanced IP Scanner, Angry IP Scanner)</td></tr>
            <tr><td><b>SADP</b></td><td>утилита Hikvision: находит свои камеры даже с чужой улицы — если в тех же проводах, без роутера и VLAN (Т3.1)</td></tr>
            <tr><td><b>arp -a</b></td><td>команда: с кем ноутбук недавно говорил на улице — IP и MAC</td></tr>
            <tr><td><b>Wireshark</b></td><td>записывает и показывает все сообщения через сетевую плату ноутбука</td></tr>
            <tr><td><b>Зеркалирование</b></td><td>port mirroring, SPAN: управляемый коммутатор копирует трафик гнезда камеры в гнездо ноутбука</td></tr>
            <tr><td><b>УК РФ</b></td><td>Уголовный кодекс: ст. 272 — неправомерный доступ к компьютерной информации, ст. 138 — тайна переписки и сообщений</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что видит ноутбук в коммутаторе</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 275" role="img" aria-label="Камера, регистратор и ноутбук включены в один коммутатор. Разговор камеры с регистратором ноутбук не видит. Широковещательные ARP, DHCP и SADP видит. Чтобы видеть камеру — зеркалирование порта.">
            <rect class="box" x="290" y="150" width="250" height="60" rx="8"/><text class="t b" x="415" y="186" text-anchor="middle">Коммутатор</text>
            <rect class="box" x="20" y="20" width="170" height="60" rx="8"/><text class="t b" x="105" y="56" text-anchor="middle">Камера</text>
            <rect class="box" x="330" y="20" width="170" height="60" rx="8"/><text class="t b" x="415" y="56" text-anchor="middle">Регистратор</text>
            <rect class="box" x="595" y="20" width="170" height="60" rx="8"/><text class="t b" x="680" y="48" text-anchor="middle">Ноутбук</text><text class="t mu" x="680" y="70" text-anchor="middle">Wireshark</text>
            <line x1="105" y1="80" x2="330" y2="150" stroke="var(--minus)" stroke-width="3"/>
            <line x1="415" y1="80" x2="415" y2="150" stroke="var(--minus)" stroke-width="3"/>
            <line x1="680" y1="80" x2="500" y2="150" stroke="var(--line)" stroke-width="3"/>
            <text class="t" x="20" y="120">видео камера → регистратор</text>
            <text class="t b" x="20" y="142" style="fill:var(--bad)">✗ ноутбуку не видно</text>
            <text class="t" x="565" y="120">ARP, DHCP, SADP — «всем»*</text>
            <text class="t b" x="565" y="142" style="fill:var(--ok)">✓ видно</text>
            <text class="t mu" x="20" y="240">* SADP — многоадресный: простой коммутатор несёт во все гнёзда</text><text class="t mu" x="20" y="264">увидеть камеру целиком — зеркалирование порта: гнездо камеры → копия → гнездо ноутбука</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: чем искать — и можно ли</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта — выбери инструмент или ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="sqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="sqO"></div>
          <div class="mm-msg" id="sqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="sqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что чем ищут</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сканер IP</b></td><td>кто есть на своей улице; двойник IP — чужой MAC на адресе</td></tr>
              <tr><td><b>SADP, ConfigTool</b></td><td>новая камера с заводским адресом, камера с чужой улицы — своей фирмы, в том же коммутаторе</td></tr>
              <tr><td><b>arp -a</b></td><td>MAC того, кого только что пропинговал, — сверить с наклейкой</td></tr>
              <tr><td><b>Wireshark</b></td><td>последняя ступень: кабель, адрес и ping в порядке, а работает не так</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Фильтры Wireshark</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><code>arp</code></td><td>кто спрашивает «у кого IP?» и кто отвечает — два MAC на один адрес = двойник</td></tr>
              <tr><td><code>dhcp</code></td><td>камера просит адрес — отвечает ли ей кто-нибудь</td></tr>
              <tr><td><code>icmp</code></td><td>твои ping и ответы</td></tr>
              <tr><td><code>ip.addr == 192.168.1.23</code></td><td>всё про один прибор</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">На Windows Wireshark ставится вместе с драйвером Npcap — он «слушает» плату.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Только своя сеть</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сеть объекта — с разрешения хозяина</b><span>лучше письменно: в договоре или заявке</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Свой стенд</b><span>учиться — только на нём</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Офисная, чужая сеть, кафе</b><span>сканер похож на начало атаки; доступ к чужой информации — УК РФ ст. 272, перехват сообщений — ст. 138</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Пересылать файл записи</b><span>в нём пароли и видео. После разбора — удалить</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Новую камеру ищут сканером</b><span>она на заводском адресе другой улицы — нужен SADP.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Wireshark первым делом</b><span>тысячи строк. Сначала огонёк, адрес, ping.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ждут разговор камеры из соседнего гнезда</b><span>коммутатор его не покажет — нужно зеркалирование.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сканируют офисную сеть «из интереса»</b><span>только своя сеть.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>


      <section class="sec" id="vols">
        <details class="acc" data-acc="vols">
          <summary><span class="acc-t"><span class="eyebrow">Т3.5 · разделы 1–2 из 5 · волокно и коннекторы</span>
          <h2>Оптика: одномод и многомод, коннекторы, модули SFP</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Оптика — свет в стеклянной нитке:</b> километры вместо 100 м витой пары и ни грамма металла между
          зданиями. Одномод (жёлтый) с многомодом (оранжевый, бирюзовый) не соединяют, синий коннектор с зелёным — тоже. В торец не смотреть.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ВОЛС</b></td><td>волоконно-оптическая линия связи: кабель со стеклянными волокнами</td></tr>
            <tr><td><b>Одномод, OS</b></td><td>сердцевина ≈ 9 мкм, 1310 и 1550 нм — километры. Шнур жёлтый</td></tr>
            <tr><td><b>Многомод, OM</b></td><td>сердцевина 50 или 62,5 мкм, 850 нм — сотни метров. Шнур оранжевый, бирюзовый (OM4 бывает фиолетовым), OM5 — салатовый</td></tr>
            <tr><td><b>UPC, APC</b></td><td>полировка торца: UPC — прямая, корпус синий; APC — под углом 8°, зелёный</td></tr>
            <tr><td><b>SFP</b></td><td>сменный модуль в гнездо коммутатора: электричество ↔ свет. SX — многомод, LX — одномод</td></tr>
            <tr><td><b>BiDi</b></td><td>модуль по одному волокну: туда и обратно на разных длинах волн. Ставят парой A и B</td></tr>
            <tr><td><b>Медиаконвертер</b></td><td>коробочка «витая пара ↔ оптика», когда нет гнезда SFP</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: волокно и линия между зданиями</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева разрез волокна: оболочка 125 микрометров, сердцевина у одномода около 9, у многомода 50 микрометров. Справа линия: коммутатор с модулем SFP, патч-корд, кросс, кабель по территории, кросс, патч-корд, модуль SFP второго коммутатора. Два волокна: по одному передача, по другому приём.">
            <circle cx="80" cy="90" r="60" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="80" cy="90" r="6" fill="#e8b400"/>
            <text class="t mu" x="80" y="172" text-anchor="middle">одномод: 9 / 125 мкм</text>
            <circle cx="220" cy="90" r="60" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="220" cy="90" r="25" fill="#2bb3b1"/>
            <text class="t mu" x="220" y="172" text-anchor="middle">многомод: 50 / 125</text>
            <rect class="box" x="320" y="30" width="110" height="60" rx="8"/><text class="t b" x="375" y="56" text-anchor="middle">Коммутатор</text><text class="t mu" x="375" y="78" text-anchor="middle">SFP LX</text>
            <rect class="box" x="670" y="30" width="110" height="60" rx="8"/><text class="t b" x="725" y="56" text-anchor="middle">Коммутатор</text><text class="t mu" x="725" y="78" text-anchor="middle">SFP LX</text>
            <rect class="box" x="455" y="40" width="40" height="40" rx="4"/><text class="t mu" x="475" y="108" text-anchor="middle">кросс</text>
            <rect class="box" x="605" y="40" width="40" height="40" rx="4"/><text class="t mu" x="625" y="108" text-anchor="middle">кросс</text>
            <line x1="430" y1="52" x2="670" y2="52" stroke="#e8b400" stroke-width="3"/><line x1="430" y1="68" x2="670" y2="68" stroke="#e8b400" stroke-width="3"/>
            <text class="t" x="550" y="44" text-anchor="middle">передача ►</text><text class="t" x="550" y="88" text-anchor="middle">◄ передача</text>
            <text class="t b" x="320" y="150">✓ дальше 100 м — километры</text>
            <text class="t b" x="320" y="176">✓ нет металла: молния и «разные земли» не страшны</text>
            <text class="t b" x="320" y="202" style="fill:var(--bad)">✗ одномод + многомод, синий + зелёный</text>
            <text class="t b" x="320" y="228" style="fill:var(--bad)">✗ смотреть в торец: свет невидим</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какое волокно, какой коннектор, какой модуль</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="oqQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="oqO"></div>
          <div class="mm-msg" id="oqMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="oqNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Одномод и многомод</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Одномод (OS)</b></td><td><b>Многомод (OM)</b></td></tr>
              <tr><td>Сердцевина</td><td>≈ 9 мкм</td><td>50 / 62,5 мкм</td></tr>
              <tr><td>Длина волны</td><td>1310, 1550 нм</td><td>850, 1300 нм</td></tr>
              <tr><td>Гигабит</td><td>километры</td><td>сотни метров</td></tr>
              <tr><td>Шнур</td><td>жёлтый</td><td>оранжевый, бирюзовый</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Снаружи волокна одинаковые (125 мкм) — отличают по маркировке кабеля и цвету шнуров. Новое между зданиями — одномод (общая практика). Бронированный кабель на вводе заземляют — в нём есть металл.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Коннекторы и модули</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>SC</b></td><td>квадратный, вставил — щёлкнул</td></tr>
              <tr><td><b>LC</b></td><td>маленький, у модулей SFP</td></tr>
              <tr><td><b>FC, ST</b></td><td>резьба, байонет — в старых зданиях</td></tr>
              <tr><td><b>Синий / зелёный</b></td><td>UPC / APC — не смешивать</td></tr>
              <tr><td><b>SX / LX</b></td><td>многомод 850 нм / 1310 нм для одномода (на многомоде — только со шнуром mode-conditioning) — по паспорту модуля</td></tr>
              <tr><td><b>BiDi</b></td><td>одно волокно: 1310/1490 или 1310/1550 нм, пара A + B; два одинаковых не заработают</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сначала осмотр, потом соединение</b><span>грязный торец — потери и царапины (стандарт Международной электротехнической комиссии IEC 61300-3-35)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Колпачки — до последнего</b><span>снял перед соединением, надел после</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Смотреть в коннектор и гнездо SFP</b><span>свет невидимый, глаз не почувствует. Есть ли свет — измеритель мощности; видеоскоп с экраном — только для чистоты торца</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Передача на передачу</b><span>в дуплексе нет огонька — переверни пару на одном конце</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Жёлтый шнур в бирюзовый «раз подошёл»</b><span>одномод с многомодом — связь не поднимается.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Витая пара на 150 м</b><span>предел — 100 м (Т3.3): оптика или промежуточный коммутатор.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Медь между зданиями</b><span>гроза и разные заземления выжигают порты.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Два BiDi одной буквы</b><span>говорят на одной волне и не слышат друг друга.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="svarka">
        <details class="acc" data-acc="svarka">
          <summary><span class="acc-t"><span class="eyebrow">Т3.5 · раздел 3 из 5 · сварка, обзорно</span>
          <h2>Сварка и разделка волокна: что делает сварщик</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сварка — самое «тихое» соединение:</b> обычно сотые доли дБ. Варит обученный монтажник; новичку —
          знать порядок, помогать и соблюдать безопасность: осколки — в банку, в торец не смотреть.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>КДЗС</b></td><td>комплект для защиты сварного соединения: гильза, её надевают до сварки и усаживают после</td></tr>
            <tr><td><b>Скалыватель</b></td><td>инструмент: ломает волокно так, что торец ровно под 90°</td></tr>
            <tr><td><b>Пигтейл</b></td><td>шнур с коннектором на одном конце: другой конец приваривают к волокну кабеля</td></tr>
            <tr><td><b>Кросс (ODF)</b></td><td>оптический кросс — коробка в шкафу: волокна кабеля приварены к пигтейлам</td></tr>
            <tr><td><b>Муфта</b></td><td>герметичный корпус на трассе: в нём сваривают кабель с кабелем</td></tr>
            <tr><td><b>Гидрофоб</b></td><td>гель в трубке кабеля: не пускает воду к волокнам</td></tr>
            <tr><td><b>ITU-T G.657</b></td><td>рекомендация Международного союза электросвязи: волокно, стойкое к изгибу</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от кабеля до кассеты</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Шаги сварки: снять оболочку и трубку, очистить от гидрофоба, надеть гильзу КДЗС, снять покрытие и протереть спиртом, сколоть скалывателем, сварить в аппарате, надвинуть гильзу и усадить, уложить в кассету кольцами.">
            <rect class="box" x="20" y="20" width="170" height="64" rx="8"/><text class="t b" x="32" y="47">1 Снять оболочку</text><text class="t mu" x="32" y="70">и трубку</text><text class="t b" x="196" y="58">►</text><rect class="box" x="215" y="20" width="170" height="64" rx="8"/><text class="t b" x="227" y="47">2 Очистить</text><text class="t mu" x="227" y="70">от гидрофоба</text><text class="t b" x="391" y="58">►</text><rect class="box" x="410" y="20" width="170" height="64" rx="8"/><text class="t b" x="422" y="47">3 Надеть КДЗС</text><text class="t mu" x="422" y="70">заранее!</text><text class="t b" x="586" y="58">►</text><rect class="box" x="605" y="20" width="170" height="64" rx="8"/><text class="t b" x="617" y="47">4 Снять покрытие,</text><text class="t mu" x="617" y="70">протереть спиртом</text><rect class="box" x="605" y="130" width="170" height="64" rx="8"/><text class="t b" x="617" y="157">5 Скол</text><text class="t mu" x="617" y="180">ровно 90°</text><text class="t b" x="586" y="168">◄</text><rect class="box" x="410" y="130" width="170" height="64" rx="8"/><text class="t b" x="422" y="157">6 Сварка</text><text class="t mu" x="422" y="180">дуга, оценка дБ</text><text class="t b" x="391" y="168">◄</text><rect class="box" x="215" y="130" width="170" height="64" rx="8"/><text class="t b" x="227" y="157">7 КДЗС на место</text><text class="t mu" x="227" y="180">усадка в печке</text><text class="t b" x="196" y="168">◄</text><rect class="box" x="20" y="130" width="170" height="64" rx="8"/><text class="t b" x="32" y="157">8 В кассету</text><text class="t mu" x="32" y="180">кольцами</text><text class="t b" x="684" y="112">▼</text><text class="t b" x="20" y="222" style="fill:var(--bad)">осколки — в банку · в торец не смотреть · варит обученный монтажник</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сварка и безопасность — как правильно</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация у кросса или муфты — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="svQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="svO"></div>
          <div class="mm-msg" id="svMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="svNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Безопасность</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Смотреть в торец, коннектор, гнездо</b><span>свет 850–1550 нм невидим; на открытых волокнах источник выключен, на излучателях — заглушки (867н, пп. 377–378)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Обрезки — в банку с крышкой</b><span>стеклянная игла: не видно, из кожи не вытащить. На пол, стол, одежду — нельзя; стол — влажной тряпкой (приказ Минтруда № 867н, пп. 356, 358)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Фартук, очки; не есть и не пить на рабочем месте</b><span>фартук — 867н, п. 357; очки при сварке — п. 361; еда и питьё вне рабочего места — правила FOA (ассоциации специалистов по оптике)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Спирт рядом с огнём, аппарат без инструкции</b><span>изопропил горюч, с растворителями — неискрящий инструмент (867н, п. 364); аппарат заземлён, защиту электродов не снимать (пп. 359–360)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Муфта на опоре без допуска</b><span>работа на высоте (риск падения с 1,8 м и более) — только обученным и с допуском (Т2.7)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Спуск в колодец без газоанализатора</b><span>бригада от 3 человек, двое наверху (867н, п. 242); газы и кислород ≥ 20 % — до спуска и всё время работы (пп. 391–392); огонь — после проверки (п. 278)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Изгибы и укладка</h4></summary>
            <ul class="mistakes" aria-label="Изгибы">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Волокно в кассете — кольцами</b><span>на крутом изгибе свет выходит из сердцевины, надлом трескается</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Радиус изгиба — по паспорту кабеля</b><span>обычно 20 диаметров при монтаже, 10 — после укладки (так было в ГОСТ Р 53246-2008, п. 8.2.2; в редакции 2025 числа для оптического кабеля нет — механика по ГОСТ Р 52266, п. 9.2.1)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Внутри зданий — G.657</b><span>волокно, стойкое к изгибу: G.657.A1 — до 10 мм (ITU-T G.657)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыли КДЗС до сварки</b><span>на сваренное волокно гильзу не надеть — варить заново.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Перегнули в кассете «чтоб влезло»</b><span>потери растут через месяц.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сдули обрезки со стола</b><span>иглы в ковре и в руках.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="optbud">
        <details class="acc" data-acc="optbud">
          <summary><span class="acc-t"><span class="eyebrow">Т3.5 · разделы 4–5 из 5 · бюджет и проверка</span>
          <h2>Бюджет потерь линии, тестер мощности и рефлектометр</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Потери складываются в децибелах:</b> км × дБ/км + коннекторы × 0,75 + сварки × 0,3 (нормы TIA-568.3-D).
          С запасом 3 дБ они должны влезть в бюджет модуля. Проверяют тестером мощности, а где беда — показывает рефлектометр.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>дБ</b></td><td>децибел — во сколько раз ослаб свет: 3 дБ ≈ вдвое, 10 дБ — в 10 раз. Складываются</td></tr>
            <tr><td><b>дБм</b></td><td>мощность относительно 1 мВт: 0 дБм = 1 мВт, −10 дБм = 0,1 мВт</td></tr>
            <tr><td><b>Бюджет модуля</b></td><td>передатчик (мин.) − чувствительность приёмника, дБ — из паспорта</td></tr>
            <tr><td><b>Перегрузка</b></td><td>самый яркий свет, который выдержит приёмник: ярче — «слепнет»</td></tr>
            <tr><td><b>Аттенюатор</b></td><td>«тёмные очки» на нужное число дБ — для короткой линии и сильного модуля</td></tr>
            <tr><td><b>OTDR</b></td><td>рефлектометр — «эхолот»: по отражениям рисует линию и показывает, где коннектор, сварка, обрыв</td></tr>
            <tr><td><b>ANSI/TIA</b></td><td>американские организации по стандартам кабельных систем; TIA-568.3-D — про оптику</td></tr>
            <tr><td><b>Tx, Rx</b></td><td>передатчик и приёмник модуля</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: рефлектограмма — что где</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Рефлектограмма: по горизонтали расстояние, по вертикали уровень. Слева мёртвая зона и катушка, затем всплеск коннектора кросса, ровный наклон кабеля, ступенька сварки в муфте, снова наклон, всплеск и обрыв вниз в конце волокна.">
            <line x1="40" y1="20" x2="40" y2="210" stroke="var(--line)" stroke-width="2"/><line x1="40" y1="210" x2="790" y2="210" stroke="var(--line)" stroke-width="2"/>
            <text class="t mu" x="48" y="30">дБ</text><text class="t mu" x="700" y="232">расстояние, м</text>
            <polyline fill="none" stroke="var(--gold)" stroke-width="3" points="40,40 55,30 70,62 180,74 185,50 192,80 420,104 420,122 690,148 695,120 702,205 790,205"/>
            <text class="t" x="60" y="96">катушка</text><text class="t mu" x="60" y="116">(мёртвая зона)</text>
            <text class="t b" x="160" y="40">▲ коннектор кросса</text>
            <text class="t" x="250" y="118">наклон — сам кабель, дБ/км</text>
            <text class="t b" x="430" y="104">┐ ступенька — сварка</text>
            <text class="t b" x="570" y="108">▲ конец волокна</text>
            <text class="t mu" x="560" y="186">обрыв — то же, но раньше</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что показал прибор</h4></summary>
          <p class="note" style="margin:0 0 12px">Показания тестера или рефлектометра — что это значит?</p>
          <div class="mm-msg warn" id="otQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="otO"></div>
          <div class="mm-msg" id="otMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="otNext">🎲 Следующее показание</button></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: бюджет потерь линии</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери волокно и модуль, задай длину, коннекторы и сварки. Нормы — максимумы TIA-568.3-D, модули — из паспортов.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label for="obF">Волокно и длина волны</label><select class="zk-sel" id="obF"></select></div>
              <div style="margin-top:10px"><label for="obM">Модуль (числа — из паспорта)</label><select class="zk-sel" id="obM"></select></div>
              <div style="margin-top:10px"><label class="lbl" for="obL">Длина: <b id="obLv"></b></label>
                <input id="obL" type="range" min="0.1" max="80" step="0.1" value="2"></div>
              <div class="pb-list" id="obC" style="margin-top:10px"></div>
              <div style="margin-top:10px"><span class="lbl">Примеры</span><div class="pd-pts" id="obEx"></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="obS"></b><span>потери + запас 3</span></div>
                <div><b class="txt" id="obB"></b><span>бюджет модуля</span></div>
                <div><b><span class="pill" id="obP"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="obMsg" aria-live="polite"></div>
            </div>
          </div>
          <p class="note" style="margin:12px 0 0">Посчитать своими числами: <button type="button" class="preset" data-zk="optL">Потери линии и запас</button></p>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Нормы потерь для расчёта</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Одномод снаружи</b></td><td>0,5 дБ/км (1310, 1550 нм)</td></tr>
              <tr><td><b>Одномод внутри</b></td><td>1,0 дБ/км</td></tr>
              <tr><td><b>Многомод</b></td><td>3,5 дБ/км на 850, 1,5 на 1300 нм</td></tr>
              <tr><td><b>Пара коннекторов</b></td><td>0,75 дБ</td></tr>
              <tr><td><b>Сварка</b></td><td>0,3 дБ (аппарат обычно даёт ≈ 0,02)</td></tr>
              <tr><td><b>Запас</b></td><td>3 дБ — старение, грязь, ремонт (общая практика)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Максимумы ANSI/TIA-568.3-D: реальные потери обычно меньше. ГОСТ Р 53246-2025: разъём ≤ 0,75, сварка ≤ 0,3 дБ (табл. 110); одномод по классу кабеля (ISO/IEC 11801) — OS1 1,0, OS2 0,4 дБ/км (табл. 72). Бюджет модуля — из паспорта: у LX (Cisco GLC-LH-SMD) −9,5 − (−20) = 10,5 дБ, у SX — 7,5.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Тестер мощности и рефлектометр</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Тестер: обнулить по эталонному шнуру</b><span>порядок — в инструкции прибора: многомод — TIA-526-14, одномод — TIA-526-7 (IEC 61280-4-1, -4-2)</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Источник на одном конце, измеритель на другом</b><span>−7,0 − (−10,4) = 3,4 дБ — потери линии; ≤ расчёта → годна</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Рефлектометр — где беда</b><span>с катушкой нормализации, с двух сторон; сварка = среднее двух замеров. Линию отключают по согласованию с ответственным за сеть (867н, п. 378)</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Всё — в протокол</b><span>по каждому волокну (Т6.1)</span></div></li>
            </ol>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Считают только километры</b><span>два кросса — уже 1,5 дБ на коннекторах.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Без запаса</b><span>после первого ремонта линия «отваливается».</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Модуль «подальше» на короткую линию</b><span>приёмник ослеплён — нужен аттенюатор.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Рефлектометр без катушки, с одной стороны</b><span>первый коннектор не виден, сварки «усиливают».</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
