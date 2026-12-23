// docs/shpargalka/razdely/t1.js — разделы уроков Т1 (блок пройден, новых разделов не будет).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="kamera">
        <details class="acc" data-acc="kamera">
          <summary><span class="acc-t"><span class="eyebrow">Т1.1 · закон Ома на объекте</span>
          <h2>Камера на заборе</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead">Блок питания в доме, камера на заборе, между ними провод. Меняй длину, толщину провода и время суток
          и смотри, сколько вольт дойдёт до камеры.</p>

        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сколько вольт дойдёт до камеры</h4></summary>
        <div class="top">
          <div>
            <figure>
              <div class="tbl"><svg id="sch" class="sch" viewBox="0 60 720 250" role="img" aria-label="Цепь: блок питания, провод плюс к камере, камера, провод минус обратно к блоку питания. На каждой точке подписано напряжение.">
                <defs>
                  <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0,0 L10,5 L0,10 z" fill="currentColor"/>
                  </marker>
                </defs>
                <g class="elec-only">
                  <rect class="box" x="30" y="95" width="140" height="150" rx="8"/>
                  <text class="t b" x="100" y="122" text-anchor="middle">БЛОК ПИТАНИЯ</text>
                  <text class="t big" id="psuV" x="100" y="168" text-anchor="middle">12 В</text>
                  <text class="t mu" x="100" y="192" text-anchor="middle">230 В → <tspan id="psuV2">12 В</tspan></text>
                  <text class="t mu" x="100" y="210" text-anchor="middle">держит давление</text>
                </g>
                <g class="water-only">
                  <rect class="box" x="40" y="70" width="120" height="85" rx="6"/>
                  <rect class="wave" x="42" y="96" width="116" height="57"/>
                  <text class="t b" x="100" y="90" text-anchor="middle">БАК</text>
                  <text class="t m" x="100" y="132" text-anchor="middle" id="tankV">давит на 12</text>
                  <line x1="60" y1="155" x2="50" y2="290" stroke="currentColor"/>
                  <line x1="140" y1="155" x2="150" y2="290" stroke="currentColor"/>
                  <line x1="55" y1="220" x2="145" y2="220" stroke="currentColor"/>
                  <line x1="160" y1="130" x2="170" y2="130" stroke="var(--copper)" stroke-width="4"/>
                  <text class="t mu" x="100" y="308" text-anchor="middle">высота = давление</text>
                </g>
                <circle class="term p" cx="170" cy="130" r="6"/>
                <circle class="term n" cx="170" cy="210" r="6"/>
                <text class="t b plus" x="158" y="113" text-anchor="end">+</text>
                <text class="t b minus" x="158" y="235" text-anchor="end">−</text>

                <line id="wP" class="wire" x1="176" y1="130" x2="584" y2="130"/>
                <line id="fP" class="flow" x1="176" y1="130" x2="584" y2="130"/>
                <line id="wN" class="wire" x1="584" y1="210" x2="176" y2="210"/>
                <line id="fN" class="flow" x1="584" y1="210" x2="176" y2="210"/>
                <line x1="440" y1="152" x2="490" y2="152" stroke="currentColor" marker-end="url(#ah)"/>
                <line x1="310" y1="188" x2="260" y2="188" stroke="currentColor" marker-end="url(#ah)"/>
                <text class="t plus" id="lblP" x="380" y="110" text-anchor="middle">+ провод (туда)</text>
                <text class="t minus" id="lblN" x="380" y="238" text-anchor="middle">− провод (обратно)</text>
                <text class="t m b" id="lblI" x="380" y="174" text-anchor="middle">I</text>

                <text class="t m" id="vPsuP" x="182" y="122">12,0 В</text>
                <text class="t m" id="vCamP" x="576" y="122" text-anchor="end"></text>
                <text class="t m" id="vPsuN" x="182" y="228">0 В</text>
                <text class="t m" id="vCamN" x="576" y="228" text-anchor="end"></text>

                <circle class="term p" cx="590" cy="130" r="6"/>
                <circle class="term n" cx="590" cy="210" r="6"/>
                <g class="elec-only">
                  <circle class="ir-glow" cx="647" cy="170" r="52"/>
                  <rect class="box" x="600" y="110" width="94" height="120" rx="12"/>
                  <circle class="box" cx="647" cy="170" r="22"/>
                  <circle cx="647" cy="170" r="10" fill="currentColor"/>
                  <g class="ir">
                    <circle cx="647" cy="134" r="4"/><circle cx="647" cy="206" r="4"/>
                    <circle cx="616" cy="152" r="4"/><circle cx="678" cy="152" r="4"/>
                    <circle cx="616" cy="188" r="4"/><circle cx="678" cy="188" r="4"/>
                  </g>
                  <text class="t b" x="647" y="100" text-anchor="middle">КАМЕРА</text>
                </g>
                <g class="water-only">
                  <g class="spin" id="wheel">
                    <circle class="box" cx="647" cy="170" r="44"/>
                    <line x1="603" y1="170" x2="691" y2="170" stroke="currentColor"/>
                    <line x1="647" y1="126" x2="647" y2="214" stroke="currentColor"/>
                    <line x1="616" y1="139" x2="678" y2="201" stroke="currentColor"/>
                    <line x1="678" y1="139" x2="616" y2="201" stroke="currentColor"/>
                  </g>
                  <text class="t b" x="647" y="114" text-anchor="middle">КОЛЕСО</text>
                </g>
                <text class="t b" id="camStatus" x="647" y="258" text-anchor="middle"></text>
                <text class="t m" id="camV" x="647" y="276" text-anchor="middle"></text>
                <text class="t mu" id="camN" x="647" y="293" text-anchor="middle"></text>
                <text class="t mu" id="lblLen" x="380" y="300" text-anchor="middle"></text>
              </svg></div>
              <figcaption>Цифры у клемм — напряжение точки относительно минуса блока (чёрный щуп мультиметра на «−» блока).
                Точки на проводах — ток: быстрее бегут, больше ампер. Ток в обоих проводах одинаковый, и мешают оба провода.</figcaption>
            </figure>
          </div>

          <div class="ctl" role="group" aria-label="Пульт">
            <div>
              <span class="lbl">Время суток</span>
              <div class="seg" id="segMode">
                <button type="button" data-v="day" aria-pressed="true">☀ День</button>
                <button type="button" data-v="night" aria-pressed="false">☾ Ночь, ИК</button>
              </div>
            </div>
            <div>
              <span class="lbl">Блок питания</span>
              <div class="seg" id="segU">
                <button type="button" data-v="12" aria-pressed="true">12 В</button>
                <button type="button" data-v="24" aria-pressed="false">24 В</button>
                <button type="button" data-v="48" aria-pressed="false">48 В (PoE)</button>
              </div>
            </div>
            <div>
              <label for="len">Расстояние до камеры: <span class="val" id="lenV">100 м</span></label>
              <input id="len" type="range" min="5" max="150" step="5" value="100">
            </div>
            <div>
              <span class="lbl">Сечение жилы (толщина провода)</span>
              <div class="seg" id="segS">
                <button type="button" data-v="0.5" aria-pressed="true">0,5 мм²</button>
                <button type="button" data-v="0.75" aria-pressed="false">0,75</button>
                <button type="button" data-v="1" aria-pressed="false">1,0</button>
                <button type="button" data-v="1.5" aria-pressed="false">1,5</button>
                <button type="button" data-v="2.5" aria-pressed="false">2,5</button>
              </div>
            </div>
            <div>
              <span class="lbl">Показать как</span>
              <div class="seg" id="segView">
                <button type="button" data-v="elec" aria-pressed="true">Электричество</button>
                <button type="button" data-v="water" aria-pressed="false">Вода в трубах</button>
              </div>
            </div>
            <div class="readout">
              <div><b id="rR"></b><span>сопротивление провода</span></div>
              <div><b id="rLoss"></b><span>потеряно в проводах</span></div>
              <div><b id="rCam"></b><span>на камере · <span class="pill" id="rPill"></span></span></div>
            </div>
          </div>
        </div></details>

        <details class="panel fold">
          <summary><h4>Лестница напряжения: путь по кругу от «+» блока обратно к «−»</h4></summary>
          <figure>
            <div class="tbl"><svg id="ladder" class="sch" viewBox="0 0 720 250" role="img" aria-label="Напряжение уменьшается по кругу: немного теряется в проводе плюс, основное забирает камера, остаток теряется в проводе минус и возвращается к нулю.">
              <g id="ladderGrid"></g><g id="ladderPlot"></g>
            </svg></div>
            <figcaption>Вода в отоплении возвращается в котёл вся, но уже без давления. Электроны тоже все возвращаются в «−»,
              а напряжение по дороге тратится: немного на провод туда, основное на камеру, немного на провод обратно.</figcaption>
          </figure>
        </details>

        <details class="panel fold">
          <summary><h4>Расчёт по шагам</h4></summary>
          <div class="calc" id="calc"></div>
          <h4 style="margin-top:14px">Попробуй</h4>
          <div class="presets">
            <button class="preset" type="button" data-p="lesson">Урок: 100 м, 0,5 мм², ночь</button>
            <button class="preset" type="button" data-p="thick">Тот же, провод 1,5 мм²</button>
            <button class="preset" type="button" data-p="near">Блок питания рядом (10 м)</button>
            <button class="preset" type="button" data-p="v24">Камера и блок на 24 В</button>
            <button class="preset" type="button" data-p="poe">PoE 48 В, тот же провод</button>
            <button class="preset" type="button" data-p="mini">Мини-задача: 50 м, 0,75 мм²</button>
          </div>
          <p class="note">Камера считается по мощности: днём 6 Вт, ночью с подсветкой 9,6 Вт, ток I = P ÷ U. Расчёт упрощённый:
            настоящая камера при нехватке вольт берёт ток ещё больше, и всё становится хуже.</p>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Блок питания ===== -->
      <section class="sec" id="blok">
        <details class="acc" data-acc="blok">
          <summary><span class="acc-t"><span class="eyebrow">Т1.1 · мощность</span>
          <h2>Блок питания: хватит ли на все камеры?</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead">Прибор берёт меньше, чем может блок, — всё хорошо, лишнего блок не отдаёт. Больше — перегруз:
          напряжение проседает, блок греется, срабатывает защита. Одна дальняя камера сбоит — виноват провод.
          Сбоят все камеры на блоке разом — виноват блок.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: хватит ли блока на все камеры</h4></summary>
          <div class="psu-grid">
          <div class="ctl">
            <div>
              <label for="nCam">Камер на одном блоке: <span class="val" id="nCamV">3</span></label>
              <input id="nCam" type="range" min="1" max="8" step="1" value="3">
            </div>
            <div>
              <span class="lbl">Номинальный ток блока (написан на корпусе)</span>
              <div class="seg" id="segMax">
                <button type="button" data-v="1" aria-pressed="false">1 А</button>
                <button type="button" data-v="1.5" aria-pressed="false">1,5 А</button>
                <button type="button" data-v="2" aria-pressed="true">2 А</button>
                <button type="button" data-v="3" aria-pressed="false">3 А</button>
                <button type="button" data-v="5" aria-pressed="false">5 А</button>
              </div>
            </div>
            <div>
              <span class="lbl">Время суток</span>
              <div class="seg" id="segMode2">
                <button type="button" data-v="day" aria-pressed="true">☀ День</button>
                <button type="button" data-v="night" aria-pressed="false">☾ Ночь, ИК</button>
              </div>
            </div>
          </div>
          <div>
            <div class="meter" aria-hidden="true"><div class="fill" id="mFill"></div><span class="mk m80"></span><span class="mk m100"></span></div>
            <div class="meter-scale" aria-hidden="true"><span style="left:0">0</span><span style="left:64%">80%</span><span style="left:80%">100%</span></div>
            <p class="big-line" id="psuLine"></p>
            <p class="note" id="psuAdvice"></p>
          </div>
        </div>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Ошибки ===== -->
      <section class="sec" id="oshibki">
        <details class="acc" data-acc="oshibki">
          <summary><span class="acc-t"><span class="eyebrow">Т1.1 · сводка</span>
          <h2>Ошибки новичков</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <ul class="mistakes" aria-label="Ошибки">
          <li><span class="n no" aria-hidden="true">✗</span><div><b>Считают провод в одну сторону</b><span>Ток идёт туда и обратно: длина ×2, потеря — на обоих проводах.</span></div></li>
          <li><span class="n no" aria-hidden="true">✗</span><div><b>«Блок вталкивает свои амперы»</b><span>Амперы на блоке — номинальный ток: сколько он может. Прибор берёт, сколько ему нужно.</span></div></li>
          <li><span class="n no" aria-hidden="true">✗</span><div><b>Путают вольты и амперы</b><span>Вольты — давление, амперы — сколько течёт. Напряжение есть и без тока.</span></div></li>
          <li><span class="n no" aria-hidden="true">✗</span><div><b>«Толстый провод — потерь нет»</b><span>Потерь меньше, но они есть всегда. Все 12 В до камеры не дойдут.</span></div></li>
          <li><span class="n no" aria-hidden="true">✗</span><div><b>Меняют «сломанную» камеру</b><span>Сначала мультиметр: напряжение на самой камере, днём и ночью.</span></div></li>
          <li><span class="n no" aria-hidden="true">✗</span><div><b>Считают блок по дневному току</b><span>Ночью подсветка добавляет ток. Считай по максимуму, плюс 20–30% запаса.</span></div></li>
        </ul>
          </div>
        </details>
      </section>

      <!-- ===== Выше напряжение — меньше ток ===== -->
      <section class="sec" id="lep">
        <details class="acc" data-acc="lep">
          <summary><span class="acc-t"><span class="eyebrow">Т1.2 · почему ЛЭП высоковольтные и зачем PoE 48 В</span>
          <h2>Выше напряжение — меньше ток</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Ток задаёт не станция и не блок, а тот, кто потребляет.</b> Камере нужно 9,6 Вт, посёлку — 100 кВт,
          и это число не зависит от напряжения в линии. Ватты = вольты × амперы. Нужные ватты те же — подняли вольты,
          амперов нужно меньше. А провод съедает по числу ампер.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: подними вольты — посмотри на ток</h4></summary>
          <div class="ctl" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));display:grid">
            <div>
              <span class="lbl">Кто потребляет</span>
              <div class="seg" id="segLepWho">
                <button type="button" data-v="cam" aria-pressed="true">Камера · 9,6 Вт</button>
                <button type="button" data-v="vil" aria-pressed="false">Посёлок · 100 кВт</button>
              </div>
            </div>
            <div>
              <span class="lbl">Напряжение в линии</span>
              <div class="seg" id="segLepU"></div>
            </div>
          </div>
          <figure style="margin-top:14px">
            <div class="tbl"><svg viewBox="0 32 720 120" class="sch lep-svg" role="img" aria-label="Источник слева, потребитель справа, по проводу идут пачки энергии: чем выше напряжение, тем больше несёт каждая пачка и тем меньше пачек нужно">
              <defs><clipPath id="lepClip"><rect x="146" y="40" width="428" height="50"/></clipPath></defs>
              <rect class="box" x="10" y="40" width="130" height="70" rx="8"/>
              <text class="t b" id="lepSrc" x="75" y="68" text-anchor="middle"></text>
              <text class="t m mu" id="lepSrcV" x="75" y="90" text-anchor="middle"></text>
              <rect class="box" x="580" y="40" width="130" height="70" rx="8"/>
              <text class="t b" id="lepDst" x="645" y="68" text-anchor="middle"></text>
              <text class="t m mu" id="lepDstV" x="645" y="90" text-anchor="middle"></text>
              <line class="heat" id="lepHeat" x1="140" y1="98" x2="580" y2="98" stroke-width="12"/>
              <line class="wire" x1="140" y1="98" x2="580" y2="98" stroke-width="5"/>
              <g clip-path="url(#lepClip)"><g id="lepPk"></g></g>
              <text class="t" id="lepTI" x="360" y="126" text-anchor="middle"></text>
              <text class="t mu" id="lepTL" x="360" y="143" text-anchor="middle"></text>
            </svg></div>
            <figcaption>Жёлтая пачка — порция тока. На ней написано, сколько энергии несёт каждая (напряжение). Пачек в
              секунду — это ток. Красное свечение — провод греется: это и есть потеря.</figcaption>
          </figure>
          <div class="readout" aria-live="polite">
            <div><b id="lepRI"></b><span>ток в линии</span></div>
            <div><b id="lepRL"></b><span>съел провод</span></div>
            <div><b id="lepRG"></b><span>дошло</span></div>
          </div>
          <p class="cmp" id="lepCmp"></p>
          <div class="calc" id="lepCalc" style="margin-top:8px"></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Кирпичи</h4></summary>
            <p class="note" style="margin:0">Нужно перенести 96 кирпичей. По 12 за раз — 8 ходок, по 24 — 4, по 48 — 2.
              <b>Вольты</b> — сколько несёт одна ходка, <b>амперы</b> — сколько ходок. Каждая ходка стирает пол в коридоре —
              это потеря. Работа та же, ходок меньше — пол целее.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Кто решает, сколько ампер</h4></summary>
            <p class="note" style="margin:0">Станция и блок питания <b>держат напряжение</b>, как водонапорная башня держит
              давление. Сколько потечёт — решают те, кто открыл краны: посёлок включил чайники, камера включила подсветку.
              Поэтому «станция дала ток» — неправильно: станция дала напряжение, а ток взяли потребители.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему не как с чайником</h4></summary>
            <p class="note" style="margin:0">Подай на чайник вдвое больше вольт — ток вырастет (закон Ома), спираль сгорит.
              С ЛЭП так не делают: напряжение поднимают <b>только на дороге</b>, а у посёлка трансформатор опускает обратно
              до 230 В. Дома получают привычные 230 В и берут свои ватты. Так же камера 12 В на 24 В сгорит — меньше ампер
              берут только приборы, рассчитанные на 24 В.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Трансформатор — перевалочный склад</h4></summary>
            <p class="note" style="margin:0">Ничего не добавляет и не убирает, только перепаковывает:
              <b>вольты × амперы на входе ≈ вольты × амперы на выходе</b>. Поднял вольты в 10 раз — амперов стало в 10 раз
              меньше. Работает только на переменном токе — поэтому сеть переменная. Настоящие ЛЭП — 110 000–500 000 В.</p>
          </details>
        </div>
          </div>
        </details>
      </section>


      <!-- ===== Т1.2: ток через тело и КЗ ===== -->
      <section class="sec" id="telo">
        <details class="acc" data-acc="telo">
          <summary><span class="acc-t"><span class="eyebrow">Т1.2 · почему 12 В не опасно сухим рукам, а 230 В убивает</span>
          <h2>Ток через тело и короткое замыкание</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Убивает ток, а ток решает закон Ома.</b> Человек — «глупый» потребитель: больше вольт → больше ток.
          <b>До ~50 В держит сухая кожа</b> (десятки тысяч ом), выше — нет: её пробивает, и остаётся ~1 000 Ом тела. Мокрая кожа
          не держит и на 24 В.
          Металл между плюсом и минусом — почти ноль ом: это КЗ.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой ток пойдёт через тело</h4></summary>
          <div class="ctl" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
            <div>
              <span class="lbl">Напряжение</span>
              <div class="seg" id="segTbU">
                <button type="button" data-v="12" aria-pressed="true">12 В</button>
                <button type="button" data-v="24" aria-pressed="false">24 В</button>
                <button type="button" data-v="48" aria-pressed="false">48 В PoE</button>
                <button type="button" data-v="230" aria-pressed="false">230 В сеть</button>
              </div>
            </div>
            <div>
              <span class="lbl">Что попало между «+» и «−»</span>
              <div class="seg" id="segTbW">
                <button type="button" data-v="body" aria-pressed="true">Рука человека</button>
                <button type="button" data-v="ring" aria-pressed="false">Кольцо, отвёртка</button>
              </div>
            </div>
            <div id="tbHand">
              <span class="lbl">Руки</span>
              <div class="seg" id="segTbH">
                <button type="button" data-v="dry" aria-pressed="true">Сухие</button>
                <button type="button" data-v="wet" aria-pressed="false">Мокрые, подвал, улица, металл</button>
              </div>
            </div>
          </div>
          <div class="calc" id="tbCalc" style="margin-top:14px"></div>
          <div style="margin-top:12px" id="tbScaleWrap">
            <div class="scale" aria-hidden="true"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i><span class="scale-mk" id="tbMark"></span></div>
            <div class="scale-txt" aria-hidden="true"><span>0,1 мА</span><span>1</span><span>10</span><span>100</span><span>1000 мА</span></div>
          </div>
          <p class="big-line" aria-live="polite"><span class="pill" id="tbPill"></span> <span id="tbOut" style="font:15px var(--f-body)"></span></p>
          <p class="note">Шкала для переменного тока 50 Гц: до 1 мА — не почувствуешь · 1–10 — покалывание · 10–50 — руку сводит, сам
            не отпустишь · 50–100 — может остановиться дыхание · от 100 — смертельно. Постоянный ток переносится легче, но
            мокрыми руками всё равно сначала отключи.</p>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Маркировка: что нужно прибору</h4></summary>
            <div class="tbl"><table class="pick">
              <tbody>
                <tr><td class="fm">12V DC · 12 В ⎓</td><td>постоянное 12 В, важна полярность — камеры, СКУД</td></tr>
                <tr><td class="fm">24V AC · 24 В ~</td><td>переменное 24 В от трансформатора</td></tr>
                <tr><td class="fm">12–24V AC/DC</td><td>«всеядный»: любое из четырёх</td></tr>
                <tr><td class="fm">PoE</td><td>~48 В ⎓ по сетевому кабелю</td></tr>
                <tr><td class="fm">~230V 50Hz</td><td>сеть — подключает электрик</td></tr>
              </tbody>
            </table></div>
            <p class="note">На блоке смотри строку <b>OUTPUT</b>. Камера 12V DC на 12V AC или на 24V DC — сгорит:
              детали внутри рассчитаны на свой диапазон.</p>
          </details>
          <details class="panel fold">
            <summary><h4>DC и AC, 50 и 100</h4></summary>
            <p class="note" style="margin:0"><b>DC ⎓</b> — течёт в одну сторону, есть плюс и минус. <b>AC ~</b> — туда-сюда.
              <b>50 Гц</b> — 50 полных колебаний в секунду, направление меняется <b>100 раз</b>. 230 В — действующее,
              пик 325 В (×1,41). Лампы мигают 100 раз в секунду — на видео полосы, в камере «антимерцание 50 Гц».</p>
          </details>
          <details class="panel fold">
            <summary><h4>Слаботочка — сверхнизкое напряжение</h4></summary>
            <p class="note" style="margin:0">До <b>50 В ~</b> и <b>120 В ⎓</b> (ПУЭ): видео, ОПС, СКУД, домофон, СКС.
              Всё <b>после</b> блока питания — твоё. Блок в щит 230 В — электрик с группой допуска.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Аккумулятор РИПа</h4></summary>
            <p class="note" style="margin:0">Сухими руками 12 В не ударит, но КЗ отдаёт сотни ампер: своей защиты у аккумулятора нет.
              Кольца и браслеты снять, на линиях — предохранители.<br><b>Включаешь:</b> провода → АКБ → последней сеть 230 В.<br>
              <b>Выключаешь:</b> сеть 230 В → проверили, что её нет → АКБ → провода.</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <!-- ===== Т1.3: шлейф ===== -->
      <section class="sec" id="shleif">
        <details class="acc" data-acc="shleif">
          <summary><span class="acc-t"><span class="eyebrow">Т1.3 · прибор меряет ток в линии</span>
          <h2>Шлейф сигнализации: норма, тревога, КЗ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Прибор не «видит» датчики — он меряет ток в шлейфе.</b> Охранные контакты стоят
          последовательно, в конце — оконечный резистор 4,7 кОм. Норма — ровно ~5 мА (круглые числа: у «Сигнал-20П» в шлейфе 19…22 В
          и около 4–4,7 мА, Т4.2). Ток пропал — тревога (обрыв).
          Ток вырос — КЗ: «неисправность» или «тревога», по прибору и настройке (Т4.2). <b>Это охранный шлейф.</b> У пожарного рост тока — это тревога: дымовой извещатель
          сработал и берёт больше.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: открой дверь, перережь провод — что увидит прибор</h4></summary>
          <div class="ctl" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
            <div>
              <span class="lbl">Как подключены датчики</span>
              <div class="seg" id="segShMode">
                <button type="button" data-v="ser" aria-pressed="true">Последовательно (правильно)</button>
                <button type="button" data-v="par" aria-pressed="false">Параллельно (ошибка)</button>
              </div>
            </div>
            <div>
              <span class="lbl">Что происходит (нажимай — включить и выключить)</span>
              <div class="seg tg" id="segShTg">
                <button type="button" data-k="door" aria-pressed="false">Дверь открыта</button>
                <button type="button" data-k="win" aria-pressed="false">Окно открыто</button>
                <button type="button" data-k="cut" aria-pressed="false">✂ Провод перерезан</button>
                <button type="button" data-k="jump" aria-pressed="false">Перемычка вора</button>
                <button type="button" data-k="res" aria-pressed="true">Оконечный резистор</button>
              </div>
            </div>
          </div>
          <figure style="margin-top:14px">
            <div class="tbl"><svg viewBox="0 0 760 190" class="sch lep-svg" role="img" aria-label="Шлейф: прибор слева, по верхнему проводу датчики двери, окна и движения, справа оконечный резистор, нижний провод возвращается к прибору">
              <rect class="box" x="10" y="38" width="110" height="130" rx="8"/>
              <text class="t b" x="65" y="62" text-anchor="middle">ППК</text>
              <text class="t m mu" x="65" y="82" text-anchor="middle">даёт 24 В</text>
              <text class="t m mu" x="65" y="100" text-anchor="middle">меряет ток:</text>
              <text class="t big" id="shI" x="65" y="128" text-anchor="middle"></text>
              <g id="shlG"></g>
            </svg></div>
            <figcaption>Верхний провод идёт через датчики к резистору, нижний возвращается к прибору. Перемычка вора
              соединяет провода у прибора — ток идёт мимо датчиков.</figcaption>
          </figure>
          <div class="readout" aria-live="polite">
            <div><b id="shRR"></b><span>сопротивление шлейфа</span></div>
            <div><b id="shRI"></b><span>ток</span></div>
            <div><b><span class="pill" id="shPill"></span></b><span>решение прибора</span></div>
          </div>
          <p class="note" id="shMsg" style="font-size:14px;color:var(--fg)"></p>
          <p class="note">Попробуй: открой дверь · перережь провод · поставь перемычку с резистором и без ·
            переключи на «Параллельно» и открой дверь. Амперы при КЗ — по закону Ома; настоящий прибор ограничит ток,
            но он всё равно намного больше нормы.</p>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Последовательно — одна дорога</h4></summary>
            <p class="note" style="margin:0">Ток везде одинаковый, сопротивления складываются, напряжение делится.
              Разорвал в одном месте — встало всё (гирлянда). Так ставят охранные контакты: открыли любую дверь —
              ток пропал во всём шлейфе. Провод «+», камера и провод «−» — тоже последовательно.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Параллельно — у каждого своя дорога</h4></summary>
            <p class="note" style="margin:0">Напряжение у всех одно, токи складываются: 4 камеры × 0,8 А = 3,2 А.
              Один отключился — остальные работают. КЗ в одном — гаснут все (блок в защите), поэтому на каждую камеру —
              свой предохранитель.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Три состояния линии</h4></summary>
            <p class="note" style="margin:0"><b>Норма</b> — ток обычный. <b>Обрыв</b> — R бесконечное, ток 0.
              <b>КЗ</b> — R ≈ 0, ток огромный и идёт мимо прибора. Ищи с начала линии: на выходе блока есть 12 В,
              на камере 0 — обрыв; на блоке 0 — отключи линию: вернулось — КЗ в линии, нет — сломан блок.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Зачем резистор в конце</h4></summary>
            <p class="note" style="margin:0">Резистор ничего не меряет — меряет прибор. Резистор задаёт, какой должна быть
              норма. Без него «всё закрыто» — голый провод, ток самый большой, какой пропустит прибор, и перемычку вора не отличить от нормы.
              С резистором норма — <b>ровно 5 мА</b>: меньше — обрыв, больше — КЗ. Ставят <b>в конце</b> шлейфа
              и того номинала, что требует прибор.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Откуда номинал резистора</h4></summary>
            <p class="note" style="margin:0">Резистор ничего «не знает» — у него просто постоянное сопротивление, и ток
              получается по закону Ома: I = U ÷ R. Какое напряжение дать и какой ток считать нормой, решил
              <b>производитель прибора</b>. Номинал резистора берут из <b>паспорта (руководства по эксплуатации) ППК</b>,
              часто резисторы лежат в коробке с прибором. Из <b>паспорта извещателя</b> — какой у него контакт (НЗ или НР)
              и сколько он потребляет. Не тот номинал — прибор видит не ту норму: у пожарного «Сигнал-10» меньше —
              «Внимание» или «Пожар», больше — «Обрыв» (Т1.3, Т4.2).</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <!-- ===== Т1.4: мультиметр ===== -->
      <section class="sec" id="multimetr">
        <details class="acc" data-acc="multimetr">
          <summary><span class="acc-t"><span class="eyebrow">Т1.4 · куда ставить щупы</span>
          <h2>Мультиметр на линии камеры</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Напряжение — параллельно:</b> два щупа на две точки, цепь не трогаем. <b>Ток — последовательно:</b>
          открутили провод и вставили прибор в разрыв. <b>Омы и прозвонка — только без питания.</b> Прибор как UNI-T UT89X:
          предел выбираешь сам, чёрный щуп всегда в COM.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: куда ставить щупы</h4></summary>
          <div class="ctl">
            <div>
              <span class="lbl">Готовые замеры — нажми и посмотри, куда встали щупы</span>
              <div class="presets" id="mmPresets">
                <button type="button" class="preset" data-p="psu">Напряжение на блоке</button>
                <button type="button" class="preset" data-p="cam">Напряжение на камере</button>
                <button type="button" class="preset" data-p="wire">Сколько съел провод «+»</button>
                <button type="button" class="preset" data-p="amp">Ток камеры — в разрыв</button>
                <button type="button" class="preset" data-p="brk">Найти обрыв</button>
                <button type="button" class="preset" data-p="ring">Прозвонить линию на КЗ</button>
                <button type="button" class="preset" data-p="err20">Ошибка: щуп в 20A, меряю вольты</button>
                <button type="button" class="preset" data-p="errac">Ошибка: V~ вместо V⎓</button>
              </div>
            </div>
          </div>
          <figure style="margin-top:14px">
            <div class="tbl"><svg viewBox="0 0 760 330" class="sch lep-svg" id="mmSvg" role="img" aria-label="Линия камеры: слева блок питания 12 В, справа камера, сверху провод плюс, снизу провод минус. Внизу мультиметр: от его гнёзд красный и чёрный щупы идут к выбранным точкам">
              <rect class="box" x="20" y="30" width="140" height="150" rx="8"/>
              <text class="t b" x="90" y="56" text-anchor="middle">БЛОК ПИТАНИЯ</text>
              <text class="t m mu" x="90" y="76" text-anchor="middle">12 В ⎓ · 3 А</text>
              <text class="t b" id="mmBlkT" x="90" y="112" text-anchor="middle"></text>
              <text class="t plus b" x="174" y="62">+</text>
              <text class="t minus b" x="174" y="132">−</text>
              <rect class="box" x="600" y="30" width="140" height="150" rx="8"/>
              <text class="t b" x="670" y="56" text-anchor="middle">КАМЕРА</text>
              <text class="t m mu" id="mmCamW" x="670" y="76" text-anchor="middle"></text>
              <text class="t b" id="mmCamT" x="670" y="108" text-anchor="middle"></text>
              <text class="t m mu" id="mmCamV" x="670" y="126" text-anchor="middle"></text>
              <circle class="ir" cx="650" cy="158" r="5"/><circle class="ir" cx="670" cy="158" r="5"/><circle class="ir" cx="690" cy="158" r="5"/>
              <text class="t plus b" x="590" y="62" text-anchor="end">+</text>
              <text class="t minus b" x="590" y="132" text-anchor="end">−</text>
              <text class="t m mu" x="250" y="62" text-anchor="middle">провод «+» · 1 Ом</text>
              <text class="t m mu" x="250" y="160" text-anchor="middle">провод «−» · 1 Ом</text>
              <g id="mmG"></g>
            </svg></div>
            <figcaption>Красный щуп выходит из гнезда, которое ты выбрал, чёрный — всегда из COM. Точки — клеммы блока
              и камеры. Камера ночью берёт 0,8 А, днём 0,35 А; каждый провод — 1 Ом. На телефоне схему листай вбок.</figcaption>
          </figure>
          <div class="readout mm-ro" aria-live="polite">
            <div><b id="mmR"></b><span>показывает прибор</span></div>
            <div><b id="mmBlk"></b><span>блок питания</span></div>
            <div><b id="mmCam"></b><span>камера</span></div>
          </div>
          <div class="mm-msg" id="mmMsg" aria-live="polite"></div>
          <div class="mm-grid">
            <div class="ctl">
              <div>
                <span class="lbl">Крутилка: режим и предел</span>
                <div class="dial" id="mmDial">
                  <div class="seg"><span class="gl">V⎓</span><button type="button" data-v="dcv:0.6">600m</button><button type="button" data-v="dcv:6">6</button><button type="button" data-v="dcv:60">60</button><button type="button" data-v="dcv:600">600</button><button type="button" data-v="dcv:1000">1000</button></div>
                  <div class="seg"><span class="gl">V~</span><button type="button" data-v="acv:6">6</button><button type="button" data-v="acv:60">60</button><button type="button" data-v="acv:600">600</button></div>
                  <div class="seg"><span class="gl">Ω</span><button type="button" data-v="ohm:600">600</button><button type="button" data-v="ohm:6000">6k</button><button type="button" data-v="ohm:60000">60k</button></div>
                  <div class="seg"><span class="gl">•)))</span><button type="button" data-v="beep:0">прозвонка</button></div>
                  <div class="seg"><span class="gl">A⎓</span><button type="button" data-v="dca:0.6">600m · гнездо mA</button><button type="button" data-v="dca:20">20 · гнездо 20A</button></div>
                </div>
              </div>
              <div>
                <span class="lbl">Красный щуп — в гнездо (чёрный всегда в COM)</span>
                <div class="seg" id="mmJack"><button type="button" data-v="V">VΩ</button><button type="button" data-v="mA">mA µA</button><button type="button" data-v="20A">20A</button></div>
              </div>
            </div>
            <div class="ctl">
              <div><span class="lbl">Красный щуп — на точку</span><div class="seg probe-r" id="mmRed"><button type="button" data-v="A">Блок +</button><button type="button" data-v="B">Блок −</button><button type="button" data-v="C">Камера +</button><button type="button" data-v="D">Камера −</button><button type="button" data-v="E">Конец провода «+»</button><button type="button" data-v="">Снять</button></div></div>
              <div><span class="lbl">Чёрный щуп — на точку</span><div class="seg probe-b" id="mmBlack"><button type="button" data-v="A">Блок +</button><button type="button" data-v="B">Блок −</button><button type="button" data-v="C">Камера +</button><button type="button" data-v="D">Камера −</button><button type="button" data-v="E">Конец провода «+»</button><button type="button" data-v="">Снять</button></div></div>
            </div>
            <div class="ctl">
              <div>
                <span class="lbl">Что на линии (нажимай — включить и выключить)</span>
                <div class="seg tg" id="mmTg">
                  <button type="button" data-k="night">Ночь — ИК включена</button>
                  <button type="button" data-k="cut">Открутить провод «+» от камеры</button>
                  <button type="button" data-k="brk">✂ Обрыв провода «+»</button>
                  <button type="button" data-k="kz">КЗ у камеры</button>
                  <button type="button" data-k="off">Блок выключен</button>
                </div>
              </div>
              <div><button type="button" class="preset" id="mmFuse" hidden>Заменить предохранитель mA</button></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Напряжение — параллельно, не разрывая</h4></summary>
            <p class="note" style="margin:0">Щупы на две точки: «+» и «−» блока, «+» и «−» камеры или два конца одного провода.
              У вольтметра миллионы ом — ток он почти не берёт, цепь его не замечает. Мерить <b>на самой камере</b>
              и <b>ночью</b>: закрой объектив ладонью — включится ИК.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Ток — последовательно, в разрыв</h4></summary>
            <p class="note" style="margin:0"><b>Выключи блок.</b> Открути провод «+» от камеры: красный щуп — на конец провода, чёрный — на клемму
              камеры. Через прибор пойдут все «монеты». Камера 0,8 А = 800 мА — гнездо <b>20A</b> (mA — только до 600 мА).
              Включи, прочитай, выключи — и собери обратно. Мерить коротко, красный сразу вернуть в VΩ.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Омы и прозвонка — без питания</h4></summary>
            <p class="note" style="margin:0">Выключи блок и открути линию с двух сторон.
              <b>1)</b> Концы свободны, звонишь «+» и «−»: пищит — КЗ, OL — хорошо.
              <b>2)</b> На дальнем конце скрути две жилы, с ближнего прозвони пару: пищит — обе целые, OL — обрыв.
              Шлейф, отключённый от ППК: ≈ 4,7 кОм — норма.</p>
            <p class="note" style="margin:8px 0 0"><b>Сигнализация действующая?</b> Сначала предупреди пульт и ответственного.
              Пожаротушение и оповещение отключает тот, кому разрешено. Закончил — верни всё и сообщи.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Предел — ближайший больший</h4></summary>
            <p class="note" style="margin:0">12 В → <b>60</b> · PoE 48 В → <b>60</b> · потеря на проводе 0,8 В → <b>6</b> ·
              шлейф 4,7 кОм → <b>6k</b> · ток камеры 0,8 А → <b>20</b>. Не знаешь, сколько там, — начни с большого.
              OL — перегруз, переключи выше.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Где беда: блок → камера → по участкам</h4></summary>
            <p class="note" style="margin:0">На блоке 12, на камере 10,4 — провод съедает много. На блоке 12, на камере 0 —
              обрыв: щупы на концы провода, 12 В на проводе = он оборван. На блоке 0 — отключи линию: вернулось 12 —
              КЗ в линии, нет — менять блок.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Обрыв — делим пополам, КЗ — по омам</h4></summary>
            <p class="note" style="margin:0"><b>Обрыв:</b> на блоке 12, на камере 0 — мерь в середине (клеммная коробка):
              есть 12 → обрыв дальше, нет → ближе. Каждый замер отрезает половину мест. По омам обрыв не найти —
              OL откуда угодно. <b>Шлейф сигнализации</b> делят так же, но на конец ближней половины — временный резистор
              того же номинала, иначе прибор видит обрыв (Т6.3); на пожарном — по согласованию и с отключёнными пусковыми цепями (Т4.4, Т6.4). <b>КЗ:</b> отключи линию с двух концов, омы между «+» и «−» у блока →
              L = R × S ÷ 0,035 (калькулятор «Где КЗ»). Это оценка: вычти омы щупов, ищи глазами с запасом.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Ток без амперметра — по падению на проводе</h4></summary>
            <p class="note" style="margin:0">Провод — «глупый»: I = ΔU ÷ R. Числа — <b>одного участка</b>: вольты, которые
              съел провод, и омы провода. Блок 12,0, камера 10,4 → провода съели 1,6 В; R = 2 Ом → 1,6 ÷ 2 = <b>0,8 А</b>.
              Не 12 ÷ 10,4 — это вольты на вольты.</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <!-- ===== Т1.4: чего нельзя ===== -->
      <section class="sec" id="nelzya">
        <details class="acc" data-acc="nelzya">
          <summary><span class="acc-t"><span class="eyebrow">Т1.4 · Т1.5 · безопасность</span>
          <h2>Чего нельзя: чтобы не ударило и не сгорело</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead">12 В сухими руками не опасно. <b>24–48 В мокрыми руками, в подвале, на улице, стоя на металле — опасно:
          сначала отключи.</b> А убивают <b>230 В, которые всегда рядом</b>: в РИП (резервированном источнике питания), в боксе
          с блоком питания, в розетке у камеры, в соседнем кабеле. И 12 В при КЗ (коротком замыкании) жгут: кольцо на клеммах
          аккумулятора — ожог, щупы в гнезде 20A — искры.</p>
        <details class="panel fold sos" id="udar">
          <summary><h4>⚡ Ударило током — что делать</h4></summary>
          <ol class="mistakes steps">
            <li><span class="n">1</span><div><b>Не хватай руками</b><span>пока человек под током, ударит и тебя.</span></div></li>
            <li><span class="n">2</span><div><b>Отключи ток: автомат, рубильник, вилка</b><span>он на стремянке — подстрахуй: мышцы отпустит, и он упадёт.</span></div></li>
            <li><span class="n">3</span><div><b>Не отключить — сбрось провод сухой палкой или доской</b><span>сам стой на сухом.</span></div></li>
            <li><span class="n">4</span><div><b>Звони <a href="tel:112">112</a> на громкой связи</b><span>или пусть звонит другой: руки нужны тебе.</span></div></li>
            <li><span class="n">5</span><div><b>Проверь дыхание — не дольше 10 секунд</b><span>поднимается ли грудь, слышен ли выдох.</span></div></li>
            <li><span class="n">6</span><div><b>Не дышит — 30 надавливаний на середину груди и 2 вдоха, до приезда скорой</b><span>глубина 5–6 см, 100–120 в минуту. Не можешь делать вдохи — дави без остановки.</span></div></li>
            <li><span class="n">7</span><div><b>Дышит, но без сознания — поверни на бок</b><span>и следи за дыханием.</span></div></li>
            <li><span class="n">8</span><div><b>Пришёл в себя — всё равно к врачу</b><span>сбой ритма сердца может прийти позже.</span></div></li>
          </ol>
          <div class="mm-msg bad"><p><b>Провод лежит на земле или это высокое напряжение — не подходи.</b> Под током сама земля вокруг. Звони 112 и жди спасателей.</p></div>
          <p class="note">Дыхание, глубина, темп и 30 : 2 — из памяток МЧС. Это шпаргалка, а не курс: один раз отработай руками на занятии по первой помощи.</p>
        </details>
          <details class="panel fold">
            <summary><h4>Где рядом 230 В</h4></summary>
            <p class="note" style="margin:0">Внутри РИП и блока питания: клеммы «~220 В», «L» и «N», сетевой шнур — под той же
              крышкой, что и выход 12 В. В ППК с питанием от сети. Первичная обмотка трансформатора 24 В ~. Силовые
              кабели в том же лотке или в стене, где сверлишь.</p>
          </details>
        <div class="panel">
          <ul class="mistakes" aria-label="Как правильно">
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>230 В на работе — не твоё.</b><span>Не меряешь, не подключаешь, щит не открываешь: это электрик с группой допуска (Т1.5). CAT III на мультиметре — защита прибора, а не разрешение. Про свою квартиру — карточка «Дома и у знакомых» в разделе «Группы и допуск».</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>Внутрь РИП — когда сеть отключена и это проверено прибором.</b><span>Вместе с работником с группой III. Выдернутой вилки или выключенного автомата мало: автомат мог быть не тот. Кожух с платы не снимать. Нужно 13,6 В — меряй на клеммах питания ППК (приёмно-контрольного прибора), если к нему не заведены 230 В.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сначала режим и гнездо, потом щупы.</b><span>Крутилку не переключай, пока щупы на цепи. Не знаешь, сколько там, — самый большой предел.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>Красный щуп в 20A или mA — только для тока.</b><span>Ток меряют только в разрыв. Померил — красный сразу в VΩ. Иначе щупы на блоке или аккумуляторе — КЗ: искры, оплавленные щупы.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>Омы и прозвонка — без питания.</b><span>Прибор сам подаёт ток; чужое напряжение — враньё на экране или сгоревший прибор.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>Щупы целые, пальцы за упорами.</b><span>Металл щупа не трогать. Трещина в изоляции — щупы в мусор. Сгорел предохранитель в приборе — ставить только такой же, не «жучок».</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>Подключаешь — сначала чёрный, потом красный. Снимаешь — сначала красный.</b><span>Так в руке не болтается щуп под напряжением.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>У аккумулятора — снять кольца и браслеты.</b><span>Ключ на клеммы не класть. <b>Включаешь:</b> провода → АКБ → последней сеть 230 В. <b>Выключаешь:</b> сеть 230 В → проверили, что её нет → АКБ → провода.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>NCV не пищит — ещё не значит «напряжения нет».</b><span>Обесточенный провод он не найдёт вовсе, а его включат, когда ты уже просверлил. Перед сверлением — схема проводки и детектор металла; сомневаешься — зови электрика.</span></div></li>
            <li><span class="n yes" aria-hidden="true">✓</span><div><b>На стремянке опасно даже покалывание.</b><span>Рука дёрнется — и падаешь. Сухие руки, сухой пол, устойчивая опора.</span></div></li>
          </ul>
        </div>
          </div>
        </details>
      </section>

      <!-- ===== Т1.5: группы и допуск ===== -->
      <section class="sec" id="dopusk">
        <details class="acc" data-acc="dopusk">
          <summary><span class="acc-t"><span class="eyebrow">Т1.5 · кто имеет право трогать 230 В</span>
          <h2>Электробезопасность: группы и допуск</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Группа — это права, допуск — ключи.</b> Группа говорит «я знаю, как безопасно», допуск —
          «мне разрешили эту работу здесь и сейчас». С правами не садятся в чужую машину: ключи даёт хозяин установки.
          Граница слаботочника — клеммы РИП: 230 В — электрик, 12–24 В — ты.</p>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Три документа</h4></summary>
            <div class="tbl"><table class="pick">
              <tbody>
                <tr><td class="fm">ПУЭ</td><td><i>Правила устройства электроустановок</i> — <b>как построить</b>: сечение, заземление, где автомат</td></tr>
                <tr><td class="fm">ПТЭЭП</td><td><i>Правила технической эксплуатации электроустановок потребителей</i> (с 2023 — приказ Минэнерго № 811) — <b>как содержать</b>: кто отвечает за электрохозяйство, проверки</td></tr>
                <tr><td class="fm">ПОТЭЭ</td><td><i>Правила по охране труда при эксплуатации электроустановок</i> (приказ Минтруда № 903н) — <b>как работать, чтобы не убило</b>: группы, допуск, наряд, пять шагов</td></tr>
              </tbody>
            </table></div>
            <p class="note">Дом: построить (ПУЭ) → жить и чинить (ПТЭЭП) → не упасть с крыши, пока чинишь (ПОТЭЭ). Правила переиздают — перед экзаменом сверь действующую редакцию и номер приказа.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Группы I–V — по порядку, через ступень не прыгают</h4></summary>
            <div class="tbl"><table class="pick">
              <tbody>
                <tr><td class="fm">I</td><td>инструктаж и опрос, без экзамена. Приборами пользоваться можно, <b>в установках</b> — ничего</td></tr>
                <tr><td class="fm">II</td><td>обучение + экзамен в комиссии. Член бригады: не больше одного на каждого с III, всего ≤ 3 (Т7.9)</td></tr>
                <tr><td class="fm">III</td><td>стаж на II + экзамен, с 18 лет. Работа до 1000 В <b>по наряду или распоряжению</b>. Её чаще всего просят в вакансиях</td></tr>
                <tr><td class="fm">IV · V</td><td>руководить, отвечать за электрохозяйство (V — и выше 1000 В)</td></tr>
              </tbody>
            </table></div>
            <p class="note">Оформляет работодатель. Проверка знаний II–V: раз в 12 месяцев — кто проводит работы, раз в 3 года — остальной АТП (ПТЭЭП № 811, п. 43); группу I — по локальному акту (Т7.9).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Пять шагов перед работой на 230 В</h4></summary>
          <ol class="mistakes steps">
            <li><span class="n">1</span><div><b>Отключить со всех сторон</b><span>сеть, ИБП (источник бесперебойного питания), генератор. ИБП даёт 230 В и при выключенном автомате. В РИП остаётся 12 В от АКБ.</span></div></li>
            <li><span class="n">2</span><div><b>Не дать включить</b><span>плакат «Не включать! Работают люди», замок на автомат.</span></div></li>
            <li><span class="n">3</span><div><b>Проверить, что напряжения нет</b><span>указателем напряжения (до 1000 В — двухполюсным) или проверенным вольтметром — мультиметр в V~ подходит (ПОТЭЭ, п. 19.5). Прибор сначала — на заведомо живом. Не NCV, не индикаторной отвёрткой; контролька запрещена. Чаще всего гибнут, пропустив этот шаг: «я же выключил» — а выключил не тот.</span></div></li>
            <li><span class="n">4</span><div><b>Заземлить</b><span>главное — <b>если по ошибке подадут напряжение</b>: КЗ (короткое замыкание) на землю, автомат тут же отключит, а не ток через человека. И остаточный заряд кабеля уйдёт в землю. Ставят переносное заземление (толстые провода с зажимами) в диэлектрических перчатках — на линиях, кабелях, в щитах предприятий; в квартире при замене розетки его обычно не делают, поэтому про этот шаг мало слышно.</span></div></li>
            <li><span class="n">5</span><div><b>Оградить и обозначить</b><span>«Работать здесь»; соседние автоматы — под напряжением.</span></div></li>
          </ol>
          <p class="note">С группой I шаги делает электрик. «Обесточено» на словах ≠ обесточено: проверка — при тебе.</p>
        </details>
        <details class="panel fold">
          <summary><h4>Заземление в щитке и «свет погас — этого мало?»</h4></summary>
          <p class="note" style="margin:0"><b>Как заземляют</b> (делает электрик с группой, в диэлектрических перчатках; тебе — для понимания): переносное заземление —
            толстые медные провода с зажимами. <b>1)</b> Сначала зажим — на шину PE (земли). <b>2)</b> Проверить, что напряжения нет. <b>3)</b> Потом зажимы —
            на все отключённые жилы. Снимают в обратном порядке: с жил, потом с земли. Почему земля первой: если на жилах вдруг напряжение,
            ты держишь провод, уже соединённый с землёй, а не с фазой.</p>
          <p class="note" style="margin:8px 0 0"><b>Автомат и УЗО (устройство защитного отключения) — не путать.</b> Автомат считает
            <b>сколько</b> тока: много (КЗ — сотни ампер) → отключил. УЗО считает <b>разницу</b>: ушло по фазе ≠ вернулось по нулю
            (утечка от 30 мА) → отключило. Пробой на заземлённый корпус: ток огромный — автомат; утечка через человека — малый ток,
            автомат его не видит, видит только УЗО.</p>
          <p class="note" style="margin:8px 0 0"><b>Как защищает</b> (Т1.3, параллельно): кто-то включил автомат — ток идёт по толстой меди
            (доли ома), а не через человека (около 1 000 Ом), будет КЗ (короткое замыкание), и автомат отключит за доли секунды.</p>
          <p class="note" style="margin:8px 0 0"><b>«Выключил автомат — свет погас» — не доказательство.</b> Погасла лампа, а не провод:
            <b>1)</b> выключатель на стене мог разрывать ноль, а не фазу — фаза в люстре осталась; <b>2)</b> у той же линии бывает второй
            автомат или перемычка из соседней группы; <b>3)</b> подписи в щитке врут; <b>4)</b> общий ноль под нагрузкой соседей (Т1.6).
            <b>На работе</b> проверяет электрик. <b>Дома для себя</b> — мультиметром V~ «живое — проверяемое — живое»: L–N, L–PE, N–PE.</p>
          <p class="note" style="margin:8px 0 0"><b>Куда какой щуп.</b> Чёрный — в гнездо COM, красный — в V. В режиме <b>V~</b> полярности нет:
            какой щуп на какой провод — всё равно. «L–N» = один щуп на фазу, другой на ноль. Цвета жил: <b>L</b> (фаза) — коричневый,
            чёрный, серый, иногда белый или красный; <b>N</b> (ноль) — синий; <b>PE</b> (земля) — жёлто-зелёный. <b>Цвет — подсказка,
            решает прибор:</b> провода могли перепутать до тебя. В розетке L и N — два
            отверстия (где какое — заранее не знаешь, поэтому меряют все пары), PE — металлические «усики» по бокам.
            Держать щупы только за изолированные ручки, пальцы — за упорами.</p>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Средства защиты</h4></summary>
            <p class="note" style="margin:0"><b>Основные</b> — изоляция выдерживает рабочее напряжение: диэлектрические перчатки,
              инструмент 1000 В, указатель напряжения. Но работает под напряжением только допущенный.
              <b>Дополнительные</b> — только вместе с основными: галоши, коврик.</p>
            <p class="note" style="margin:8px 0 0"><b>Перчатки:</b> скручивай <b>от манжеты к пальцам</b>: надулась и не шипит — целая.
              Нужен штамп испытания. Строительные и без штампа — нельзя.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Плакаты по цвету</h4></summary>
            <p class="note" style="margin:0"><b>Красный</b> — запрещает: «Не включать! Работают люди». <b>Жёлтый треугольник</b> —
              предупреждает: «Осторожно! Напряжение». <b>Зелёный</b> — «Работать здесь». <b>Синий</b> — «Заземлено».
              Не ты вешал — не ты снимаешь: плакат абсолютен, даже если камеры третий день не работают.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Отвёртка, контролька, указатель</h4></summary>
            <p class="note" style="margin:0">Индикаторная отвёртка показывает, что фаза <b>есть</b>, но молчание ≠ «нет»:
              батарейка, контакт, сухой пол, обрыв нуля. Контролька запрещена (ПОТЭЭ, п. 19.5). Проверять — двухполюсным
              указателем или проверенным мультиметром в V~, прибор — на живой розетке до и после.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Заказчик: «подключи в щит, чего электрика ждать»</h4></summary>
            <p class="note" style="margin:0"><b>Отказ + причина для него + план.</b> «Без допуска не могу: при проверке
              или после пожара проблемы будут у вас, страховая может отказать. Свободный автомат ещё надо проверить.
              Я доделываю сторону 12 В, электрик подключит РИП — когда ему удобно?»</p>
          </details>
          <details class="panel fold">
            <summary><h4>Дома и у знакомых</h4></summary>
            <p class="note" style="margin:0">ПОТЭЭ — для работы по найму, в своей квартире группа не нужна. Но физика та же:
              отключил → проверил указателем. Этажный щит — управляющей компании, туда нельзя. Чужая квартира за деньги —
              ответственность на тебе: 230 В пока не брать.</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <!-- ===== Т1.6: питание АПС и резерв (разделы 1–3; земля и экран — после разделов 4–6) ===== -->
      <section class="sec" id="pitanie">
        <details class="acc" data-acc="pitanie">
          <summary><span class="acc-t"><span class="eyebrow">Т1.6 · откуда питание у пожарной сигнализации · тренажёр и формулы</span>
          <h2>Питание АПС: сеть + аккумулятор</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Водопровод и бак на чердаке.</b> Основной источник — сеть 230 В по отдельной линии с помеченным
          автоматом. Резервный — аккумулятор 12 В в РИП. При пожаре здание обесточивают, а сигнализация нужна именно в эту
          минуту — поэтому резерв обязателен (первая категория надёжности).</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: проверь резерв — сеть и АКБ</h4></summary>
          <div class="psu-grid">
          <div class="ctl">
            <div>
              <span class="lbl">Сеть 230 В</span>
              <div class="seg" id="segRipNet">
                <button type="button" data-v="1" aria-pressed="true">Есть</button>
                <button type="button" data-v="0" aria-pressed="false">Электрик выключил автомат</button>
              </div>
            </div>
            <div>
              <span class="lbl">Аккумулятор в РИП</span>
              <div class="seg" id="segRipAkb">
                <button type="button" data-v="1" aria-pressed="true">Подключён</button>
                <button type="button" data-v="0" aria-pressed="false">Забыли подключить</button>
              </div>
            </div>
            <div>
              <label for="ripV">Напряжение на клеммах АКБ: <span class="val" id="ripVv">12,7 В</span></label>
              <input id="ripV" type="range" min="10" max="12.8" step="0.1" value="12.7">
            </div>
          </div>
          <div>
            <div class="readout" aria-live="polite">
              <div><b id="ripOut"></b><span>на выходе РИП (V⎓)</span></div>
              <div><b id="ripLed"></b><span>горит индикатор</span></div>
              <div><b><span class="pill" id="ripPill"></span></b><span>система</span></div>
            </div>
            <div class="mm-msg" id="ripMsg"></div>
          </div>
        </div></details>
        <div class="panel">
          <h3 style="margin-top:0">Формулы питания АПС (автоматической пожарной сигнализации)</h3>
          <div class="fl">
            <div class="fl-i"><span class="fm">мА ÷ 1 000 = А</span><span><b>перевод</b> — <b>всегда первой строкой</b>, до любой формулы</span><span class="ex">Пример: 400 мА = 0,4 А</span></div>
            <div class="fl-i"><span class="fm">Uблока &gt; Uакб → ток в АКБ</span><span><b>зарядка аккумулятора</b> — ток идёт туда, где давят слабее: нет разницы — нет тока</span><span class="ex">Пример: 13,6 &gt; 12,7 — заряжает; 12 &lt; 12,7 — нет</span></div>
            <div class="fl-i"><span class="fm">Iтрев × 1,25 ≤ Iном РИП</span><span><b>ток РИП (резервированного источника питания)</b> — хватит ли его приборам в тревоге. <b>Iном</b> — номинальный ток с наклейки РИП. В паспорте «включая ток заряда АКБ» — к Iтрев прибавь ток заряда</span><span class="ex">Пример: 0,8 × 1,25 = 1 А → РИП на 2 А. С зарядом: (0,8 + 1) × 1,25 = 2,25 А → РИП на 3 А</span></div>
            <div class="fl-i"><span class="fm">C = (Iд × 24 + Iт × 1) × 1,25</span><span><b>аккумулятор АПС</b> — подбор АКБ: 24 ч дежурства + 1 ч тревоги, ближайший <b>больший</b>. <b>В Iд и Iт входит ток самого РИП</b> (из паспорта)</span><span class="ex">Пример: 0,3 + 0,085 и 0,8 + 0,085 А → 12,7 → 17 А·ч</span><span class="note" style="margin:0">Прикидка: итог считает проектировщик.</span><span><button type="button" class="preset" data-zk="akbC">Посчитать</button></span></div>
            <div class="fl-i"><span class="fm">t = C ÷ I</span><span><b>аккумулятор, который уже стоит</b> — сколько часов продержится. I — нагрузка вместе с самим РИП; реально × 0,8 (старение, холод)</span><span class="ex">Пример: 17 ÷ 0,4 = 42 ч, реально 34 ч</span><span><button type="button" class="preset" data-zk="akbH">Посчитать</button></span></div>
          </div>
        </div>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Почему 13,6 В, а не 12</h4></summary>
            <p class="note" style="margin:0">Чтобы ток пошёл <b>в</b> аккумулятор, давить надо сильнее, чем давит он сам (~12,5 В):
              нет разницы — нет тока (Т1.1). Блок 12 В никогда не зарядил бы АКБ. Так же генератор в машине: заглушена — 12,5,
              заведена — 13,6–14,4. Приборы «12 В» работают в диапазоне ~10,5–15 В (паспорт).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Проверка резерва — 4 признака</h4></summary>
            <p class="note" style="margin:0">Автомат выключает электрик. Резерв есть, если: <b>1)</b> горит «АКБ»;
              <b>2)</b> на клеммах питания ППК ~12,5–13 В; <b>3)</b> ППК не перезагрузился; <b>4)</b> на пульт ушло «нет сети».
              «РИП в шкафу, лампочка горит» не доказывает ничего: АКБ могли не подключить или вышел его срок — чаще всего 5 лет.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Аккумулятор: в покое и под нагрузкой</h4></summary>
            <p class="note" style="margin:0">В покое (постоял 4 ч и больше): 12,7–12,9 — полный · 12,2 — половина, пора зарядить ·
              11,6 — почти пуст. Подробно и с тренажёром — Т2.1, раздел 3. <b>Вздулся или течёт — не заряжать, заменить.</b> Под нагрузкой напряжение проседает (внутреннее сопротивление,
              ΔU = I × R); ~10,5 В под нагрузкой — конец разряда, РИП отключает выход, чтобы АКБ не умер.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Ёмкость АКБ для АПС — по шагам</h4></summary>
            <p class="note" style="margin:0">1) дежурный ток: сложить всё (параллельно) и <b>сразу мА → А</b>;
              2) ток тревоги: + сирены и табло; 3) <b>к обоим добавить ток самого РИП</b> (паспорт, например 85 мА); 4) дежурный × 24 ч +
              тревога × 1 ч; 5) × 1,25 на старение: к концу срока остаётся ~80 %, а 100 ÷ 80 = 1,25; 6) ближайший <b>больший</b> из 7 · 12 · 17 · 26 · 40 А·ч. Считать — «Что считаю на объекте»: «Какой аккумулятор поставить».
              Это прикидка, итог считает проектировщик. Без часа тревоги ошибка всплывёт в самый плохой момент — сирены замолчат при пожаре.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>РИП в обычную розетку</b><span>выдернут, выключат с офисом, выбьет чайник. Для АПС — выделенная линия, автомат помечен «АПС».</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«РИП есть — резерв есть»</b><span>проверяется только отключением сети.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«13,6 вместо 12 — неисправность»</b><span>так и задумано: напряжение зарядки.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ёмкость без часа тревоги, мА без перевода</b><span>300 мА + 0,5 А ≠ 300,5. Округлять только вверх.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыли ток самого РИП</b><span>его плата тоже питается от АКБ: 85 мА за сутки — это 2 А·ч. Без него выберешь АКБ на размер меньше.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Поставили УЗО на линию пожарной сигнализации</b><span>случайная утечка отключит систему. Запрещено: СП 6.13130.2025, п. 5.13.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Т1.6: щиток — земля, ноль, УЗО (раздел 4 + вопросы 10.12) ===== -->
      <section class="sec" id="shitok">
        <details class="acc" data-acc="shitok">
          <summary><span class="acc-t"><span class="eyebrow">Т1.6 · заземление · тренажёр</span>
          <h2>Щиток: земля, ноль, УЗО — кто от чего спасает</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Ток всегда возвращается к трансформатору.</b> Автомат смотрит «сколько» — ловит КЗ (сотни ампер).
          УЗО смотрит «всё ли вернулось» — ловит утечку через человека (30 мА). PE даёт аварии лёгкий путь мимо тела и
          превращает пробой в КЗ, чтобы автомат проснулся. Выбери сценарий и пощёлкай рычажками.</p>
        <div class="mm-msg warn" style="margin:0"><p><b>Схема учебная: РИП здесь питает камеры.</b> На линии пожарной сигнализации УЗО не ставят — это прямой
          запрет (СП 6.13130.2025, п. 5.13). Там защищают заземлённый корпус, автомат и отключение перед работой.</p></div>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: авария на линии — что сработает</h4></summary>
          <div class="tbl"><svg id="grSvg" class="sch" viewBox="0 0 760 372" role="img" aria-label="Щиток: ввод с проводами L, N и PE, УЗО на фазе и нуле, автомат А1 на линию чайника, автомат А2 на линию РИП камер с металлическим корпусом, шина PE к корпусу РИП. Подсвечивается путь тока в выбранном сценарии.">
            <rect class="shdev" x="10" y="30" width="80" height="295" rx="6"/>
            <text class="t b" x="50" y="22" text-anchor="middle">Ввод</text>
            <text class="t mu" x="50" y="190" text-anchor="middle">к трансфор-</text><text class="t mu" x="50" y="204" text-anchor="middle">матору</text>
            <text class="t m" x="78" y="56" text-anchor="end">L</text><text class="t m" x="78" y="96" text-anchor="end">N</text><text class="t m" x="80" y="306" text-anchor="end">PE</text>
            <g id="sw-L0" class="shw L"><line x1="90" y1="60" x2="150" y2="60"/></g>
            <g id="sw-N0" class="shw N"><line x1="90" y1="100" x2="150" y2="100"/></g>
            <rect id="sd-uzo" class="shdev" x="150" y="38" width="56" height="84" rx="6"/>
            <text class="t b" x="178" y="76" text-anchor="middle" id="st-uzoN">УЗО</text><text class="t m mu" x="178" y="92" text-anchor="middle" id="st-uzo">вкл</text>
            <g id="sw-Lb" class="shw L"><polyline points="206,60 272,60"/><polyline points="246,60 246,200 272,200"/></g>
            <g id="sw-Nb" class="shw N"><polyline points="206,100 232,100 232,242"/></g>
            <text class="t mu" x="226" y="178" text-anchor="end">шина N</text>
            <rect id="sd-a1" class="shdev" x="272" y="44" width="56" height="32" rx="5"/>
            <text class="t b" x="300" y="64" text-anchor="middle" id="st-a1">А1</text>
            <rect id="sd-a2" class="shdev" x="272" y="184" width="56" height="32" rx="5"/>
            <text class="t b" x="300" y="204" text-anchor="middle" id="st-a2">А2</text>
            <g id="sw-L1" class="shw L"><line x1="328" y1="60" x2="600" y2="60"/></g>
            <g id="sw-N1" class="shw N"><line x1="600" y1="112" x2="232" y2="112"/></g>
            <rect id="sd-k" class="shdev" x="600" y="38" width="110" height="92" rx="8"/>
            <text class="t b" x="655" y="76" text-anchor="middle">Чайник</text><text class="t m mu" x="655" y="94" text-anchor="middle">2 кВт · 26 Ом</text>
            <text class="t m" x="655" y="114" text-anchor="middle" id="st-k"></text>
            <text class="t mu" x="560" y="50" text-anchor="middle">розетка</text>
            <g id="sw-L2" class="shw L"><line x1="328" y1="200" x2="600" y2="200"/></g>
            <g id="sw-N2" class="shw N"><line x1="600" y1="242" x2="232" y2="242"/></g>
            <rect id="sd-r" class="shdev" x="600" y="178" width="110" height="92" rx="4" style="stroke-width:4"/>
            <text class="t b" x="655" y="216" text-anchor="middle">РИП камер</text><text class="t m mu" x="655" y="234" text-anchor="middle">металл. корпус</text>
            <text class="t m" x="655" y="254" text-anchor="middle" id="st-r"></text>
            <g id="sw-PE" class="shw PE"><polyline points="90,310 655,310 655,270"/></g>
            <g id="sw-PEk" class="shw PE"><polyline points="480,310 480,118"/></g>
            <text class="t mu" x="486" y="300">шина PE</text>
            <g id="grMarks"></g>
            <line x1="380" y1="352" x2="752" y2="352" stroke="currentColor" stroke-width="1" opacity=".4"/>
            <text class="t mu" x="745" y="366" text-anchor="end">пол / земля</text>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><label for="grSc">Сценарий</label><select class="zk-sel" id="grSc"></select></div>
              <div><span class="lbl">УЗО (на фазе и нуле, общее на обе линии)</span><div class="seg" id="grUzo">
                <button type="button" data-v="on" aria-pressed="true">30 мА</button><button type="button" data-v="300" aria-pressed="false">300 мА</button><button type="button" data-v="off" aria-pressed="false">Выкл (рычаг)</button><button type="button" data-v="none" aria-pressed="false">Нет УЗО</button></div></div>
              <div><span class="lbl">Автомат А1 — розетка, однополюсный (рвёт только фазу)</span><div class="seg" id="grA1">
                <button type="button" data-v="1" aria-pressed="true">Вкл</button><button type="button" data-v="0" aria-pressed="false">Выкл</button></div></div>
              <div><span class="lbl">Автомат А2 — РИП камер</span><div class="seg" id="grA2">
                <button type="button" data-v="1" aria-pressed="true">Вкл</button><button type="button" data-v="0" aria-pressed="false">Выкл</button></div></div>
              <div><span class="lbl">Чайник</span><div class="seg" id="grK">
                <button type="button" data-v="1" aria-pressed="true">Включён</button><button type="button" data-v="0" aria-pressed="false">Выключен</button></div></div>
              <div><span class="lbl">PE к корпусу РИП</span><div class="seg" id="grPE">
                <button type="button" data-v="1" aria-pressed="true">Подключён</button><button type="button" data-v="0" aria-pressed="false">Нет (старый дом, два провода)</button></div>
                <p class="note">Старая проводка TN-C: ноль и защита — один общий провод. Перемычку «ноль–земля» в розетке не ставить:
                  оборвётся ноль — корпус прибора под 230 В.</p></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="grIb"></b><span>через человека</span></div>
                <div><b id="grTrip"></b><span>что отключило</span></div>
                <div><b><span class="pill" id="grPill"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="grTxt"></div>
              <div class="calc" id="grCalc" style="margin-top:10px;white-space:normal;line-height:1.6"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
          <summary><h4>Почему ток с корпуса не уходит в стену или трубу</h4></summary>
          <p class="note" style="margin:0"><b>Уходит — но мало.</b> Стена (бетон, кирпич, краска, пластиковые дюбели) — плохой проводник:
            десятки килоом и больше. Закон Ома: 230 В ÷ 50 000 Ом — около 5 мА. Автомату для мгновенного отключения нужно сотни ампер —
            он этих миллиампер не видит, корпус так и остаётся под 230 В. А человек — около 1 000 Ом: 230 ÷ 1 000 = 230 мА, смертельно.</p>
          <p class="note" style="margin:8px 0 0"><b>Труба — случайная земля, ей нельзя доверять:</b> сегодня стальная, завтра вставят
            пластиковый кусок; резьба, краска, ржавчина — контакта нет. Хуже того: если ток пошёл по трубе, под напряжением окажутся
            краны и батареи во всём доме. Поэтому ПУЭ (правила устройства электроустановок) запрещают использовать трубы, особенно газовые,
            как заземление — только отдельный провод PE до щитка. А трубы в ванной наоборот соединяют с PE (уравнивание потенциалов),
            чтобы на них не было разницы.</p>
        </details>
        <details class="panel fold">
            <summary><h4>Кто что видит: автомат, УЗО, PE</h4></summary>
            <p class="note" style="margin:0"><b>Автомат</b> — «сколько»: отключает КЗ и перегруз. 230 мА через тело для
              автомата 16 А — ноль (в 70 раз меньше номинала). <b>УЗО</b> — «всё ли вернулось» (турникеты на входе и
              выходе): ушло по фазе больше, чем вернулось по нулю, на 30 мА → отключает за ~0,03 с. Не видит КЗ и человека
              между фазой и нулём. <b>PE</b> — путь аварии мимо тела (Т1.3: параллельно, ток идёт больше по лёгкому) +
              пробой становится КЗ → автомат отключает (по ПУЭ для 230 В — не дольше 0,4 с).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Ноль — тоже опасный провод</h4></summary>
            <p class="note" style="margin:0">По нулю идёт тот же ток, что по фазе (одна цепь, Т1.3). Целый ноль — несколько
              вольт (ΔU = I × R провода). <b>Оборван</b> — после включённого прибора на нём 230 В: тока нет — падения нет.
              <b>Разорвал руками</b> — ты стал проводом: 220 мА, и УЗО не видит. Однополюсный автомат ноль не рвёт:
              отключать УЗО/двухполюсный и проверять указателем фазу И ноль.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Куда идёт PE</h4></summary>
            <p class="note" style="margin:0">Корпус → жёлто-зелёная жила → <b>шина PE щитка</b> (не автомат!) → ВРУ (вводно-распределительное устройство —
              главный щит дома), главная шина → контур в грунте и PEN (общий провод «ноль + защита») к трансформатору. Ток аварии идёт по меди к нейтрали трансформатора, а не «в
              грунт». Цвета: PE — жёлто-зелёный, N — синий, фаза — коричневый/чёрный/серый. Минус 12 В — НЕ земля.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Читаем щиток: что написано на приборах</h4></summary>
            <p class="note" style="margin:0"><b>C16</b> — держит 16 А долго, мгновенно отключает при 5–10 номиналах
              (80–160 А). <b>4500</b> — КЗ до 4 500 А разорвёт и не сгорит. <b>1P</b> — рвёт только фазу, <b>2P</b> и
              <b>1P+N</b> — фазу и ноль. <b>IΔn</b> — порог утечки: 10 и 30 мА — для человека, 100–300 мА — от пожара.
              <b>63 А на УЗО</b> — сколько оно выдержит, а не «отключит»: от перегрузки само УЗО не защищает.
              <b>Кнопка «Т»</b> имитирует утечку: нажал — должно отключиться. Проверять раз в месяц.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Дифавтоматы на всю квартиру?</h4></summary>
            <p class="note" style="margin:0">Да, но <b>на каждую линию</b>, а не один на всё: приборы чуть «утекают» и без
              аварии, в сумме один прибор на 30 мА отключался бы без причины. Схема: ввод — УЗО 100–300 мА (от пожара) и
              реле напряжения (обрыв нуля в стояке); розетки — 30 мА; ванная — не больше 30 мА (ПУЭ, п. 7.1.48; 10 мА — по проекту); свет — C10, если кабель
              1,5 мм². <b>Не спасёт</b>, если взяться за фазу и ноль сразу: сколько ушло, столько вернулось. Работы — электрик.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Экран шлейфа — другая задача</h4></summary>
            <p class="note" style="margin:0">PE спасает человека, экран — сигнал от наводки 50 Гц (ложные тревоги, полосы).
              Заземлять с <b>одной</b> стороны: две «земли» в здании разные (по земляным проводам течёт ток → ΔU), экран их
              соединит — по нему потечёт ток вплотную к жилам (0,5 В ÷ 2 Ом = 250 мА при норме шлейфа 5 мА). Экран
              непрерывен по линии, ничего не касается. <b>Разнос с силовыми — первым</b>: убирает источник, экран лишь ослабляет.</p>
          </details>
        </div>
          </div>
        </details>
      </section>

      <!-- ===== Т1.6: экран кабеля — как выглядит, три проверки, «загадай неисправность» (раздел 6) ===== -->
      <section class="sec" id="ekran">
        <details class="acc" data-acc="ekran">
          <summary><span class="acc-t"><span class="eyebrow">Т1.6 · экран кабеля · тренажёр</span>
          <h2>Экран: как выглядит и как проверить</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Водосточная труба вокруг сигнала.</b> Ловит чужое поле раньше жил и сливает в землю — в одном месте,
          у ППК. Перед каждым замером спроси: эти две точки должны быть <b>соединены</b> (ждём писк) или
          <b>разделены</b> (ждём OL)?</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: проверь экран мультиметром</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 236" role="img" aria-label="Кабель от ППК через распаечную коробку к извещателю: жилы плюс и минус, экран вокруг них, снизу металлический лоток. Показаны точки касания щупов и место неисправности.">
            <rect class="shdev" x="10" y="44" width="92" height="122" rx="6"/><text class="t b" x="56" y="36" text-anchor="middle">ППК</text>
            <text class="t m" x="20" y="84">+</text><text class="t m" x="20" y="109">−</text><text class="t m" x="20" y="144">⏚</text>
            <rect class="shdev" x="650" y="44" width="100" height="122" rx="6"/><text class="t b" x="700" y="36" text-anchor="middle">Извещатель</text>
            <rect x="140" y="58" width="470" height="96" rx="10" fill="none" stroke="var(--bad)" stroke-width="2" opacity=".6"/>
            <text class="t mu" x="150" y="50">кабель с буквой «Э»</text>
            <rect class="shdev" x="345" y="50" width="70" height="112" rx="6"/><text class="t mu" x="380" y="42" text-anchor="middle">коробка</text>
            <line x1="140" y1="80" x2="610" y2="80" stroke="var(--plus)" stroke-width="3"/><line x1="140" y1="105" x2="610" y2="105" stroke="var(--minus)" stroke-width="3"/>
            <g id="ekWire" stroke="currentColor" stroke-width="5"></g>
            <text class="t m mu" x="160" y="130">экран + дренажная жила</text>
            <line x1="10" y1="206" x2="750" y2="206" stroke="var(--muted)" stroke-width="7"/>
            <text class="t mu" x="20" y="228">металлический лоток = земля здания</text>
            <g id="ekMarks"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><label for="ekF">Что с кабелем</label><select class="zk-sel" id="ekF">
                <option value="ok">Всё исправно</option><option value="cut">Экран не соединён в коробке</option>
                <option value="core">Экран касается жилы «+»</option><option value="tray">Экран касается лотка на дальнем конце</option>
                <option value="hid" hidden>🎲 загадано — измеряй</option></select></div>
              <div><span class="lbl">Проверка: кабель отключён с обоих концов</span><div class="seg" id="ekM">
                <button type="button" data-v="1" aria-pressed="true">1. Из конца в конец</button><button type="button" data-v="2" aria-pressed="false">2. Экран ↔ «+»</button><button type="button" data-v="3" aria-pressed="false">3. Экран ↔ лоток</button></div></div>
              <div id="ekWorkBox"><span class="lbl">Кабель подключили, система работает</span><div class="seg" id="ekW">
                <button type="button" data-v="4" aria-pressed="false">Экран вернули на ⏚ ППК</button><button type="button" data-v="5" aria-pressed="false">Забыли вернуть</button></div></div>
              <div><button type="button" class="preset" id="ekRnd">🎲 Загадай неисправность</button></div>
              <div id="ekGuess" hidden><span class="lbl">Измерил? Твой диагноз:</span><div>
                <button type="button" class="preset" data-v="ok">Исправен</button> <button type="button" class="preset" data-v="cut">Обрыв экрана</button>
                <button type="button" class="preset" data-v="core">Касается жилы</button> <button type="button" class="preset" data-v="tray">Касается лотка</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="ekVal"></b><span id="ekValL">мультиметр</span></div>
                <div><b id="ekWant"></b><span>должно быть</span></div>
                <div><b><span class="pill" id="ekPill"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="ekTxt" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Экран и заземление — кого защищают</h4></summary>
            <p class="note" style="margin:0"><b>Экран — для сигнала.</b> Ловит чужое поле (наводку от силовых кабелей) раньше жил и сливает
              в землю — сигнал чистый, нет ложных тревог и полос. Человека от удара он не защищает.
              <b>Заземление корпуса (PE) — для человека.</b> Если фаза пробила на корпус — КЗ (короткое замыкание) через PE, автомат
              отключает, корпус не «ждёт» руку. Один провод — разные задачи: экран сажают на землю с <b>одной</b> стороны, корпус —
              всегда. Одна сторона — правило <b>шлейфа</b> по паспорту прибора; у сети здания (СКС) своё: ГОСТ Р 70303-2022 —
              горизонталь рекомендуется в одной точке, в шкафу (п. 9.3), магистраль — на обоих концах (п. 9.4; Т1.6, Т7.2). А первое средство от наводки — разнос:
              для линий пожарной сигнализации — не ближе 300 мм вдоль силовых выше 50 В~ / 75 В⎓ без защиты от помех (СП 6.13130.2025, п. 6.4; Т2.4).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Что увидишь под оболочкой</h4></summary>
            <p class="note" style="margin:0">Красная оболочка → <b>фольга</b>, как от шоколадки (экран) → две жилы шлейфа.
              Вдоль фольги лежит голая медная проволока — <b>дренажная жила</b>: фольгу под винт не зажать, подключают её.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Куда подключить</h4></summary>
            <p class="note" style="margin:0"><b>У ППК</b> — к клемме экрана/земли (⏚), не к «минусу» питания.
              <b>В коробке</b> — экраны двух кусков соединить между собой. <b>У последнего извещателя</b> — обрезать и
              закрыть термоусадкой. Точнее — в паспорте прибора.</p>
          </details>
          <details class="panel fold">
            <summary><h4>OL — хорошо или плохо</h4></summary>
            <p class="note" style="margin:0">Закрытая дверь хороша для сейфа и плоха для входа. Экран из конца в конец —
              «вход»: OL = обрыв. Экран и жила, экран и лоток — «сейф»: OL = всё хорошо.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Звонят, не отключив кабель</b><span>прибор показывает внутренности ППК, а не кабель.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Экран на жиле — выбьет УЗО»</b><span>УЗО следит за 230 В. Шлейф — сторона 12/24 В после блока питания: неисправность покажет ППК.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>После проверки не вернули экран на ⏚</b><span>кабель целый, а защиты нет: наводке некуда стекать.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Прикрутили экран и к лотку «для надёжности»</b><span>две земли → ток по экрану → помеха у самых жил.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="mercanie">
        <details class="acc" data-acc="mercanie">
          <summary><span class="acc-t"><span class="eyebrow">Т1.7 · 50 и 100 Гц · тренажёр</span>
          <h2>Мерцание: почему камера видит полосы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Ведро под краном, который открывают 100 раз в секунду.</b> Выдержка — сколько ведро стоит под краном. Поймало целые вспышки — все строки одинаковые. Кусок вспышки — одна строка светлее, другая темнее: полосы.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: выдержка и полосы на видео</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 190" role="img" aria-label="График света лампы во времени: 100 вспышек в секунду. Прямоугольники — выдержка камеры для верхней строки кадра и для середины кадра.">
            <g id="flG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><span class="lbl">Сеть</span><div class="seg" id="flNet">
                <button type="button" data-v="50" aria-pressed="true">50 Гц (Россия)</button><button type="button" data-v="60" aria-pressed="false">60 Гц (США)</button></div></div>
              <div><span class="lbl">Антимерцание в меню камеры</span><div class="seg" id="flAf">
                <button type="button" data-v="0" aria-pressed="true">Выкл — выдержка вручную</button><button type="button" data-v="50" aria-pressed="false">50 Гц</button><button type="button" data-v="60" aria-pressed="false">60 Гц</button></div></div>
              <div id="flShBox"><span class="lbl">Выдержка, с</span><div class="seg" id="flSh">
                <button type="button" data-v="1000" aria-pressed="true">1/1000</button><button type="button" data-v="500" aria-pressed="false">1/500</button><button type="button" data-v="250" aria-pressed="false">1/250</button><button type="button" data-v="100" aria-pressed="false">1/100</button><button type="button" data-v="75" aria-pressed="false">1/75</button><button type="button" data-v="50" aria-pressed="false">1/50</button></div></div>
              <div><span class="lbl">Кадров в секунду</span><div class="seg" id="flFps">
                <button type="button" data-v="25" aria-pressed="true">25</button><button type="button" data-v="30" aria-pressed="false">30</button></div></div>
              <div><button type="button" class="preset" id="flPlay">▶ Пустить кадры</button></div>
            </div>
            <div>
              <span class="lbl">Кадр камеры: 24 строки, снятые сверху вниз</span>
              <div class="fl-frame" id="flFrame" aria-hidden="true"></div>
              <div class="readout" aria-live="polite">
                <div><b id="flN"></b><span>вспышек в выдержку</span></div>
                <div><b id="flDev"></b><span>перепад яркости строк</span></div>
                <div><b><span class="pill" id="flPill"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="flMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Частота и период</h4></summary>
            <p class="note" style="margin:0"><b>T = 1 ÷ f.</b> 50 Гц → 20 мс, 60 Гц → 16,7 мс. За период два пика — «плюсом» и «минусом», лампе направление не важно → <b>100 вспышек в секунду</b>, одна вспышка — <b>10 мс</b>. Приставки: кГц × 1 000, МГц × 1 000 000, ГГц × 1 000 000 000.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Какие лампы мерцают</h4></summary>
            <p class="note" style="margin:0"><b>Накаливания</b> — почти нет: нить не остывает за 10 мс. <b>Дешёвые LED, лампы дневного света</b> — сильно. <b>Хорошие LED</b> — нет: драйвер даёт постоянный ток. Свет на объекте обычно чужой — лечим в камере.</p>
          </details>
          <details class="panel fold">
            <summary><h4>«Ведро света» — почему 1/100</h4></summary>
            <p class="note" style="margin:0">Выдержка — сколько матрица собирает свет. 1/1000 = 1 мс — ловит то пик, то тень. <b>1/100 = 10 мс — ровно одна вспышка целиком</b>, где бы ни начала → всегда одинаково. 1/50 — две. 1/75 ≈ 13 мс = 1⅓: лишняя треть то на пике, то в тени → полосы. Глаз ~50 мс = 5 вспышек → ровный свет.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему полосы, а не мигание</h4></summary>
            <p class="note" style="margin:0">Матрица читает кадр <b>строками сверху вниз</b>, как принтер, ~20–30 мс. Строки в пик — светлые, в тень — тёмные. Кадров в секунду не ровно на вспышки (30 к/с при 50 Гц) → каждый кадр начинается в другой момент → полосы <b>ползут</b>.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как лечить</h4></summary>
            <p class="note" style="margin:0">Меню камеры: <b>антимерцание 50 Гц</b> или выдержка, <b>кратная 10 мс</b>: 1/100, 1/50. Камера с настройкой 60 Гц в России → полосы: проверь первым делом.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Лампа мерцает 50 раз»</b><span>100: два пика за период. Вспышка — 10 мс, не 20.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Длиннее выдержка — лучше»</b><span>1/75 длиннее 1/100, но даёт полосы. Нужна кратность 10 мс, а не длина.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Антимерцание стоит на 60 Гц</b><span>камера подбирает 1/120 под чужую частоту → полосы. В России — 50 Гц.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Поменяем лампы»</b><span>верно по сути, но свет чужой (арендатора, управляющей компании). Слаботочник лечит настройкой камеры.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="navodka">
        <details class="acc" data-acc="navodka">
          <summary><span class="acc-t"><span class="eyebrow">Т1.7 · наводка 50 Гц · два тренажёра</span>
          <h2>Наводка: полосы на коаксиале и витая пара</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Тяжёлые качели раскачивают лёгкие.</b> Силовой кабель качается 50 раз в секунду — и соседний провод получает переменное 50 Гц. Вторая причина — круг через две «земли».</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: полосы на коаксиале — контур заземления или силовой рядом</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 200" role="img" aria-label="Камера на кронштейне, коаксиал до регистратора, у каждого своя земля; рядом может лежать силовой кабель; на коаксиале может стоять развязка.">
            <g id="glG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div id="glCamBox"><span class="lbl">Камера касается металлоконструкции здания</span><div class="seg" id="glCam">
                <button type="button" data-v="1" aria-pressed="true">Да, кронштейн на каркасе</button><button type="button" data-v="0" aria-pressed="false">Нет, прокладка</button></div></div>
              <div id="glPowBox"><span class="lbl">Силовой кабель 230 В</span><div class="seg" id="glPow">
                <button type="button" data-v="1" aria-pressed="false">В том же лотке</button><button type="button" data-v="0" aria-pressed="true">Разнесён</button></div></div>
              <div id="glSepBox" hidden><span class="lbl">Проверка: силовой кабель</span><div class="seg" id="glSep">
                <button type="button" data-v="0" aria-pressed="true">Не трогали</button><button type="button" data-v="1" aria-pressed="false">Разнёс на время</button></div></div>
              <div><span class="lbl">Развязка на коаксиале</span><div class="seg" id="glIso">
                <button type="button" data-v="0" aria-pressed="true">Нет</button><button type="button" data-v="1" aria-pressed="false">Поставил</button></div></div>
              <div><button type="button" class="preset" id="glRnd">🎲 Загадай причину</button></div>
              <div id="glGuess" hidden><span class="lbl">Твой диагноз:</span><div>
                <button type="button" class="preset" data-v="loop">Контур заземления</button> <button type="button" class="preset" data-v="near">Силовой рядом</button>
                <button type="button" class="preset" data-v="both">Обе причины</button> <button type="button" class="preset" data-v="ok">Всё исправно</button></div></div>
            </div>
            <div>
              <div class="gl-scr" id="glScr" aria-hidden="true">экран регистратора</div>
              <div class="readout" aria-live="polite">
                <div><b id="glCur"></b><span>ток по оплётке</span></div>
                <div><b id="glInd"></b><span>наводка от силового</span></div>
                <div><b><span class="pill" id="glPill"></span></b><span>картинка</span></div>
              </div>
              <div class="mm-msg" id="glMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: витая пара — «лифт» или «табуретка»</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 150" role="img" aria-label="Силовой кабель сверху, под ним два провода пары А и Б: лежат рядом, свиты или раскручены у разъёма.">
            <g id="tpG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><span class="lbl">Провода пары</span><div class="seg" id="tpM">
                <button type="button" data-v="par" aria-pressed="true">Просто рядом</button><button type="button" data-v="tw" aria-pressed="false">Свиты</button><button type="button" data-v="unt" aria-pressed="false">Раскрутили 10 см у разъёма</button></div></div>
              <div><label for="tpN">Помеха от силового (условные вольты): <span class="val" id="tpNv"></span></label>
                <input id="tpN" type="range" min="0" max="4" step="0.5" value="2"></div>
              <p class="note" style="margin:0">Передатчик отправил <b>2</b>: А = 5, Б = 3. Приёмник смотрит только на <b>А − Б</b>.</p>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="tpA"></b><span>провод А</span></div>
                <div><b id="tpB"></b><span>провод Б</span></div>
                <div><b id="tpD"></b><span>приёмник: А − Б</span></div>
              </div>
              <div style="margin-top:8px"><span class="pill" id="tpPill"></span></div>
              <div class="mm-msg" id="tpMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Откуда наводка</h4></summary>
            <p class="note" style="margin:0">Ток силового кабеля качается 50 раз в секунду → его поле качается → в соседнем проводе появляется переменное <b>50 Гц</b>. Наводит только <b>изменение</b>: у постоянного 24 В поле есть, но стоит → не наводит (как трансформатор на постоянном). Качели раскачивают соседние.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как выглядит и звучит</h4></summary>
            <p class="note" style="margin:0">Коаксиал — широкие полосы плывут. Звук (домофон, СОУЭ — система оповещения и управления эвакуацией) — гул «ммм», 50 Гц. Трансформатор, щит — «жжж», 100 Гц: железо сжимается на каждом пике. Шлейф АПС — ложные «неисправность».</p>
          </details>
          <details class="panel fold">
            <summary><h4>Контур заземления</h4></summary>
            <p class="note" style="margin:0">Камера на каркасе (земля №1), регистратор через PE (земля №2). Земли отличаются на доли вольта, оплётка замкнула круг → ток 50 Гц. Оплётка — <b>«ноль» картинки</b>, он качается (рост на палубе лодки) → полосы. <b>Развязка</b>: вход и выход не соединены металлом, сигнал идёт через трансформатор → нет пути → нет тока.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как отличить одной пробой</h4></summary>
            <p class="note" style="margin:0">Поставь развязку на коаксиал (или прокладку под кронштейн — только камеру на 12/24 В; на высоте — с обучением и допуском, Т2.7). <b>Защитную землю регистратора не отключать</b>: при пробое его корпус окажется под 230 В. Полосы пропали → контур заземления. Остались → силовой рядом: разнести, пересекать под 90°, витая пара; у экранированного кабеля шлейфа или питания — экран с одной стороны (коаксиал не трогать: его экран — сигнальный провод).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Витая пара — числа</h4></summary>
            <p class="note" style="margin:0">Сообщение — разница: 5 − 3 = 2. <b>Рядом</b>: А ближе к силовому +3, Б +1 → 8 − 4 = 4 ❌ (табуретка). <b>Свиты</b>: меняются местами на каждом витке → оба +2 → 7 − 5 = 2 ✅ (лифт). Помеха на проводах есть, в разнице — нет. Раскрутка у разъёма — не больше 13 мм (Т3.3).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Шлейф или коаксиал в одном лотке с силовым</b><span>ложные тревоги, полосы. Разнос, перекрёст под 90°.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Экран заземлён у камеры и у регистратора</b><span>контур заземления — плывущие полосы. Одна точка или развязка.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Раскрутили пару на 5–10 см «для удобства»</b><span>там провода «просто рядом» → ошибки сети, PoE-камера отваливается.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Развязку ставят от любых полос</b><span>от силового рядом она не поможет — разрывает только круг через землю.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="radio">
        <details class="acc" data-acc="radio">
          <summary><span class="acc-t"><span class="eyebrow">Т1.7 · радиочастоты · тренажёр</span>
          <h2>Радио: 433 и 868 МГц, 2,4 и 5 ГГц</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Ниже частота — дальше и сквозь стены, выше — больше данных.</b> Подвигай частоту, стены и расстояние: где датчик держит связь, а где камера уже нет.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: дойдёт ли сигнал</h4></summary>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Частота</span><div class="seg" id="rdF">
                <button type="button" data-v="433" aria-pressed="false">433 МГц</button><button type="button" data-v="868" aria-pressed="true">868 МГц</button><button type="button" data-v="2400" aria-pressed="false">2,4 ГГц</button><button type="button" data-v="5000" aria-pressed="false">5 ГГц</button></div></div>
              <div><span class="lbl">Что передаём</span><div class="seg" id="rdW">
                <button type="button" data-v="s" aria-pressed="true">Датчик: «открыто/закрыто»</button><button type="button" data-v="c" aria-pressed="false">Камера: видео</button></div></div>
              <div><label for="rdD">Расстояние до приёмника: <span class="val" id="rdDv"></span></label>
                <input id="rdD" type="range" min="5" max="150" step="5" value="30"></div>
              <div><span class="lbl">Бетонных стен по пути</span><div class="seg" id="rdWall">
                <button type="button" data-v="0" aria-pressed="false">0</button><button type="button" data-v="1" aria-pressed="true">1</button><button type="button" data-v="2" aria-pressed="false">2</button></div></div>
              <label class="chk"><input type="checkbox" id="rdMetal"> Металл: лифт, металлический шкаф</label>
              <label class="chk"><input type="checkbox" id="rdMir"> Зеркало или тонированное стекло</label>
              <label class="chk"><input type="checkbox" id="rdMw"> Рядом микроволновка</label>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="rdLam"></b><span>длина волны λ = 300 ÷ f</span></div>
                <div><b id="rdR"></b><span>дальность в этих условиях</span></div>
                <div><b><span class="pill" id="rdPill"></span></b><span>связь</span></div>
              </div>
              <div class="mm-msg" id="rdMsg" aria-live="polite"></div>
              <p class="note">Модель условная: показывает правило, а не цифры для проекта. На объекте — замер уровня сигнала с места установки.</p>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что такое радио</h4></summary>
            <p class="note" style="margin:0">Тот же переменный ток, только в антенне и миллионы раз в секунду — «улетает» волной. <b>λ (м) = 300 ÷ f (МГц)</b>: 433 МГц → 69 см, 868 → 35 см, 2,4 ГГц → 12,5 см, 5 ГГц → 6 см.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Главное правило</h4></summary>
            <p class="note" style="margin:0"><b>Ниже частота</b> → дальше и сквозь стены, но <b>мало данных</b>. <b>Выше</b> → много данных, но стены хуже. Бас у соседей слышно через две стены, слова — нет. Датчику (одно слово) хватает 868 МГц, камере (видео) нужен Wi-Fi или кабель.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Кто на какой частоте</h4></summary>
            <p class="note" style="margin:0"><b>433 МГц</b> — брелоки ворот, дешёвые датчики: эфир забит. <b>868 МГц</b> — охранные и пожарные радиоизвещатели: эфир чище. <b>2,4 ГГц</b> — Wi-Fi, Zigbee, Bluetooth, микроволновка (2,45 ГГц). <b>5 ГГц</b> — Wi-Fi 5, радиомосты для камер: нужна прямая видимость. 433 и 868 — маломощные, без разрешения на частоту.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Что глушит</h4></summary>
            <p class="note" style="margin:0">Бетон с арматурой, металл (лифт, шкаф, сэндвич-панели), зеркала и тонировка (напыление металла), вода (аквариум, толпа), соседи по частоте (микроволновка, десятки Wi-Fi в ТЦ), глушилки — поэтому охранные системы шлют «потеря связи».</p>
          </details>
          <details class="panel fold">
            <summary><h4>Проверка на ПНР</h4></summary>
            <p class="note" style="margin:0">Уровень сигнала каждого датчика — <b>с места установки</b>, двери закрыты, смотреть число в приложении системы, а не «работает / не работает». На столе у пульта проверка ничего не говорит.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Проверили датчик в руках у пульта</b><span>за бетонной стеной у лифта — «потеря связи». Замер с места установки.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Выше частота — чётче сигнал»</b><span>не чётче, а больше данных за секунду. Расплата — хуже стены и дальность.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Видео по 433/868 МГц</b><span>мало данных: видео не пролезет. Камере — Wi-Fi, радиомост или кабель.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Wi-Fi-камера у кухни с микроволновкой</b><span>2,45 ГГц — та же частота, картинка рвётся, когда греют обед.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="prizrak">
        <details class="acc" data-acc="prizrak">
          <summary><span class="acc-t"><span class="eyebrow">Т1.7 · мультиметр и частота · тренажёр</span>
          <h2>Призрак или фаза: что покажут приборы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Закрытая бутылка и водопровод.</b> «Призрак» — давление без запаса: манометр покажет, а открой кран — «пшик».
          Мультиметр (10 МОм) — манометр, видит даже «пшик». Двухполюсный указатель — открытый кран: под ним призрак сдувается, фаза — нет.</p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: призрак или фаза</h4></summary>
          <div class="psu-grid">
            <div class="ctl">
              <div id="pzScBox"><label for="pzSc">Что на проводе</label><select class="zk-sel" id="pzSc">
                <option value="ghost">Отключённый провод в лотке с силовым</option>
                <option value="phase">Настоящая фаза 230 В</option>
                <option value="dead">Отключённый провод, силовых рядом нет</option>
                <option value="loop">Шлейф АПС 24 В ⎓, норма</option>
                <option value="noise">Шлейф АПС 24 В ⎓ с наводкой</option>
                <option value="gen">Розетка от плохого генератора</option>
                <option value="hid" hidden>🎲 загадано — измеряй</option></select></div>
              <div><span class="lbl">Чем меряю</span><div class="seg" id="pzT">
                <button type="button" data-v="vac" aria-pressed="true">Мультиметр V~</button><button type="button" data-v="vdc" aria-pressed="false">Мультиметр V⎓</button><button type="button" data-v="hz" aria-pressed="false">Мультиметр Hz</button><button type="button" data-v="loz" aria-pressed="false">Мультиметр LoZ (если есть)</button>
                <button type="button" data-v="ind" aria-pressed="false">Двухполюсный указатель</button><button type="button" data-v="ncv" aria-pressed="false">NCV-пищалка</button></div></div>
              <div><button type="button" class="preset" id="pzRnd">🎲 Загадай: призрак, фаза или мёртвый</button></div>
              <div id="pzGuess" hidden><span class="lbl">Измерил всеми приборами? Твой вывод:</span><div>
                <button type="button" class="preset" data-v="phase">Фаза — опасно</button> <button type="button" class="preset" data-v="ghost">Призрак — наводка</button>
                <button type="button" class="preset" data-v="dead">Мёртвый провод</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="pzVal"></b><span id="pzValL">показание</span></div>
                <div><b id="pzTrust"></b><span>что доказывает</span></div>
                <div><b><span class="pill" id="pzPill"></span></b><span>вывод</span></div>
              </div>
              <div class="mm-msg" id="pzMsg" aria-live="polite"></div>
              <p class="note">Тренажёр — чтобы понять приборы. На объекте проверку отсутствия напряжения на 230 В делает допущенный работник с группой III и выше (Т1.5): указателем или проверенным вольтметром. Мультиметр для 230 В — с категорией не ниже CAT III на корпусе. У UT89X: CAT III 600 В, режима LoZ нет. Призрак для него — ошибка в безопасную сторону (считаешь провод живым); отличить — указателем электрика.</p>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>V~ на шлейфе — ищем наводку</h4></summary>
            <p class="note" style="margin:0">Шлейф и камеры питаются постоянным: в норме на V~ почти <b>0</b>. Сотни милливольт или вольты переменки поверх 24 В ⎓ — <b>наводка</b>: силовой рядом или контур заземления (раздел «Наводка»).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Режим Hz</h4></summary>
            <p class="note" style="margin:0">В розетке — <b>50 Гц</b>. Слаботочнику нужен редко: проверить генератор (норма 49–51 Гц, «плавает» — плохой генератор, РИП и камеры сбоят). Радио 433 МГц и выше мультиметр не видит — смотри уровень сигнала в приложении.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему мультиметр видит «призрак»</h4></summary>
            <p class="note" style="margin:0">Отключённый провод в лотке с силовым: поле наводит на нём напряжение через ёмкость — <b>десятки вольт, на длинных линиях до 200 В~</b>, но без запаса тока. По числу призрак от фазы не отличить. Мультиметр почти не берёт ток (≈ 10 МОм) и показывает его. Подключи нагрузку — исчезнет.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Чем проверяют, что напряжения нет</h4></summary>
            <p class="note" style="margin:0"><b>Указателем напряжения</b> (до 1000 В — двухполюсным) <b>или проверенным вольтметром</b> — мультиметр в V~ подходит (ПОТЭЭ, п. 19.5).
              Условие для обоих: перед замером — на заведомо живом, после — ещё раз. Призрак мультиметр покажет (ошибка в безопасную сторону) —
              разобраться помогут указатель или режим <b>LoZ</b>. Опаснее «0» у непроверенного: режим V⎓, щуп в «A». NCV и индикаторная отвёртка — подсказка «где фаза», не проверка.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Индикаторная отвёртка: почему не бьёт</h4></summary>
            <p class="note" style="margin:0">Внутри жало → <b>резистор ≈ 0,5–1 МОм</b> → неонка → контакт на торце; ты — часть цепи до земли.
              230 ÷ 1 000 000 ≈ <b>0,23 мА</b> — меньше порога ощущения (1 мА, Т1.2). Ударит, если резистор пробит (упала, влага),
              корпус треснул, палец на <b>жале</b> или руки мокрые.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Индикаторная отвёртка: как проверить</h4></summary>
            <p class="note" style="margin:0">1) Осмотр: корпус без трещин, жало не болтается, на нём изоляция, всё сухое.
              2) <b>Сначала вне розетки</b> (только у отвёртки с батарейкой): палец на жало и торец — загорелась, батарейка жива.
              3) <b>Потом жало в рабочую розетку, палец только на торец</b>: фаза — горит, ноль — нет. Неоновая без пальца на торце
              не загорится и на фазе. Отвечает только «где фаза»;
              «напряжения нет» — указателем или проверенным мультиметром в V~.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Видят 70 В~ на отключённом проводе — паника</b><span>скорее призрак. До проверки (указатель или LoZ) провод считать живым.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Мультиметр показал 0 — «можно трогать»</b><span>не тот режим (V⎓ на переменке), щуп в гнезде «A», оборван щуп. Верить «0» — только если прибор перед этим показал напряжение на живом и стоит V~.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>NCV молчит — «напряжения нет»</b><span>24 В ⎓ она не чувствует вообще, а у силового кабеля пищит и без фазы на твоём проводе.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меряют шлейф только на V⎓</b><span>24 В есть, а ложные тревоги идут. Переключи на V~ — увидишь наводку.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Указатель + NCV в помощь»</b><span>NCV не помощник в проверке: у силового кабеля она пищит и над мёртвым проводом. Достаточно указателя или мультиметра в V~, проверенных на живом до и после.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Мультиметром проверять отсутствие напряжения нельзя»</b><span>можно: правила разрешают предварительно проверенный вольтметр (ПОТЭЭ, п. 19.5). Нельзя — непроверенным и не в том режиме.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Индикаторной отвёрткой проверяют «напряжения нет»</b><span>на сухом полу или коврике она может не загореться и на фазе. Только «где фаза».</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="ugo">
        <details class="acc" data-acc="ugo">
          <summary><span class="acc-t"><span class="eyebrow">Т1.8 · условные обозначения · тренажёр</span>
          <h2>Схемы и значки (УГО): читать как дорожные знаки</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Схема — язык.</b> Выучил значки один раз — читаешь любую схему. Главное правило проводов:
          <b>точка — соединены, нет точки — просто пересеклись.</b></p>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: узнай значок</h4></summary>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что показываю</span><div class="seg" id="ugM">
                <button type="button" data-v="pic" aria-pressed="true">Значок → что это</button><button type="button" data-v="let" aria-pressed="false">Буква → что это</button></div></div>
              <div class="ug-card" id="ugCard" aria-live="polite"></div>
              <div class="readout">
                <div><b id="ugScore"></b><span>верно</span></div>
                <div><b id="ugLeft"></b><span>осталось в колоде</span></div>
                <div><b><span class="pill" id="ugPill"></span></b><span>ответ</span></div>
              </div>
            </div>
            <div>
              <div class="ug-opts" id="ugOpts"></div>
              <div class="mm-msg" id="ugMsg" aria-live="polite"></div>
              <button type="button" class="preset" id="ugNext" style="margin-top:8px">Дальше →</button>
            </div>
          </div>
        </details>
        <details class="panel fold">
          <summary><h4>Все значки: картинка, буква, где встретишь</h4></summary>
          <div class="ug-grid" id="ugAll"></div>
          <p class="note">Значки приборов (извещатели, камеры, коробки) в проектах свои — расшифровка на листе «Условные обозначения» проекта.</p>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Какие бывают схемы</h4></summary>
            <p class="note" style="margin:0"><b>Структурная</b> (Э1) — блоки и связи, как схема метро. <b>Принципиальная</b> (Э3) — все элементы,
              как работает: наладчику. <b>Соединений</b> (Э4) — внутри шкафа. <b>Подключения</b> (Э5) — какой кабель в какую клемму: монтажнику.
              <b>План расположения</b> — где висит и где идёт трасса. <b>Исполнительная</b> — что реально смонтировано.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Буква + номер</h4></summary>
            <p class="note" style="margin:0">R1, SB3, FU1 — позиционное обозначение: буква — <b>что это</b>, цифра — <b>какой из них</b>.
              Номинал и модель — в <b>перечне элементов</b>. R резистор · C конденсатор · VD диод · HL сигнальная лампа, светодиод ·
              GB батарея · FU предохранитель · SA выключатель · SB кнопка · K реле · XT клеммник · EL лампа освещения.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как читать: порядок</h4></summary>
            <p class="note" style="margin:0">1) <b>Штамп</b> — что за объект и лист. 2) Лист <b>«Условные обозначения»</b> — словарь проекта.
              3) <b>Перечень элементов</b>. 4) Питание: «+» и «−» (L, N, PE). 5) Путь тока <b>пальцем</b> от «+» через нагрузку к «−» —
              где рвётся, там и ищи. 6) <b>Маркировка</b> жил и клемм — такие же метки на объекте.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Контакты — в «нормальном» состоянии</h4></summary>
            <p class="note" style="margin:0">Без тока в катушках и без воздействия: кнопка не нажата, реле не сработало. Поэтому
              <b>НЗ (нормально замкнутый) нарисован замкнутым</b>, НР (нормально разомкнутый) — разомкнутым. Замкнутый НЗ на схеме ≠ «сработал».<br><b>Как узнать НЗ на картинке:</b> рычаг опущен вправо и упирается в «крючок» — повёрнутую влево букву Г. <b>Сработавший НЗ</b> разомкнулся — выглядел бы как НР (рычаг отогнут). Но схемы так не рисуют: сработку показывает ППК (прибор приёмно-контрольный), а не чертёж.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Пересечение без точки считают соединением</b><span>соединение — только точка.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Читают проект без листа «Условные обозначения»</b><span>значки приборов в проектах свои — ставят не тот прибор.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«НЗ нарисован замкнутым — значит, сработал»</b><span>на схеме нормальное состояние: НЗ в покое замкнут.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Подключают по памяти, не по паспорту модели</b><span>клеммы у моделей разные — переплюсовка.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сделали не как в проекте и не отметили</b><span>исполнительная схема врёт — наладчик ищет не там.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Называют порядок, но не «почему»</b><span>штамп — не прочитать чужой лист; условные обозначения — значки проекта свои; перечень — что под R1 и SB3. Спрашивают именно «почему».</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="shema">
        <details class="acc" data-acc="shema">
          <summary><span class="acc-t"><span class="eyebrow">Т1.8 · схема в деле · четыре тренажёра (каждый сворачивается)</span>
          <h2>Клеммник РИП, сухой контакт и поиск обрыва</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Схема подключения — инструкция IKEA, принципиальная — карта для поиска.</b> По первой крутишь провода
          в нужные клеммы, по второй ведёшь путь тока пальцем и ищешь, где он рвётся.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
              <tr><td colspan="2" style="padding-top:10px"><b>Приборы</b></td></tr>
              <tr><td><b>РИП</b></td><td>резервированный источник питания: блок питания с аккумулятором. 230 В~ на входе → 12 В⎓ на выходе</td></tr>
              <tr><td><b>АКБ</b></td><td>аккумуляторная батарея — аккумулятор в РИП, запас на случай, если пропала сеть</td></tr>
              <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации: проверяет шлейфы и сообщает о беде (ППКП — пожарный)</td></tr>
              <tr><td><b>ПЦН</b></td><td>пульт централизованного наблюдения — пульт охраны, куда ППК шлёт тревоги и неисправности</td></tr>
              <tr><td><b>И1, И2</b></td><td>извещатель № 1, № 2 — датчики сигнализации (дым, движение, дверь)</td></tr>
              <tr><td colspan="2" style="padding-top:10px"><b>Провода</b></td></tr>
              <tr><td><b>ШС</b></td><td>шлейф сигнализации — два провода от ППК через извещатели и обратно. ШС+ и ШС− — его клеммы, ШС1, ШС2 — номера</td></tr>
              <tr><td><b>ОР</b></td><td>оконечный резистор — ставят в конце шлейфа: по его току ППК понимает «линия целая»</td></tr>
              <tr><td><b>КЗ</b></td><td>короткое замыкание — «+» и «−» соединились напрямую, ток огромный</td></tr>
              <tr><td><b>Обрыв</b></td><td>провод разорван — тока нет</td></tr>
              <tr><td><b>L, N, ⏚</b></td><td>фаза, ноль и земля сети 230 В — их подключает электрик</td></tr>
              <tr><td colspan="2" style="padding-top:10px"><b>Контакты</b></td></tr>
              <tr><td><b>НЗ / НР</b></td><td>нормально замкнутый (в покое замкнут) / нормально разомкнутый (в покое разомкнут)</td></tr>
              <tr><td><b>Реле, К1</b></td><td>выключатель, который двигает магнит (катушка). К1 — реле № 1 на схеме</td></tr>
              <tr><td><b>Сухой контакт</b></td><td>выключатель внутри прибора без своего напряжения: «замкнут / разомкнут». Ток через него пускает ППК</td></tr>
              <tr><td><b>Геркон</b></td><td>датчик двери: контакт, который держит замкнутым магнит на двери</td></tr>
              <tr><td colspan="2" style="padding-top:10px"><b>Схемы и работы</b></td></tr>
              <tr><td><b>УГО</b></td><td>условное графическое обозначение — значок на схеме</td></tr>
              <tr><td><b>ЕСКД, ГОСТ 2.7xx</b></td><td>правила, как чертить схемы</td></tr>
              <tr><td><b>Э1, Э3, Э5</b></td><td>виды схем: структурная (блоки), принципиальная (путь тока), подключения (что в какую клемму)</td></tr>
              <tr><td><b>АПС</b></td><td>автоматическая пожарная сигнализация</td></tr>
              <tr><td><b>СКУД</b></td><td>система контроля доступа: замки, турникеты, считыватели карт</td></tr>
              <tr><td><b>ПНР</b></td><td>пусконаладочные работы: включить, настроить, проверить и сдать систему</td></tr>
              <tr><td><b>ТО</b></td><td>техническое обслуживание — регулярные проверки по договору</td></tr>
              <tr><td colspan="2" style="padding-top:10px"><b>Значки на приборе</b></td></tr>
              <tr><td><b>V⎓ / V~</b></td><td>постоянное / переменное напряжение (режимы мультиметра)</td></tr>
              <tr><td><b>≈</b></td><td>«примерно» — не путать с ~ (переменный ток)</td></tr>
              <tr><td><b>Ω, мА</b></td><td>омы (сопротивление); миллиамперы — тысячные доли ампера</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: клеммник РИП — что это и кто подключает</h4></summary>
          <div class="seg" id="rkM" style="margin-bottom:10px">
            <button type="button" data-v="learn" aria-pressed="true">Изучаю: нажми на клемму</button><button type="button" data-v="quiz" aria-pressed="false">🎲 Проверь себя</button></div>
          <div class="rk-row" id="rkRow"></div>
          <div id="rkQ" hidden><span class="lbl" id="rkQL"></span><div class="ug-opts" id="rkOpts"></div></div>
          <div class="readout" style="margin-top:10px">
            <div><b id="rkName"></b><span>клемма</span></div>
            <div><b id="rkWho"></b><span>кто подключает</span></div>
            <div><b id="rkScore"></b><span>верно</span></div>
          </div>
          <div class="mm-msg" id="rkMsg" aria-live="polite"></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: вся цепочка по шагам — от 230 В до пульта</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 310" role="img" aria-label="Щит 230 вольт, РИП: контроль сети на входе, преобразователь в 12 вольт, АКБ на шине 12 вольт, контакт «Авария». ППК: питание, измеритель шлейфа ШС2, экран, шлейф ШС1 с извещателями. Пульт ПЦН.">
            <g id="chG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><span class="lbl">Сценарий — жми «Шаг ▶», золотом подсвечено, где мы</span><div class="seg" id="chSc">
                <button type="button" data-v="norm" aria-pressed="false">Норма: что куда идёт</button><button type="button" data-v="off" aria-pressed="false">Сеть пропала</button><button type="button" data-v="back" aria-pressed="false">Сеть вернулась</button><button type="button" data-v="dead" aria-pressed="false">АКБ сел</button></div></div>
              <div class="pd-pts"><button type="button" class="preset" id="chPrev">◀ Назад</button><button type="button" class="preset" id="chNext">Шаг ▶</button></div>
              <div><span class="lbl">Или сам: сеть на входе РИП</span><div class="seg" id="chNet">
                <button type="button" data-v="on" aria-pressed="true">Есть</button><button type="button" data-v="off" aria-pressed="false">Пропала</button></div></div>
              <div><span class="lbl">АКБ</span><div class="seg" id="chAkb">
                <button type="button" data-v="on" aria-pressed="true">Заряжен</button><button type="button" data-v="off" aria-pressed="false">Сел</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="chIn"></b><span>вход РИП</span></div>
                <div><b class="txt" id="chSrc"></b><span>12 В⎓ на выходе</span></div>
                <div><b class="txt" id="chK"></b><span>контакт «Авария»</span></div>
                <div><b class="txt" id="chI"></b><span>ток в ШС2</span></div>
                <div><b class="txt" id="chU"></b><span>V⎓ на клеммах ШС2</span></div>
                <div><b><span class="pill" id="chPill"></span></b><span>экран ППК</span></div>
              </div>
              <span class="lbl" style="display:block;margin-top:12px">Глазами ППК: что он сам чувствует</span>
              <div class="readout">
                <div><b class="txt" id="chPow"></b><span>его питание</span></div>
                <div><b class="txt" id="chS1"></b><span>ток в ШС1</span></div>
                <div><b class="txt" id="chS2"></b><span>ток в ШС2 («Авария»)</span></div>
              </div>
              <div class="mm-msg" id="chMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сухой контакт «Авария» — что видит ППК</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 200" role="img" aria-label="РИП: катушка реле К1 питается от сети 230 В, контакт К1 выведен на две клеммы «Авария». От них два провода к шлейфу ППК или, по ошибке, к выходу +12 В.">
            <g id="skG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><span class="lbl">Сеть 230 В на РИП</span><div class="seg" id="skNet">
                <button type="button" data-v="on" aria-pressed="true">Есть</button><button type="button" data-v="off" aria-pressed="false">Пропала</button></div></div>
              <div><span class="lbl">Что подключено к клеммам «Авария»</span><div class="seg" id="skW">
                <button type="button" data-v="ppk" aria-pressed="true">Шлейф ППК</button><button type="button" data-v="cut" aria-pressed="false">Провод до ППК оборван</button><button type="button" data-v="v12" aria-pressed="false">+12 В и − от РИП</button></div></div>
              <div><button type="button" class="preset" id="skRnd">🎲 Угадай, что покажет ППК</button></div>
              <div id="skGuess" hidden><span class="lbl">Что на экране ППК?</span><div class="pd-pts">
                <button type="button" class="preset" data-v="norm">Норма</button><button type="button" class="preset" data-v="avar">Авария</button><button type="button" class="preset" data-v="err">Ничего: ППК не подключён</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="skK"></b><span>контакт К1</span></div>
                <div><b class="txt" id="skI"></b><span>ток через контакт</span></div>
                <div><b><span class="pill" id="skPill"></span></b><span>экран ППК</span></div>
              </div>
              <div class="mm-msg" id="skMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: найди обрыв — вольтметр и «половинное деление»</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 200" role="img" aria-label="Шлейф: ППК, три извещателя И1–И3, оконечный резистор. Точки П0–П4: у каждой — показание вольтметра между плюсом и минусом в этой же точке.">
            <g id="pdG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div id="pdFBox"><label for="pdF">Что со шлейфом</label><select class="zk-sel" id="pdF">
                <option value="ok">Норма</option><option value="s1">Обрыв ППК → И1</option><option value="s2">Обрыв И1 → И2</option>
                <option value="s3">Обрыв И2 → И3</option><option value="s4">Обрыв И3 → ОР</option>
                <option value="s2m">Обрыв И1 → И2 в жиле «−»</option><option value="s3m">Обрыв И2 → И3 в жиле «−»</option><option value="kz">КЗ между жилами</option>
                <option value="hid" hidden>🎲 загадано — ищи</option></select></div>
              <div><span class="lbl">Щупы в одной точке: красный — «+», чёрный — «−» того же извещателя. V⎓, шлейф под питанием</span><div class="pd-pts" id="pdPts">
                <button type="button" class="preset" data-v="0">П0 у ППК</button><button type="button" class="preset" data-v="1">П1 у И1</button>
                <button type="button" class="preset" data-v="2">П2 у И2</button><button type="button" class="preset" data-v="3">П3 у И3</button>
                <button type="button" class="preset" data-v="4">П4 у ОР</button></div></div>
              <div><button type="button" class="preset" id="pdRnd">🎲 Загадай неисправность</button></div>
              <div id="pdGuess" hidden><span class="lbl">Где неисправность?</span><div class="pd-pts">
                <button type="button" class="preset" data-v="s1">ППК → И1</button><button type="button" class="preset" data-v="s2">И1 → И2</button>
                <button type="button" class="preset" data-v="s3">И2 → И3</button><button type="button" class="preset" data-v="s4">И3 → ОР</button>
                <button type="button" class="preset" data-v="kz">КЗ</button><button type="button" class="preset" data-v="ok">Норма</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="pdPpk"></b><span>экран ППК</span></div>
                <div><b id="pdN"></b><span>замеров</span></div>
                <div><b><span class="pill" id="pdPill"></span></b><span>итог</span></div>
              </div>
              <div class="mm-msg" id="pdMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Шлейф на схеме</h4></summary>
            <p class="note" style="margin:0">Точки на линиях — клеммы извещателей: провод <b>заходит и выходит</b>, шлейф идёт <b>через</b> каждый.
              <b>R в конце</b> — оконечный резистор (Т1.3): по нему ППК (прибор приёмно-контрольный) видит «линия целая». У охранного шлейфа внутри извещателей —
              <b>НЗ (нормально замкнутый)-контакты последовательно</b>: сработал — разомкнулся — ток пропал — тревога. У пожарного — ток растёт.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Поиск обрыва: почему «24 → 0»</h4></summary>
            <p class="note" style="margin:0"><b>V⎓, шлейф под питанием</b> — это не омметр. <b>Щупы в одной точке</b>: красный на «+»,
              чёрный на «−» того же извещателя (провод щупа — метр, от ППК до дальнего извещателя не дотянуться).
              Обрыв — тока нет — нет потерь: <b>до обрыва</b> полные 24 В, <b>после</b> — 0, в какой бы жиле ни был обрыв.
              Граница и есть обрыв. <b>Начни с середины</b>: есть напряжение — обрыв правее, нет — левее. 5 точек — 2–3 замера,
              30 извещателей — 5 (от края — до 30). Это двоичный поиск, как git bisect.</p>
            <p class="note" style="margin:8px 0 0"><b>Сигнализация действующая — сначала предупреди</b> пульт и ответственного. Пожаротушение и
              оповещение отключает тот, кому разрешено. Закончил — верни всё как было, проверь и сообщи.</p>
            <p class="note" style="margin:8px 0 0">«Один щуп стоит, другой ходит» — только в шкафу или на коротком куске, и ловит обрыв лишь в той жиле,
              по которой ходишь. КЗ (короткое замыкание) вольтметром не найти: везде почти 0 — снять питание и мерить омы.</p>
            <p style="margin:8px 0 0"><button type="button" class="preset" data-zk="kzWhere">Посчитать: где КЗ на линии</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Клеммник РИП из паспорта</h4></summary>
            <p class="note" style="margin:0"><b>~230 В, L, N, ⏚</b> — сеть: <b>электрик</b> (граница работ, Т1.5). <b>+12 В и −</b> — выход на нагрузку,
              <b>АКБ (аккумулятор) + и −</b> — аккумулятор, <b>«Авария»</b> — сухой контакт в шлейф контроля ППК: всё это — <b>слаботочник</b>.
              ОР (оконечный резистор) — в комплекте ППК.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Вся система: три пары проводов</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 620 210" role="img" aria-label="Три пары проводов: РИП даёт ППК питание плюс 12 вольт и минус; контакт К1 РИП — клеммы «Авария» — шлейф ШС2 ППК с оконечным резистором; шлейф ШС1 ППК идёт через извещатели И1, И2, И3 к оконечному резистору.">
              <text class="t b" x="4" y="104">~230 В</text><line x1="52" y1="100" x2="70" y2="100" stroke="currentColor" stroke-width="2"/>
              <rect class="shdev" x="70" y="30" width="110" height="150" rx="6"/><text class="t b" x="125" y="104" text-anchor="middle">РИП</text>
              <rect class="shdev" x="340" y="30" width="100" height="150" rx="6"/><text class="t b" x="390" y="100" text-anchor="middle">ППК</text>
              <line x1="180" y1="55" x2="340" y2="55" stroke="var(--plus)" stroke-width="3"/><line x1="180" y1="75" x2="340" y2="75" stroke="var(--minus)" stroke-width="3"/>
              <text class="t" x="260" y="46" text-anchor="middle">1. +12 В и − : питание ППК</text>
              <line x1="180" y1="135" x2="340" y2="135" stroke="currentColor" stroke-width="3"/><line x1="180" y1="155" x2="340" y2="155" stroke="currentColor" stroke-width="3"/>
              <rect x="296" y="148" width="28" height="14" fill="var(--bg)" stroke="currentColor" stroke-width="2"/><text class="t mu" x="310" y="178" text-anchor="middle">ОР</text>
              <text class="t" x="264" y="127" text-anchor="middle">2. «Авария»: сухой контакт</text><text class="t m" x="174" y="149" text-anchor="end">К1</text>
              <text class="t m" x="346" y="149">ШС2</text><text class="t m" x="434" y="129" text-anchor="end">ШС1</text>
              <line x1="440" y1="70" x2="604" y2="70" stroke="var(--plus)" stroke-width="3"/><line x1="440" y1="150" x2="604" y2="150" stroke="var(--minus)" stroke-width="3"/>
              <g stroke="currentColor" stroke-width="2"><line x1="475" y1="70" x2="475" y2="95"/><line x1="475" y1="125" x2="475" y2="150"/><line x1="520" y1="70" x2="520" y2="95"/><line x1="520" y1="125" x2="520" y2="150"/><line x1="565" y1="70" x2="565" y2="95"/><line x1="565" y1="125" x2="565" y2="150"/><line x1="604" y1="70" x2="604" y2="95"/><line x1="604" y1="125" x2="604" y2="150"/></g>
              <rect class="shdev" x="460" y="95" width="30" height="30" rx="4"/><rect class="shdev" x="505" y="95" width="30" height="30" rx="4"/><rect class="shdev" x="550" y="95" width="30" height="30" rx="4"/>
              <text class="t b" x="475" y="114" text-anchor="middle">И1</text><text class="t b" x="520" y="114" text-anchor="middle">И2</text><text class="t b" x="565" y="114" text-anchor="middle">И3</text>
              <rect x="598" y="95" width="12" height="30" fill="var(--bg)" stroke="currentColor" stroke-width="2"/><text class="t mu" x="604" y="172" text-anchor="middle">ОР</text>
              <text class="t" x="522" y="200" text-anchor="middle">3. ШС1: через все извещатели</text>
            </svg></div>
            <p class="note" style="margin:8px 0 0"><b>«Авария» — одна пара проводов РИП (резервированный источник питания) → ППК</b> (часто в одном шкафу). К извещателям она не идёт:
              они живут только в своём шлейфе ШС1. <b>Кто решает, что сети нет — ППК</b>: он сам гоняет свой ток по кругу
              ШС2+ → контакт К1 → ОР → ШС2− и меряет его. Круг разорван — тока нет — «Авария питания».
              <b>Почему проводов два:</b> ток идёт только по замкнутому кругу — туда по одному, обратно по другому.</p>
          </details>
          <details class="panel fold">
            <summary><h4>ППК не знает, от чего он питается</h4></summary>
            <p class="note" style="margin:0">12 В от АКБ и 12 В от сети для ППК <b>одинаковые</b> — он их не различает и не пытается.
              Поэтому РИП и сообщает о пропаже сети отдельным «гонцом» — контактом «Авария». Сеть пропала — для ППК меняется <b>одно</b>:
              ток в ШС2 был 4,2 мА, стал 0. Питание — те же 12 В, ШС1 — в норме.
              Как в комнате от генератора: лампочка не скажет, городской свет или нет, — скажет звонок от соседа с улицы.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Цепочка: от 230 В до пульта</h4></summary>
            <p class="note" style="margin:0"><b>В норме:</b><br>1. Щит → 230 В~ → РИП (электрик).<br>2. РИП: 230 В~ → 12 В⎓ на выход; АКБ параллельно, подзаряжается.<br>
              3. 12 В → питание ППК.<br>4. ППК → ШС1 → извещатели → ОР → обратно: «Норма».<br>5. ППК → ШС2 → «Авария» (контакт замкнут) → ОР → обратно: «Норма питания».<br>
              6. ППК ↔ ПЦН (пульт охраны): регулярно «я на связи».</p>
            <p class="note" style="margin:8px 0 0"><b>Сеть пропала:</b><br>1. На РИП нет 230 В.<br>2. Сразу: выход 12 В подхватывает АКБ — сам, без перерыва.<br>
              3. Катушка без тока → контакт «Авария» разомкнулся.<br>4. ППК: ток в ШС2 не вернулся → «Авария питания» (жёлтый «Неисправность», зуммер — не сирена).<br>
              5. ППК → ПЦН.<br>6. Оператор → ответственному → электрик и обслуживающая организация.<br>7. Сеть вернулась → контакт замкнулся → ППК: «Норма» → ПЦН: «восстановление».</p>
            <p class="note" style="margin:8px 0 0">Не успели за сутки: АКБ сел → РИП отключил выход → ППК погас → ПЦН: «потеря связи». <b>Кто кого оповещает:
              РИП (отпустил контакт) → ППК → ПЦН → человек → электрик.</b></p>
          </details>
          <details class="panel fold">
            <summary><h4>Сухой контакт</h4></summary>
            <p class="note" style="margin:0"><b>Зачем:</b> ночью пропал свет — РИП перешёл на АКБ, его хватит примерно на сутки. Никто не узнает —
              АКБ сядет, сигнализация молча выключится. «Авария» сообщает ППК «сети нет», ППК — на пульт, электрик едет, пока АКБ жив.</p>
            <p class="note" style="margin:8px 0 0"><b>Это датчик двери, только следит за розеткой.</b> Геркон держит замкнутым магнит двери,
              контакт «Авария» — сеть 230 В через катушку-магнит реле. <b>Ток в обоих — от ППК</b>: ШС2+ → провод → контакт в РИП →
              провод → ОР → ШС2−. Катушка проводом с контактом не связана — только двигает его, как рука клавишу.</p>
            <p class="note" style="margin:8px 0 0"><b>АКБ «Аварию» не обманет:</b> контроль сети смотрит на <b>вход</b> 230 В, а АКБ подключён
              <b>после</b> преобразователя — к шине 12 В. На выходе 12 В есть, на входе пусто → контакт разомкнут.
              <b>Ток в «Аварии»</b> — от ППК: например, 24 В через его резистор 1 кОм и ОР 4,7 кОм — примерно 4,2 мА (на клеммах примерно 19,8 В).
              Контакт разомкнут — 0 мА и полные 24 В. ППК меряет ток по напряжению на своём резисторе.</p>
            <p class="note" style="margin:8px 0 0"><b>Кто что делает, когда пропала сеть.</b> <b>РИП</b> ничего не «видит» и никуда не сообщает:
              его выход 12 В сам переходит на АКБ (АКБ всегда подключён параллельно выходу и подзаряжается), а реле просто отпускает контакт.
              <b>Видит и сообщает ППК</b>: его ток не вернулся → «Авария питания» → на пульт. Как дверь: она просто открылась, тревогу поднимает тот, кто следит.</p>
            <p class="note" style="margin:8px 0 0"><b>Выключатель внутри прибора без своего электричества</b>: две клеммы, между ними контакт реле —
              «замкнут / разомкнут». Ток через него пускает тот, кто слушает, — ППК. <b>Нет «+» и «−»</b>: выключателю всё равно,
              куда течёт ток. Видишь пару клемм с надписью «Авария», «Сеть», «Пожар» без полярности — это он.</p>
            <p class="note" style="margin:8px 0 0">«Авария» РИП: сеть есть — реле держит контакт <b>замкнутым</b>; сеть пропала — разомкнулся →
              ППК: «Авария питания». Обычно контакт стоит в шлейфе ППК последовательно с ОР: «замкнут» = ток нормы, а не КЗ.
              <b>Почему в норме замкнут:</b> оборвётся провод — тоже «авария», неисправность не спрячется.
              На схеме реле рисуют без тока на катушке — контакт может быть нарисован разомкнутым: верь паспорту.
              +12 В на эти клеммы — КЗ через контакт.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Значки ≈, ~ и ⎓ — не путать</h4></summary>
            <p class="note" style="margin:0"><b>≈</b> — «примерно» (математика). <b>~</b> — переменный ток: V~ на приборе, ~230 В в сети.
              <b>⎓</b> — постоянный: V⎓, 12 В⎓ у блока. «≈ 24 В» — это «примерно 24», а не «переменные 24».
              Где рядом вольты, в шпаргалке «примерно» пишем словом.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Правило монтажника</h4></summary>
            <p class="note" style="margin:0">Перед подключением — <b>паспорт этой модели</b> и <b>схема подключения проекта</b>. Совпадают — крутим.
              Не совпадают — уточняем у проектировщика или наладчика. Клеммы у моделей разные: «по памяти» — переплюсовка и сгоревший прибор.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как нарисовать свою схему</h4></summary>
            <p class="note" style="margin:0">От руки в клетку — для черновика и стенда. <b>draw.io</b> — бесплатно в браузере, файл в git рядом с актом.
              <b>QElectroTech</b> — бесплатная программа для электросхем. Профи — КОМПАС-Электрик, AutoCAD. На любой схеме: название и дата,
              понятные значки, позиционные обозначения, <b>маркировка жил и клемм</b>, полярность, где земля.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Подали +12 В на клеммы «Авария»</b><span>это сухой контакт, а не вход питания: сеть есть — контакт замкнут — выход 12 В закорочен через него. Контакт сгорит, ППК аварию не увидит.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Переплюсовали АКБ</b><span>сгорит предохранитель или РИП. Сверь красный с «+». Порядок: провода → АКБ → последней сеть 230 В.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сами подключили 230 В</b><span>граница работ: L, N, ⏚ — электрик с допуском.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут обрыв от края по порядку</b><span>начни с середины — в разы меньше замеров.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут КЗ вольтметром</b><span>при КЗ везде почти 0. Снять питание, омы, расчёт расстояния.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Прозванивают под питанием</b><span>прозвонка и омы — только без питания (Т1.4).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Держат чёрный щуп у ППК и идут красным по линии</b><span>провод щупа — метр, до дальнего извещателя не дотянуть. Щупы в одной точке: «+» и «−» того же извещателя.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Путают «≈» и «~»</b><span>«примерно 24 В» читают как «переменные 24 В» и ставят V~. ≈ — примерно, ~ — переменный, ⎓ — постоянный.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Думают, что «Аварию» тянут к каждому извещателю</b><span>«Авария» — одна пара проводов РИП → ППК. Извещатели — только в своём шлейфе.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Думают, что аварию «видит» и передаёт РИП</b><span>РИП только отпускает контакт. Ток на «Аварию» даёт, обрыв видит и на пульт передаёт ППК.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
