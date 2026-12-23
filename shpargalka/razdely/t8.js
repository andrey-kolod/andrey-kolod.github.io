// docs/shpargalka/razdely/t8.js — разделы уроков Т8 (поток А).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="kontur">
        <details class="acc" data-acc="kontur">
          <summary><span class="acc-t"><span class="eyebrow">Т8.1 · разделы 1–2 из 3 · контур и сигналы</span>
          <h2>КИПиА: датчик → контроллер → исполнительный механизм</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Контур — круг с обратной связью.</b> Датчик меряет, контроллер сравнивает с уставкой, исполнительный
          механизм меняет процесс — и датчик видит результат. Между звеньями — сигналы: «да — нет» (DI, DO), число (AI, AO, 4–20 мА)
          или много чисел по RS-485.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>КИПиА</b></td><td>контрольно-измерительные приборы и автоматика: датчики, контроллеры, клапаны, приводы</td></tr>
            <tr><td><b>ИТП</b></td><td>индивидуальный тепловой пункт: греет воду и отопление дома от городской сети</td></tr>
            <tr><td><b>Уставка</b></td><td>значение, которое должен держать контур: 60 °C, 4 бар. Задаёт человек</td></tr>
            <tr><td><b>Исполнительный механизм</b></td><td>то, что меняет процесс: клапан с приводом, насос с частотником, заслонка</td></tr>
            <tr><td><b>DI, DO</b></td><td>дискретный вход и выход контроллера — «да — нет»</td></tr>
            <tr><td><b>AI, AO</b></td><td>аналоговый вход и выход — число (4–20 мА, 0–10 В)</td></tr>
            <tr><td><b>АПС, ППК</b></td><td>автоматическая пожарная сигнализация; прибор приёмно-контрольный (Т4.0)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: горячая вода в ИТП</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Контур горячей воды в ИТП. Уставка 60 градусов задана человеком. Контроллер сравнивает: на подаче 55, надо 60 — холодно, приоткрыть клапан. Команда идёт на клапан с электроприводом на трубе теплоносителя. Теплообменник нагревает воду, датчик температуры на трубе горячей воды видит результат и шлёт сигнал 4–20 миллиампер обратно в контроллер. Круг замкнулся — это контур.">
            <text class="t m mu" x="330" y="22">уставка 60 °C — задал человек</text>
            <line x1="415" y1="28" x2="415" y2="50" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="290" y="50" width="250" height="56" rx="6"/><text class="t b" x="415" y="72" text-anchor="middle">КОНТРОЛЛЕР</text>
            <text class="t m" x="415" y="94" text-anchor="middle">55 °C, а надо 60 → приоткрыть</text>
            <rect class="box" x="30" y="170" width="190" height="44" rx="6"/><text class="t m" x="125" y="190" text-anchor="middle">ДАТЧИК t°</text><text class="t m mu" x="125" y="206" text-anchor="middle">на горячей воде</text>
            <rect class="box" x="610" y="170" width="200" height="44" rx="6"/><text class="t m" x="710" y="190" text-anchor="middle">КЛАПАН с приводом</text><text class="t m mu" x="710" y="206" text-anchor="middle">на теплоносителе</text>
            <path d="M125 170 V78 H290" fill="none" stroke="var(--ok)" stroke-width="3"/><text class="t m" x="135" y="130" style="fill:var(--ok)">сигнал 4–20 мА (AI)</text>
            <path d="M540 78 H710 V170" fill="none" stroke="var(--gold)" stroke-width="3"/><text class="t m" x="560" y="130" style="fill:var(--gold)">команда (AO)</text>
            <rect x="320" y="200" width="190" height="34" rx="6" fill="none" stroke="var(--fg)" stroke-dasharray="5 3"/><text class="t m" x="415" y="222" text-anchor="middle">ПРОЦЕСС: теплообменник</text>
            <path d="M610 217 H510" stroke="var(--fg)" stroke-width="2" marker-end="none"/><path d="M320 217 H220" stroke="var(--fg)" stroke-width="2"/>
            <text class="t m mu" x="415" y="252" text-anchor="middle">вода нагрелась → датчик видит: круг замкнулся (обратная связь)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какое звено, какой сигнал</h4></summary>
          <p class="note" style="margin:0 0 12px">ИТП, вентустановка, насосная — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="k8zQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="k8zO"></div>
          <div class="mm-msg" id="k8zMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="k8zNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Три звена — на объектах</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ИТП, горячая вода</b></td><td>датчик температуры → контроллер → клапан на теплоносителе</td></tr>
              <tr><td><b>ИТП, давление</b></td><td>датчик давления → контроллер → частотник насоса (Т7.8)</td></tr>
              <tr><td><b>Вентустановка</b></td><td>датчик приточного воздуха → контроллер → клапан калорифера; мороз — защита от замерзания останавливает вентилятор</td></tr>
              <tr><td><b>Насосная</b></td><td>датчик давления → контроллер → частотник держит, например, 4 бар</td></tr>
              <tr><td><b>Сравни: АПС</b></td><td>извещатель → ППК → сирена: сирена дым не меняет — без обратной связи (Т4.0)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Сигналы: вход и выход</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>DI</b></td><td>в контроллер, «да — нет»: «насос работает», «авария частотника» — сухой контакт (Т1.8)</td></tr>
              <tr><td><b>DO</b></td><td>из контроллера, «да — нет»: «пусти насос» — реле → контактор (Т7.8)</td></tr>
              <tr><td><b>AI</b></td><td>в контроллер, число: температура, давление — 4–20 мА (Т8.2)</td></tr>
              <tr><td><b>AO</b></td><td>из контроллера, число: «клапан на 35 %», «насос на 40 Гц»</td></tr>
              <tr><td><b>Цифра</b></td><td>RS-485 и Modbus (Т5.1): счётчик тепла — десяток чисел по одной паре</td></tr>
              <tr><td><b>Какой у датчика</b></td><td>паспорт, строка «выходной сигнал»; клеммы AI1, DI1, DO1; схема проекта</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Термостат — это датчик»</b><span>датчик и контроллер в одной коробке</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Контроллер знает, как надо»</b><span>знает только уставку, которую вписали</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Вход клапана»</b><span>для контроллера это выход (AO): он командует</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>4–20 мА на DI</b><span>контроллер видит «да — нет», а не число</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Ищут по всем звеньям</b><span>датчик, провода, контроллер, клапан — не только контроллер</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="kipraboty">
        <details class="acc" data-acc="kipraboty">
          <summary><span class="acc-t"><span class="eyebrow">Т8.1 · раздел 3 из 3 · работа рядом с КИП</span>
          <h2>Слаботочник рядом с КИПиА: что твоё и где опасно</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Твоё — сигналы: кабель, клеммы, маркировка, прозвонка, проверка тока.</b> Трубы под давлением — эксплуатация и слесари
          КИПиА, 230/400 В в шкафу — электрик. Шкаф с 230 В — электроустановка: замер под питанием — по распоряжению и с группой. На работающем
          объекте любая проверка сигнала — только с разрешения начальника смены (ПОТЭЭ, гл. XLIII): сигнал двигает живой процесс.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>КИПиА</b></td><td>контрольно-измерительные приборы и автоматика</td></tr>
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы</td></tr>
            <tr><td><b>ИД</b></td><td>исполнительная документация: кабельный журнал, протоколы (Т6.1)</td></tr>
            <tr><td><b>ПОТЭЭ</b></td><td>правила по охране труда при эксплуатации электроустановок (Т7.9)</td></tr>
            <tr><td><b>Ручной режим</b></td><td>контур не реагирует на датчик: клапаном и насосом управляет человек</td></tr>
            <tr><td><b>Распоряжение, наряд</b></td><td>письменное или устное задание на работу в электроустановке: без него — нельзя (ПОТЭЭ, пп. 4.1, 4.2; Т7.9)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: кто за что отвечает</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 210" role="img" aria-label="Технология — трубы, вода, пар: эксплуатация и слесари КИПиА, датчик на трубе ставят и снимают, когда давление сброшено. Электрика 230 и 400 вольт: электрик с группой, силовая часть шкафа и двигатели. Посередине сигналы 24 вольта, 4–20 миллиампер, RS-485 — это слаботочник: кабель от датчика до шкафа, клеммы, маркировка, прозвонка, проверка сигнала.">
            <rect class="box" x="20" y="16" width="370" height="62" rx="6" style="stroke:var(--bad)"/><text class="t b" x="36" y="40">ТЕХНОЛОГИЯ: трубы, вода, пар</text><text class="t m mu" x="36" y="64">эксплуатация, слесари КИПиА; давление сброшено</text>
            <rect class="box" x="440" y="16" width="370" height="62" rx="6" style="stroke:var(--bad)"/><text class="t b" x="456" y="40">ЭЛЕКТРИКА: 230/400 В</text><text class="t m mu" x="456" y="64">электрик с группой (Т7.9): силовое, двигатели</text>
            <line x1="205" y1="78" x2="205" y2="118" stroke="var(--fg)" stroke-width="2"/><line x1="625" y1="78" x2="625" y2="118" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="120" y="118" width="590" height="78" rx="6" style="stroke:var(--ok)"/><text class="t b" x="415" y="144" text-anchor="middle" style="fill:var(--ok)">СИГНАЛЫ 24 В · 4–20 мА · RS-485 — СЛАБОТОЧНИК</text>
            <text class="t m" x="415" y="168" text-anchor="middle">кабель от датчика до шкафа · клеммы · маркировка</text><text class="t m" x="415" y="186" text-anchor="middle">прозвонка без питания · проверка тока под питанием · ИД</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: можно или нельзя</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуации на работающем ИТП — как поступить.</p>
          <div class="mm-msg warn" id="k8bQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="k8bO"></div>
          <div class="mm-msg" id="k8bMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="k8bNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Проверка сигнала на работающем объекте</h4></summary>
            <ol class="mistakes steps">
              <li><span class="n">1</span><div><b>Распоряжение и группа</b><span>шкаф с 230 В — электроустановка (ПОТЭЭ, пп. 4.1, 4.2); нет группы — меряет наладчик, ты рядом</span></div></li>
              <li><span class="n">2</span><div><b>Разрешение начальника смены</b><span>что, где и сколько будешь делать (ПОТЭЭ, п. 43.4)</span></div></li>
              <li><span class="n">3</span><div><b>Контур — в ручной режим</b><span>переводит оперативный персонал; датчик защиты — только с разрешения ответственного и с записью (924н, п. 41)</span></div></li>
              <li><span class="n">4</span><div><b>Проверить</b><span>не разрывая петлю — вольтами на входе или клещами; 230 В рядом закрыты, инструмент изолированный (п. 4.5)</span></div></li>
              <li><span class="n">5</span><div><b>Вернуть как было</b><span>провода, перемычки, щуп мультиметра в VΩ (Т1.4)</span></div></li>
              <li><span class="n">6</span><div><b>Сказать, что закончил</b><span>контур возвращают в автомат; результат — в ИД</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Открутить датчик с трубы</b><span>струя кипятка; снимают при сброшенном давлении и отключённом питании (ПД100И, разд. 5) — не монтажник</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Я только к клеммам 24 В»</b><span>в шкафу и 230/400 В: монтаж — при снятом напряжении, замер под питанием — по распоряжению и с группой</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Разорвать петлю «на секундочку»</b><span>контроллер увидит обрыв и двинет клапан</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Подать «1» на выход для проверки</b><span>насос запустится по-настоящему — только по согласованию</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Кабель аналоговых сигналов</b><span>витая пара с экраном, подальше от силовых (Т2.4)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="petlya">
        <details class="acc" data-acc="petlya">
          <summary><span class="acc-t"><span class="eyebrow">Т8.2 · разделы 1–2 из 5 · ток и шкала</span>
          <h2>Токовая петля 4–20 мА: почему ток и «живой ноль»</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>В последовательной цепи ток один (Т1.3)</b> — провод «съедает» вольты, а не ток, поэтому число доходит без искажений.
          4 мА — начало шкалы, 20 мА — конец: доля шкалы = (I − 4) ÷ 16. 0 мА — не «ноль», а мёртвая линия.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>мА</b></td><td>миллиампер: 20 мА = 0,02 А (Т1.1)</td></tr>
            <tr><td><b>4–20 мА</b></td><td>4 мА — начало шкалы датчика, 20 мА — конец, между ними — плавно</td></tr>
            <tr><td><b>«Живой ноль»</b></td><td>ноль шкалы — 4 мА: ток есть всегда, 0 мА — линия мертва</td></tr>
            <tr><td><b>Шкала (диапазон)</b></td><td>от какого до какого значения меряет датчик: 0–10 бар, −50…+150 °C — паспорт, наклейка</td></tr>
            <tr><td><b>Rвх</b></td><td>входное сопротивление аналогового входа: по ГОСТ 26.011-80 не больше 250 Ом, у модулей ОВЕН около 50 Ом — паспорт входа</td></tr>
            <tr><td><b>AI</b></td><td>аналоговый вход контроллера (Т8.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: петля одна — ток в ней один</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Блок питания 24 вольта, плюс идёт к датчику давления, датчик сам ставит ток 4–20 миллиампер, дальше провод 300 метров к входу контроллера с резистором 250 Ом и обратно к минусу блока. Ток во всех точках один и тот же: провод теряет вольты, но не ток. Контроллер меряет вольты на резисторе, U равно I на 250, знает ток и давление.">
            <rect class="box" x="20" y="30" width="150" height="44" rx="6"/><text class="t m" x="95" y="57" text-anchor="middle">БЛОК 24 В⎓</text>
            <rect class="box" x="560" y="30" width="250" height="44" rx="6"/><text class="t m" x="685" y="50" text-anchor="middle">ДАТЧИК давления</text><text class="t m mu" x="685" y="66" text-anchor="middle">сам ставит ток 4–20 мА</text>
            <rect class="box" x="20" y="140" width="220" height="52" rx="6"/><text class="t m" x="130" y="161" text-anchor="middle">ВХОД КОНТРОЛЛЕРА (AI)</text><text class="t m mu" x="130" y="180" text-anchor="middle">резистор 250 Ом: U = I × 250</text>
            <line x1="170" y1="52" x2="560" y2="52" stroke="var(--fg)" stroke-width="3"/><text class="t m" x="180" y="44">+</text>
            <path d="M685 74 V166 H240" fill="none" stroke="var(--fg)" stroke-width="3"/>
            <line x1="95" y1="74" x2="95" y2="140" stroke="var(--fg)" stroke-width="3"/><text class="t m" x="102" y="110">−</text>
            <text class="t m mu" x="300" y="158">провод 300 м — теряет вольты (Т2.3), не ток</text>
            <text class="t b" x="300" y="110" style="fill:var(--ok)">ток I — один во всех точках (Т1.3)</text>
            <text class="t m mu" x="300" y="210">12 мА × 250 Ом = 3 В → контроллер знает ток → знает давление</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: шкала — ток ↔ значение</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери датчик и двигай значение — увидишь ток в петле, долю шкалы и вольты на входе 250 Ом.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Датчик</span><div class="seg" id="p8sK">
                <button type="button" data-v="0" aria-pressed="true">0–10 бар</button><button type="button" data-v="1" aria-pressed="false">−50…+150 °C</button><button type="button" data-v="2" aria-pressed="false">0–4 м</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="p8sX">Значение: <b id="p8sXv"></b></label><input id="p8sX" type="range" min="0" max="10" step="0.1" value="5"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 140" role="img" aria-label="Линейка тока от 0 до 22 миллиампер: коридор 4–20 — шкала датчика, под делениями тока — значения шкалы; золотой треугольник — текущий ток."><g id="p8sG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b id="p8sI"></b><span>в петле</span></div>
                <div><b id="p8sP"></b><span>шкалы</span></div>
                <div><b id="p8sU"></b><span>на входе 250 Ом</span></div>
              </div>
              <div class="mm-msg" id="p8sMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Формулы шкалы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Доля шкалы</b></td><td>(I − 4) ÷ 16 — 16 мА вся шкала</td></tr>
              <tr><td><b>Значение</b></td><td>X = Xmin + доля × (Xmax − Xmin)</td></tr>
              <tr><td><b>Обратно</b></td><td>I = 4 + 16 × (X − Xmin) ÷ (Xmax − Xmin)</td></tr>
              <tr><td><b>12 мА</b></td><td>середина: 0–10 бар → 5 бар; −50…+150 °C → 50 °C</td></tr>
              <tr><td><b>3 бар на 0–10</b></td><td>4 + 16 × 0,3 = 8,8 мА</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Ток → значение: <button type="button" class="preset" data-zk="i420v">Посчитать</button> · Значение → ток: <button type="button" class="preset" data-zk="i420i">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему 4, а не 0</h4></summary>
            <ul class="mistakes" aria-label="Причины">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Обрыв виден</b><span>0 мА не бывает при живой линии — значит, обрыв или нет питания</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Датчику есть чем питаться</b><span>двухпроводный берёт себе немного из этих 4 мА (раздел 4)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сдвиг «0 В» не мешает</b><span>у 0–10 В сдвиг минусов 0,3 В на 0–100 °C — ошибка 3 °C; ток сдвиг не замечает</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«12 мА — 60 %»</b><span>шкала с 4 мА: (12 − 4) ÷ 16 = 50 %</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Шкала в датчике и в контроллере разная</b><span>0–16 и 0–10 бар — числа похожи, ошибка незаметна; сверить по паспорту</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«На длинной линии ток ослабнет»</b><span>нет: ток один, проверяют бюджет вольт (раздел 4)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="petsost">
        <details class="acc" data-acc="petsost">
          <summary><span class="acc-t"><span class="eyebrow">Т8.2 · раздел 3 из 5 · что значат миллиамперы</span>
          <h2>Петля: норма, обрыв, КЗ, отказ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Как шлейф (Т1.3), только «норма» — весь коридор 4–20 мА.</b> 0 мА — обрыв или нет питания. ≤ 3,6 и ≥ 21 мА — датчик
          сообщает отказ (NAMUR NE 43). КЗ линии — десятки мА: ток держит только вход, 24 В ÷ 250 Ом ≈ 96 мА.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>КЗ</b></td><td>короткое замыкание: «+» и «−» петли соединились до датчика</td></tr>
            <tr><td><b>NAMUR NE 43</b></td><td>рекомендация NAMUR (объединение пользователей автоматики, Германия): какими токами датчик сообщает отказ</td></tr>
            <tr><td><b>Отказ «вниз» / «вверх»</b></td><td>датчик сломался и сам ставит ток ниже 3,6 или от 21 мА; что выбрано — его настройка</td></tr>
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы</td></tr>
            <tr><td><b>HART</b></td><td>цифра поверх петли: диагностика датчика «почему отказ» (раздел 5)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: линейка тока</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 150" role="img" aria-label="Линейка тока. 0 миллиампер — обрыв или нет питания. До 3,6 — отказ датчика вниз. 3,8–4 — чуть ниже шкалы. 4–20 — норма, значение шкалы. 20–20,5 — чуть выше шкалы. От 21 — отказ датчика вверх. Около 96 миллиампер — короткое замыкание линии, ток держит только вход контроллера.">
            <line x1="20" y1="60" x2="810" y2="60" stroke="var(--line)" stroke-width="14"/>
            <rect x="20" y="53" width="40" height="14" fill="var(--bad)" opacity=".7"/><rect x="60" y="53" width="104" height="14" fill="var(--bad)" opacity=".45"/>
            <rect x="170" y="53" width="10" height="14" fill="var(--warn)" opacity=".7"/><rect x="180" y="53" width="400" height="14" fill="var(--ok)" opacity=".55"/>
            <rect x="580" y="53" width="12" height="14" fill="var(--warn)" opacity=".7"/><rect x="604" y="53" width="110" height="14" fill="var(--bad)" opacity=".45"/><rect x="740" y="53" width="70" height="14" fill="var(--bad)" opacity=".75"/>
            <text class="t m" x="20" y="40">0</text><text class="t m" x="148" y="40">3,6</text><text class="t m" x="178" y="40">4</text><text class="t m" x="570" y="40">20</text><text class="t m" x="598" y="40">21</text><text class="t m" x="745" y="40">≈ 96</text>
            <text class="t m" x="20" y="92" style="fill:var(--bad)">обрыв</text><text class="t m" x="70" y="112" style="fill:var(--bad)">отказ ↓</text>
            <text class="t b" x="380" y="92" text-anchor="middle" style="fill:var(--ok)">НОРМА: значение шкалы</text>
            <text class="t m" x="610" y="92" style="fill:var(--bad)">отказ ↑</text><text class="t m" x="745" y="92" style="fill:var(--bad)">КЗ</text>
            <text class="t m mu" x="20" y="140">как шлейф (Т1.3): обрыв — тока нет · КЗ — ток огромный · норма — ток «в коридоре»</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что показывает петля</h4></summary>
          <p class="note" style="margin:0 0 12px">Датчик 0–10 бар, блок 24 В, вход 250 Ом, провода 21 Ом. Выбери, что случилось, и двигай давление: увидишь ток,
            вольты на входе и что покажет контроллер.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что с петлёй</span><div class="seg" id="p8lF">
                <button type="button" data-v="ok" aria-pressed="true">Норма</button><button type="button" data-v="obr" aria-pressed="false">Обрыв</button><button type="button" data-v="kz" aria-pressed="false">КЗ линии</button><button type="button" data-v="fdn" aria-pressed="false">Отказ ↓</button><button type="button" data-v="fup" aria-pressed="false">Отказ ↑</button><button type="button" data-v="low" aria-pressed="false">Блок 15 В</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="p8lX">Давление в трубе: <b id="p8lXv"></b></label><input id="p8lX" type="range" min="0" max="10" step="0.1" value="5"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 190" role="img" aria-label="Петля: блок питания, миллиамперметр, датчик, вход контроллера; на экране контроллера — значение или ошибка. Зелёный — норма, жёлтый — вне шкалы, красный — неисправность."><g id="p8lG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b id="p8lI"></b><span>в петле</span></div>
                <div><b id="p8lV"></b><span>на входе 250 Ом</span></div>
                <div><b class="txt" id="p8lS"></b><span>что случилось</span></div>
              </div>
              <div class="mm-msg" id="p8lMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сколько мА — и что это</h4></summary>
          <p class="note" style="margin:0 0 12px">Число на мультиметре или на экране — что случилось.</p>
          <div class="mm-msg warn" id="p8qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="p8qO"></div>
          <div class="mm-msg" id="p8qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="p8qNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что видит контроллер</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>0 мА</b></td><td>обрыв или нет питания петли: провод, клеммы, предохранитель, блок</td></tr>
              <tr><td><b>≤ 3,6 мА</b></td><td>датчик сообщает отказ «вниз» — его диагностика (HART), паспорт</td></tr>
              <tr><td><b>3,8–4 мА</b></td><td>параметр чуть ниже начала шкалы</td></tr>
              <tr><td><b>4–20 мА</b></td><td>норма — число по шкале</td></tr>
              <tr><td><b>20–20,5 мА</b></td><td>параметр чуть выше конца шкалы</td></tr>
              <tr><td><b>3,6–3,8 · 20,5–21</b></td><td>неопределённая зона NE 43: значение или отказ — по настройке датчика</td></tr>
              <tr><td><b>21–~23 мА</b></td><td>отказ «вверх», перегрузка датчика (не по NE 43 — до 23 мА) или утечка по влаге</td></tr>
              <tr><td><b>≈ 89–96 мА</b></td><td>КЗ линии: 24 В ÷ 250 Ом (у датчика + провода); на резисторе ≈ 2,3 Вт — паспорт входа</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>0 мА — «давление ноль»</b><span>ноль шкалы — 4 мА; 0 — обрыв</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«−25 %» — вакуум в трубе</b><span>это 0 мА: (0 − 4) ÷ 16 = −0,25</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сразу менять датчик</b><span>сначала провод и питание петли</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>На ПНР — проверить обрыв</b><span>отключили провод — что показал контроллер? (общая практика)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="petpit">
        <details class="acc" data-acc="petpit">
          <summary><span class="acc-t"><span class="eyebrow">Т8.2 · раздел 4 из 5 · питание и замер</span>
          <h2>Питание петли: хватит ли вольт и как измерить ток</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Вольты блока делятся: вход, провода, датчик (Т1.3).</b> При 20 мА датчику должно остаться не меньше Uмин из паспорта:
          Uпит − 0,02 × (Rвх + Rпров) ≥ Uмин. 24 В и 12 В у датчика — на петлю можно до 600 Ом.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Uпит</b></td><td>напряжение блока питания петли</td></tr>
            <tr><td><b>Uмин</b></td><td>минимум вольт на клеммах датчика — паспорт</td></tr>
            <tr><td><b>Rвх, Rпров</b></td><td>входное сопротивление AI: ≤ 250 Ом (ГОСТ 26.011-80), у ОВЕН ~50 Ом — паспорт; провода туда и обратно (Т2.3)</td></tr>
            <tr><td><b>Rн</b></td><td>сопротивление нагрузки: всё в петле, кроме датчика</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации — «паспорт» прибора с формулами</td></tr>
            <tr><td><b>HART</b></td><td>цифра поверх петли (раздел 5)</td></tr>
            <tr><td><b>Двухпроводный</b></td><td>питается от той же петли, по которой отдаёт ток</td></tr>
            <tr><td><b>Четырёхпроводный (активный)</b></td><td>свой блок питания, сам выдаёт ток — на вход без питания петли</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: три способа измерить ток</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 180" role="img" aria-label="Первый: мультиметр в миллиамперах в разрыв — петля разорвана на время переключения, контроллер видит обрыв. Второй: вольтметр на входном резисторе 250 Ом, ток равен U на 250, 1–5 вольт это 4–20 миллиампер, петлю не трогаешь. Третий: токовые клещи на миллиамперы, ничего не разрывать; один человек с группой III.">
            <text class="t b" x="20" y="26">1. мА — В РАЗРЫВ (Т1.4)</text>
            <line x1="20" y1="70" x2="250" y2="70" stroke="var(--fg)" stroke-width="3"/><rect x="70" y="60" width="18" height="20" fill="var(--bg)"/><text class="t b" x="79" y="76" text-anchor="middle" style="fill:var(--bad)">✂</text>
            <circle cx="150" cy="70" r="17" fill="var(--bg)" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="150" y="75" text-anchor="middle">мА</text>
            <text class="t m mu" x="20" y="110">петля разорвана, пока</text><text class="t m mu" x="20" y="128">переключаешь → «обрыв»</text>
            <text class="t b" x="300" y="26" style="fill:var(--ok)">2. ВОЛЬТЫ на 250 Ом</text>
            <rect class="box" x="330" y="58" width="120" height="24" rx="4"/><text class="t m" x="390" y="75" text-anchor="middle">250 Ом</text>
            <path d="M330 70 H310 V110 H350" fill="none" stroke="var(--fg)" stroke-width="2"/><path d="M450 70 H470 V110 H430" fill="none" stroke="var(--fg)" stroke-width="2"/>
            <circle cx="390" cy="110" r="17" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/><text class="t m" x="390" y="115" text-anchor="middle">V</text>
            <text class="t m mu" x="300" y="150">I = U ÷ 250: 1–5 В = 4–20 мА</text>
            <text class="t b" x="580" y="26" style="fill:var(--ok)">3. КЛЕЩИ на мА</text>
            <line x1="580" y1="70" x2="810" y2="70" stroke="var(--fg)" stroke-width="3"/><ellipse cx="690" cy="70" rx="26" ry="20" fill="none" stroke="var(--gold)" stroke-width="3"/>
            <text class="t m mu" x="580" y="110">ничего не разрывать</text><text class="t m mu" x="580" y="128">группа III (ПОТЭЭ, п. 39.22)</text><text class="t m mu" x="580" y="146">клещи на амперы мА не видят</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: бюджет петли</h4></summary>
          <p class="note" style="margin:0 0 12px">Двухпроводный датчик. Меняй блок, длину и сечение, вход и что нужно датчику — увидишь, сколько вольт ему остаётся при 20 мА.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label class="lbl" for="p8bU">Блок питания: <b id="p8bUv"></b></label><input id="p8bU" type="range" min="10" max="36" step="1" value="24"></div>
              <div style="margin-top:10px"><label class="lbl" for="p8bL">Длина до датчика: <b id="p8bLv"></b></label><input id="p8bL" type="range" min="10" max="2000" step="10" value="300"></div>
              <div style="margin-top:10px"><span class="lbl">Сечение жилы</span><div class="seg" id="p8bS">
                <button type="button" data-v="0.2" aria-pressed="false">0,2 мм²</button><button type="button" data-v="0.5" aria-pressed="true">0,5 мм²</button><button type="button" data-v="0.75" aria-pressed="false">0,75 мм²</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Вход контроллера (Rвх)</span><div class="seg" id="p8bR">
                <button type="button" data-v="50" aria-pressed="false">50 Ом</button><button type="button" data-v="100" aria-pressed="false">100 Ом</button><button type="button" data-v="250" aria-pressed="true">250 Ом</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Датчику нужно (Uмин, паспорт)</span><div class="seg" id="p8bM">
                <button type="button" data-v="10" aria-pressed="false">10 В</button><button type="button" data-v="12" aria-pressed="true">12 В</button><button type="button" data-v="15" aria-pressed="false">15 В</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 134" role="img" aria-label="Полоса вольт блока: жёлтое — съедает вход, красное — провода, зелёное — остаётся датчику; пунктир — сколько датчику нужно."><g id="p8bG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b id="p8bLeft"></b><span>датчику при 20 мА</span></div>
                <div><b id="p8bRm"></b><span>можно навесить на петлю</span></div>
                <div><b id="p8bIm"></b><span>датчик дотянет до</span></div>
              </div>
              <div class="mm-msg" id="p8bMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Бюджет петли</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Проверка</b></td><td>Uпит − 0,02 × (Rвх + Rпров) ≥ Uмин</td></tr>
              <tr><td><b>Сколько ом можно</b></td><td>Rн max = (Uпит − Uмин) ÷ 0,02: 24 и 12 В → 600 Ом</td></tr>
              <tr><td><b>Провода</b></td><td>0,0175 × 2L ÷ S (Т2.3): 2 × 300 м, 0,5 мм² → 21 Ом</td></tr>
              <tr><td><b>Пример</b></td><td>24 − 0,02 × (250 + 21) = 18,6 В ≥ 12 — хватает</td></tr>
              <tr><td><b>Блок 12 В</b></td><td>12 − 5,4 = 6,6 В; даже при 4 мА 10,9 В &lt; 12 — датчик не запустится</td></tr>
              <tr><td><b>Паспорт главнее</b></td><td>считают на наибольший ток датчика: ОВЕН ПД100И (Uпит − 7) ÷ 0,023 — 23 мА, у модели 1х5 (Uпит − 12) ÷ 0,023 (РЭ, п. 7.4); HART — до 22 мА</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Бюджет петли: <button type="button" class="preset" data-zk="loopU">Посчитать</button> · Ток по вольтам на резисторе: <button type="button" class="preset" data-zk="iRv">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Мерить вольтами на входе или клещами</b><span>петлю не разрываешь — процесс не замечает</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Клемма с размыкателем</b><span>сначала мА в гнёзда, потом открыть нож; в конце нож закрыть, потом снять прибор</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>В разрыв — в ручном режиме</b><span>с разрешения (Т8.1, раздел 3); потом щуп в VΩ</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мерить без распоряжения</b><span>шкаф с 230 В — электроустановка (ПОТЭЭ, пп. 4.2, 4.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мультиметр в гнезде мА параллельно</b><span>КЗ петли (Т1.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Блок 12 В «раз датчик 12…36 В»</b><span>вход и провода съедают ~5 В</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Активный датчик на вход с питанием</b><span>два источника в петле — ток неверный, можно сжечь</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="hart">
        <details class="acc" data-acc="hart">
          <summary><span class="acc-t"><span class="eyebrow">Т8.2 · раздел 5 из 5 · HART и «да — нет»</span>
          <h2>HART поверх петли и дискретные сигналы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>HART — цифра поверх тока</b>: маленькие колебания в среднем дают ноль, контроллер их не замечает, а по тем же двум проводам
          можно настроить датчик и прочитать диагностику. <b>Дискретный вход</b> видит «да — нет» — и не видит обрыв простого НР-контакта.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>HART</b></td><td>цифровой протокол поверх 4–20 мА: настройка и диагностика датчика по тем же проводам</td></tr>
            <tr><td><b>Коммуникатор</b></td><td>переносной прибор или модем к ноутбуку для HART</td></tr>
            <tr><td><b>DI</b></td><td>дискретный вход контроллера</td></tr>
            <tr><td><b>НР, НЗ</b></td><td>нормально разомкнутый, нормально замкнутый контакт (Т1.8)</td></tr>
            <tr><td><b>PNP, NPN</b></td><td>выход трёхпроводного датчика: «даёт плюс» / «даёт минус» на вход</td></tr>
            <tr><td><b>NAMUR (датчик)</b></td><td>дискретный датчик с контролем линии: ток в коридоре — норма, 0 или много — обрыв, КЗ</td></tr>
            <tr><td><b>Гц</b></td><td>герц — раз в секунду (Т1.7)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: HART и дискретный вход</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Слева HART: ток 12 миллиампер с маленькими колебаниями, среднее те же 12 — аналоговое число не меняется; частоты 1200 и 2200 герц — единица и ноль. Справа дискретный вход 24 вольта: контакт НР замкнут — на входе 24 вольта, единица; разомкнут — 0, ноль; обрыв провода — тоже ноль, не видно.">
            <text class="t b" x="20" y="26">HART: цифра «катается» по току</text>
            <line x1="40" y1="40" x2="40" y2="160" stroke="var(--fg)"/><line x1="40" y1="160" x2="380" y2="160" stroke="var(--fg)"/>
            <path d="M40 100 q10 -12 20 0 t20 0 q5 -12 10 0 t10 0 q5 -12 10 0 t10 0 q10 -12 20 0 t20 0 q5 -12 10 0 t10 0 q10 -12 20 0 t20 0 q5 -12 10 0 t10 0 q10 -12 20 0 t20 0 q10 -12 20 0 t20 0" fill="none" stroke="var(--gold)" stroke-width="2"/>
            <line x1="40" y1="100" x2="380" y2="100" stroke="var(--ok)" stroke-dasharray="5 3"/><text class="t m" x="48" y="94">12 мА</text>
            <text class="t m mu" x="40" y="182">среднее — те же 12 мА: число не меняется</text>
            <text class="t b" x="440" y="26">DI 24 В: «да — нет»</text>
            <text class="t m" x="440" y="62">+24 В ──[ НР ]──▶ DI1</text>
            <text class="t m" x="440" y="96" style="fill:var(--ok)">замкнут → 24 В → «1»</text>
            <text class="t m" x="440" y="122">разомкнут → 0 В → «0»</text>
            <text class="t b" x="440" y="148" style="fill:var(--bad)">обрыв провода → 0 В → тоже «0»!</text>
            <text class="t m mu" x="440" y="182">важное — НЗ, резисторы или NAMUR</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: HART, контакт, PNP и NPN</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="p8dQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="p8dO"></div>
          <div class="mm-msg" id="p8dMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="p8dNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>HART: что и как</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сигнал</b></td><td>1 200 Гц — «1», 2 200 Гц — «0», около ±0,5 мА поверх постоянного тока; в среднем ноль (HCF_LIT-039)</td></tr>
              <tr><td><b>Что можно</b></td><td>модель, шкала, диагностика «почему отказ», выставить 4, 12, 20 мА для проверки</td></tr>
              <tr><td><b>Условие</b></td><td>в петле не меньше 230 Ом, обычно 250 — часто это сам вход; у входа 50 Ом — добавочный 250 Ом последовательно (или в модеме): +5 В в бюджет петли</td></tr>
              <tr><td><b>Тест петли</b></td><td>датчик выдаёт 4, 12, 20 мА — ненастоящий ток: только в ручном режиме (коммуникатор сам напоминает)</td></tr>
              <tr><td><b>Безопасность</b></td><td>сменил шкалу — смени и в контроллере; только по согласованию и с записью</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Дискретные: как не пропустить обрыв</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сухой контакт</b></td><td>своего питания нет: +24 В блока шкафа через контакт приходит на вход; у части модулей питает сам вход (Т1.8)</td></tr>
              <tr><td><b>НР на простом DI</b></td><td>обрыв = «нет аварии» — не видно</td></tr>
              <tr><td><b>НЗ</b></td><td>норма «1»; авария или обрыв — «0»: как охранный шлейф</td></tr>
              <tr><td><b>Резисторы</b></td><td>вход с контролем линии: коридор тока, как шлейф (Т1.3, Т4.2)</td></tr>
              <tr><td><b>NAMUR</b></td><td>8,2 В через 1 кОм; порог 1,2–2,1 мА; ≤ 0,05 мА — обрыв, ≤ 100 Ом — КЗ (ГОСТ IEC 60947-5-6-2017)</td></tr>
              <tr><td><b>Пороги DI 24 В</b></td><td>«1» — 15–30 В, «0» — до 5 В, открытый вход — «0» (ГОСТ IEC 61131-2-2012, табл. 8, тип 1)</td></tr>
              <tr><td><b>PNP / NPN</b></td><td>тип датчика = тип входа, по паспортам</td></tr>
            </table></div>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="davlenie">
        <details class="acc" data-acc="davlenie">
          <summary><span class="acc-t"><span class="eyebrow">Т8.3 · разделы 1–2 из 4 · давление</span>
          <h2>Датчик давления: какое давление, какая шкала, как на трубу</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Манометр показывает избыточное — сверх атмосферы.</b> Абсолютное — от вакуума (+ ≈ 1 бар), перепад — разница двух точек.
          1 бар = 0,1 МПа = 100 кПа. Рабочее давление — в середине шкалы; шкала в датчике и в контроллере — одна и та же.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ДИ, ДА</b></td><td>датчик избыточного (от атмосферы) и абсолютного (от вакуума) давления — коды ОВЕН, у других свои</td></tr>
            <tr><td><b>ДВ, ДИВ</b></td><td>датчик вакуума (ниже атмосферы); избыточного и вакуума</td></tr>
            <tr><td><b>ДД</b></td><td>датчик перепада (разности) давлений: две трубки «+» и «−»</td></tr>
            <tr><td><b>МПа, кПа</b></td><td>мегапаскаль, килопаскаль: 1 МПа = 10 бар, 100 кПа = 1 бар</td></tr>
            <tr><td><b>ВПИ</b></td><td>верхний предел измерений — конец шкалы датчика</td></tr>
            <tr><td><b>ИТП</b></td><td>индивидуальный тепловой пункт (Т8.1)</td></tr>
            <tr><td><b>HART</b></td><td>цифра поверх 4–20 мА: настройка шкалы датчика (Т8.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: одна линейка, три точки отсчёта</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Линейка давления. Внизу полный вакуум — ноль абсолютного давления. Около 1 бар — атмосфера, ноль обычного манометра. Вода в трубе: манометр 4 бар избыточного, абсолютное 5 бар. Всасывание насоса, который поднимает воду из колодца, — вакуум 0,3 бар ниже атмосферы. Перепад на фильтре: до 4,0, после 3,6 — перепад 0,4 бар.">
            <line x1="120" y1="20" x2="120" y2="210" stroke="var(--fg)" stroke-width="2"/>
            <line x1="110" y1="200" x2="420" y2="200" stroke="var(--fg)" stroke-width="2"/><text class="t m" x="20" y="205">0 бар</text><text class="t m mu" x="130" y="194">полный вакуум — «0» датчика ДА</text>
            <line x1="110" y1="150" x2="560" y2="150" stroke="var(--gold)" stroke-width="3"/><text class="t m" x="20" y="155">≈ 1 бар</text><text class="t m" x="130" y="144" style="fill:var(--gold)">атмосфера — «0» манометра (плавает с погодой)</text>
            <circle cx="470" cy="40" r="7" fill="var(--ok)"/><line x1="470" y1="47" x2="470" y2="150" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>
            <text class="t m" x="485" y="36">вода в трубе ИТП</text><text class="t m" x="485" y="60" style="fill:var(--ok)">ИЗБЫТОЧНОЕ 4 бар (манометр)</text><text class="t m mu" x="485" y="82">абсолютное = 4 + 1 = 5 бар</text>
            <circle cx="300" cy="172" r="7" fill="var(--warn)"/><text class="t m" x="316" y="177" style="fill:var(--warn)">колодец: вакуум 0,3 бар</text>
            <text class="t b" x="540" y="185">ПЕРЕПАД (ДД)</text><text class="t m mu" x="540" y="207">фильтр: 4,0 − 3,6 = 0,4 бар</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: перенастроили шкалу — что покажет контроллер</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери шкалу в датчике и в контроллере и двигай давление: увидишь ток петли и ошибку, если шкалы разные.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Шкала в датчике</span><div class="seg" id="d8rD">
                <button type="button" data-v="6" aria-pressed="false">0–6 бар</button><button type="button" data-v="10" aria-pressed="true">0–10 бар</button><button type="button" data-v="16" aria-pressed="false">0–16 бар</button><button type="button" data-v="25" aria-pressed="false">0–25 бар</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Шкала в контроллере</span><div class="seg" id="d8rC">
                <button type="button" data-v="6" aria-pressed="false">0–6 бар</button><button type="button" data-v="10" aria-pressed="false">0–10 бар</button><button type="button" data-v="16" aria-pressed="true">0–16 бар</button><button type="button" data-v="25" aria-pressed="false">0–25 бар</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="d8rX">Давление в трубе (манометр): <b id="d8rXv"></b></label><input id="d8rX" type="range" min="0" max="12" step="0.1" value="5"></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="d8rI"></b><span>в петле</span></div>
                <div><b id="d8rS"></b><span>показал контроллер</span></div>
                <div><b id="d8rP"></b><span>доля шкалы датчика</span></div>
              </div>
              <div class="mm-msg" id="d8rMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какое давление, какой датчик</h4></summary>
          <p class="note" style="margin:0 0 12px">Задача на объекте — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="d8tQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="d8tO"></div>
          <div class="mm-msg" id="d8tMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="d8tNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Единицы и виды</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1 бар</b></td><td>= 0,1 МПа = 100 кПа ≈ 1 кгс/см² (0,98) ≈ 10 м воды</td></tr>
              <tr><td><b>«0…1,6 МПа»</b></td><td>= 0…16 бар — не 0…1,6 бар</td></tr>
              <tr><td><b>Избыточное (ДИ)</b></td><td>трубы, насосы, отопление — почти всё в ИТП</td></tr>
              <tr><td><b>Абсолютное (ДА)</b></td><td>от вакуума: барометр, расчёты пара и газа; пустая труба — ≈ 1 бар</td></tr>
              <tr><td><b>Вакуум (ДВ, ДИВ)</b></td><td>всасывание насоса, который поднимает воду снизу (в ИТП обычно подпор — манометр), дымоход, вытяжка</td></tr>
              <tr><td><b>Перепад (ДД)</b></td><td>фильтр, насос, расход (Т8.5), уровень в закрытом баке</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Перевод единиц: <button type="button" class="preset" data-zk="pUnit">Посчитать</button> · Ток при другой шкале: <button type="button" class="preset" data-zk="i420i">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Шкала и монтаж</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Рабочее — в середине шкалы</b><span>манометр — в пределах 2/3 шкалы (СП 510, п. 12.14); датчик — около середины</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Кран перед датчиком</b><span>снять, не останавливая трубу — при сброшенном давлении</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Трёхходовой кран у манометра</b><span>соединить с атмосферой — стрелка на «0»; не вернулась — манометр нельзя (924н, п. 44)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Пар — петля-охладитель</b><span>до мембраны доходит конденсат, а не пар (ФНП ОРПД, п. 271)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«С запасом» 0…25 на 4 бар</b><span>16 % шкалы — погрешность съедает значение</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сменил шкалу только в датчике</b><span>контроллер считает по старой (Т8.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Снимать датчик самому</b><span>слесарь КИПиА, кран закрыт, давление сброшено (Т8.1)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="uroven">
        <details class="acc" data-acc="uroven">
          <summary><span class="acc-t"><span class="eyebrow">Т8.3 · разделы 3–4 из 4 · уровень</span>
          <h2>Датчики уровня: столб воды, поплавок, электроды, радар</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Столб воды давит на дно: 1 м ≈ 9,81 кПа ≈ 0,1 бар.</b> Погружной датчик меряет уровень по давлению, закрытый бак — перепадом.
          Сигнализатор говорит «дошло до метки» (DI), уровнемер — «сколько» (4–20 мА). Выбор — по жидкости и задаче.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ДГ</b></td><td>датчик гидростатического давления — погружной, на кабеле с трубкой до атмосферы</td></tr>
            <tr><td><b>ДД</b></td><td>датчик перепада: «+» снизу, «−» к газу над жидкостью</td></tr>
            <tr><td><b>ρ, g, h</b></td><td>плотность (вода 1000 кг/м³), 9,81 м/с², высота столба</td></tr>
            <tr><td><b>Уровнемер</b></td><td>непрерывно «сколько»: 4–20 мА на AI</td></tr>
            <tr><td><b>Сигнализатор</b></td><td>«дошло до метки»: сухой контакт или NAMUR на DI</td></tr>
            <tr><td><b>УЗ</b></td><td>ультразвуковой уровнемер</td></tr>
            <tr><td><b>КНС</b></td><td>канализационная насосная станция</td></tr>
            <tr><td><b>DI, AI, NAMUR</b></td><td>дискретный и аналоговый вход контроллера (Т8.1); NAMUR — дискретный сигнал с контролем линии (Т8.2)</td></tr>
            <tr><td><b>Мёртвая зона</b></td><td>участок сразу под радаром или УЗ, где он не видит отражения</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: четыре принципа</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Четыре бака. Поплавок всплыл — переключил контакт: выше или ниже метки. Электроды: вода замкнула электроды, пошёл ток — есть вода на метке. Радар или ультразвук сверху: импульс вниз, эхо от поверхности, время — расстояние, без касания. Гидростатика: погружной датчик на дне, давление столба — уровень.">
            <rect x="15" y="40" width="180" height="140" rx="6" fill="none" stroke="var(--fg)" stroke-width="2"/><rect x="17" y="90" width="176" height="88" fill="var(--ok)" opacity=".22"/>
            <circle cx="105" cy="90" r="11" fill="var(--gold)"/><line x1="105" y1="101" x2="105" y2="150" stroke="var(--fg)" stroke-width="2"/>
            <text class="t b" x="105" y="28" text-anchor="middle">ПОПЛАВОК</text><text class="t m mu" x="105" y="205" text-anchor="middle">выше / ниже метки</text>
            <rect x="225" y="40" width="180" height="140" rx="6" fill="none" stroke="var(--fg)" stroke-width="2"/><rect x="227" y="100" width="176" height="78" fill="var(--ok)" opacity=".22"/>
            <line x1="290" y1="40" x2="290" y2="150" stroke="var(--fg)" stroke-width="3"/><line x1="340" y1="40" x2="340" y2="80" stroke="var(--fg)" stroke-width="3"/>
            <text class="t b" x="315" y="28" text-anchor="middle">ЭЛЕКТРОДЫ</text><text class="t m mu" x="315" y="205" text-anchor="middle">вода проводит ток</text>
            <rect x="435" y="40" width="180" height="140" rx="6" fill="none" stroke="var(--fg)" stroke-width="2"/><rect x="437" y="110" width="176" height="68" fill="var(--ok)" opacity=".22"/>
            <rect x="510" y="32" width="30" height="16" rx="3" fill="var(--gold)"/><path d="M525 50 V108 M515 98 l10 10 l10 -10" fill="none" stroke="var(--gold)" stroke-width="2"/>
            <text class="t b" x="525" y="22" text-anchor="middle">РАДАР / УЗ</text><text class="t m mu" x="525" y="205" text-anchor="middle">эхо: время → расстояние</text>
            <rect x="645" y="40" width="180" height="140" rx="6" fill="none" stroke="var(--fg)" stroke-width="2"/><rect x="647" y="80" width="176" height="98" fill="var(--ok)" opacity=".22"/>
            <rect x="722" y="158" width="26" height="18" rx="3" fill="var(--gold)"/><line x1="735" y1="40" x2="735" y2="158" stroke="var(--fg)" stroke-width="2"/>
            <text class="t b" x="735" y="28" text-anchor="middle">ГИДРОСТАТИКА</text><text class="t m mu" x="735" y="205" text-anchor="middle">давление столба</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой датчик уровня</h4></summary>
          <p class="note" style="margin:0 0 12px">Опиши бак — увидишь, какие датчики подойдут и почему остальные нет.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Жидкость</span><div class="seg" id="d8uM">
                <button type="button" data-v="w" aria-pressed="true">Чистая вода</button><button type="button" data-v="s" aria-pressed="false">Стоки</button><button type="button" data-v="o" aria-pressed="false">Топливо, масло</button><button type="button" data-v="a" aria-pressed="false">Кислота, щёлочь</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что нужно</span><div class="seg" id="d8uT">
                <button type="button" data-v="sig" aria-pressed="true">Метка: пуск, перелив</button><button type="button" data-v="lvl" aria-pressed="false">Сколько: 4–20 мА</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Бак</span><div class="seg" id="d8uB">
                <button type="button" data-v="o" aria-pressed="true">Открытый</button><button type="button" data-v="p" aria-pressed="false">Закрытый, под давлением</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Над жидкостью</span><div class="seg" id="d8uV">
                <button type="button" data-v="0" aria-pressed="true">Чисто</button><button type="button" data-v="s" aria-pressed="false">Пар</button><button type="button" data-v="f" aria-pressed="false">Пена</button></div></div>
            </div>
            <div>
              <ul class="mistakes" id="d8uL" aria-live="polite" aria-label="Подходящие датчики"></ul>
              <div class="mm-msg" id="d8uMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Гидростатика: формулы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Давление столба</b></td><td>p = ρ × g × h</td></tr>
              <tr><td><b>Уровень</b></td><td>h = p ÷ (ρ × g): 24,5 кПа → 2,5 м воды</td></tr>
              <tr><td><b>1 м воды</b></td><td>≈ 9,81 кПа ≈ 0,098 бар</td></tr>
              <tr><td><b>Шкала 0…40 кПа</b></td><td>на воде — 0…4,08 м; на топливе (≈ 840 кг/м³) — 0…4,85 м</td></tr>
              <tr><td><b>Ноль</b></td><td>датчик в 20 см от дна — эти 20 см прибавить в контроллере</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Давление → уровень: <button type="button" class="preset" data-zk="hLvl">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Какой куда</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Вода: сухой ход, перелив</b></td><td>поплавок или электроды → DI</td></tr>
              <tr><td><b>Скважина, открытый бак</b></td><td>погружной ДГ → AI</td></tr>
              <tr><td><b>КНС, стоки</b></td><td>поплавки на подвесе, радар или УЗ сверху</td></tr>
              <tr><td><b>Закрытый бак</b></td><td>ДД с вентильным блоком; на паре — уравнительный сосуд в «−»</td></tr>
              <tr><td><b>Топливо, масло</b></td><td>поплавок (плотность — паспорт), ДГ с плотностью, радар; электроды и УЗ — нет; Ex (Т8.9)</td></tr>
              <tr><td><b>Кислота, пищевое</b></td><td>радар сверху — не касается среды</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Трубка в кабеле ДГ пережата</b><span>датчик «плавает» с погодой</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>ДГ в закрытый бак</b><span>видит и газ сверху — нужен ДД</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Электроды в масле или дистилляте</b><span>ток не идёт — «воды нет» всегда</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>УЗ над паром</b><span>видит пар, а не воду; скорость звука плывёт</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Уровень в мёртвой зоне радара</b><span>при полном баке показания пропадают</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Перелив — отдельным датчиком</b><span>сломался уровнемер — защита осталась</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="termosopr">
        <details class="acc" data-acc="termosopr">
          <summary><span class="acc-t"><span class="eyebrow">Т8.4 · разделы 1–2 из 4 · термосопротивление</span>
          <h2>Термосопротивление: ом на градус и почему провод врёт</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Pt100 — 100 Ом при 0 °C, ≈ +0,385 Ом на градус.</b> Вход меряет датчик вместе с проводами: 2 жилы по 10 м 0,5 мм² — +1,8 °C.
          3 провода вычитают жилы (если они одинаковые), 4 — не замечают. Тип датчика и тип во входе контроллера — один и тот же.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ТС</b></td><td>термосопротивление (термопреобразователь сопротивления): металлический резистор</td></tr>
            <tr><td><b>НСХ</b></td><td>номинальная статическая характеристика — таблица «градусы → омы» для типа датчика</td></tr>
            <tr><td><b>Pt100, 100П</b></td><td>платина 100 Ом при 0 °C: международный (α 0,00385) и российский (α 0,00391)</td></tr>
            <tr><td><b>Pt1000, 50М</b></td><td>платина 1000 Ом; медь 50 Ом при 0 °C</td></tr>
            <tr><td><b>α</b></td><td>средний рост сопротивления на 1 °C в долях от R при 0 °C</td></tr>
            <tr><td><b>NTC</b></td><td>терморезистор: сопротивление с нагревом падает, таблица своя</td></tr>
            <tr><td><b>КЗ</b></td><td>короткое замыкание: единицы ом; вход покажет ошибку (Err.S у ТРМ202)</td></tr>
            <tr><td><b>AA, A, B</b></td><td>классы допуска ТС: AA и A — самые точные (ГОСТ 6651-2009, табл. 2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: 2, 3, 4 провода</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Двухпроводная: вход видит датчик плюс две жилы — провод прибавляется. Трёхпроводная: прибор вычитает провод, если три жилы одинаковые. Четырёхпроводная: ток идёт по одной паре, вольты меряют по другой — провода не мешают.">
            <text class="t b" x="20" y="24">2 ПРОВОДА</text>
            <line x1="20" y1="60" x2="200" y2="60" stroke="var(--fg)" stroke-width="2"/><line x1="20" y1="110" x2="200" y2="110" stroke="var(--fg)" stroke-width="2"/>
            <rect x="200" y="52" width="40" height="66" rx="4" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="220" y="90" text-anchor="middle">ТС</text>
            <text class="t m" x="90" y="52">r</text><text class="t m" x="90" y="102">r</text>
            <text class="t m" x="20" y="150" style="fill:var(--bad)">вход видит ТС + 2r</text><text class="t m mu" x="20" y="172">провод прибавляется</text>
            <text class="t b" x="300" y="24">3 ПРОВОДА</text>
            <line x1="300" y1="50" x2="480" y2="50" stroke="var(--fg)" stroke-width="2"/><line x1="300" y1="70" x2="480" y2="70" stroke="var(--fg)" stroke-width="2"/><line x1="300" y1="110" x2="480" y2="110" stroke="var(--fg)" stroke-width="2"/>
            <rect x="480" y="44" width="40" height="74" rx="4" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="500" y="90" text-anchor="middle">ТС</text>
            <text class="t m" x="300" y="150" style="fill:var(--warn)">вход вычитает жилы</text><text class="t m mu" x="300" y="172">если все три одинаковые</text>
            <text class="t b" x="580" y="24">4 ПРОВОДА</text>
            <line x1="580" y1="50" x2="740" y2="50" stroke="var(--fg)" stroke-width="2"/><line x1="580" y1="70" x2="740" y2="70" stroke="var(--ok)" stroke-width="2"/><line x1="580" y1="100" x2="740" y2="100" stroke="var(--ok)" stroke-width="2"/><line x1="580" y1="120" x2="740" y2="120" stroke="var(--fg)" stroke-width="2"/>
            <rect x="740" y="44" width="40" height="82" rx="4" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="760" y="90" text-anchor="middle">ТС</text>
            <text class="t m" x="580" y="150" style="fill:var(--ok)">ток — по одной паре,</text><text class="t m mu" x="580" y="172">вольты — по другой</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что покажет контроллер</h4></summary>
          <p class="note" style="margin:0 0 12px">Настоящая температура, тип датчика, тип во входе, схема и кабель — увидишь омы и ошибку.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Стоит датчик</span><div class="seg" id="t8rS">
                <button type="button" data-v="pt" aria-pressed="true">Pt100</button><button type="button" data-v="p" aria-pressed="false">100П</button><button type="button" data-v="pk" aria-pressed="false">Pt1000</button><button type="button" data-v="m" aria-pressed="false">50М</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Тип во входе контроллера</span><div class="seg" id="t8rC">
                <button type="button" data-v="pt" aria-pressed="true">Pt100</button><button type="button" data-v="p" aria-pressed="false">100П</button><button type="button" data-v="pk" aria-pressed="false">Pt1000</button><button type="button" data-v="m" aria-pressed="false">50М</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Схема</span><div class="seg" id="t8rW">
                <button type="button" data-v="2" aria-pressed="true">2 провода</button><button type="button" data-v="3" aria-pressed="false">3 провода</button><button type="button" data-v="4" aria-pressed="false">4 провода</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Сечение жилы</span><div class="seg" id="t8rX">
                <button type="button" data-v="0.2" aria-pressed="false">0,2 мм²</button><button type="button" data-v="0.5" aria-pressed="true">0,5 мм²</button><button type="button" data-v="1" aria-pressed="false">1 мм²</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="t8rL">Кабель до датчика: <b id="t8rLv"></b></label><input id="t8rL" type="range" min="1" max="100" step="1" value="10"></div>
              <div style="margin-top:10px"><label class="lbl" for="t8rT">Настоящая температура: <b id="t8rTv"></b></label><input id="t8rT" type="range" min="-30" max="150" step="1" value="60"></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="t8rR"></b><span>у датчика</span></div>
                <div><b id="t8rV"></b><span>видит вход</span></div>
                <div><b id="t8rD"></b><span>покажет контроллер</span></div>
              </div>
              <div class="mm-msg" id="t8rMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Омы при градусах (НСХ)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Pt100</b></td><td>0 °C — 100,00 · 50 °C — 119,40 · 100 °C — 138,51 Ом (ГОСТ 6651-2009, табл. А.1)</td></tr>
              <tr><td><b>100П</b></td><td>0 °C — 100,00 · 100 °C — 139,11 Ом</td></tr>
              <tr><td><b>Pt1000</b></td><td>в 10 раз больше Pt100: 1000 Ом при 0 °C</td></tr>
              <tr><td><b>50М</b></td><td>0 °C — 50,00 · 100 °C — 71,40 Ом</td></tr>
              <tr><td><b>Комната</b></td><td>Pt100 ≈ 108–110 Ом; бесконечность — обрыв, единицы ом — КЗ</td></tr>
              <tr><td><b>Класс A / B</b></td><td>±(0,15 + 0,002·|t|) / ±(0,3 + 0,005·|t|) °C; при 100 °C — ±0,35 / ±0,8 °C (ГОСТ 6651-2009, табл. 2)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Омы → градусы: <button type="button" class="preset" data-zk="rtT">Посчитать</button> · Ошибка 2 проводов: <button type="button" class="preset" data-zk="rLine">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не тот тип во входе</b><span>Pt100 и 100П при 100 °C — ≈ 1,5 °C разницы; 50М на Pt100 — десятки</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Омы на подключённом датчике</b><span>мультиметр видит и вход (Т1.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>3-проводный — двумя жилами</b><span>вход не вычтет провод</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Третья жила из другого кабеля</b><span>жилы разные — вычитание врёт</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>2 провода без поправки</b><span>поправка во входе обязательна; для классов AA и A 2 провода нельзя (ГОСТ 6651-2009, п. 6.2)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Pt1000 в вентиляции</b><span>3,85 Ом на градус — провод мешает в 10 раз меньше</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="termopara">
        <details class="acc" data-acc="termopara">
          <summary><span class="acc-t"><span class="eyebrow">Т8.4 · разделы 3–4 из 4 · термопара и монтаж</span>
          <h2>Термопара, холодный спай и датчик на трубе</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Термопара даёт милливольты по разнице температур</b> горячего спая и клемм прибора; прибор знает свои клеммы и прибавляет.
          Удлинять — только компенсационным проводом её типа и в полярности. На трубе датчик стоит в гильзе — она держит давление.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ТП</b></td><td>термопара: два разных металла, спай на горячем конце</td></tr>
            <tr><td><b>ЭДС</b></td><td>электродвижущая сила — вольты, которые рождаются сами</td></tr>
            <tr><td><b>K (ХА), L (ХК)</b></td><td>хромель-алюмель ≈ 41 мкВ/°C; хромель-копель ≈ 69 мкВ/°C</td></tr>
            <tr><td><b>Холодный спай</b></td><td>место, где металлы термопары переходят в медь прибора</td></tr>
            <tr><td><b>НПТ</b></td><td>нормирующий преобразователь температуры: в головке, отдаёт 4–20 мА (Т8.2)</td></tr>
            <tr><td><b>Гильза</b></td><td>защитная гильза, «термокарман»: стальной стакан в трубе, держит давление; не путать с НШВИ (Т2.6)</td></tr>
            <tr><td><b>ТС, СП</b></td><td>термосопротивление (раздел 1); свод правил (СП 510 — тепловые пункты)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: термопара и холодный спай</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 190" role="img" aria-label="Горячий спай в печи 500 градусов, хромель плюс и алюмель минус идут компенсационным проводом к прибору; на клеммах прибора 25 градусов и датчик температуры клемм. Термо-ЭДС около 41 микровольта на каждый градус разницы: 475 на 41 — около 19,5 милливольт, по таблице 19,64; прибор прибавляет милливольты своих клемм, 1,00, — получается 20,64 милливольт, по таблице 500 градусов.">
            <circle cx="60" cy="90" r="9" fill="var(--bad)"/><text class="t m" x="20" y="130" style="fill:var(--bad)">горячий спай 500 °C</text>
            <line x1="68" y1="84" x2="540" y2="60" stroke="var(--gold)" stroke-width="3"/><line x1="68" y1="96" x2="540" y2="120" stroke="var(--ok)" stroke-width="3"/>
            <text class="t m" x="200" y="62" style="fill:var(--gold)">хромель (+) → компенсационный (+)</text><text class="t m" x="200" y="128" style="fill:var(--ok)">алюмель (−) → компенсационный (−)</text>
            <rect class="box" x="540" y="40" width="240" height="100" rx="6"/><text class="t b" x="660" y="68" text-anchor="middle">ПРИБОР</text>
            <text class="t m" x="660" y="92" text-anchor="middle">мВ + датчик клемм 25 °C</text><text class="t m mu" x="660" y="116" text-anchor="middle">холодный спай — здесь</text>
            <text class="t m mu" x="20" y="176">19,64 мВ + 1,00 мВ клемм (25 °C) = 20,64 мВ → по таблице 500 °C</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: термопара и датчик на трубе</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="t8pQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="t8pO"></div>
          <div class="mm-msg" id="t8pMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="t8pNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>ТС или ТП</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Вода, воздух, до 400–500 °C</b></td><td>ТС (Pt100, Pt1000): точнее, проще; платина класса B — до +660 °C</td></tr>
              <tr><td><b>Печи, выше 500 °C</b></td><td>ТП (K, L): выдерживает жар, быстрее (спай крошечный), но грубее</td></tr>
              <tr><td><b>Удлинить ТП</b></td><td>только компенсационным проводом её типа, «+» к «+»</td></tr>
              <tr><td><b>Проверка ТП</b></td><td>на столе: подогреть рукой — растут; падают — полярность. Смонтированную — сверить с эталонным термометром, не греть</td></tr>
              <tr><td><b>Горячо, а видит комнату</b></td><td>КЗ термопары или провода: прибор видит свой холодный спай (РЭ ТРМ202, п. 6.3)</td></tr>
              <tr><td><b>4–20 мА в головке</b></td><td>НПТ меряет на месте; дальше — обычная медь, её омы не мешают, пока хватает вольт (Т8.2)</td></tr>
              <tr><td><b>Точность</b></td><td>ТП K класс 2 — ±2,5 °C до 333 °C (ГОСТ Р 8.585-2001, прил. В); Pt100 класс A при 100 °C — ±0,35 °C</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Удлинили медью — ошибка: <button type="button" class="preset" data-zk="tcCu">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Гильза и безопасность</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Датчик — в гильзе</b><span>термометры на трубопроводе — в гильзах (СП 510.1325800.2022, п. 12.14), датчики — по проекту; вынуть датчик без сброса давления — если гильза цела, эксплуатация с разрешения дежурного</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>До дна и не мельче паспорта</b><span>ОВЕН ДТС Ø 8 мм — от 60–65 мм; масло в гильзу — если велит паспорт. Иначе занижает и запаздывает</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Выкрутить гильзу</b><span>резьбовая гильза держит давление — только слесарь, давление сброшено; вода из головки — затянуть и сбросить</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Голой рукой за головку</b><span>на горячей трубе — ожог</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мерить в шкафу без распоряжения</b><span>шкаф с 230 В — электроустановка (Т8.1)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="rashod">
        <details class="acc" data-acc="rashod">
          <summary><span class="acc-t"><span class="eyebrow">Т8.5 · разделы 1–2 из 4 · расходомеры</span>
          <h2>Расходомеры: что «чувствует» прибор и где его ставить</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Электромагнитный — для проводящей воды, вихреакустический и ультразвуковой — где проводимости нет, крыльчатка — квартира и дом.</b>
          Любому нужны прямые участки и полная труба: у ПРЭМ и «Метран» после насоса или клапана — 10 Ду, у других бывает больше — паспорт.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Расход, объём</b></td><td>сколько за единицу времени (м³/ч) и сколько всего (м³ — показание счётчика)</td></tr>
            <tr><td><b>Ду, DN</b></td><td>диаметр условный трубы в мм; прямые участки меряют в Ду: Ду 50 × 10 = 500 мм</td></tr>
            <tr><td><b>ЭДС</b></td><td>напряжение, которое «рождается» само: в воде, движущейся в магнитном поле</td></tr>
            <tr><td><b>мкСм/см</b></td><td>микросименс на сантиметр — электропроводность воды</td></tr>
            <tr><td><b>ПРЭМ</b></td><td>электромагнитный расходомер «Теплоком» — пример паспорта с прямыми участками</td></tr>
            <tr><td><b>ТС</b></td><td>термосопротивление (Т8.4): его гильза перед расходомером — тоже помеха</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации прибора — там прямые участки и пороги</td></tr>
            <tr><td><b>ХВС, ИТП</b></td><td>холодное водоснабжение; индивидуальный тепловой пункт дома (Т8.1)</td></tr>
            <tr><td><b>КВСХ</b></td><td>комбинированный счётчик холодной воды: турбинный + крыльчатый, Ду 50–150, на ввод</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: четыре принципа</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Четыре принципа. Крыльчатка: обороты пропорциональны объёму, механика, фильтр перед ней. Электромагнитный: ЭДС в магнитном поле, без движущихся частей, нужна проводимость. Вихревой: частота вихрей за телом обтекания, длинные прямые участки. Ультразвуковой: звук по потоку и против, разница времени, полная труба без газа.">
            <line x1="20" y1="24" x2="750" y2="24" stroke="var(--muted)" stroke-width="2"/><text class="t m mu" x="680" y="18">поток →</text>
            <rect class="box" x="20" y="40" width="175" height="140" rx="6"/><text class="t b" x="107" y="66" text-anchor="middle">КРЫЛЬЧАТКА</text>
            <text class="t m" x="107" y="96" text-anchor="middle">обороты ~ объём</text><text class="t m mu" x="107" y="122" text-anchor="middle">механика, дёшево</text><text class="t m mu" x="107" y="148" text-anchor="middle">фильтр перед ней</text>
            <rect class="box" x="205" y="40" width="175" height="140" rx="6" style="stroke:var(--gold)"/><text class="t b" x="292" y="66" text-anchor="middle">ЭЛЕКТРОМАГНИТ.</text>
            <text class="t m" x="292" y="96" text-anchor="middle">ЭДС в поле магнита</text><text class="t m mu" x="292" y="122" text-anchor="middle">нет движ. частей</text><text class="t m" x="292" y="148" text-anchor="middle" style="fill:var(--warn)">нужна проводимость</text>
            <rect class="box" x="390" y="40" width="175" height="140" rx="6"/><text class="t b" x="477" y="66" text-anchor="middle">ВИХРЕВОЙ</text>
            <text class="t m" x="477" y="96" text-anchor="middle">частота вихрей</text><text class="t m mu" x="477" y="122" text-anchor="middle">за телом обтекания</text><text class="t m" x="477" y="148" text-anchor="middle" style="fill:var(--warn)">длинные прямые</text>
            <rect class="box" x="575" y="40" width="175" height="140" rx="6"/><text class="t b" x="662" y="66" text-anchor="middle">УЛЬТРАЗВУК</text>
            <text class="t m" x="662" y="96" text-anchor="middle">звук по и против</text><text class="t m mu" x="662" y="122" text-anchor="middle">разница времени</text><text class="t m" x="662" y="148" text-anchor="middle" style="fill:var(--warn)">полная труба</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой расходомер</h4></summary>
          <p class="note" style="margin:0 0 12px">Опиши среду и место — увидишь, какие приборы подойдут и почему. Это ориентир; окончательно — проект и паспорт.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что течёт</span><div class="seg" id="r8kM">
                <button type="button" data-v="w" aria-pressed="true">Вода: ХВС, отопление</button><button type="button" data-v="d" aria-pressed="false">Дистиллят, конденсат</button><button type="button" data-v="s" aria-pressed="false">Стоки</button><button type="button" data-v="o" aria-pressed="false">Масло, топливо</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Труба</span><div class="seg" id="r8kD">
                <button type="button" data-v="s" aria-pressed="true">Ду 15–40</button><button type="button" data-v="b" aria-pressed="false">Ду 50 и больше</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Прямые участки</span><div class="seg" id="r8kL">
                <button type="button" data-v="y" aria-pressed="true">Место есть</button><button type="button" data-v="n" aria-pressed="false">Места мало</button></div></div>
            </div>
            <div>
              <ul class="mistakes" id="r8kList" aria-live="polite" aria-label="Подходящие расходомеры"></ul>
              <div class="mm-msg" id="r8kMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: хватит ли прямой трубы</h4></summary>
          <p class="note" style="margin:0 0 12px">Прибор, что стоит перед ним и Ду — увидишь, сколько прямой трубы нужно по паспорту.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Прибор</span><div class="seg" id="r8pT">
                <button type="button" data-v="prem" aria-pressed="true">ПРЭМ</button><button type="button" data-v="metran" aria-pressed="false">Метран-300ПР</button><button type="button" data-v="kvsh" aria-pressed="false">КВСХ (комбинир.)</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Перед прибором стоит</span><div class="seg" id="r8pB">
                <button type="button" data-v="a" aria-pressed="true">Шаровой кран, переход</button><button type="button" data-v="b" aria-pressed="false">Колено, фильтр, гильза ТС</button><button type="button" data-v="c" aria-pressed="false">Клапан, насос</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Ду трубы</span><div class="seg" id="r8pD">
                <button type="button" data-v="15" aria-pressed="false">15</button><button type="button" data-v="25" aria-pressed="false">25</button><button type="button" data-v="50" aria-pressed="true">50</button><button type="button" data-v="80" aria-pressed="false">80</button><button type="button" data-v="100" aria-pressed="false">100</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="r8pX">Прямая труба до прибора: <b id="r8pXv"></b></label><input id="r8pX" type="range" min="0" max="1500" step="25" value="300"></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="r8pN"></b><span>нужно до</span></div>
                <div><b id="r8pA"></b><span>нужно после</span></div>
                <div><b id="r8pH"></b><span>есть до</span></div>
              </div>
              <div class="mm-msg" id="r8pMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что где ставят</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Квартира, дом</b></td><td>крыльчатый: дёшево; фильтр перед ним, положение — по паспорту</td></tr>
              <tr><td><b>Ввод ХВС в здание</b></td><td>комбинированный (КВСХ, Ду 50–150): объём — сумма двух счётчиков, только горизонтально (РЭ КВСХ)</td></tr>
              <tr><td><b>ИТП, теплосчётчик</b></td><td>электромагнитный: проводимость от 5–10 мкСм/см (РЭ «ВЗЛЁТ ЭР», ПРЭМ)</td></tr>
              <tr><td><b>Дистиллят, конденсат</b></td><td>вихреакустический «Метран-300ПР» или ультразвук; электромагнитный — нет</td></tr>
              <tr><td><b>Пар, газ</b></td><td>перепад на диафрагме (Т8.3; ГОСТ 8.586) или вихревой в исполнении для этой среды (общая практика)</td></tr>
              <tr><td><b>Полная труба</b></td><td>не в верхней точке и не на свободном сливе; наверху — воздухоотводчик (ПРЭМ, п. 6.2.1)</td></tr>
              <tr><td><b>Выравнивающий проводник</b></td><td>внешние цепи к нему не подключать — экран тоже (ПРЭМ, п. 6.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Электромагнитный на дистилляте</b><span>нет проводимости — ноль или «плавает»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сразу за насосом</b><span>поток закручен — у ПРЭМ и «Метран» 10 Ду прямой трубы, у других бывает больше — паспорт</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>В верхней точке</b><span>воздух — показания пропадают</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Стрелка против потока</b><span>обратный поток или ноль (РЭ «ВЗЛЁТ ЭР», п. 2.3.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Снимать прибор под давлением</b><span>только без давления и без питания — и это сантехник (РЭ)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="uchet">
        <details class="acc" data-acc="uchet">
          <summary><span class="acc-t"><span class="eyebrow">Т8.5 · разделы 3–4 из 4 · сигнал и узел учёта</span>
          <h2>Импульсы, RS-485, M-Bus и узел учёта тепла и воды</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Объём = вес импульса × число импульсов.</b> Вес во входе — как в паспорте счётчика. Узел учёта пломбирует снабжающая
          организация: подключаться — только через предусмотренный выход, пломбы не трогать.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>л/имп</b></td><td>вес импульса: литров на один импульс — из паспорта</td></tr>
            <tr><td><b>DI</b></td><td>дискретный вход контроллера (Т8.1): считает замыкания</td></tr>
            <tr><td><b>M-Bus</b></td><td>шина счётчиков (EN 13757): питание и данные по одной паре</td></tr>
            <tr><td><b>Вычислитель</b></td><td>«мозг» узла учёта: импульсы и омы → Гкал, архив, RS-485</td></tr>
            <tr><td><b>Гкал</b></td><td>гигакалория — единица тепла в счетах; 1 Гкал/ч ≈ 1163 кВт</td></tr>
            <tr><td><b>ПП № 1034, № 776</b></td><td>правила коммерческого учёта тепла и воды (постановления Правительства РФ)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: узел учёта тепла</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Подача: датчик температуры t1 и расходомер G1. Обратка: датчик t2 и расходомер G2. Импульсы и омы идут в вычислитель, он считает тепло по массе и разнице температур, хранит архив; наружу — RS-485, M-Bus или модем в диспетчерскую. Пломбы снабжающей организации — на датчиках, разъёмах и крышке вычислителя.">
            <line x1="20" y1="50" x2="500" y2="50" stroke="var(--bad)" stroke-width="4"/><text class="t b" x="20" y="36" style="fill:var(--bad)">ПОДАЧА</text>
            <line x1="20" y1="150" x2="500" y2="150" stroke="var(--ok)" stroke-width="4"/><text class="t b" x="20" y="176" style="fill:var(--ok)">ОБРАТКА</text>
            <rect x="110" y="36" width="60" height="28" rx="4" fill="var(--bg)" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="140" y="55" text-anchor="middle">ТС t1</text>
            <rect x="240" y="36" width="70" height="28" rx="4" fill="var(--bg)" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="275" y="55" text-anchor="middle">G1</text>
            <rect x="110" y="136" width="60" height="28" rx="4" fill="var(--bg)" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="140" y="155" text-anchor="middle">ТС t2</text>
            <rect x="240" y="136" width="70" height="28" rx="4" fill="var(--bg)" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="275" y="155" text-anchor="middle">G2</text>
            <path d="M140 64 L140 90 L540 90 M275 64 L275 90 M140 136 L140 110 L540 110 M275 136 L275 110" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>
            <rect class="box" x="540" y="56" width="220" height="90" rx="6"/><text class="t b" x="650" y="82" text-anchor="middle">ВЫЧИСЛИТЕЛЬ</text>
            <text class="t m" x="650" y="106" text-anchor="middle">Q ≈ G × (t1 − t2)</text><text class="t m mu" x="650" y="130" text-anchor="middle">архив, часы, пломбы</text>
            <text class="t m" x="540" y="176">→ RS-485 / M-Bus / модем</text>
            <circle cx="26" cy="206" r="6" fill="var(--gold)"/><text class="t m mu" x="40" y="211">пломбы снабжающей организации: датчики, разъёмы линий связи, крышка вычислителя</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: импульсы и узел учёта</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="r8qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="r8qO"></div>
          <div class="mm-msg" id="r8qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="r8qNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Как снять показания</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Импульсы</b></td><td>сухой контакт (геркон) или открытый коллектор → DI; вес — как в паспорте</td></tr>
              <tr><td><b>Частота</b></td><td>пассивный выход на ВКТ-9 — до 16 Гц, импульс ≥ 50 мс (РЭ, табл. 2.1); геркон КВСХд — до 1 Гц, 50 В, 100 мА; считай при наибольшем расходе</td></tr>
              <tr><td><b>Кабель геркона</b></td><td>удлинять до 30 м (≥ 0,75 мм²), укорачивать — нельзя (РЭ КВСХ)</td></tr>
              <tr><td><b>Выход занят</b></td><td>идёт на вычислитель — параллельно не цепляться: данные с вычислителя или со второго выхода</td></tr>
              <tr><td><b>4–20 мА</b></td><td>мгновенный расход для регулирования; объём из него — хуже</td></tr>
              <tr><td><b>RS-485, Modbus</b></td><td>всё сразу и архив (Т5.1); «BOLID» СВ-15 — 2400 бит/с, 8E1</td></tr>
              <tr><td><b>M-Bus</b></td><td>пара для счётчиков: концентратор питает и опрашивает; с RS-485 не смешивать — на паре M-Bus десятки вольт, RS-485 терпит −7…+12 В</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Импульсы → расход: <button type="button" class="preset" data-zk="impQ">Посчитать</button> · Тепло: <button type="button" class="preset" data-zk="qHeat">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Пломбы и что можно</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Через предусмотренный выход</b><span>импульсы, RS-485, M-Bus, модем — без вскрытия пломб</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сверять с прибором</b><span>разошлись данные — верен прибор (ПП № 1034, п. 34)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Кабель — при снятом питании</b><span>в шкафу — по распоряжению и с группой по электробезопасности (Т8.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Снять крышку вычислителя</b><span>пломба сорвана — узел «вышел из строя» (ПП № 1034, п. 75). У ВКТ-9 RS-485 внутри, под пломбами — только с представителем ТСО</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Частый опрос с батарейного вычислителя</b><span>интерфейс дольше 5 ч в месяц — только с модулем питания (РЭ ВКТ-9)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Свой кабель по линиям датчиков узла</b><span>повреждённые линии связи — тоже выход из строя</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Поменять один ТС из пары</b><span>датчики подачи и обратки — подобранная пара</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="armatura">
        <details class="acc" data-acc="armatura">
          <summary><span class="acc-t"><span class="eyebrow">Т8.6 · разделы 1–2 из 4 · арматура и приводы</span>
          <h2>Задвижка, клапан, Kvs и электроприводы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Задвижка — «открыто — закрыто», клапан — регулирует.</b> Пропускает Kvs, а не Ду. Трёхпозиционный привод: «больше —
          меньше — стоп», положение контроллер считает по времени хода; аналоговый: 0–10 В или 4–20 мА и обратная связь.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Запорная, регулирующая</b></td><td>перекрывает «да — нет» / меняет расход плавно (ГОСТ 24856-2014, пп. 3.1.1, 3.1.5)</td></tr>
            <tr><td><b>Kv, Kvs</b></td><td>м³/ч воды при перепаде 1 бар: при данном открытии / полностью открытый</td></tr>
            <tr><td><b>DO, AO</b></td><td>дискретный и аналоговый выход контроллера (Т8.1)</td></tr>
            <tr><td><b>Y, X</b></td><td>сигнал управления и обратная связь привода (так у Danfoss)</td></tr>
            <tr><td><b>Ду, ИТП</b></td><td>диаметр условный трубы (Т8.5); индивидуальный тепловой пункт (Т8.1)</td></tr>
            <tr><td><b>КМ, SQ</b></td><td>пускатель (Т7.8); концевой или моментный выключатель привода задвижки</td></tr>
            <tr><td><b>SP, SN</b></td><td>у AME: питание ~24 В и общий 0 В</td></tr>
            <tr><td><b>РЭ</b></td><td>руководство по эксплуатации (паспорт)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: два способа управлять клапаном</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Трёхпозиционный привод: выход контроллера «больше» на клемму 1, «меньше» на клемму 3, общий на N; нет команды — привод стоит; положение контроллер считает по времени. Аналоговый привод: выход 0–10 вольт или 4–20 миллиампер на вход Y, питание 24 вольта, обратная связь X возвращается в контроллер; привод сам держит положение.">
            <text class="t b" x="20" y="24">ТРЁХПОЗИЦИОННЫЙ (24 или 230 В)</text>
            <rect class="box" x="20" y="40" width="110" height="100" rx="6"/><text class="t m" x="75" y="94" text-anchor="middle">DO1 / DO2</text>
            <line x1="130" y1="62" x2="270" y2="62" stroke="var(--ok)" stroke-width="2"/><text class="t m" x="140" y="56" style="fill:var(--ok)">«больше» → 1</text>
            <line x1="130" y1="92" x2="270" y2="92" stroke="var(--bad)" stroke-width="2"/><text class="t m" x="140" y="86" style="fill:var(--bad)">«меньше» → 3</text>
            <line x1="130" y1="122" x2="270" y2="122" stroke="var(--muted)" stroke-width="2"/><text class="t m mu" x="140" y="116">общий → N</text>
            <rect x="270" y="40" width="100" height="100" rx="6" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="320" y="94" text-anchor="middle">ПРИВОД</text>
            <text class="t m mu" x="20" y="170">нет команды — стоит на месте</text><text class="t m mu" x="20" y="194">положение — по времени хода</text>
            <text class="t b" x="430" y="24">АНАЛОГОВЫЙ (24 В)</text>
            <rect class="box" x="430" y="40" width="100" height="100" rx="6"/><text class="t m" x="480" y="94" text-anchor="middle">AO</text>
            <line x1="530" y1="62" x2="660" y2="62" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="538" y="56" style="fill:var(--gold)">Y 0–10 В</text>
            <line x1="530" y1="92" x2="660" y2="92" stroke="var(--muted)" stroke-width="2"/><text class="t m mu" x="538" y="86">SP ~24 В, SN 0 В</text>
            <line x1="530" y1="122" x2="660" y2="122" stroke="var(--ok)" stroke-width="2" stroke-dasharray="6 4"/><text class="t m" x="538" y="116" style="fill:var(--ok)">← X обр. связь</text>
            <rect x="660" y="40" width="100" height="100" rx="6" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="710" y="94" text-anchor="middle">ПРИВОД</text>
            <text class="t m mu" x="430" y="170">5 В = середина (0–10 В)</text><text class="t m mu" x="430" y="194">привод сам держит и сообщает</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: арматура и приводы</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="v8qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="v8qO"></div>
          <div class="mm-msg" id="v8qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="v8qNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Задвижка, клапан, кран</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Задвижка</b></td><td>клин поперёк потока; «открыто — закрыто», большие Ду, пожарные линии (ГОСТ 24856, п. 4.1)</td></tr>
              <tr><td><b>Клапан</b></td><td>тарелка вдоль потока, к седлу; регулирует (п. 4.2)</td></tr>
              <tr><td><b>Кран</b></td><td>шар или пробка поворачивается на 90° (п. 4.3)</td></tr>
              <tr><td><b>Kvs</b></td><td>Kv = Q ÷ √ΔP; берут Kvs ≥ 1,2 · Kv (паспорт Danfoss VM2/VB2)</td></tr>
              <tr><td><b>Привод задвижки</b></td><td>КМ1/КМ2 (реверс, Т7.8), концевые SQ1/SQ2, моментные SQ3/SQ4, маховик</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Kv и Kvs: <button type="button" class="preset" data-zk="kvV">Посчитать</button> · Время хода: <button type="button" class="preset" data-zk="tHod">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Регулируют задвижкой</b><span>клин бьёт и изнашивается — регулируют клапаном</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Kvs «с запасом»</b><span>регулирует первыми процентами — контур качается (Т8.7)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не вписали время хода</b><span>проценты трёхпозиционного привода на экране врут (ТРМ212: V.Mot)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Перепутали «больше» и «меньше»</b><span>контроллер открывает — клапан закрывается</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>DIP «напряжение», а сигнал 4–20 мА</b><span>привод не понимает команду</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="nonz">
        <details class="acc" data-acc="nonz">
          <summary><span class="acc-t"><span class="eyebrow">Т8.6 · разделы 3–4 из 4 · НО, НЗ и проверка</span>
          <h2>Куда встанет клапан без питания и как проверить привод</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>«Нормально» — значит без энергии.</b> Без пружины привод стоит, где был; с пружиной — едет до упора, а откроется или
          закроется поток — решает пара привод + клапан. НЗ-клапан — не НЗ-контакт.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>НО, НЗ</b></td><td>нормально открытая / закрытая арматура: куда уходит без энергии (ГОСТ 24856-2014, пп. 5.11.3, 5.11.4). У противопожарного клапана вентиляции — положение без пожара (СП 7.13130, п. 3.8; Т4.10)</td></tr>
            <tr><td><b>МИМ</b></td><td>мембранный исполнительный механизм — пневмопривод: воздух и пружина</td></tr>
            <tr><td><b>Позиционер</b></td><td>4–20 мА → воздух в привод; держит шток по обратной связи (ГОСТ 24856, п. 11.20)</td></tr>
            <tr><td><b>ГВС</b></td><td>горячее водоснабжение</td></tr>
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы</td></tr>
            <tr><td><b>СП</b></td><td>свод правил (СП 485, СП 10 — пожарный водопровод)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что делает привод без питания</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 190" role="img" aria-label="Трёхпозиционный без пружины — стоит, где был. Привод с возвратной пружиной — шток до упора; откроется или закроется — зависит от клапана. Соленоидный: НЗ без тока закрыт, НО открыт. Пневмоклапан: НЗ — воздух открывает, без воздуха закрыт; НО — воздух закрывает, без воздуха открыт.">
            <rect class="box" x="20" y="20" width="175" height="150" rx="6"/><text class="t b" x="107" y="46" text-anchor="middle">БЕЗ ПРУЖИНЫ</text>
            <text class="t m" x="107" y="80" text-anchor="middle" style="fill:var(--warn)">стоит, где был</text><text class="t m mu" x="107" y="106" text-anchor="middle">«замер на 40 %»</text><text class="t m mu" x="107" y="132" text-anchor="middle">трёхпозиционный</text>
            <rect class="box" x="205" y="20" width="175" height="150" rx="6" style="stroke:var(--gold)"/><text class="t b" x="292" y="46" text-anchor="middle">С ПРУЖИНОЙ</text>
            <text class="t m" x="292" y="80" text-anchor="middle">шток до упора</text><text class="t m mu" x="292" y="106" text-anchor="middle">за секунды</text><text class="t m" x="292" y="132" text-anchor="middle" style="fill:var(--warn)">куда — по клапану</text>
            <rect class="box" x="390" y="20" width="175" height="150" rx="6"/><text class="t b" x="477" y="46" text-anchor="middle">СОЛЕНОИД</text>
            <text class="t m" x="477" y="80" text-anchor="middle" style="fill:var(--ok)">НЗ: без тока закрыт</text><text class="t m" x="477" y="106" text-anchor="middle">НО: без тока открыт</text><text class="t m mu" x="477" y="132" text-anchor="middle">газ — НЗ</text>
            <rect class="box" x="575" y="20" width="175" height="150" rx="6"/><text class="t b" x="662" y="46" text-anchor="middle">ПНЕВМО (МИМ)</text>
            <text class="t m" x="662" y="80" text-anchor="middle" style="fill:var(--ok)">НЗ: воздух открыв.</text><text class="t m" x="662" y="106" text-anchor="middle">НО: воздух закрыв.</text><text class="t m mu" x="662" y="132" text-anchor="middle">нет воздуха — пружина</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: куда встанет клапан при пропаже питания</h4></summary>
          <p class="note" style="margin:0 0 12px">Привод, клапан, что пропало и где стоит — увидишь, куда пойдёт клапан и безопасно ли это.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Привод</span><div class="seg" id="v8fA">
                <button type="button" data-v="3p" aria-pressed="true">Трёхпозиционный без пружины</button><button type="button" data-v="su" aria-pressed="false">Аналоговый с пружиной: шток втягивается (SU)</button><button type="button" data-v="sd" aria-pressed="false">Аналоговый с пружиной: шток выдвигается (SD)</button><button type="button" data-v="nc" aria-pressed="false">Соленоид НЗ</button><button type="button" data-v="no" aria-pressed="false">Соленоид НО</button><button type="button" data-v="pc" aria-pressed="false">Пневмо НЗ</button><button type="button" data-v="po" aria-pressed="false">Пневмо НО</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Клапан (для привода с пружиной)</span><div class="seg" id="v8fV">
                <button type="button" data-v="in" aria-pressed="true">Шток втянут — открыт (как VB2)</button><button type="button" data-v="out" aria-pressed="false">Шток втянут — закрыт (как VZ: проход A → AB)</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что пропало</span><div class="seg" id="v8fE">
                <button type="button" data-v="pwr" aria-pressed="true">Питание</button><button type="button" data-v="sig" aria-pressed="false">Сигнал управления</button><button type="button" data-v="air" aria-pressed="false">Воздух</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Где стоит</span><div class="seg" id="v8fU">
                <button type="button" data-v="gvs" aria-pressed="true">Теплоноситель ГВС</button><button type="button" data-v="frz" aria-pressed="false">Калорифер зимой</button><button type="button" data-v="gas" aria-pressed="false">Газ к горелке</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="v8fP"></b><span>клапан</span></div>
                <div><b id="v8fS"></b><span>безопасно</span></div>
              </div>
              <div class="mm-msg" id="v8fMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Проверка привода на ПНР</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1. Подготовить</b></td><td>дежурному, контур в ручной режим, среду (пар) перекрыть (паспорт AME 13SU)</td></tr>
              <tr><td><b>2. Подключить</b></td><td>при снятом питании; AME 13SU — «только 24 В!»; 230 В — электроустановка; подал питание — AME сам едет по ходу (самоподстройка)</td></tr>
              <tr><td><b>3. Ход</b></td><td>0, 50, 100 % — шток и обратная связь X; «больше» открывает; время хода = как в контроллере</td></tr>
              <tr><td><b>4. Без питания</b></td><td>снять питание и оборвать сигнал — куда пошёл клапан? Как в проекте (НО/НЗ)?</td></tr>
              <tr><td><b>5. Вернуть</b></td><td>протокол ПНР, контур в автомат, доложить</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Любой привод закроет»</b><span>трёхпозиционный без пружины стоит, где был</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Смотрят только на привод</b><span>поток откроет или закроет — решает клапан (AME 13SU + VB2 — откроет)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>НЗ-клапан = НЗ-контакт</b><span>клапан «закрыт», контакт «замкнут» (Т1.8)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Отпустить ключ ручного режима</b><span>пружина резко провернёт его назад — держать, руки от штока</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Крутить вручную под напряжением</b><span>ручное — при отключённом питании; потом доехать до края</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Гонять» пожарную задвижку</b><span>противопожарная система — с разрешения и записью (Т6.4, Т8.1)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="regul">
        <details class="acc" data-acc="regul">
          <summary><span class="acc-t"><span class="eyebrow">Т8.7 · разделы 1–2 из 4 · вкл-выкл и ПИД</span>
          <h2>Двухпозиционный регулятор и ПИД простыми словами</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Вкл-выкл ходит «пилой» вокруг уставки, гистерезис бережёт реле.</b> ПИД даёт плавный выход: П — по ошибке
          сейчас, И — добирает остаток, Д — тормозит по скорости. Только П при нагреве — ниже уставки.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>E</b></td><td>ошибка: уставка − измеренное (РЭ ОВЕН ТРМ210, п. 7.7.1)</td></tr>
            <tr><td><b>HYSt</b></td><td>гистерезис у ОВЕН: зона вокруг уставки, где выход не переключается</td></tr>
            <tr><td><b>ПИД, П, И, Д</b></td><td>пропорционально-интегрально-дифференциальный регулятор и его три части</td></tr>
            <tr><td><b>Xp, Kp</b></td><td>полоса пропорциональности (ошибка, при которой П = 100 %) и усиление; Xp = 100 / Kp</td></tr>
            <tr><td><b>τи (Ti), τд (Td)</b></td><td>постоянные интегрирования и дифференцирования, секунды</td></tr>
            <tr><td><b>σ</b></td><td>перерегулирование: на сколько процентов проскочили уставку</td></tr>
            <tr><td><b>ТЭН, ГВС, ИТП</b></td><td>трубчатый электронагреватель; горячее водоснабжение; тепловой пункт дома (Т8.1)</td></tr>
            <tr><td><b>РЭ, ТАУ</b></td><td>руководство по эксплуатации; теория автоматического управления (учебник ТПУ)</td></tr>
            <tr><td><b>ΣE, ΔE, Δt</b></td><td>сумма ошибок; изменение ошибки между измерениями; время между ними</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: три части ПИД</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Ошибка E — уставка минус измеренное — идёт в три части. П: сколько промахнулись сейчас, E делить на Xp. И: сколько промаха накопилось. Д: как быстро меняется промах. Их сумма — выход 0–100 процентов на клапан.">
            <rect class="box" x="20" y="80" width="150" height="60" rx="6"/><text class="t m" x="95" y="106" text-anchor="middle">E = уставка − T</text><text class="t m mu" x="95" y="128" text-anchor="middle">ошибка</text>
            <line x1="170" y1="110" x2="210" y2="110" stroke="var(--muted)" stroke-width="2"/>
            <line x1="210" y1="40" x2="210" y2="180" stroke="var(--muted)" stroke-width="2"/>
            <line x1="210" y1="40" x2="240" y2="40" stroke="var(--muted)" stroke-width="2"/><line x1="210" y1="110" x2="240" y2="110" stroke="var(--muted)" stroke-width="2"/><line x1="210" y1="180" x2="240" y2="180" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="240" y="15" width="300" height="50" rx="6"/><text class="t b" x="255" y="38">П</text><text class="t m" x="285" y="38">промах сейчас: E ÷ Xp</text><text class="t m mu" x="285" y="56">резче — Xp меньше</text>
            <rect class="box" x="240" y="85" width="300" height="50" rx="6"/><text class="t b" x="255" y="108">И</text><text class="t m" x="285" y="108">копит промах, добирает</text><text class="t m mu" x="285" y="126">быстрее — τи меньше</text>
            <rect class="box" x="240" y="155" width="300" height="50" rx="6"/><text class="t b" x="255" y="178">Д</text><text class="t m" x="285" y="178">скорость промаха: ΔE/Δt</text><text class="t m mu" x="285" y="196">шум — дёргает</text>
            <line x1="540" y1="40" x2="580" y2="110" stroke="var(--muted)" stroke-width="2"/><line x1="540" y1="110" x2="580" y2="110" stroke="var(--muted)" stroke-width="2"/><line x1="540" y1="180" x2="580" y2="110" stroke="var(--muted)" stroke-width="2"/>
            <circle cx="595" cy="110" r="15" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t b" x="595" y="116" text-anchor="middle">Σ</text>
            <line x1="610" y1="110" x2="650" y2="110" stroke="var(--gold)" stroke-width="2"/>
            <rect x="650" y="80" width="130" height="60" rx="6" fill="none" stroke="var(--gold)" stroke-width="2"/><text class="t m" x="715" y="106" text-anchor="middle">выход Y</text><text class="t m mu" x="715" y="128" text-anchor="middle">0…100 %</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: вкл-выкл и гистерезис</h4></summary>
          <p class="note" style="margin:0 0 12px">Уставка 60 °C, нагрев, датчик шумит ±0,5 °C. Двигай гистерезис — смотри «пилу» и сколько раз в час щёлкает пускатель. Модель учебная.</p>
          <div class="ctl">
            <div><span class="lbl">Объект</span><div class="seg" id="g8hI">
              <button type="button" data-v="f" aria-pressed="true">Быстрый (бойлер)</button><button type="button" data-v="s" aria-pressed="false">Инерционный (бак, длинная труба)</button></div></div>
            <div style="margin-top:10px"><label class="lbl" for="g8hH">Гистерезис HYSt: <b id="g8hHv"></b></label><input id="g8hH" type="range" min="0" max="3" step="0.5" value="1"></div>
          </div>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="График температуры за последние 10 минут и состояние нагревателя: включён или выключен.">
            <line x1="50" y1="20" x2="50" y2="200" stroke="var(--muted)"/><line x1="50" y1="200" x2="590" y2="200" stroke="var(--muted)"/>
            <line x1="50" y1="110" x2="590" y2="110" stroke="var(--gold)" stroke-dasharray="6 4"/><text class="t m" x="600" y="115" style="fill:var(--gold)">уставка 60</text>
            <text class="t m mu" x="10" y="25">70</text><text class="t m mu" x="10" y="205">50</text>
            <polyline id="g8hHi" fill="none" stroke="var(--muted)" stroke-dasharray="3 4" points=""/><polyline id="g8hLo" fill="none" stroke="var(--muted)" stroke-dasharray="3 4" points=""/>
            <polyline id="g8hT" fill="none" stroke="var(--bad)" stroke-width="2" points=""/>
            <polyline id="g8hO" fill="none" stroke="var(--ok)" stroke-width="2" points=""/>
            <text class="t m" x="600" y="45" style="fill:var(--bad)">температура</text><text class="t m" x="600" y="232" style="fill:var(--ok)">ТЭН вкл / выкл</text>
            <text class="t m mu" x="50" y="248">последние 10 минут</text>
          </svg></div>
          <div class="readout" aria-live="polite">
            <div><b id="g8hP"></b><span>«пила»</span></div>
            <div><b id="g8hN"></b><span>включений в час</span></div>
          </div>
          <div class="mm-msg" id="g8hMsg" aria-live="polite"></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: ползунки П, И, Д и график</h4></summary>
          <p class="note" style="margin:0 0 12px">Учебная модель ГВС: греем с 20 до 60 °C, на 300-й секунде открыли краны. Красное — температура, зелёное — выход на клапан, %.</p>
          <div class="ctl">
            <div><span class="lbl">Готовые настройки</span><div class="seg" id="g8pM">
              <button type="button" data-v="p" aria-pressed="false">Только П</button><button type="button" data-v="pi" aria-pressed="false">ПИ</button><button type="button" data-v="pid" aria-pressed="true">ПИД</button><button type="button" data-v="osc" aria-pressed="false">Слишком резко</button></div></div>
            <div style="margin-top:10px"><label class="lbl" for="g8pXp">Xp (П): <b id="g8pXpv"></b> — меньше = резче</label><input id="g8pXp" type="range" min="3" max="60" step="1" value="15"></div>
            <div style="margin-top:10px"><label class="lbl" for="g8pTi">τи (И): <b id="g8pTiv"></b> — 0 = выключена</label><input id="g8pTi" type="range" min="0" max="200" step="5" value="35"></div>
            <div style="margin-top:10px"><label class="lbl" for="g8pTd">τд (Д): <b id="g8pTdv"></b> — 0 = выключена</label><input id="g8pTd" type="range" min="0" max="30" step="1" value="5"></div>
          </div>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="График за 10 минут: температура и выход регулятора на клапан, в процентах. Пунктир — уставка 60 градусов. Вертикальная линия на 300-й секунде — открыли краны.">
            <line x1="50" y1="20" x2="50" y2="200" stroke="var(--muted)"/><line x1="50" y1="200" x2="590" y2="200" stroke="var(--muted)"/>
            <line x1="50" y1="92" x2="590" y2="92" stroke="var(--gold)" stroke-dasharray="6 4"/><text class="t m" x="600" y="97" style="fill:var(--gold)">уставка 60 °C</text>
            <line x1="320" y1="20" x2="320" y2="200" stroke="var(--muted)" stroke-dasharray="3 4"/><text class="t m mu" x="326" y="34">открыли краны</text>
            <text class="t m mu" x="14" y="25">100</text><text class="t m mu" x="20" y="205">0</text><text class="t m mu" x="50" y="222">0 с</text><text class="t m mu" x="560" y="222">600 с</text>
            <polyline id="g8pU" fill="none" stroke="var(--ok)" stroke-width="1.5" points=""/>
            <polyline id="g8pT" fill="none" stroke="var(--bad)" stroke-width="2.5" points=""/>
            <text class="t m" x="600" y="140" style="fill:var(--bad)">температура, °C</text><text class="t m" x="600" y="164" style="fill:var(--ok)">выход на клапан, %</text>
          </svg></div>
          <div class="readout" aria-live="polite">
            <div><b id="g8pO"></b><span>перерегулирование σ</span></div>
            <div><b id="g8pS"></b><span>вышли на 60 ± 1 °C</span></div>
            <div><b id="g8pE"></b><span>ошибка в конце</span></div>
          </div>
          <div class="mm-msg" id="g8pMsg" aria-live="polite"></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Вкл-выкл и ПИД: цифры</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Гистерезис</b></td><td>нагрев: вкл ниже «уставка − HYSt», выкл выше «уставка + HYSt»; завод 1,0 (ТРМ210, п. 7.6)</td></tr>
              <tr><td><b>Формула ОВЕН</b></td><td>Y = (1/Xp)·(E + ΣE·Δt/τи + τд·ΔE/Δt) (ТРМ210, п. 7.7.1)</td></tr>
              <tr><td><b>Заводские ТРМ210</b></td><td>Xp 30, τи 100 с, τд 20 с (табл. А.1)</td></tr>
              <tr><td><b>Пример П</b></td><td>Xp 30 °C, E 3 °C → 10 %; Xp 10 °C → 30 %</td></tr>
              <tr><td><b>σ</b></td><td>(Tмакс − Tуст) ÷ (Tуст − Tнач) × 100, Tуст — где успокоилось; обычно 10–30 % (учебник ТАУ ТПУ, ф. 5.2)</td></tr>
              <tr><td><b>Режим</b></td><td>ТРМ210 по заводу — ПИД (CntL = PID); вкл-выкл — CntL = ONOF, нагрев/охлаждение — OREU</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">П-часть и Kp: <button type="button" class="preset" data-zk="pidP">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Гистерезис 0 «для точности»</b><span>пускатель щёлкает сотни раз в час и горит</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Xp и Kp перепутали</b><span>у ОВЕН больше Xp — мягче, а не резче</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Только П</b><span>при нагреве устанавливается ниже уставки — статическая ошибка</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>τи слишком маленький</b><span>проскакивает уставку и качается</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Д на шумном датчике</b><span>клапан дёргается — в ИТП Д часто 0</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="pidnastr">
        <details class="acc" data-acc="pidnastr">
          <summary><span class="acc-t"><span class="eyebrow">Т8.7 · разделы 3–4 из 4 · выход и настройка</span>
          <h2>ШИМ, «больше — меньше» и настройка ПИД на объекте</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Аналог — привод встаёт сам; ШИМ — ТЭН включён долю времени; трёхпозиционный — импульс = ΔY × время хода.</b>
          Настраивают с разрешения, записав старые параметры, по одному параметру за раз; автонастройку — только где колебания не опасны.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ШИМ, CP</b></td><td>широтно-импульсная модуляция: выход 40 % = включено 40 % времени; CP — период, с</td></tr>
            <tr><td><b>ТТР</b></td><td>твердотельное реле: без контактов, на тиристорах — ему частые включения не страшны</td></tr>
            <tr><td><b>КЗР</b></td><td>клапан запорно-регулирующий с приводом «больше — меньше» (Т8.6)</td></tr>
            <tr><td><b>ΔY</b></td><td>на сколько изменился выход регулятора, доля хода</td></tr>
            <tr><td><b>Тк, A1/A3</b></td><td>период колебаний; первый и третий размах — для ручной настройки</td></tr>
            <tr><td><b>ПНР</b></td><td>пусконаладочные работы</td></tr>
            <tr><td><b>ТЭН, ГВС, ИТП, РЭ</b></td><td>электронагреватель; горячее водоснабжение; тепловой пункт; руководство по эксплуатации</td></tr>
            <tr><td><b>Xp, τи, τд</b></td><td>полоса пропорциональности, постоянные И и Д (раздел выше)</td></tr>
            <tr><td><b>Di, K, τ (ТРМ32)</b></td><td>длительность импульса, коэффициент и постоянная регулятора ГВС</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: три способа выдать «40 %»</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Аналоговый выход: 40 процентов — 10,4 миллиампера, привод встаёт на 40 процентов. ШИМ: период 10 секунд, 4 секунды включено, 6 выключено. Трёхпозиционный: выход вырос на 10 процентов — импульс «больше» на 0,1 от времени хода, 7 секунд при ходе 70 секунд.">
            <rect class="box" x="20" y="20" width="235" height="150" rx="6"/><text class="t b" x="137" y="46" text-anchor="middle">АНАЛОГ</text>
            <text class="t m" x="137" y="80" text-anchor="middle">40 % → 10,4 мА</text><text class="t m mu" x="137" y="106" text-anchor="middle">или 4 В из 0–10</text><text class="t m" x="137" y="132" text-anchor="middle" style="fill:var(--ok)">привод встаёт сам</text>
            <rect class="box" x="275" y="20" width="235" height="150" rx="6" style="stroke:var(--gold)"/><text class="t b" x="392" y="46" text-anchor="middle">ШИМ → ТЭН</text>
            <rect x="300" y="66" width="44" height="20" fill="var(--ok)"/><rect x="344" y="66" width="66" height="20" fill="none" stroke="var(--muted)"/><rect x="410" y="66" width="44" height="20" fill="var(--ok)"/><rect x="454" y="66" width="36" height="20" fill="none" stroke="var(--muted)"/>
            <text class="t m" x="392" y="114" text-anchor="middle">CP 10 с: 4 вкл, 6 выкл</text><text class="t m mu" x="392" y="140" text-anchor="middle">пускатель — CP больше</text>
            <rect class="box" x="530" y="20" width="250" height="150" rx="6"/><text class="t b" x="655" y="46" text-anchor="middle">«БОЛЬШЕ — МЕНЬШЕ»</text>
            <text class="t m" x="655" y="80" text-anchor="middle">было 30 %, надо 40 %</text><text class="t m" x="655" y="106" text-anchor="middle" style="fill:var(--ok)">«больше» 0,1 × 70 = 7 с</text><text class="t m mu" x="655" y="132" text-anchor="middle">время хода — из Т8.6</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: выход и настройка</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="g8qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="g8qO"></div>
          <div class="mm-msg" id="g8qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="g8qNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Выход: цифры</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ШИМ ТРМ210</b></td><td>импульс = Y × CP (п. 5.7); ТТР и тиристоры — CP 1–2 с, реле и пускатель — больше (п. 7.7.2.4)</td></tr>
              <tr><td><b>Трёхпозиционный</b></td><td>импульс = ΔY × время хода; + «больше», − «меньше» (ТРМ212, п. 7.4.1)</td></tr>
              <tr><td><b>ТРМ32, ГВС</b></td><td>Di = 2,5·K·(E + τ·ΔE) мс раз в 6 с — ПИД в приростной форме: E — как И, τ·ΔE — как П (п. 4.5.1); короче 0,3 с — копит; завод: 70 °C, зона 1 °C (табл. Д.1), K 50, τ 5 (табл. Д.4)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">ШИМ: <button type="button" class="preset" data-zk="shimT">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Настройка на ПНР</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>1. До</b></td><td>разрешение дежурного; старые параметры — фото; датчик и клапан проверены; защиты не трогать; в шкафу — по наряду или распоряжению, с группой (Т8.1)</td></tr>
              <tr><td><b>2. Авто</b></td><td>ТРМ210: уставка 0,75–0,85 от допустимой, раскачивает вкл-выкл (п. 7.7.3) — только где колебания не опасны</td></tr>
              <tr><td><b>3. Вручную</b></td><td>Xp 9999, И и Д = 0 → Xp вдвое до первых признаков колебаний → старт τи ≈ Тк/2, уменьшать τи; A3/A1 ≈ 0,1–0,2; не выходит — τд = τи/5 (п. 7.7.5, табл. 7.1)</td></tr>
              <tr><td><b>4. Качается</b></td><td>Xp больше или τи больше; большая Д — τд меньше; по одному и ждать</td></tr>
              <tr><td><b>5. После</b></td><td>по согласованию: скачок уставки вниз или нагрузки → σ, время, ошибка → протокол ПНР; в автомат, доложить</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>ШИМ 1 с на пускатель</b><span>тысячи включений в час — контакты горят</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Зона нечувствительности 0</b><span>привод клапана дёргается без остановки</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Несколько параметров сразу</b><span>не понять, что помогло; старые не записаны — не вернуть</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Автонастройка ГВС днём</b><span>раскачка — горячая вода из крана у людей</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Настраивают ПИД вместо ремонта</b><span>виноват клапан «с запасом» или датчик (Т8.4, Т8.6)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="pogreshn">
        <details class="acc" data-acc="pogreshn">
          <summary><span class="acc-t"><span class="eyebrow">Т8.8 · разделы 1–2 из 4 · погрешность и класс</span>
          <h2>Погрешность, класс точности и погрешность канала</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Класс манометра — от шкалы: ±Δ одинаков везде, а доля от показания внизу шкалы огромна.</b> Погрешности звеньев
          канала складываются: две — арифметически, три и больше — «по корню». Два прибора вправе разойтись на сумму допусков.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Δ, δ, γ</b></td><td>абсолютная (бар, °C), относительная (% от действительного значения — эталона; на практике ≈ от показания), приведённая (% от шкалы) — РМГ 29-2013, пп. 7.10–7.12</td></tr>
            <tr><td><b>XN</b></td><td>нормирующее значение: обычно больший предел шкалы; ноль внутри — больший модуль; условный ноль — разность (ГОСТ 8.401-80)</td></tr>
            <tr><td><b>СИ</b></td><td>средство измерений: манометр, датчик, термометр, счётчик</td></tr>
            <tr><td><b>ВПИ</b></td><td>верхний предел измерений: «10» у манометра 0…10 бар</td></tr>
            <tr><td><b>РМГ, ГОСТ 8.401-80</b></td><td>термины метрологии; классы точности СИ</td></tr>
            <tr><td><b>ГОСТ 22520-85, ГОСТ Р 8.736-2011</b></td><td>датчики давления; обработка результатов измерений (сумма погрешностей)</td></tr>
            <tr><td><b>θ, P</b></td><td>граница погрешности звена из паспорта; P = 0,95 — граница не превышается в 95 случаях из 100</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: один допуск — разная доля</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Шкала манометра 0–10 бар, класс 1,5: допуск плюс-минус 0,15 бар по всей шкале. На 1 бар это 15 процентов от показания, на 6 бар — 2,5 процента, рабочая зона — вторая треть шкалы. На 8 бар — около 1,9 процента, но это выше двух третей шкалы.">
            <rect x="40" y="70" width="700" height="24" rx="4" fill="none" stroke="var(--muted)" stroke-width="2"/>
            <rect x="273" y="70" width="234" height="24" fill="var(--ok)" opacity="0.35"/><text class="t m" x="390" y="62" text-anchor="middle" style="fill:var(--ok)">вторая треть — рабочая зона</text>
            <text class="t m mu" x="40" y="116">0</text><text class="t m mu" x="725" y="116">10 бар</text>
            <line x1="110" y1="64" x2="110" y2="100" stroke="var(--bad)" stroke-width="3"/><text class="t m" x="110" y="140" text-anchor="middle" style="fill:var(--bad)">1 бар: ±15 %</text>
            <line x1="460" y1="64" x2="460" y2="100" stroke="var(--ok)" stroke-width="3"/><text class="t m" x="460" y="140" text-anchor="middle" style="fill:var(--ok)">6 бар: ±2,5 %</text>
            <line x1="600" y1="64" x2="600" y2="100" stroke="var(--warn)" stroke-width="3"/><text class="t m" x="640" y="162" text-anchor="middle" style="fill:var(--warn)">8 бар: ±1,9 % — выше 2/3</text>
            <text class="t b" x="40" y="30">КЛАСС 1,5 НА 0…10 БАР → ±0,15 БАР ВЕЗДЕ</text>
            <text class="t m mu" x="40" y="190">доля от показания = 0,15 ÷ показание × 100</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сколько врёт манометр в этой точке</h4></summary>
          <p class="note" style="margin:0 0 12px">Класс, шкала и где стоит стрелка — увидишь допуск в барах и в процентах от показания.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Класс точности</span><div class="seg" id="m8kK">
                <button type="button" data-v="0.6" aria-pressed="false">0,6</button><button type="button" data-v="1" aria-pressed="false">1</button><button type="button" data-v="1.5" aria-pressed="true">1,5</button><button type="button" data-v="2.5" aria-pressed="false">2,5</button><button type="button" data-v="4" aria-pressed="false">4</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Шкала</span><div class="seg" id="m8kR">
                <button type="button" data-v="6" aria-pressed="false">0…6 бар</button><button type="button" data-v="10" aria-pressed="true">0…10 бар</button><button type="button" data-v="16" aria-pressed="false">0…16 бар</button></div></div>
              <div style="margin-top:10px"><label class="lbl" for="m8kX">Показание: <b id="m8kXv"></b></label><input id="m8kX" type="range" min="0.025" max="1" step="0.025" value="0.4"></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b id="m8kA"></b><span>допуск ±Δ</span></div>
                <div><b id="m8kD"></b><span>от показания δ</span></div>
                <div><b id="m8kP"></b><span>где на шкале</span></div>
              </div>
              <div class="mm-msg" id="m8kMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Класс и канал: цифры</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>«1,5»</b></td><td>приведённая: ±1,5 % от шкалы (ГОСТ 8.401-80, п. 3.2.6)</td></tr>
              <tr><td><b>«1,5» в кружке</b></td><td>относительная: ±1,5 % от показания</td></tr>
              <tr><td><b>Ряд классов</b></td><td>1; 1,5; (1,6); 2; 2,5; (3); 4; 5; 6 × 10ⁿ (п. 2.3.2)</td></tr>
              <tr><td><b>Датчик давления</b></td><td>в % диапазона измерений или ВПИ; можно — в % от 16 мА (ГОСТ 22520-85, пп. 2.2.1, 2.2.4)</td></tr>
              <tr><td><b>Две составляющие</b></td><td>складывают арифметически: 0,5 + 0,25 = ±0,75 % (ГОСТ Р 8.736-2011, п. 8.2)</td></tr>
              <tr><td><b>Три и больше</b></td><td>1,1 · √(Σθ²) при P = 0,95 (п. 8.4) — вероятная граница; худший случай — сумма всех, её и бери на ПНР</td></tr>
              <tr><td><b>Сверка двух</b></td><td>манометр ±0,15 + канал (датчик 0,5 % + вход 0,25 %) ±0,075 → вправе разойтись на ±0,225 бар</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Δ, δ, γ: <button type="button" class="preset" data-zk="errG">Посчитать</button> · Канал: <button type="button" class="preset" data-zk="errSum">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Погрешность от показания</b><span>класс задан от шкалы — внизу шкалы исправный прибор «бракуют»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Шкала «с запасом»</b><span>0…25 бар на 2 бар — стрелка у нуля, толку мало</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сверка «до сотых»</b><span>не учли, что два прибора вправе разойтись на сумму допусков</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыли вход контроллера</b><span>погрешность канала — датчик плюс вход</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Кружок не заметили</b><span>«1,5» в кружке — от показания, а не от шкалы</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="poverka">
        <details class="acc" data-acc="poverka">
          <summary><span class="acc-t"><span class="eyebrow">Т8.8 · разделы 3–4 из 4 · поверка и «годен ли»</span>
          <h2>Поверка, калибровка и «годен ли манометр»</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Поверка — «годен или нет», обязательна в сфере госрегулирования (учёт, безопасность); делает аккредитованная
          организация, результат — запись в фонде («Аршин»).</b> Слаботочник сверяет с эталоном, но не поверяет.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>102-ФЗ</b></td><td>закон «Об обеспечении единства измерений»</td></tr>
            <tr><td><b>Поверка, калибровка</b></td><td>подтвердить соответствие (ст. 2, п. 17) / определить, сколько врёт (п. 10)</td></tr>
            <tr><td><b>МПИ</b></td><td>межповерочный интервал: через сколько лет поверять снова</td></tr>
            <tr><td><b>ФИФ ОЕИ, «Аршин»</b></td><td>Федеральный информационный фонд по обеспечению единства измерений и его сайт fgis.gost.ru</td></tr>
            <tr><td><b>ГРЦМ</b></td><td>государственный региональный центр метрологии</td></tr>
            <tr><td><b>МИ 2124-90</b></td><td>методика поверки манометров; αр — во сколько эталон точнее</td></tr>
            <tr><td><b>Вариация</b></td><td>разница показаний в одной точке при подъёме и при сбросе давления (кроме пределов шкалы)</td></tr>
            <tr><td><b>ПНР, HART</b></td><td>пусконаладочные работы; цифровой сигнал поверх 4–20 мА (Т8.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: путь прибора</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Утверждение типа, затем первичная поверка до ввода, затем работа в пределах межповерочного интервала, затем периодическая поверка. После ремонта — поверка, при сорванной пломбе — внеочередная. Результат — запись в Федеральном информационном фонде.">
            <rect class="box" x="20" y="30" width="170" height="70" rx="6"/><text class="t b" x="105" y="58" text-anchor="middle">ТИП</text><text class="t m mu" x="105" y="82" text-anchor="middle">реестр, МПИ</text>
            <line x1="190" y1="65" x2="215" y2="65" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="215" y="30" width="170" height="70" rx="6" style="stroke:var(--gold)"/><text class="t b" x="300" y="58" text-anchor="middle">ПЕРВИЧНАЯ</text><text class="t m mu" x="300" y="82" text-anchor="middle">до ввода</text>
            <line x1="385" y1="65" x2="410" y2="65" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="410" y="30" width="170" height="70" rx="6"/><text class="t b" x="495" y="58" text-anchor="middle">РАБОТАЕТ</text><text class="t m mu" x="495" y="82" text-anchor="middle">МПИ — из типа</text>
            <line x1="580" y1="65" x2="605" y2="65" stroke="var(--muted)" stroke-width="2"/>
            <rect class="box" x="605" y="30" width="175" height="70" rx="6" style="stroke:var(--gold)"/><text class="t b" x="692" y="58" text-anchor="middle">ПЕРИОДИЧЕСКАЯ</text><text class="t m mu" x="692" y="82" text-anchor="middle">аккредитованные</text>
            <text class="t m" x="410" y="130" style="fill:var(--warn)">ремонт → периодическая; поверительная пломба → внеочередная</text>
            <text class="t m" x="20" y="170" style="fill:var(--ok)">результат — запись в фонде («Аршин»); наклейка, свидетельство — по заявлению</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: годен ли манометр</h4></summary>
          <p class="note" style="margin:0 0 12px">Сверка с эталоном в 5 точках, прямой и обратный ход (по МИ 2124-90, прибор в эксплуатации). Выбери класс, шкалу и набор показаний.</p>
          <div class="ctl">
            <div><span class="lbl">Класс</span><div class="seg" id="m8gK">
              <button type="button" data-v="1" aria-pressed="false">1</button><button type="button" data-v="1.5" aria-pressed="true">1,5</button><button type="button" data-v="2.5" aria-pressed="false">2,5</button></div></div>
            <div style="margin-top:10px"><span class="lbl">Шкала</span><div class="seg" id="m8gR">
              <button type="button" data-v="6" aria-pressed="false">0…6 бар</button><button type="button" data-v="10" aria-pressed="true">0…10 бар</button><button type="button" data-v="16" aria-pressed="false">0…16 бар</button></div></div>
            <div style="margin-top:10px"><span class="lbl">Показания</span><div class="seg" id="m8gS">
              <button type="button" data-v="a" aria-pressed="true">Набор А</button><button type="button" data-v="b" aria-pressed="false">Набор Б</button><button type="button" data-v="c" aria-pressed="false">Набор В</button><button type="button" data-v="d" aria-pressed="false">Набор Г</button></div></div>
          </div>
          <div class="tbl"><table class="pick" id="m8gT"></table></div>
          <div class="readout" aria-live="polite">
            <div><b id="m8gL"></b><span>предел ±</span></div>
            <div><b id="m8gE"></b><span>эталон не грубее (αр ≤ 0,33)</span></div>
            <div><b id="m8gV"></b><span>вывод</span></div>
          </div>
          <div class="mm-msg" id="m8gMsg" aria-live="polite"></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: поверка и калибровка</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="m8qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="m8qO"></div>
          <div class="mm-msg" id="m8qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="m8qNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Поверка: кто и когда</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Где обязательна</b></td><td>сфера госрегулирования (102-ФЗ, ст. 1, ч. 3): учёт энергоресурсов, безопасность; там — только утверждённый тип и поверенные (ст. 9)</td></tr>
              <tr><td><b>Кто</b></td><td>аккредитованные юрлица и ИП (ст. 13, ч. 2); некоторые СИ — только ГРЦМ</td></tr>
              <tr><td><b>Когда</b></td><td>первичная — до ввода; периодическая — через МПИ и после ремонта (ст. 13, ч. 1, ред. 18-ФЗ — с 01.03.2025)</td></tr>
              <tr><td><b>Результат</b></td><td>сведения в фонде (ст. 13, ч. 4, с 24.09.2020); наклейка, свидетельство — по заявлению</td></tr>
              <tr><td><b>Внеочередная</b></td><td>повреждена пломба на узлах настройки, нет подтверждения (Порядок, утв. приказом № 2510, п. 6; приказ действует до 01.01.2027 — новый порядок проверь). Пломба теплоснабжающей организации сорвана — узел учёта вышел из строя (ПП № 1034, п. 75; Т8.5)</td></tr>
              <tr><td><b>МПИ, примеры</b></td><td>ОВЕН ПД100И — 4 или 5 лет; ВКТ-9, «Метран-300ПР» — 4 года (Т8.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Сверка на ПНР: что можно</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сверить с прибором рядом</b><span>на работающей системе — одна точка; допуск — сумма погрешностей двух приборов</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сверить с эталоном</b><span>допуск — класс проверяемого; эталон в 3–5 раз точнее (МИ 2124-90, пп. 5.3.3, 5.3.11); несколько точек — на снятом датчике, на стенде</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Петля 4–20 мА</b><span>4, 12, 20 мА калибратором или HART → контроллер 0, 50, 100 % (Т8.2); по согласованию с дежурным, контур в ручном, защиты — по программе ПНР; в шкафу — по наряду, с группой (Т8.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>В протокол</b><span>чем сверял, номер записи о поверке эталона</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Подкрутить» ноль в контроллере</b><span>поправка прячет неисправность датчика — сначала шкала и проводка</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Снять манометр под давлением</b><span>сначала сбросить: трёхходовой кран, вентильный блок (Т8.3); горячая вода, пар — ожог; работы на трубе — слесари, с разрешения дежурного; пломбы узла учёта не трогать</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Назвать сверку поверкой</b><span>поверяет только аккредитованная организация</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="schemy">
        <details class="acc" data-acc="schemy">
          <summary><span class="acc-t"><span class="eyebrow">Т8.9 · разделы 1–2 из 4 · обозначения на схемах</span>
          <h2>Схема автоматизации: кружки, буквы, номера</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Кружок без черты — прибор по месту, с чертой — на щите; буквы сверху, номер снизу.</b> Первая буква — что
          меряем, дальше — уточнение и что прибор делает: PG — манометр (первичный показывающий), PT — датчик 4–20 мА, TI — показание сигнала на щите.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ГОСТ 21.208-2013</b></td><td>обозначения приборов и средств автоматизации на схемах (взамен ГОСТ 21.404-85)</td></tr>
            <tr><td><b>Позиционное обозначение</b></td><td>номер прибора: «3-1» — по нему прибор ищут в спецификации</td></tr>
            <tr><td><b>По месту / на щите</b></td><td>на трубе или оборудовании / в шкафу, на пульте</td></tr>
            <tr><td><b>ПАЗ</b></td><td>противоаварийная автоматическая защита — на схеме ромб</td></tr>
            <tr><td><b>H, L</b></td><td>верхний и нижний предел (high, low)</td></tr>
            <tr><td><b>ТС, ИМ</b></td><td>термосопротивление (Т8.4); исполнительный механизм — клапан с приводом (Т8.6)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: как выглядит прибор</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Слева кружок без черты с буквами PT сверху и номером 3-1 снизу — прибор по месту, стоит на трубе. В центре кружок с горизонтальной чертой, TI и 3-2 — прибор на щите. Справа прямоугольник — контроллер, ромб — противоаварийная защита.">
            <line x1="20" y1="170" x2="260" y2="170" stroke="var(--muted)" stroke-width="6"/><text class="t m mu" x="20" y="200">труба</text>
            <line x1="140" y1="130" x2="140" y2="170" stroke="var(--muted)" stroke-width="2"/>
            <circle class="box" cx="140" cy="90" r="40" style="stroke:var(--gold)"/><text class="t b" x="140" y="84" text-anchor="middle">PT</text><text class="t m" x="140" y="108" text-anchor="middle">3-1</text>
            <text class="t m" x="140" y="30" text-anchor="middle" style="fill:var(--gold)">по месту: без черты</text>
            <circle class="box" cx="390" cy="90" r="40" style="stroke:var(--ok)"/><line x1="350" y1="90" x2="430" y2="90" stroke="var(--ok)" stroke-width="2"/><text class="t b" x="390" y="80" text-anchor="middle">TI</text><text class="t m" x="390" y="114" text-anchor="middle">3-2</text>
            <text class="t m" x="390" y="30" text-anchor="middle" style="fill:var(--ok)">на щите: с чертой</text>
            <rect class="box" x="520" y="60" width="120" height="60" rx="4"/><text class="t m" x="580" y="95" text-anchor="middle">контроллер</text>
            <path class="box" d="M720 50 L760 90 L720 130 L680 90 Z"/><text class="t m" x="720" y="95" text-anchor="middle">ПАЗ</text>
            <text class="t m mu" x="300" y="170">буквы — сверху, номер — снизу (п. 5.4)</text>
            <text class="t m mu" x="300" y="200">без питания: ↑ откроется, ↓ закроется, без стрелки — паспорт</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: прочитай обозначение</h4></summary>
          <p class="note" style="margin:0 0 12px">Собери обозначение из букв и выбери, где прибор стоит, — увидишь знак, расшифровку и пример с объекта.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что меряем (первая буква)</span><div class="seg" id="s9bV">
                <button type="button" data-v="T" aria-pressed="true">T</button><button type="button" data-v="P" aria-pressed="false">P</button><button type="button" data-v="L" aria-pressed="false">L</button><button type="button" data-v="F" aria-pressed="false">F</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Уточнение</span><div class="seg" id="s9bU">
                <button type="button" data-v="" aria-pressed="true">нет</button><button type="button" data-v="D" aria-pressed="false">D</button><button type="button" data-v="Q" aria-pressed="false">Q</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Что делает</span><div class="seg" id="s9bF">
                <button type="button" data-v="E" aria-pressed="false">E</button><button type="button" data-v="T" aria-pressed="true">T</button><button type="button" data-v="G" aria-pressed="false">G</button><button type="button" data-v="I" aria-pressed="false">I</button><button type="button" data-v="S" aria-pressed="false">S</button><button type="button" data-v="SA" aria-pressed="false">SA</button><button type="button" data-v="C" aria-pressed="false">C</button></div></div>
              <div style="margin-top:10px"><span class="lbl">Где стоит</span><div class="seg" id="s9bM">
                <button type="button" data-v="m" aria-pressed="true">по месту</button><button type="button" data-v="s" aria-pressed="false">на щите</button></div></div>
            </div>
            <div>
              <div id="s9bSvg" style="max-width:260px"></div>
              <div class="readout" aria-live="polite">
                <div><b id="s9bC"></b><span>обозначение</span></div>
                <div><b id="s9bB"></b><span>в табл. Б.1</span></div>
              </div>
            </div>
          </div>
          <div class="mm-msg" id="s9bMsg" aria-live="polite"></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Буквы: что значат</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Первая</b></td><td>T температура · P давление · L уровень · F расход · E напряжение · H ручное · S скорость, частота · A анализ (табл. 2)</td></tr>
              <tr><td><b>Уточнение</b></td><td>D разность (PDT — перепад) · Q сумма за время (FQI — счётчик) · Z — ПАЗ (п. 5.9)</td></tr>
              <tr><td><b>E</b></td><td>чувствительный элемент: TE — ТС в гильзе, сам 4–20 мА не даёт (п. 5.11.3)</td></tr>
              <tr><td><b>T</b></td><td>бесшкальный прибор с передачей сигнала, обычно 4–20 мА: TT, PT (п. 5.11.5; Т8.2)</td></tr>
              <tr><td><b>G / I</b></td><td>показывающий: G — первичный, сам меряет (PG — манометр); I — вторичный, по сигналу (TI). Где стоит — по черте; в старых проектах (ГОСТ 21.404-85) манометр — PI</td></tr>
              <tr><td><b>S, A, C</b></td><td>контакт вкл/выкл (PS — реле давления, п. 5.11.4) · сигнализация · регулирование (TC — регулятор, Т8.7)</td></tr>
              <tr><td><b>H, L</b></td><td>верхний, нижний предел; HH, LL — второй (п. 5.11.7): LSAH — «перелив»</td></tr>
              <tr><td><b>Б.1</b></td><td>примеры: TE, TG, TI, TT, TC, TS, PG, PDG, PT, PS, PGS, FE, FT, FQI, LT, LSA(H)… TIC, PIC там нет — читай по буквам</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Где ошибаются</h4></summary>
            <ul class="mistakes" aria-label="Ошибки">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Место — по букве</b><span>G — первичный, I — вторичный; где стоит — по черте и спецификации</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«TE даёт 4–20 мА»</b><span>E — чувствительный элемент; сигнал выдаёт TT</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Черту не заметили</b><span>ищут на трубе прибор, который стоит в шкафу</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Стрелку привода не смотрят</b><span>обесточили шкаф — клапан открылся (Т8.6); без стрелки — неизвестно, смотри паспорт</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Номер «по порядку»</b><span>бирка кабеля — по позиционному обозначению из спецификации</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="exzona">
        <details class="acc" data-acc="exzona">
          <summary><span class="acc-t"><span class="eyebrow">Т8.9 · разделы 3–4 из 4 · зоны и Ex-маркировка</span>
          <h2>Взрывоопасные зоны и Ex-маркировка</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Зона — из проекта; прибор годен, если подходят три вещи: EPL под зону, группа газа не ниже нужной, T-класс не
          горячее нужного.</b> Барьер «[Ex ia]» — вне зоны. Монтаж и проверки в зоне — только обученные взрывозащите.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Ex</b></td><td>взрывозащищённое исполнение: прибор не подожжёт газ или пыль</td></tr>
            <tr><td><b>123-ФЗ, ЕАЭС</b></td><td>технический регламент о пожарной безопасности; Евразийский экономический союз</td></tr>
            <tr><td><b>X</b></td><td>в конце маркировки — особые условия применения: читай сертификат</td></tr>
            <tr><td><b>Зона 0, 1, 2 / 20, 21, 22</b></td><td>газ / пыль: постоянно — при нормальной работе — при аварии (123-ФЗ, ст. 19)</td></tr>
            <tr><td><b>EPL</b></td><td>уровень защиты оборудования: Ga, Gb, Gc (газ), Da, Db, Dc (пыль)</td></tr>
            <tr><td><b>T1…T6</b></td><td>максимальная температура поверхности: 450 … 85 °C</td></tr>
            <tr><td><b>ia, ib</b></td><td>искробезопасная цепь: безопасна при двух / при одном повреждении</td></tr>
            <tr><td><b>[ ]</b></td><td>квадратные скобки — связанное оборудование (барьер), стоит вне зоны</td></tr>
            <tr><td><b>ТР ТС 012, ATEX</b></td><td>регламент ЕАЭС (Ex в прямоугольнике) / европейская директива (шестиугольник)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: маркировка по частям</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Маркировка 1Ex db eb IIB T3 Gb по частям: 1 — уровень взрывозащиты, Ex — знак, db — взрывонепроницаемая оболочка, eb — повышенная надёжность, IIB — группа газа, T3 — поверхность не горячее 200 градусов, Gb — уровень защиты для зон 1 и 2.">
            <text class="t b" x="40" y="50" style="font-size:30px">1Ex</text><text class="t b" x="160" y="50" style="font-size:30px;fill:var(--gold)">db eb</text><text class="t b" x="330" y="50" style="font-size:30px;fill:var(--ok)">IIB</text><text class="t b" x="440" y="50" style="font-size:30px;fill:var(--warn)">T3</text><text class="t b" x="530" y="50" style="font-size:30px;fill:var(--bad)">Gb</text>
            <line x1="60" y1="62" x2="60" y2="95" stroke="var(--muted)"/><text class="t m" x="20" y="115">уровень: 0, 1, 2</text>
            <line x1="200" y1="62" x2="200" y2="135" stroke="var(--gold)"/><text class="t m" x="150" y="155" style="fill:var(--gold)">вид защиты</text>
            <line x1="355" y1="62" x2="355" y2="95" stroke="var(--ok)"/><text class="t m" x="310" y="115" style="fill:var(--ok)">группа газа</text>
            <line x1="460" y1="62" x2="460" y2="135" stroke="var(--warn)"/><text class="t m" x="420" y="155" style="fill:var(--warn)">≤ 200 °C</text>
            <line x1="550" y1="62" x2="550" y2="95" stroke="var(--bad)"/><text class="t m" x="530" y="115" style="fill:var(--bad)">EPL → зоны 1, 2</text>
            <text class="t m mu" x="20" y="200">[Ex ia Ga] IIC — барьер: вне зоны, его цепь — в зону до 0</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: расшифруй Ex-маркировку</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери прибор и условия из проекта: зону, группу газа или пыли, нужный T-класс. Тренажёр разберёт маркировку и скажет, годен ли прибор.</p>
          <div class="ctl">
            <div><span class="lbl">Маркировка</span><div class="seg" id="s9xM">
              <button type="button" data-v="a" aria-pressed="true">1Ex db eb IIB T3 Gb</button><button type="button" data-v="b" aria-pressed="false">0Ex ia IIC T4 Ga</button><button type="button" data-v="c" aria-pressed="false">2Ex ec IIC T4 Gc</button><button type="button" data-v="d" aria-pressed="false">[Ex ia Ga] IIC</button><button type="button" data-v="e" aria-pressed="false">1Ex db [ia Ga] IIC T4 Gb</button><button type="button" data-v="f" aria-pressed="false">Ex tb IIIC T90 °C Db</button></div></div>
            <div style="margin-top:10px"><span class="lbl">Зона по проекту</span><div class="seg" id="s9xZ">
              <button type="button" data-v="out" aria-pressed="false">вне зоны</button><button type="button" data-v="0" aria-pressed="false">0</button><button type="button" data-v="1" aria-pressed="true">1</button><button type="button" data-v="2" aria-pressed="false">2</button><button type="button" data-v="20" aria-pressed="false">20</button><button type="button" data-v="21" aria-pressed="false">21</button><button type="button" data-v="22" aria-pressed="false">22</button></div></div>
            <div style="margin-top:10px"><span class="lbl">Группа среды</span><div class="seg" id="s9xG">
              <button type="button" data-v="1" aria-pressed="true">A</button><button type="button" data-v="2" aria-pressed="false">B</button><button type="button" data-v="3" aria-pressed="false">C</button></div></div>
            <div style="margin-top:10px"><span class="lbl">Нужен T-класс (газ)</span><div class="seg" id="s9xT">
              <button type="button" data-v="1" aria-pressed="false">T1</button><button type="button" data-v="2" aria-pressed="false">T2</button><button type="button" data-v="3" aria-pressed="true">T3</button><button type="button" data-v="4" aria-pressed="false">T4</button><button type="button" data-v="5" aria-pressed="false">T5</button><button type="button" data-v="6" aria-pressed="false">T6</button></div></div>
          </div>
          <div class="tbl"><table class="pick" id="s9xP"></table></div>
          <div class="readout" aria-live="polite">
            <div><b id="s9xE"></b><span>EPL под зону</span></div>
            <div><b id="s9xR"></b><span>группа</span></div>
            <div><b id="s9xK"></b><span>T-класс</span></div>
          </div>
          <div class="mm-msg" id="s9xMsg" aria-live="polite"></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: зоны и правила</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="s9qQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="s9qO"></div>
          <div class="mm-msg" id="s9qMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="s9qNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Зона → прибор: цифры</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Зона 0 / 20</b></td><td>смесь постоянно или долго → Ga / Da (ГОСТ IEC 60079-14-2013, п. 5.3, табл. 1)</td></tr>
              <tr><td><b>Зона 1 / 21</b></td><td>вероятна при нормальной работе → Ga, Gb / Da, Db</td></tr>
              <tr><td><b>Зона 2 / 22</b></td><td>при аварии, недолго → Ga, Gb, Gc / Da, Db, Dc</td></tr>
              <tr><td><b>Группа</b></td><td>IIA пропан · IIB этилен · IIC водород, ацетилен; IIC годится для IIA и IIB (ГОСТ 31610.0-2019, пп. 4.2–4.4)</td></tr>
              <tr><td><b>T-класс</b></td><td>T1 450 · T2 300 · T3 200 · T4 135 · T5 100 · T6 85 °C (табл. 2); T4 годится, где нужен T3; пропан 445 °C → T2 (ГОСТ 31610.20-1-2020)</td></tr>
              <tr><td><b>Знак</b></td><td>Ex в прямоугольнике — ЕАЭС (ТР ТС 012/2011, прил. 2); сертификат обязателен (ст. 6)</td></tr>
              <tr><td><b>Искробезопасные цепи</b></td><td>светло-синие (в переводах «голубой», «синий»: ГОСТ 31610.11-2014, п. 12.2; ГОСТ IEC 60079-14-2013, п. 16.2.2.6) — если выделяют цветом; барьер на стабилитронах — с искробезопасным заземлением (п. 16.2.3)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">T-класс по газу: <button type="button" class="preset" data-zk="exT">Посчитать</button> · Барьер + датчик + кабель: <button type="button" class="preset" data-zk="exLoop">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>В зоне: что можно</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сверить маркировку с проектом</b><span>EPL, группа, T-класс; не совпало — не ставить, сообщить</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Подключить барьер в шкафу вне зоны</b><span>по наряду или распоряжению, с группой (ПОТЭЭ, п. 4.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Монтаж в зоне без обучения</b><span>только квалифицированный персонал (ГОСТ IEC 60079-14-2013, п. 4.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Вскрыть оболочку под напряжением</b><span>с обычными цепями в зоне — нельзя (ГОСТ IEC 60079-17-2013, п. 4.8.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Свой мультиметр, телефон</b><span>мультиметр — при гарантированном отсутствии среды (п. 4.12.8), телефон и инструмент — по установленному порядку (п. 4.11); подтверждает тот, кто отвечает за зону</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Обычный кабельный ввод, пустое отверстие</b><span>в Ex d / Ex e коробке — только Ex-вводы и Ex-заглушки; Ex d после отключения — выдержка по табличке</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Кабель «на запас»</b><span>длина добавляет ёмкость и индуктивность — пересчитай цепь</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
