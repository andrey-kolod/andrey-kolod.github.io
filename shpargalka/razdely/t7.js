// docs/shpargalka/razdely/t7.js — разделы уроков Т7 (поток Б).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <section class="sec" id="vru">
        <details class="acc" data-acc="vru">
          <summary><span class="acc-t"><span class="eyebrow">Т7.1 · разделы 1–2 из 4 · ВРУ, щиты, однолинейка</span>
          <h2>Электроснабжение здания: ВРУ, щиты и однолинейная схема</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Слаботочник берёт питание из чужого щита — надо уметь прочитать схему и найти «свой» автомат.</b>
          Собирать щит и работать под 230 В — дело электрика с группой и допуском (Т1.5).</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ТП</b></td><td>трансформаторная подстанция: 10 кВ → 230/400 В</td></tr>
            <tr><td><b>ВУ, ВРУ</b></td><td>вводное устройство; вводно-распределительное — ВУ + отходящие линии (ПУЭ, п. 7.1.3)</td></tr>
            <tr><td><b>ГРЩ</b></td><td>главный распределительный щит здания; его роль может играть ВРУ (п. 7.1.4)</td></tr>
            <tr><td><b>QF, QS</b></td><td>автоматический выключатель; разъединитель, рубильник (ГОСТ 2.710)</td></tr>
            <tr><td><b>Pуст, Iрасч, ΔU</b></td><td>установленная мощность, расчётный ток, падение напряжения (Т2.3)</td></tr>
            <tr><td><b>ПЭСПЗ</b></td><td>панель питания систем противопожарной защиты — красная; в СП 256 — «панель ППУ» (раздел 3)</td></tr>
            <tr><td><b>АВР</b></td><td>автоматический ввод резерва: пропал ввод — щит сам переключился</td></tr>
            <tr><td><b>АПС, ЩАПС</b></td><td>автоматическая пожарная сигнализация; щит её питания</td></tr>
            <tr><td><b>ППКП, РИП, ИБП</b></td><td>прибор приёмно-контрольный пожарный; резервированный источник питания; источник бесперебойного питания (Т2.1)</td></tr>
            <tr><td><b>N, PE</b></td><td>нулевой рабочий провод; защитный провод «земля» (Т1.6)</td></tr>
            <tr><td><b>ЕСКД</b></td><td>ГОСТы серии 2.xxx: обозначения и правила схем</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: путь электричества по зданию</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Трансформаторная подстанция, кабель, ВРУ в электрощитовой с учётом, этажные щиты, групповые щитки, линии к розеткам и приборам. От ВРУ — красная панель для пожарных систем.">
            <rect class="box" x="6" y="20" width="120" height="56" rx="8"/><text class="t b" x="66" y="44" text-anchor="middle">ТП</text><text class="t mu" x="66" y="66" text-anchor="middle">10/0,4 кВ</text>
            <rect class="box" x="166" y="20" width="170" height="56" rx="8"/><text class="t b" x="251" y="44" text-anchor="middle">ВРУ (ГРЩ)</text><text class="t mu" x="251" y="66" text-anchor="middle">щитовая, учёт</text>
            <rect class="box" x="376" y="20" width="160" height="56" rx="8"/><text class="t b" x="456" y="44" text-anchor="middle">Этажные щиты</text><text class="t mu" x="456" y="66" text-anchor="middle">РП</text>
            <rect class="box" x="576" y="20" width="206" height="56" rx="8"/><text class="t b" x="679" y="44" text-anchor="middle">Групповые щитки</text><text class="t mu" x="679" y="66" text-anchor="middle">линии, розетки</text>
            <text class="t" x="132" y="54">►</text><text class="t" x="342" y="54">►</text><text class="t" x="542" y="54">►</text>
            <line x1="251" y1="76" x2="251" y2="118" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="166" y="118" width="170" height="56" rx="8" style="stroke:var(--bad)"/><text class="t b" x="251" y="142" text-anchor="middle" style="fill:var(--bad)">ПЭСПЗ</text><text class="t mu" x="251" y="164" text-anchor="middle">«Не отключать!»</text>
            <text class="t" x="350" y="150">► щит АПС и СОУЭ, дымоудаление, пожарные насосы</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: прочитай однолинейку</h4></summary>
          <p class="note" style="margin:0 0 12px">Схема ВРУ школы — вопросы по ней. Почему — появится сразу.</p>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Однолинейная схема ВРУ: ввод 1 и ввод 2, рубильники QS1 и QS2, автоматы QF1 и QF2 по 250 ампер, АВР, шины, отходящие линии QF3 C25 свет первого этажа, QF4 C32 кухня, QF5 C16 серверная. Между рубильниками и вводными автоматами отводы через автоматы QF8 и QF9 на красную панель ПЭСПЗ со своим АВР, от неё QF10 C16 на щит АПС.">
            <rect class="box" x="6" y="20" width="90" height="40" rx="6"/><text class="t b" x="51" y="45" text-anchor="middle">Ввод 1</text>
            <rect class="box" x="6" y="100" width="90" height="40" rx="6"/><text class="t b" x="51" y="125" text-anchor="middle">Ввод 2</text>
            <line x1="96" y1="40" x2="380" y2="40" stroke="var(--fg)" stroke-width="2"/><line x1="96" y1="120" x2="380" y2="120" stroke="var(--fg)" stroke-width="2"/>
            <rect class="box" x="120" y="28" width="60" height="24" rx="4"/><text class="t" x="150" y="45" text-anchor="middle">QS1</text>
            <rect class="box" x="120" y="108" width="60" height="24" rx="4"/><text class="t" x="150" y="125" text-anchor="middle">QS2</text>
            <rect class="box" x="250" y="28" width="100" height="24" rx="4"/><text class="t" x="300" y="45" text-anchor="middle">QF1 250 А</text>
            <rect class="box" x="250" y="108" width="100" height="24" rx="4"/><text class="t" x="300" y="125" text-anchor="middle">QF2 250 А</text>
            <circle cx="205" cy="40" r="4" fill="var(--fg)"/><circle cx="225" cy="120" r="4" fill="var(--fg)"/>
            <line x1="205" y1="40" x2="205" y2="190" stroke="var(--bad)" stroke-width="2"/><line x1="225" y1="120" x2="225" y2="190" stroke="var(--bad)" stroke-width="2"/>
            <rect class="box" x="380" y="20" width="70" height="120" rx="6"/><text class="t b" x="415" y="85" text-anchor="middle">АВР</text>
            <line x1="450" y1="80" x2="490" y2="80" stroke="var(--fg)" stroke-width="2"/><line x1="490" y1="30" x2="490" y2="150" stroke="var(--fg)" stroke-width="5"/>
            <line x1="490" y1="40" x2="520" y2="40" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="520" y="28" width="90" height="24" rx="4"/><text class="t" x="565" y="45" text-anchor="middle">QF3 C25</text><text class="t" x="620" y="45">свет 1 эт.</text>
            <line x1="490" y1="90" x2="520" y2="90" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="520" y="78" width="90" height="24" rx="4"/><text class="t" x="565" y="95" text-anchor="middle">QF4 C32</text><text class="t" x="620" y="95">кухня, 5×6</text>
            <line x1="490" y1="140" x2="520" y2="140" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="520" y="128" width="90" height="24" rx="4"/><text class="t" x="565" y="145" text-anchor="middle">QF5 C16</text><text class="t" x="620" y="145">серверная, ИБП</text>
            <rect class="box" x="130" y="190" width="190" height="50" rx="6" style="stroke:var(--bad)"/><text class="t b" x="225" y="212" text-anchor="middle" style="fill:var(--bad)">ПЭСПЗ</text><text class="t mu" x="225" y="232" text-anchor="middle">вход QF8, QF9 · АВР</text>
            <line x1="320" y1="215" x2="350" y2="215" stroke="var(--fg)" stroke-width="2"/><rect class="box" x="350" y="203" width="100" height="24" rx="4"/><text class="t" x="400" y="220" text-anchor="middle">QF10 C16</text><text class="t" x="460" y="220">ЩАПС: ППКП, РИП</text>
          </svg></div>
          <div class="mm-msg warn" id="odnQ" style="margin:12px 0" aria-live="polite"></div>
          <div class="pd-pts" id="odnO"></div>
          <div class="mm-msg" id="odnMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="odnNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Щиты по ПУЭ, гл. 7.1</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ВУ, ВРУ</b></td><td>ввод в здание; ВРУ — ещё и отходящие линии (п. 7.1.3)</td></tr>
              <tr><td><b>ГРЩ</b></td><td>питает всё здание; может быть ВРУ (п. 7.1.4)</td></tr>
              <tr><td><b>Защита</b></td><td>на каждом вводе и каждой отходящей линии (пп. 7.1.24, 7.1.25)</td></tr>
              <tr><td><b>Электрощитовая</b></td><td>только для персонала (п. 7.1.28), запирается (СП 256, п. 14.1); дверь открывается наружу — выскочить, толкнув (п. 7.1.29); ≥ +5 °C (п. 7.1.30)</td></tr>
              <tr><td><b>Слаботочное рядом</b></td><td>в помещении ВРУ можно, панели ВРУ — не ниже IP2X, проходы не загораживать (СП 256.1325800.2016, п. 14.1)</td></tr>
              <tr><td><b>Учёт</b></td><td>на границе балансовой принадлежности: ПУЭ рекомендует (п. 1.5.6), ПП РФ № 442 обязывает (п. 144)</td></tr>
              <tr><td><b>Пломба</b></td><td>ставит организация, допускающая счётчик (п. 153); сорвал — безучётное потребление (п. 2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Кто заходит (ПОТЭЭ, приказ № 903н)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Без группы</b></td><td>осмотр только в сопровождении (п. 3.5); двери щитов открывает сопровождающий (п. 3.6)</td></tr>
              <tr><td><b>Группа II</b></td><td>по одному на каждого с III, всего не больше трёх (п. 5.15)</td></tr>
              <tr><td><b>Группа III</b></td><td>производитель работ до 1000 В (п. 5.9)</td></tr>
              <tr><td><b>Оформление</b></td><td>наряд-допуск, распоряжение или перечень текущей эксплуатации (п. 5.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Однолинейная схема (ГОСТ 21.613-2014)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Одна линия</b></td><td>весь кабель: фазы, N, PE; N и PE отдельно не рисуют (п. 6.1.1)</td></tr>
              <tr><td><b>Подпись</b></td><td>аппарат, тип, кабель, длина, нагрузка — над линией (п. 6.1.1)</td></tr>
              <tr><td><b>Щит и линия</b></td><td>щит — Pуст и расчётная мощность; линия — ток, при необходимости ΔU, % (пп. 6.1.5, 6.1.7, форма 3); cos φ — практика</td></tr>
              <tr><td><b>«C16»</b></td><td>характеристика C, 16 А — не киловатты (Т7.3)</td></tr>
              <tr><td><b>Знак УЗО</b></td><td>своего в ЕСКД не нашли — смотри легенду схемы</td></tr>
              <tr><td><b>Точка</b></td><td>на пересечении — соединение; без точки — линии просто проходят рядом</td></tr>
              <tr><td><b>Цвета</b></td><td>N — голубой (= синий), PE — жёлто-зелёный (ПУЭ, п. 1.1.29); фазы — предпочтительно коричневый, чёрный, серый (ГОСТ Р 50462-2009, п. 5.2.3)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Питание — от автомата по схеме</b><span>и наклейка «QF10 — АПС»: через год найдут</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Назвать электрику автомат по схеме</b><span>он отключит, запрёт, повесит «Не включать! Работают люди», проверит напряжение и подключит (Т1.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Щитовая открыта — подключу сам»</b><span>без группы — только осмотр в сопровождении (п. 3.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Срывать пломбу счётчика</b><span>нарушение договора с сетевой организацией</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="avr">
        <details class="acc" data-acc="avr">
          <summary><span class="acc-t"><span class="eyebrow">Т7.1 · разделы 3–4 из 4 · категории, АВР, ИБП, ДГУ</span>
          <h2>Резерв питания: категории надёжности, АВР, ИБП и ДГУ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Пожарные системы — всегда I категория: два ввода, АВР, красная панель и своя АКБ у прибора.</b>
          ИБП держит первые секунды без перерыва, ДГУ — часы, пока есть топливо.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>АВР</b></td><td>автоматический ввод резерва: пропал ввод — щит сам переключился на другой</td></tr>
            <tr><td><b>СПЗ</b></td><td>системы противопожарной защиты: сигнализация, оповещение, дымоудаление, насосы</td></tr>
            <tr><td><b>ПЭСПЗ</b></td><td>панель питания СПЗ в ВРУ — красная (СП 6.13130.2025, пп. 3.19, 5.11); раньше «панель ППУ»</td></tr>
            <tr><td><b>ИБП, ДГУ</b></td><td>источник бесперебойного питания (Т2.1); дизель-генераторная установка</td></tr>
            <tr><td><b>ППКП, РИП, АКБ</b></td><td>прибор приёмно-контрольный пожарный; резервированный источник питания; аккумулятор (Т2.1)</td></tr>
            <tr><td><b>Ф1.1, ЦОД</b></td><td>больницы со стационаром, детские сады (123-ФЗ, ст. 32); центр обработки данных</td></tr>
            <tr><td><b>НКУ, АИП</b></td><td>щит целиком (ВРУ, ГРЩ); автономный источник: ИБП, АКБ, генератор</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: категории и эстафета резерва</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Категории: I — два независимых ввода и автоматическое переключение; особая группа — плюс третий источник; II — резерв включает человек; III — один ввод, ремонт не дольше суток. Эстафета: сеть пропала — ИБП держит с нуля секунд, через 10–15 секунд запускается ДГУ и АВР переключает на него.">
            <rect class="box" x="6" y="14" width="190" height="62" rx="8"/><text class="t b" x="101" y="38" text-anchor="middle">I категория</text><text class="t mu" x="101" y="62" text-anchor="middle">2 ввода + АВР</text>
            <rect class="box" x="206" y="14" width="190" height="62" rx="8" style="stroke:var(--bad)"/><text class="t b" x="301" y="38" text-anchor="middle">Особая группа</text><text class="t mu" x="301" y="62" text-anchor="middle">+ 3-й источник</text>
            <rect class="box" x="406" y="14" width="190" height="62" rx="8"/><text class="t b" x="501" y="38" text-anchor="middle">II категория</text><text class="t mu" x="501" y="62" text-anchor="middle">резерв — человек</text>
            <rect class="box" x="606" y="14" width="176" height="62" rx="8"/><text class="t b" x="694" y="38" text-anchor="middle">III категория</text><text class="t mu" x="694" y="62" text-anchor="middle">1 ввод, ≤ 1 сут.</text>
            <text class="t b" x="6" y="112" style="fill:var(--warn)">СПЗ — всегда I (СП 6.13130.2025, п. 5.2) · ПУЭ, пп. 1.2.18–1.2.21</text>
            <rect class="box" x="6" y="132" width="160" height="56" rx="8"/><text class="t b" x="86" y="156" text-anchor="middle">Сеть пропала</text><text class="t mu" x="86" y="178" text-anchor="middle">0 с</text>
            <rect class="box" x="206" y="132" width="180" height="56" rx="8"/><text class="t b" x="296" y="156" text-anchor="middle">ИБП, АКБ</text><text class="t mu" x="296" y="178" text-anchor="middle">без перерыва</text>
            <rect class="box" x="426" y="132" width="180" height="56" rx="8"/><text class="t b" x="516" y="156" text-anchor="middle">ДГУ + АВР</text><text class="t mu" x="516" y="178" text-anchor="middle">через 10–15 с</text>
            <rect class="box" x="646" y="132" width="136" height="56" rx="8"/><text class="t b" x="714" y="156" text-anchor="middle">ДГУ</text><text class="t mu" x="714" y="178" text-anchor="middle">часы</text>
            <text class="t" x="172" y="166">►</text><text class="t" x="392" y="166">►</text><text class="t" x="612" y="166">►</text>
            <text class="t mu" x="6" y="216">10–15 с — по паспорту ДГУ (общая практика); классы перерыва — ГОСТ Р 50571.5.56-2013, п. 560.4.1</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какая категория и что с резервом</h4></summary>
          <p class="note" style="margin:0 0 12px">Объект или ситуация — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="knQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="knO"></div>
          <div class="mm-msg" id="knMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="knNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Категории (ПУЭ, гл. 1.2)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Независимый источник</b></td><td>напряжение есть, когда на других пропало (п. 1.2.10)</td></tr>
              <tr><td><b>I</b></td><td>угроза жизни; 2 независимых источника, перерыв — на автоматическое переключение (пп. 1.2.18, 1.2.19)</td></tr>
              <tr><td><b>Особая группа I</b></td><td>+ третий источник: ДГУ, ИБП, АКБ (п. 1.2.19); операционные — I, третий источник ≤ 0,15 с — по заданию (СП 256, сноска к табл. 6.1)</td></tr>
              <tr><td><b>II</b></td><td>2 источника, резерв включает дежурный или бригада (п. 1.2.20)</td></tr>
              <tr><td><b>III</b></td><td>1 источник, ремонт ≤ 1 суток (п. 1.2.21)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Пожарные системы (СП 6.13130.2025)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Категория</b></td><td>СПЗ — I; больницы со стационаром (Ф1.1) и ЦОД — особая группа (п. 5.2)</td></tr>
              <tr><td><b>ПЭСПЗ</b></td><td>в НКУ с АВР или отдельное НКУ с АВР (п. 5.3); после аппарата управления и до аппарата защиты ввода (п. 5.1; СП 256, п. 8.10)</td></tr>
              <tr><td><b>Вид</b></td><td>красный фасад, табличка «Не отключать! Питание систем противопожарной защиты!» (п. 5.11)</td></tr>
              <tr><td><b>ППКП</b></td><td>на время АВР — от АИП с АКБ, у нас это РИП (п. 5.20); без обоих вводов — ёмкость на 24 ч дежурства + 1 ч «Пожара» (прил. Б)</td></tr>
              <tr><td><b>II и III категории</b></td><td>отдельный щит с АВР или с автономным источником (пп. 5.4, 5.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>ИБП и ДГУ</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>ИБП</b></td><td>VFD — резервный, VI — линейно-интерактивный, VFI — онлайн (ГОСТ IEC 62040-3-2024, п. 5.3.4; Т2.1); держит без перерыва, минуты</td></tr>
              <tr><td><b>ДГУ</b></td><td>пуск 10–15 с — по паспорту; держит часы, пока есть топливо</td></tr>
              <tr><td><b>Вместе</b></td><td>ИБП держит, пока ДГУ разгоняется; АВР переключает на ДГУ</td></tr>
              <tr><td><b>Классы перерыва</b></td><td>0; ≤ 0,15 с; ≤ 0,5 с; ≤ 15 с; &gt; 15 с (ГОСТ Р 50571.5.56-2013, п. 560.4.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>АПС — от ПЭСПЗ</b><span>отключили вводной автомат при пожаре — сигнализация работает</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«АВР есть — РИП не нужен»</b><span>на время АВР (п. 5.20) и без обоих вводов (прил. Б) — только АКБ</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Отключить красную панель «для ремонта»</b><span>табличка «Не отключать!» — для всех (п. 5.11)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Генератор к щиту без АВР и блокировки</b><span>запрещено (ПТЭЭП, пп. 110, 111): напряжение уйдёт в городскую сеть на электрика — смертельно</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="tnsys">
        <details class="acc" data-acc="tnsys">
          <summary><span class="acc-t"><span class="eyebrow">Т7.2 · разделы 1–2 из 4 · системы заземления, PE и N</span>
          <h2>Системы заземления TN-C, TN-S, TN-C-S, TT, IT; PE, N и PEN</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Буквы отвечают на вопросы: как заземлена нейтраль, куда идут корпуса, вместе ли N и PE.</b>
          PEN делят один раз — на вводе; дальше N и PE не соединяют, выключателей в PE нет. Переделку делает электрик.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПУЭ</b></td><td>Правила устройства электроустановок, 7-е издание</td></tr>
            <tr><td><b>PE, N, PEN</b></td><td>защитный (жёлто-зелёный); нулевой рабочий (голубой); совмещённый N + PE (ПУЭ, пп. 1.7.34–1.7.36)</td></tr>
            <tr><td><b>T, I</b></td><td>первая буква: нейтраль заземлена (terra) или изолирована</td></tr>
            <tr><td><b>T, N</b></td><td>вторая буква: корпуса на свой заземлитель или к нейтрали проводом</td></tr>
            <tr><td><b>C, S</b></td><td>N и PE совмещены (combined) или раздельно (separate) (п. 1.7.3)</td></tr>
            <tr><td><b>ВРУ, ТП, УЗО</b></td><td>вводно-распределительное устройство; подстанция (Т7.1); устройство защитного отключения (Т7.3)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: пять систем</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="TN-C: от подстанции четыре провода, PEN до прибора. TN-S: пять проводов, N и PE раздельно. TN-C-S: до ВРУ PEN, в ВРУ его делят на шину PE и шину N, дальше раздельно. TT: корпуса на свой заземлитель, УЗО обязательно. IT: нейтраль изолирована.">
            <text class="t b" x="6" y="30">TN-C</text><text class="t" x="96" y="30">ТП ══ L1 L2 L3 PEN ══════════════► прибор: корпус на PEN</text>
            <text class="t b" x="6" y="70">TN-S</text><text class="t" x="96" y="70">ТП ══ L1 L2 L3 N PE ═════════════► прибор: корпус на PE</text>
            <text class="t b" x="6" y="110">TN-C-S</text><text class="t" x="96" y="110">ТП ══ PEN ══► ВРУ: PEN → шина PE ─ перемычка ─ шина N ══ L N PE ══►</text>
            <text class="t b" x="6" y="150">TT</text><text class="t" x="96" y="150">ТП ══ L N ══► дом; корпуса — на свой заземлитель; УЗО обязательно (п. 1.7.59)</text>
            <text class="t b" x="6" y="190">IT</text><text class="t" x="96" y="190">нейтраль изолирована; первое замыкание на корпус — сигнал, не отключение</text>
            <text class="t b" x="6" y="234" style="fill:var(--ok)">Жилые и общественные здания — TN-S или TN-C-S (ПУЭ, п. 7.1.13)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какая система заземления</h4></summary>
          <p class="note" style="margin:0 0 12px">Описание объекта или щита — назови систему или найди ошибку. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="tnQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="tnO"></div>
          <div class="mm-msg" id="tnMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="tnNext">🎲 Следующий объект</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Где какая (ПУЭ, гл. 1.7 и 7.1)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>TN-C</b></td><td>старые дома, два провода в розетке; в жилых и общественных зданиях не применяют (ГОСТ 30331.1, п. 312.2.1)</td></tr>
              <tr><td><b>TN-C-S</b></td><td>самая частая: PEN до ВРУ, дальше N и PE раздельно</td></tr>
              <tr><td><b>TN-S</b></td><td>N и PE раздельно от самой подстанции</td></tr>
              <tr><td><b>TT</b></td><td>только если в TN нельзя обеспечить безопасность; УЗО обязательно (п. 1.7.59): ток через грунт — единицы ампер, автомату мало</td></tr>
              <tr><td><b>IT</b></td><td>где внезапное отключение опаснее: операционные, шахты (общая практика)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>PE и N: правила</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Разделение PEN</b></td><td>на вводе; PEN — на шину PE, перемычка на N; дальше не соединять (п. 1.7.135)</td></tr>
              <tr><td><b>PEN</b></td><td>только многофазные цепи, стационарно, ≥ 10 мм² медь / 16 мм² алюминий (п. 1.7.131); в однофазных N и PE не совмещают (п. 1.7.132)</td></tr>
              <tr><td><b>В цепи PE</b></td><td>никаких выключателей и автоматов; кроме вилки и ввода частного дома от ВЛ (п. 1.7.145)</td></tr>
              <tr><td><b>Корпуса</b></td><td>каждый — своим отводом, не «шлейфом» (п. 1.7.144)</td></tr>
              <tr><td><b>Сечение PE</b></td><td>фаза ≤ 16 — как фаза; 16–35 — 16; &gt; 35 — половина (табл. 1.7.5)</td></tr>
              <tr><td><b>Отдельный PE</b></td><td>медь 2,5 мм² в трубе, 4 мм² без защиты (п. 1.7.127)</td></tr>
              <tr><td><b>Не PE</b></td><td>газ, канализация, отопление, металлорукав (п. 1.7.123)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Нет PE в розетке — к электрику</b><span>он проложит PE от шины PE щита (переход на TN-C-S, п. 7.1.13)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Перемычка ноль — земля в розетке</b><span>в однофазной цепи N и PE не совмещают (п. 1.7.132): оборвётся ноль — корпус под 230 В</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>N и PE на одной шине после разделения</b><span>по PE пойдёт рабочий ток, УЗО будет выбивать (п. 1.7.135)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Систему — по числу жил одной линии</b><span>систему задаёт вся цепь от подстанции</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="uravn">
        <details class="acc" data-acc="uravn">
          <summary><span class="acc-t"><span class="eyebrow">Т7.2 · разделы 3–4 из 4 · уравнивание, заземление слаботочки</span>
          <h2>Уравнивание потенциалов, ГЗШ и заземление шкафов и экранов</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Весь металл здания — на одну главную шину, тогда между ним нет напряжения.</b> Функциональная «земля»
          слаботочки — по проекту: к ГЗШ или отдельно, а если связь есть — в одной точке; шкафы — каждый напрямую; экраны — по ГОСТ Р 70303 или ТД прибора.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПУЭ, ПТЭЭП</b></td><td>Правила устройства электроустановок; Правила технической эксплуатации электроустановок потребителей</td></tr>
            <tr><td><b>ГЗШ</b></td><td>главная заземляющая шина: к ней сходятся все защитные проводники (ПУЭ, п. 1.7.37)</td></tr>
            <tr><td><b>ОСУП, ДСУП</b></td><td>основная (на вводе) и дополнительная (в помещении) системы уравнивания потенциалов</td></tr>
            <tr><td><b>ЗУ</b></td><td>заземляющее устройство: заземлитель в грунте + проводники (п. 1.7.19)</td></tr>
            <tr><td><b>Функциональное</b></td><td>заземление для работы оборудования, не для безопасности (п. 1.7.30)</td></tr>
            <tr><td><b>СКС, ТД</b></td><td>структурированная кабельная система (Т3); документация изготовителя</td></tr>
            <tr><td><b>F/UTP, RS-485</b></td><td>витая пара с общим экраном из фольги (Т3.3); двухпроводная линия связи приборов (Т5)</td></tr>
            <tr><td><b>АПС</b></td><td>автоматическая пожарная сигнализация; шлейф — линия извещателей</td></tr>
            <tr><td><b>Горизонталь, магистраль</b></td><td>в СКС: этажный шкаф → розетка; между шкафами и зданиями</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: ГЗШ и функциональное заземление</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="К главной заземляющей шине: PE ввода, заземлитель, трубы воды, отопления, газа, каркас здания, централизованная вентиляция, молниезащита, оболочки кабелей связи. По проекту — связь с шиной функционального заземления в одной точке; от неё каждый шкаф 19 дюймов напрямую.">
            <rect class="box" x="300" y="20" width="200" height="60" rx="8"/><text class="t b" x="400" y="46" text-anchor="middle">ГЗШ</text><text class="t mu" x="400" y="68" text-anchor="middle">п. 1.7.82</text>
            <text class="t" x="6" y="34">PE ввода, заземлитель</text><text class="t" x="6" y="58">трубы: вода, отопление, газ</text><text class="t" x="6" y="82">каркас, центр. вентиляция</text>
            <text class="t" x="530" y="34">молниезащита II–III кат.</text><text class="t" x="530" y="58">оболочки кабелей связи</text><text class="t" x="530" y="82">функциональное заземление</text>
            <text class="t" x="262" y="58">►</text><text class="t" x="508" y="58">◄</text>
            <line x1="400" y1="80" x2="400" y2="120" stroke="var(--fg)" stroke-width="2"/><text class="t" x="412" y="106">если связь: одна точка, 16 мм², переходы ≤ 0,1 Ом (п. 5.2)</text>
            <rect class="box" x="300" y="120" width="200" height="44" rx="8"/><text class="t b" x="400" y="148" text-anchor="middle">Шина функц. заземления</text>
            <line x1="340" y1="164" x2="200" y2="196" stroke="var(--fg)" stroke-width="2"/><line x1="400" y1="164" x2="400" y2="196" stroke="var(--fg)" stroke-width="2"/><line x1="460" y1="164" x2="600" y2="196" stroke="var(--fg)" stroke-width="2"/>
            <text class="t" x="150" y="216">шкаф 1</text><text class="t" x="370" y="216">шкаф 2</text><text class="t" x="570" y="216">шкаф 3</text>
            <text class="t b" x="6" y="150" style="fill:var(--ok)">шкафы — каждый напрямую</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: куда и как заземлить</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="zmQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="zmO"></div>
          <div class="mm-msg" id="zmMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="zmNext">🎲 Следующая ситуация</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Уравнивание и заземлитель (ПУЭ)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>К ГЗШ</b></td><td>PE ввода, заземлитель, трубы (газ — после вставки), каркас, централизованная вентиляция, молниезащита II–III категорий, функциональное заземление, оболочки кабелей связи (п. 1.7.82)</td></tr>
              <tr><td><b>ГЗШ</b></td><td>в ВРУ — шина PE; отдельная — медь (сталь можно, алюминий нельзя), не меньше PE ввода; каждый провод — отдельно, отсоединяется инструментом (п. 1.7.119)</td></tr>
              <tr><td><b>ДСУП</b></td><td>всё, чего касаешься одновременно (п. 1.7.83); в ванных — обязательно (п. 7.1.88)</td></tr>
              <tr><td><b>ЗУ у нейтрали</b></td><td>≤ 2 / 4 / 8 Ом при линейном 660 / 380 / 220 В; наша сеть — 4 Ом (п. 1.7.101)</td></tr>
              <tr><td><b>Повторное на вводе</b></td><td>рекомендуется, сопротивление не нормируется (п. 1.7.61)</td></tr>
              <tr><td><b>«≤ 0,05 Ом»</b></td><td>из ПТЭЭП 2003 г., прил. 3, п. 26.1 (утратили силу в 2023 г.) — традиция; норма — в проекте</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Слаботочка (ГОСТ Р 70303-2022)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Функциональное</b></td><td>к ГЗШ (ПУЭ, п. 1.7.82) или отдельный заземлитель — по проекту (пп. 5.1, 6.1); если связь — в одной точке, медь ≥ 16 мм², все переходы ≤ 0,1 Ом (п. 5.2); к шине — сварка или болт ≥ М10 (п. 6.4)</td></tr>
              <tr><td><b>Шкафы 19"</b></td><td>каждый напрямую к магистральному проводнику — иначе уравнительные токи (п. 7.4); двери и рамы — так же (п. 7.7); табличка «НЕ УДАЛЯТЬ» — у ГЗШ и на магистрали (пп. 7.2, 7.3)</td></tr>
              <tr><td><b>Патч-панели</b></td><td>можно цепочкой, но первая и последняя — к шине шкафа (пп. 8.1–8.3)</td></tr>
              <tr><td><b>Экраны</b></td><td>непрерывны по всей длине, с розеткой и шнурами (п. 9.2); горизонталь — одна точка в этажном шкафу (п. 9.3); магистраль — оба конца (п. 9.4); коаксиал — оба, если есть уравнивание (п. 9.5)</td></tr>
              <tr><td><b>Пожарные линии</b></td><td>витая пара цифровых систем (ГОСТ Р 54429) — по ГОСТ Р 70303; КПСЭнг, лотки, трубы — по ГОСТ Р 50571.5.54 (СП 6.13130.2025, п. 6.4); сначала ТД прибора (Т2.4)</td></tr>
              <tr><td><b>Между зданиями</b></td><td>броня с двух сторон — петля: уравнивание между ГЗШ или оптика (пп. 6.2–6.3)</td></tr>
              <tr><td><b>12/24 В</b></td><td>в обычных помещениях защитное заземление не нужно: порог — 50 В~ / 120 В⎓; в сырых и снаружи — ниже (ПУЭ, п. 1.7.53); «минус» — не земля</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Свой шкаф и экраны — сам, по проекту</b><span>сначала указателем проверить корпус (Т1.5); к ГЗШ и шине PE щита подключает электрик</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Труба отопления вместо PE</b><span>трубы присоединяют к ГЗШ, но как PE не используют (п. 1.7.123)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Чистая земля» без проекта</b><span>между землями при аварии и грозе — разность потенциалов; отдельный заземлитель — только по проекту (пп. 5.1, 6.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Отсоединить провод от ГЗШ «на минутку»</b><span>по нему может идти ток — на разрыве напряжение; это работа электрика</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Экран с двух сторон в разных зданиях</b><span>без уравнивания по экрану пойдёт ток — помехи (Т1.7)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="avtomat">
        <details class="acc" data-acc="avtomat">
          <summary><span class="acc-t"><span class="eyebrow">Т7.3 · разделы 1–2 из 4 · автомат и его номинал</span>
          <h2>Автомат B, C, D: надписи и как выбрать номинал</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Автомат охраняет кабель, а не прибор: номинал не меньше тока нагрузки и не больше допустимого тока
          кабеля.</b> Буква — при скольких номиналах отключит мгновенно. Ставит и меняет автомат электрик.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>In</b></td><td>номинальный ток автомата: 16 в надписи C16</td></tr>
            <tr><td><b>IB</b></td><td>расчётный ток линии: сколько едят приборы (P ÷ 230)</td></tr>
            <tr><td><b>IZ</b></td><td>допустимый длительный ток кабеля (ПУЭ, табл. 1.3.4–1.3.7)</td></tr>
            <tr><td><b>Icn</b></td><td>отключающая способность: ток КЗ, который автомат разорвёт и останется целым (4500)</td></tr>
            <tr><td><b>КЗ</b></td><td>короткое замыкание: фаза на ноль или PE, сотни ампер</td></tr>
            <tr><td><b>1P, 2P, 1P+N</b></td><td>рвёт только фазу; фазу и ноль; фазу и ноль, защита — только на фазе</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: как отключает C16</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Шкала тока автомата C16: при 1,13 номинала, 18 ампер, держит час; при 1,45 номинала, 23 ампера, отключит меньше чем за час; при 2,55 номинала, 41 ампер, за 1–60 секунд; от 5 до 10 номиналов, 80–160 ампер, зона мгновенного отключения характеристики C; выше 160 ампер — мгновенно гарантированно.">
            <line x1="30" y1="110" x2="800" y2="110" stroke="currentColor" stroke-width="2"/>
            <text class="t b" x="30" y="30">× In</text><text class="t b" x="30" y="60">C16, А</text>
            <text class="t" x="130" y="30">1,13</text><text class="t" x="130" y="60">18</text><line x1="140" y1="98" x2="140" y2="122" stroke="currentColor"/>
            <text class="t" x="240" y="30">1,45</text><text class="t" x="240" y="60">23</text><line x1="250" y1="98" x2="250" y2="122" stroke="currentColor"/>
            <text class="t" x="350" y="30">2,55</text><text class="t" x="350" y="60">41</text><line x1="360" y1="98" x2="360" y2="122" stroke="currentColor"/>
            <text class="t" x="490" y="30">5</text><text class="t" x="480" y="60">80</text>
            <text class="t" x="650" y="30">10</text><text class="t" x="640" y="60">160</text>
            <rect x="480" y="96" width="190" height="28" rx="4" fill="none" stroke="var(--warn)" stroke-width="2"/>
            <text class="t" x="492" y="115" style="fill:var(--warn)">C: «сразу» где-то тут</text>
            <text class="t" x="100" y="150">держит час</text>
            <text class="t" x="210" y="170">отключит за час</text>
            <text class="t" x="330" y="150">за 1–60 с</text>
            <text class="t" x="660" y="150" style="fill:var(--ok)">≥ 10 × In — сразу</text>
            <text class="t b" x="30" y="212">B: 3–5 × In · C: 5–10 × In · D: 10–20 × In (ГОСТ IEC 60898-1-2020, табл. 2 и 7)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой автомат на линию</h4></summary>
          <p class="note" style="margin:0 0 12px">Линия, нагрузка, кабель — выбери автомат или найди ошибку. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="nomQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="nomO"></div>
          <div class="mm-msg" id="nomMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="nomNext">🎲 Следующая линия</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Надписи и характеристика</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>C16</b></td><td>буква — характеристика, 16 — номинал In, А</td></tr>
              <tr><td><b>4500</b></td><td>Icn: КЗ до 4 500 А разорвёт и останется рабочим (ГОСТ IEC 60898-1, п. 5.3.4)</td></tr>
              <tr><td><b>Ряд In</b></td><td>6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63… А (п. 5.3.2); меньше 6 — у производителей</td></tr>
              <tr><td><b>Перегруз</b></td><td>1,13 × In — держит час; 1,45 × In — отключит за час; 2,55 × In — за 1–60 с (табл. 7)</td></tr>
              <tr><td><b>B</b></td><td>сразу при 3–5 × In: длинные линии, малый ток КЗ</td></tr>
              <tr><td><b>C</b></td><td>сразу при 5–10 × In: розетки, свет, блоки питания, ИБП, РИП</td></tr>
              <tr><td><b>D</b></td><td>сразу при 10–20 × In: двигатели, насосы, трансформаторы</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Как выбрать номинал</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Правило</b></td><td>IB ≤ In ≤ IZ (ГОСТ Р 50571.4.43-2012, п. 433.1); I2 ≤ 1,45 × IZ у бытовых автоматов выполняется само</td></tr>
              <tr><td><b>IB</b></td><td>сумма ватт всего, что включат сразу ÷ 230 В</td></tr>
              <tr><td><b>IZ меди, кабель в воздухе</b></td><td>3×1,5 — 19 А; 3×2,5 — 25 А; 3×4 — 35 А; 3×6 — 42 А (ПУЭ, табл. 1.3.6)</td></tr>
              <tr><td><b>На практике</b></td><td>свет на 1,5 мм² — C10; розетки на 2,5 мм² — C16 (запас на пучки и нагрев; общая практика)</td></tr>
              <tr><td><b>Время</b></td><td>TN 220–230 В: розетки — не дольше 0,4 с; цепи щитов — до 5 с (ПУЭ, п. 1.7.79)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Посчитать по ваттам и кабелю: <button type="button" class="preset" data-zk="avtIn">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Номинал — по сумме нагрузки и не больше кабеля</b><span>шкаф видео 400 Вт на 3×1,5 → C6</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Блоки питания, ИБП, РИП — характеристика C</b><span>бросок тока при включении; B может выбивать</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Выбивает — поставим побольше»</b><span>автомат больше кабеля: кабель греется, автомат молчит</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«4500 — номинал»</b><span>это ток КЗ, который он переживёт</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="uzo">
        <details class="acc" data-acc="uzo">
          <summary><span class="acc-t"><span class="eyebrow">Т7.3 · разделы 3–4 из 4 · УЗО, дифавтомат, линии СПЗ</span>
          <h2>УЗО и дифавтомат: порог, тип, где нельзя</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>УЗО сравнивает ток туда и обратно и ловит утечку; от перегруза и КЗ — автомат.</b> Розетки — 30 мА,
          ввод — до 300 мА от пожара. На линиях пожарной сигнализации и других СПЗ — ни УЗО, ни дифавтоматов.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>IΔn</b></td><td>порог утечки УЗО: 10, 30, 100, 300 мА</td></tr>
            <tr><td><b>Дифавтомат, АВДТ</b></td><td>автомат и УЗО в одном корпусе (ГОСТ IEC 61009-1-2020)</td></tr>
            <tr><td><b>Тип AC, A, S</b></td><td>видит только синусоиду; ещё и полуволны от электроники; селективное, с выдержкой</td></tr>
            <tr><td><b>УЗДП</b></td><td>устройство защиты от дугового пробоя: ловит искрение в плохом контакте</td></tr>
            <tr><td><b>СПЗ, ПЭСПЗ</b></td><td>системы противопожарной защиты; их красная панель питания (Т7.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что куда в щите</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Слева панель ПЭСПЗ: автомат C6 на щит АПС через C16, в нём отдельный C6 на ППКП и на каждый РИП; автомат D на насос пожаротушения; УЗО, дифавтоматов и УЗДП нет, предохранителей нет. Справа обычный щит: на вводе УЗО 100 мА типа S, на розетки — дифавтоматы C16 30 мА тип A, на свет — C10.">
            <text class="t b" x="10" y="26" style="fill:var(--bad)">ПЭСПЗ (СП 6.13130.2025)</text>
            <text class="t" x="10" y="60">├─ C16 ──► ЩАПС: на каждый прибор свой C6</text>
            <text class="t" x="40" y="90">├─ C6 ──► ППКП · ├─ C6 ──► РИП-12 №1</text>
            <text class="t" x="40" y="120">└─ C6 ──► РИП-12 №2 (свой, п. 5.16)</text>
            <text class="t" x="10" y="150">└─ D ──► насос (п. 5.12)</text>
            <text class="t m" x="10" y="186" style="fill:var(--bad)">УЗО, дифавтоматов, УЗДП — нет (п. 5.13)</text>
            <text class="t m" x="10" y="208" style="fill:var(--bad)">предохранителей — нет (п. 5.26)</text>
            <text class="t b" x="440" y="26">Щит этажа (ПУЭ, гл. 7.1)</text>
            <text class="t" x="440" y="60">ввод: УЗО 100 мА, тип S</text>
            <text class="t" x="440" y="90">├─ C16 + 30 мА, A ──► розетки</text>
            <text class="t" x="440" y="120">├─ C6 + 30 мА, A ──► шкаф видео</text>
            <text class="t" x="440" y="150">└─ C10 ──► свет</text>
            <text class="t m" x="440" y="186" style="fill:var(--ok)">ввод ≥ 3 × линия (п. 7.1.73)</text>
            <text class="t m" x="440" y="208" style="fill:var(--ok)">розетки — 30 мА (п. 7.1.79)</text>
            <text class="t m" x="10" y="240">Что ставить на шкаф видео — по проекту; ставит электрик</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: УЗО — где можно и какое</h4></summary>
          <p class="note" style="margin:0 0 12px">Щит, линия или случай на объекте — выбери верный ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="uztQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="uztO"></div>
          <div class="mm-msg" id="uztMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="uztNext">🎲 Следующий случай</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Порог и время (ГОСТ IEC 61008-1-2020)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>0,5 × IΔn</b></td><td>может не отключить: 30 мА — молчит до 15 мА</td></tr>
              <tr><td><b>IΔn · 2 × · 5 ×</b></td><td>не дольше 0,3 · 0,15 · 0,04 с; на деле — десятки миллисекунд</td></tr>
              <tr><td><b>Тип S</b></td><td>с выдержкой (0,13–0,5 с при IΔn) — на ввод, выше по цепи</td></tr>
              <tr><td><b>In УЗО</b></td><td>сколько выдержит, не «от перегруза»; не меньше In автомата (паспорт IEK)</td></tr>
              <tr><td><b>Кнопка «Т»</b></td><td>механика, раз в месяц (паспорта IEK, EKF); порог — прибором (Т7.7)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Какой порог где (ПУЭ)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>30 мА</b></td><td>линии розеток (п. 7.1.79), ванные (п. 7.1.48); 10 мА на ванную — практика</td></tr>
              <tr><td><b>до 300 мА</b></td><td>ввод, от пожара (п. 7.1.84); людей не защищает</td></tr>
              <tr><td><b>Последовательно</b></td><td>выше по цепи — порог и время не меньше × 3 (п. 7.1.73)</td></tr>
              <tr><td><b>Утечка сети</b></td><td>не больше 1/3 IΔn (п. 7.1.83) — одно УЗО на весь щит выбивает</td></tr>
              <tr><td><b>TN-C</b></td><td>УЗО не ставят (п. 1.7.80, трёхфазные 4-проводные); корпус к PEN — только до УЗО</td></tr>
              <tr><td><b>Тип A</b></td><td>для блоков питания, ИБП, РИП, компьютеров (общая практика)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Линии СПЗ (СП 6.13130.2025)</h4></summary>
            <ul class="mistakes" aria-label="Правила для СПЗ">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>УЗО, дифавтомат, УЗДП на линии АПС</b><span>запрещено (п. 5.13): утечка отключит систему при пожаре</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Каждый ППКП, ППУ, ИБЭ (РИП) — на свой аппарат защиты</b><span>КЗ в одном не отключит соседний (п. 5.16); C16 от ПЭСПЗ — на щит АПС</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Насос пожаротушения — D; вентилятор ДУ — без тепловых расцепителей</b><span>п. 5.12 мягче (по перегрузкам, нет данных — от КЗ), СП 7.13130, п. 7.22 строже — выполняют строже (Т7.8); выбирает проектировщик</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Предохранители</b><span>в цепях питания СПЗ не применяют (п. 5.26)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Автомат подписан, красная метка</b><span>фасад ПЭСПЗ красный, «Не отключать!» (п. 5.11); C6 — практика</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="silmarka">
        <details class="acc" data-acc="silmarka">
          <summary><span class="acc-t"><span class="eyebrow">Т7.4 · разделы 1–2 из 4 · марка и сечение по току</span>
          <h2>Силовой кабель: марка ВВГнг(А)-LS и сечение по току</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Тип кабеля — по зданию, сечение — по автомату: после поправок на пучок и жару IZ ≥ In.</b>
          В офисе и школе — HF, для СПЗ — FR. Кладёт и подключает кабель электрик; ты читаешь оболочку и сверяешь с проектом.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ВВГ</b></td><td>медь, изоляция ПВХ, оболочка ПВХ, без брони (ГОСТ 31996-2012, п. 4.1); А впереди — алюминий</td></tr>
            <tr><td><b>нг(А), LS, HF, FR</b></td><td>не горит в пучке; мало дыма; без едких газов; огнестойкий (Т2.2)</td></tr>
            <tr><td><b>СПЗ</b></td><td>системы противопожарной защиты: АПС, СОУЭ, дымоудаление (Т7.1)</td></tr>
            <tr><td><b>IZ, In, IB</b></td><td>допустимый ток кабеля; номинал автомата; ток линии (Т7.3)</td></tr>
            <tr><td><b>СП 256</b></td><td>СП 256.1325800.2016 «Электроустановки жилых и общественных зданий»</td></tr>
            <tr><td><b>ПВХ, ППГ</b></td><td>поливинилхлорид (в нём хлор); кабель из полимера без галогенов — только у него HF</td></tr>
            <tr><td><b>ПУЭ</b></td><td>Правила устройства электроустановок: гл. 1.3 — 6-е изд., гл. 7.1 — 7-е</td></tr>
            <tr><td><b>Ф4, ТЦ</b></td><td>класс пожарной опасности: школы, офисы, банки; торговый центр</td></tr>
            <tr><td><b>ИБП, ПЭСПЗ, ППКП</b></td><td>бесперебойник 230 В; красная панель СПЗ; прибор пожарный (Т2.1, Т7.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что значат буквы</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Марка ВВГнг(А)-LS 3×2,5: В — изоляция жил ПВХ, медь, потому что нет буквы А впереди; В — оболочка ПВХ; Г — без брони; нг(А) — не распространяет горение в пучке; LS — мало дыма; 3 жилы по 2,5 квадратных миллиметра.">
            <text class="t b" x="20" y="40" style="font-size:22px">В В Г нг(А) - LS  3 × 2,5</text>
            <text class="t" x="20" y="80">В — изоляция жил ПВХ; «А» впереди нет — медь</text>
            <text class="t" x="20" y="105">В — оболочка ПВХ · Г — без брони (ГОСТ 31996-2012, п. 4.1)</text>
            <text class="t" x="20" y="130">нг(А) — не распространяет горение в пучке · LS — мало дыма</text>
            <text class="t" x="20" y="155">3 × 2,5 — три жилы (L, N, PE) по 2,5 мм²; 5 × … — L1 L2 L3 N PE</text>
            <text class="t" x="20" y="180">HF — только без ПВХ (в ПВХ хлор): ППГнг(А)-HF, ППГнг(А)-FRHF; «ВВГнг(А)-HF» не бывает</text>
            <text class="t b" x="20" y="212" style="fill:var(--ok)">Офис, школа (Ф4): ППГнг(А)-HF; линия СПЗ: ППГнг(А)-FRHF (СП 6.13130.2025, табл. Г.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой кабель и какое сечение</h4></summary>
          <p class="note" style="margin:0 0 12px">Здание, линия, лоток — выбери кабель или найди ошибку. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="skbQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="skbO"></div>
          <div class="mm-msg" id="skbMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="skbNext">🎲 Следующая линия</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Где какой кабель (СП 6.13130.2025, табл. Г.1)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Жилой до 75 м, склад</b></td><td>нг(А)-LS · СПЗ — нг(А)-FRLS</td></tr>
              <tr><td><b>Офис, школа, ТЦ (Ф4 и др.)</b></td><td>ППГнг(А)-HF · СПЗ — ППГнг(А)-FRHF</td></tr>
              <tr><td><b>Детсад, больница, гостиница</b></td><td>LSLTx или HFLTx · СПЗ — FR…LTx</td></tr>
              <tr><td><b>Лучше нужного</b></td><td>можно; хуже — нельзя (прим. 3)</td></tr>
              <tr><td><b>Медь</b></td><td>все линии СПЗ (СП 6.13130, п. 6.2); групповые сети — медь или сплавы 8030, 8176 (толще), чистый алюминий нельзя (СП 256, п. 15.3)</td></tr>
              <tr><td><b>Минимум меди</b></td><td>свет — 1,5 мм², розетки — 2,5 мм², стояки к квартирам — 4 мм² (газ) или 10 мм² (электроплиты); сплавы 8030, 8176 — на ступень толще (СП 256, табл. 15.3; в питающих сетях п. 15.3 требует от сплавов ≥ 16 мм² — по проекту)</td></tr>
              <tr><td><b>Мороз</b></td><td>ПВХ без подогрева — не ниже −15 °C (ГОСТ 31996-2012, п. 10.3)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Допустимый ток меди, А (ПУЭ, гл. 1.3)</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Сечение</b></td><td>3 провода в трубе · кабель 3-жильный в воздухе · в земле</td></tr>
              <tr><td><b>1,5 мм²</b></td><td>17 · 19 · 27</td></tr>
              <tr><td><b>2,5 мм²</b></td><td>25 · 25 · 38</td></tr>
              <tr><td><b>4 мм²</b></td><td>35 · 35 · 49</td></tr>
              <tr><td><b>6 мм²</b></td><td>42 · 42 · 60</td></tr>
              <tr><td><b>10 мм²</b></td><td>60 · 55 · 90</td></tr>
              <tr><td><b>Поправки</b></td><td>+30 °C × 0,94, +40 °C × 0,79 (табл. 1.3.3); 3 цепи на сплошном лотке × 0,79 (ГОСТ Р 50571.5.52, табл. B.52.17)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Ток → автомат → кабель</b><span>IZ после поправок ≥ In (Т7.3)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Ток из колонки «открыто» для лотка</b><span>пучок и жара: реальный ток меньше</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>ВВГ без «нг» в лоток</b><span>проверен только одиночно (Т2.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>LS в офисе</b><span>в Ф4 — HF (табл. Г.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«ВВГнг(А)-HF»</b><span>такой марки нет: HF — только ППГ (ГОСТ 31996-2012, п. 4.3)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="silsech">
        <details class="acc" data-acc="silsech">
          <summary><span class="acc-t"><span class="eyebrow">Т7.4 · разделы 3–4 из 4 · потеря напряжения, что видит слаботочник</span>
          <h2>Сечение по потере напряжения и кабель к шкафу и РИП</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Длинную линию выбирает не ток, а потеря напряжения: держать 3–4 % от щита.</b> Однофазная — 2L,
          трёхфазная — √3; медь под нагрузкой — 0,0225, а не 0,0175. Силовые и слаботочные — не на одном лотке без перегородки.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ΔU</b></td><td>потеря напряжения в кабеле, В или % (Т2.3)</td></tr>
            <tr><td><b>ρ</b></td><td>удельное сопротивление: Ом на метр жилы 1 мм²; медь горячая — 0,0225</td></tr>
            <tr><td><b>cos φ</b></td><td>коэффициент мощности: у нагревателя 1, у моторов и блоков питания меньше</td></tr>
            <tr><td><b>ВРУ, ПЭСПЗ, РИП</b></td><td>ввод здания; красная панель СПЗ; источник 12/24 В с АКБ (Т7.1, Т2.1)</td></tr>
            <tr><td><b>СП 256, ПУЭ</b></td><td>свод «Электроустановки жилых и общественных зданий»; Правила устройства электроустановок</td></tr>
            <tr><td><b>СПЗ, АКБ</b></td><td>системы противопожарной защиты; аккумуляторная батарея</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: формула и нормы</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Однофазная линия: потеря напряжения равна 2 умножить на 0,0225, на длину, на ток, на косинус фи и делить на сечение. Трёхфазная: вместо 2 корень из трёх, процент от 400 вольт. Нормы: освещение 3 процента, прочее 5 процентов от ввода по ГОСТ Р 50571.5.52, приложение G; от ВРУ 3 и 4 процента по СП 256, пункт 8.23.">
            <text class="t" x="20" y="34">ВРУ / щит 230 В ───────── L м, S мм² ─────────► прибор: 230 − ΔU</text>
            <text class="t b" x="20" y="74">1 фаза:  ΔU = 2 × 0,0225 × L × I × cos φ ÷ S</text>
            <text class="t b" x="20" y="104">3 фазы:  ΔU = 1,73 × 0,0225 × L × I × cos φ ÷ S  (процент — от 400 В)</text>
            <text class="t" x="20" y="144">ΔU % = ΔU ÷ U × 100</text>
            <text class="t" x="20" y="172">от ввода: свет 3 %, прочее 5 % (ГОСТ Р 50571.5.52, прил. G) · от ВРУ: 3 % и 4 % (СП 256, п. 8.23)</text>
            <text class="t b" x="20" y="210" style="fill:var(--ok)">Сечение = большее из двух: по току и по потере</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: дойдёт ли напряжение</h4></summary>
          <p class="note" style="margin:0 0 12px">Длина, нагрузка, кабель — реши, хватит ли сечения. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="sduQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="sduO"></div>
          <div class="mm-msg" id="sduMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="sduNext">🎲 Следующая линия</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Сколько можно потерять</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>На вводе</b></td><td>230 В ± 10 % (ГОСТ 32144-2013, п. 4.2.2)</td></tr>
              <tr><td><b>От ввода до прибора</b></td><td>свет 3 %, прочее 5 % — рекомендация (ГОСТ Р 50571.5.52, прил. G)</td></tr>
              <tr><td><b>От ВРУ</b></td><td>до светильников 3 %, до прочих 4 % (СП 256, п. 8.23)</td></tr>
              <tr><td><b>ρ меди</b></td><td>0,0225 под нагрузкой (= 0,0175 × 1,25); 0,0175 — холодная, для 12–24 В (Т2.3)</td></tr>
              <tr><td><b>Пример</b></td><td>1,5 кВт, 80 м: 3×2,5 — 4,1 %, 3×4 — 2,6 %</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Сечение по току и по потере сразу: <button type="button" class="preset" data-zk="kabS">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Что проверить слаботочнику</h4></summary>
            <ul class="mistakes" aria-label="Что проверить">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Маркировка на оболочке</b><span>марка, жилы × сечение, ГОСТ или ТУ, год — сверить с проектом и табл. Г.1</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Сечение против автомата</b><span>по однолинейке: на 3×1,5 — не больше C16 по таблице, на практике C10 (Т7.3)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Линия СПЗ — FR</b><span>СОУЭ, дымоудаление: FRLS / FRHF по зданию (п. 6.2); ППКП и РИП с АКБ — FR не обязателен (п. 6.3 «ж»), тип по зданию</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Слаботочка на силовом лотке без перегородки</b><span>нельзя (ПУЭ, п. 2.1.16); линии связи СПЗ — 300 мм от силовых (СП 6.13130, п. 6.4; Т2.4)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="trifaz">
        <details class="acc" data-acc="trifaz">
          <summary><span class="acc-t"><span class="eyebrow">Т7.5 · разделы 1–2 из 4 · фазы, напряжение, ток</span>
          <h2>Трёхфазная сеть 230/400 В: фазы, мощность, ток</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Фаза — ноль 230 В, фаза — фаза 400 В = 230 × √3.</b> Ток трёхфазной нагрузки — P ÷ (1,73 × 400 × cos φ)
          в каждой фазе. 220/380 и 230/400 — одна и та же сеть. Щиты и вводы — электрик.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>L1, L2, L3, N, PE</b></td><td>три фазы; нулевой рабочий; защитный проводник (ГОСТ Р 50462-2009, п. 6.2)</td></tr>
            <tr><td><b>Uф, Uл</b></td><td>фазное (фаза — ноль) 230 В; линейное (фаза — фаза) 400 В</td></tr>
            <tr><td><b>√3, cos φ</b></td><td>≈ 1,73; коэффициент мощности: нагреватель 1, мотор 0,8–0,9</td></tr>
            <tr><td><b>ТП, ВРУ, ЩР</b></td><td>подстанция; ввод здания; распределительный щит (Т7.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: фазное и линейное</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="От подстанции идут четыре провода: L1, L2, L3 и N. Между фазой и нулём 230 вольт, между двумя фазами 400 вольт, это 230 умножить на корень из трёх. Однофазная линия: фаза, ноль и PE. Трёхфазная: L1, L2, L3, N, PE, кабель пять жил.">
            <text class="t b" x="10" y="30">ТП 0,4 кВ</text>
            <text class="t" x="110" y="30">── L1 ────────────────►</text>
            <text class="t" x="110" y="58">── L2 ────────────────►</text>
            <text class="t" x="110" y="86">── L3 ────────────────►</text>
            <text class="t" x="110" y="114">── N ─────────────────►</text>
            <text class="t b" x="420" y="44" style="fill:var(--ok)">фаза — ноль: Uф = 230 В</text>
            <text class="t b" x="420" y="74" style="fill:var(--warn)">фаза — фаза: Uл = 400 В = 230 × 1,73</text>
            <text class="t" x="420" y="104">± 10 % на вводе (ГОСТ 32144-2013, п. 4.2.2)</text>
            <text class="t" x="10" y="160">Однофазная линия: L + N + PE, кабель 3×… — свет, розетки, РИП, шкафы</text>
            <text class="t" x="10" y="186">Трёхфазная: L1 L2 L3 N PE, кабель 5×… — насосы, вентиляторы, плиты, щиты</text>
            <text class="t m" x="10" y="216">220/380 (старое, СП 256, п. 8.23) = 230/400 (ГОСТ 29322-2014) — одна сеть</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: фазы, вольты, амперы</h4></summary>
          <p class="note" style="margin:0 0 12px">Вопрос о трёхфазной сети — выбери ответ. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="f3Q" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="f3O"></div>
          <div class="mm-msg" id="f3Msg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="f3Next">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Напряжения и цвета</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>230 / 400 В</b></td><td>фаза — ноль / фаза — фаза (ГОСТ 29322-2014, табл. 1)</td></tr>
              <tr><td><b>220 / 380 В</b></td><td>старое написание той же сети (СП 256, п. 8.23; ПУЭ)</td></tr>
              <tr><td><b>Цвета фаз</b></td><td>чёрный, коричневый, серый — но номер фазы цветом не задан (ГОСТ Р 50462, п. 5.2.3, прим. 3)</td></tr>
              <tr><td><b>Шины A, B, C</b></td><td>жёлтая, зелёная, красная (ПУЭ, п. 1.1.30)</td></tr>
              <tr><td><b>N, PE</b></td><td>синий (голубой); жёлто-зелёный (Т7.2)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Мощность и ток</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Однофазная</b></td><td>I = P ÷ (230 × cos φ) ≈ 4,3 А на кВт</td></tr>
              <tr><td><b>Трёхфазная</b></td><td>I = P ÷ (1,73 × 400 × cos φ) ≈ 1,45 А на кВт — в каждой фазе</td></tr>
              <tr><td><b>15 кВт</b></td><td>одной фазой ≈ 65 А, на три фазы ≈ 22 А в каждой</td></tr>
              <tr><td><b>Мотор</b></td><td>на шильдике мощность на валу: ток бери с шильдика или делить ещё на КПД — 7,5 кВт, cos φ 0,85, η 0,88 → 14,5 А</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Ток трёхфазной нагрузки: <button type="button" class="preset" data-zk="i3f">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Между фазами 460 В»</b><span>фазы сдвинуты: 230 × 1,73 = 400 В</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Ток = P ÷ 400»</b><span>в каждой фазе P ÷ (1,73 × 400 × cos φ)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Коричневый — всегда L1»</b><span>смотри маркировку L1/L2/L3 и схему</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>400 В — только электрик</b><span>не открывать щиты с тремя фазами (Т1.5)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="perekos">
        <details class="acc" data-acc="perekos">
          <summary><span class="acc-t"><span class="eyebrow">Т7.5 · разделы 3–4 из 4 · перекос, обрыв нуля, чередование</span>
          <h2>Нагрузка по фазам, обрыв нуля, реле напряжения</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Однофазные линии раскладывают по фазам поровну: по нулю тогда почти нет тока.</b> Обрыв нуля — до
          400 В на слабой нагрузке: первыми горят РИП и блоки питания. Ноль не тоньше фазы.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Перекос фаз</b></td><td>неравная нагрузка: по одной фазе много тока, по другой мало</td></tr>
            <tr><td><b>Реле напряжения, УЗМ</b></td><td>отключает линию, если напряжение вышло за пороги (УЗМ — устройство защиты многофункциональное)</td></tr>
            <tr><td><b>Чередование фаз</b></td><td>порядок L1 → L2 → L3: в какую сторону крутится двигатель</td></tr>
            <tr><td><b>РИП, ППКП, СПЗ</b></td><td>источник 12/24 В; прибор пожарный; противопожарные системы (Т2.1, Т7.1)</td></tr>
            <tr><td><b>K2U, ДУ</b></td><td>коэффициент несимметрии напряжений, %; дымоудаление</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: обрыв нуля</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Слева целый ноль: чайник на L1, РИП на L2, свет на L3, у каждого 230 вольт. Справа ноль оборван, свет на L3 выключен: чайник и РИП оказываются последовательно между фазами L1 и L2, на 400 вольтах. На РИП около 388 вольт, на чайнике около 12 вольт: РИП горит.">
            <text class="t b" x="10" y="28" style="fill:var(--ok)">Ноль целый</text>
            <text class="t" x="10" y="60">L1 ─ чайник 2 кВт ─┐</text>
            <text class="t" x="10" y="88">L2 ─ РИП 60 ВА ────┼─ N ═ к ТП</text>
            <text class="t" x="10" y="116">L3 ─ свет 1 кВт ───┘</text>
            <text class="t m" x="10" y="148">на каждом 230 В</text>
            <text class="t b" x="430" y="28" style="fill:var(--bad)">Ноль оборван</text>
            <text class="t" x="430" y="60">L1 ─ чайник (26 Ом) ─┐</text>
            <text class="t" x="430" y="88">L2 ─ РИП (880 Ом) ───┼─ N ╳</text>
            <text class="t" x="430" y="116">L3 ─ свет выключен ──┘</text>
            <text class="t m" x="430" y="148" style="fill:var(--bad)">L1–L2: 400 В на чайник + РИП</text>
            <text class="t m" x="430" y="172" style="fill:var(--bad)">РИП ≈ 388 В — горит; чайник ≈ 12 В</text>
            <text class="t b" x="10" y="214">ГОСТ 32144-2013, прил. А, п. А.2: при обрыве нуля — до линейного напряжения, часами</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: разложи нагрузку по фазам</h4></summary>
          <p class="note" style="margin:0 0 12px">Щит на три фазы. Нажми L1, L2 или L3 у каждой линии — внизу токи фаз, ток в нуле и
            разница. Цель — разница не больше 30 %: этот порог СП 256, п. 10.5 даёт для освещения, для смешанного щита — ориентир.
            Процент считаем от самой нагруженной фазы — наше толкование, норма базу не задаёт. Линии переключает электрик, здесь — на бумаге.</p>
          <div id="fzL"></div>
          <div class="mm-msg" id="fzMsg" aria-live="polite" style="margin-top:12px"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="fzNext">🎲 Другой щит</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Раскладка по фазам и ноль</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Освещение</b></td><td>разница токов фаз ≤ 30 % в щитке, ≤ 15 % в начале питающей линии (СП 256, п. 10.5)</td></tr>
              <tr><td><b>Ряды светильников</b></td><td>поочерёдно на разные фазы (СП 256, п. 11.7)</td></tr>
              <tr><td><b>Ток в нуле</b></td><td>при равной нагрузке ≈ 0; L1 30 А, L2 и L3 по 10 А → в нуле 20 А</td></tr>
              <tr><td><b>Сечение N</b></td><td>не меньше фазы в любом случае: однофазные двухпроводные; фаза ≤ 16 мм² меди; 3-я гармоника 15–33 % (ГОСТ Р 50571.5.52, п. 524.2.1)</td></tr>
              <tr><td><b>Несимметрия</b></td><td>K2U ≤ 2 % (95 % времени), ≤ 4 % — всегда (ГОСТ 32144-2013, п. 4.2.5)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Обрыв нуля, реле, чередование</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Обрыв нуля</b></td><td>слабая нагрузка получает почти 400 В (ГОСТ 32144, прил. А); корпуса — если оборван PEN (Т7.2)</td></tr>
              <tr><td><b>Реле напряжения</b></td><td>рекомендация СП 256, п. 12.3; ставит электрик; подробно — Т7.10</td></tr>
              <tr><td><b>Уставки (УЗМ-51М)</b></td><td>верх 240–290 В — 0,1 с; низ 100–210 В — 10 с; выше 300 В — 20 мс (данные производителя)</td></tr>
              <tr><td><b>Чередование</b></td><td>две фазы поменяли — двигатель крутится наоборот; проверяет электрик указателем (ГОСТ IEC 61557-7-2013)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что касается слаботочника</h4></summary>
            <ul class="mistakes" aria-label="Что касается слаботочника">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>РИП, ППКП, коммутаторы — однофазные</b><span>при обрыве нуля горят первыми; реле напряжения — к электрику</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Вентилятор ДУ — проверить тягу</b><span>при неверном чередовании крутится наоборот (Т6.4)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Все розетки на одну фазу</b><span>перекос, ток в нуле, фаза перегружена</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Ноль тоньше фазы в офисе</b><span>третья гармоника складывается в нуле</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="shchit">
        <details class="acc" data-acc="shchit">
          <summary><span class="acc-t"><span class="eyebrow">Т7.6 · разделы 1–3 из 3 · корпус, шины, сборка, ошибки</span>
          <h2>Щит: что внутри и как собирают по схеме</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Вводной аппарат, автоматы, шины N и PE раздельно, схема на дверце.</b> На шинах N и PE — один провод на зажим, жила с НШВИ,
          затяжка по паспорту. Щит 230/400 В собирает и включает электрик; слаботочник смотрит по однолинейке и при открытой
          электриком дверце.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>НКУ</b></td><td>низковольтное комплектное устройство — любой щит до 1000 В (ГОСТ IEC 61439)</td></tr>
            <tr><td><b>Модуль</b></td><td>ширина однополюсного автомата, 17,5–18 мм на DIN-рейке 35 мм</td></tr>
            <tr><td><b>QS, QF, QD</b></td><td>выключатель нагрузки; автомат; УЗО — буквы однолинейки (Т7.1)</td></tr>
            <tr><td><b>НШВИ</b></td><td>наконечник штыревой втулочный изолированный — на многопроволочную жилу (Т2.6)</td></tr>
            <tr><td><b>IP2XC</b></td><td>пальцем и проволокой 2,5 мм до токоведущих частей не достать</td></tr>
            <tr><td><b>Класс I, II</b></td><td>щиток металлический, корпус на PE; щиток с двойной изоляцией</td></tr>
            <tr><td><b>PEN, TN-C-S</b></td><td>совмещённый N + PE; система, где PEN делят на N и PE (Т7.2)</td></tr>
            <tr><td><b>ЩАПС, ППКП, РИП</b></td><td>щит питания АПС; прибор пожарный; источник 12/24 В (Т7.1, Т7.3)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: что где в щите</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Щит ЩР-1. Сверху на DIN-рейке: вводной выключатель QS1, УЗО, автоматы линий, их питает гребёнка. Ниже шина N, синяя, на изоляторах, и шина PE, жёлто-зелёная, на корпусе. Кабели заходят снизу через сальники. На дверце схема и таблица линий, знак Осторожно, электрическое напряжение.">
            <rect class="box" x="6" y="10" width="560" height="230" rx="6"/>
            <text class="t b" x="16" y="34">ЩР-1 · дверца IP3X, панель IP2XC (ГОСТ 32397)</text>
            <text class="t" x="16" y="66">QS1 ввод │ QD1 УЗО │ QF1 C10 │ QF2 C16 │ резерв</text>
            <text class="t m" x="16" y="92">─── гребёнка L питает ряд автоматов ───</text>
            <text class="t b" x="16" y="132" style="fill:var(--ok)">шина N  ● ● ● ●  — на изоляторах</text>
            <text class="t b" x="16" y="162" style="fill:var(--ok)">шина PE ● ● ● ●  — на корпусе (класс I)</text>
            <text class="t" x="16" y="202">▲ кабели снизу через сальники — IP сохраняется</text>
            <text class="t" x="16" y="226">(ГОСТ 32397-2020, п. 6.2.24)</text>
            <text class="t b" x="580" y="40">дверца:</text>
            <text class="t" x="580" y="66">схема щитка</text>
            <text class="t" x="580" y="90">таблица линий</text>
            <text class="t" x="580" y="114">(п. 6.2.25)</text>
            <text class="t b" x="580" y="150" style="fill:var(--warn)">«Осторожно!</text>
            <text class="t b" x="580" y="174" style="fill:var(--warn)">Электрическое</text>
            <text class="t b" x="580" y="198" style="fill:var(--warn)">напряжение»</text>
            <text class="t" x="580" y="222">(п. 6.4.9)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: собери щит по схеме</h4></summary>
          <p class="note" style="margin:0 0 12px">Нажимай шаги сборки по порядку. Щит 230/400 В собирает электрик без напряжения — ты учишься узнавать правильную работу и так же собирать свой шкаф 19".</p>
          <ol class="ord-done" id="shcD"></ol>
          <div class="pd-pts" id="shcO"></div>
          <div class="mm-msg" id="shcMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="shcNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Корпус и шины</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>IP31</b></td><td>ВУ, ВРУ, ГРЩ вне электрощитовой; от труб и газовых счётчиков ≥ 1 м (ПУЭ, п. 7.1.28)</td></tr>
              <tr><td><b>IP3X / IP2XC</b></td><td>групповой щиток: дверца закрыта / панель при открытой дверце (ГОСТ 32397-2020, п. 6.4.1)</td></tr>
              <tr><td><b>N и PE</b></td><td>раздельные шины (ПУЭ, п. 1.7.135); в металлическом щитке N — на изоляторах, PE — на корпусе (ГОСТ 32397, п. 6.3.2)</td></tr>
              <tr><td><b>Перемычка N–PE</b></td><td>в щите ниже точки разделения PEN снимают (п. 6.3.11); где приходит PEN — N и PE соединены, PEN на шину PE (ПУЭ, п. 1.7.135)</td></tr>
              <tr><td><b>Провода внутри</b></td><td>медные (ПУЭ, п. 7.1.31; ГОСТ 32397, п. 6.7.1)</td></tr>
              <tr><td><b>Резерв</b></td><td>15–20 % свободных модулей — общая практика</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Сборка: зажим и затяжка</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Шины N и PE</b></td><td>каждый проводник группы в свой зажим (ГОСТ 32397, п. 6.3.6); зажимов N — не меньше, чем цепей (ГОСТ IEC 61439-3, п. 8.8)</td></tr>
              <tr><td><b>Зажим автомата</b></td><td>сколько разрешает паспорт; два разных сечения — нельзя; аккуратнее — гребёнка (Т2.6)</td></tr>
              <tr><td><b>НШВИ</b></td><td>на многопроволочную жилу под винт; лужёный конец — только где разрешено (ГОСТ Р 50571.5.52, п. 526.8)</td></tr>
              <tr><td><b>Момент</b></td><td>из паспорта: ВА 47-29 — 2,5 Н·м; нет паспорта — ГОСТ 10434-82: М4 1,2, М5 2,0 Н·м</td></tr>
              <tr><td><b>Корпуса</b></td><td>к PE каждый отдельно, не «шлейфом» (ПУЭ, п. 1.7.144)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>N и PE на одной шине</b><span>после разделения PEN — раздельно (Т7.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Два провода под зажим шины N/PE</b><span>один проводник на зажим (п. 6.3.6); под автомат — по паспорту</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Схема «у прораба»</b><span>схема и таблица линий — на дверце</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Сниму панель — посмотрю»</b><span>под панелью шины 230/400 В — только электрик</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>ЩАПС</b><span>каждый ППКП и РИП на своём автомате, без УЗО, подписан (Т7.3)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Потемнела изоляция у зажима</b><span>слабый контакт греется — сообщить электрику сразу</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="izmer">
        <details class="acc" data-acc="izmer">
          <summary><span class="acc-t"><span class="eyebrow">Т7.7 · разделы 1–3 из 3 · изоляция, петля, УЗО, заземление</span>
          <h2>Измерения электрика: что значат числа в протоколе</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Изоляция линии 230 В — мегаомметр 500 В, ≥ 1 МОм; петля — Iкз ≥ 10 × In для C; УЗО — между 0,5 и 1 × IΔn;
          ЗУ подстанции — 4 Ом, у здания — по проекту.</b> Мерит электролаборатория поверенным прибором; ты читаешь протокол и понимаешь, готова ли
          сеть для твоей системы.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Zпетли, Iкз</b></td><td>сопротивление петли фаза-ноль; ток КЗ = 230 ÷ Zпетли</td></tr>
            <tr><td><b>КЗ, In, ЗУ</b></td><td>короткое замыкание; номинал автомата; заземляющее устройство</td></tr>
            <tr><td><b>IΔn</b></td><td>порог УЗО: 30 мА и т. д. (Т7.3)</td></tr>
            <tr><td><b>БСНН, ЗСНН</b></td><td>безопасное и защитное сверхнизкое напряжение — цепи 12–24 В от отдельного источника</td></tr>
            <tr><td><b>Металлосвязь</b></td><td>непрерывность PE и перемычек: корпус действительно соединён с шиной PE</td></tr>
            <tr><td><b>Поверка</b></td><td>проверка прибора метрологами, подтверждается записью в ФГИС «Аршин» (102-ФЗ, ст. 13)</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: четыре замера</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Четыре замера электролаборатории. Изоляция: мегаомметр 500 вольт, не меньше 1 мегаома, электронику отсоединяют. Петля фаза-ноль: ток короткого замыкания 230 делить на сопротивление петли, должен быть не меньше 10 номиналов автомата C. УЗО: срабатывает между половиной и полным током уставки. Заземляющее устройство подстанции: 4 ома, у здания число из проекта, три замера со сдвигом электрода.">
            <rect class="box" x="6" y="8" width="776" height="50" rx="6"/>
            <text class="t b" x="14" y="38">Изоляция</text><text class="t" x="170" y="38">500 В, ≥ 1 МОм; электронику и УЗИП отсоединить</text>
            <rect class="box" x="6" y="64" width="776" height="50" rx="6"/>
            <text class="t b" x="14" y="94">Петля</text><text class="t" x="170" y="94">Iкз = 230 ÷ Zпетли ≥ 10 × In (для C), с запасом 2/3</text>
            <rect class="box" x="6" y="120" width="776" height="50" rx="6"/>
            <text class="t b" x="14" y="150">УЗО</text><text class="t" x="170" y="150">срабатывает от 0,5 × IΔn до IΔn; 30 мА → 15–30 мА</text>
            <rect class="box" x="6" y="176" width="776" height="50" rx="6"/>
            <text class="t b" x="14" y="206">Заземление</text><text class="t" x="170" y="206">ЗУ подстанции — 4 Ом; у здания — по проекту; 3 замера</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: что показал прибор</h4></summary>
          <p class="note" style="margin:0 0 12px">Строка из протокола — годится или нет? Почему — появится сразу.</p>
          <div class="mm-msg warn" id="ipQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="ipO"></div>
          <div class="mm-msg" id="ipMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="ipNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Изоляция</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Цепи 230/400 В</b></td><td>500 В, ≥ 1 МОм (ГОСТ Р 50571.16-2019, табл. 6.1)</td></tr>
              <tr><td><b>Цепи 12–24 В</b></td><td>250 В, ≥ 0,5 МОм (там же)</td></tr>
              <tr><td><b>По ПУЭ</b></td><td>проводки 1000 В, ≥ 0,5 МОм; щиты 500–1000 В, 0,5 МОм (табл. 1.8.34)</td></tr>
              <tr><td><b>Отсоединить</b></td><td>электронику и УЗИП; иначе 250 В и ≥ 1 МОм (п. 6.4.3.3)</td></tr>
              <tr><td><b>После замера</b></td><td>снять заряд заземлением (ПОТЭЭ, п. 39.31)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Петля, УЗО, заземление</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Петля</b></td><td>Iкз = 230 ÷ Zпетли; C — ≥ 10 × In, B — ≥ 5 × In (Т7.3); с запасом Z ≤ 2/3 × 230 ÷ (10 × In), C16 ≈ 0,96 Ом (прил. D)</td></tr>
              <tr><td><b>УЗО</b></td><td>порог от 0,5 до 1 × IΔn; время при IΔn ≤ 0,3 с, у S — 0,13–0,5 с (ГОСТ IEC 61008-1-2020); «Т» — только механика</td></tr>
              <tr><td><b>Заземление</b></td><td>ЗУ нейтрали трансформатора — 4 Ом с повторными, сам 30 Ом (ПУЭ, п. 1.7.101); повторное у здания — не нормируется (п. 1.7.61), по проекту</td></tr>
              <tr><td><b>Металлосвязь</b></td><td>в ГОСТ числа нет; 0,05 Ом — из отменённых ПТЭЭП 2003, по программе испытаний</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Ток КЗ и автомат: <button type="button" class="preset" data-zk="kzA">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мерить с РИП и коммутаторами</b><span>500 В их сожгут — отсоединить</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Мультиметр показал ∞»</b><span>изоляцию проверяют только мегаомметром</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Iкз сравнить с In</b><span>с 10 × In для C: 128 А при C16 — мало</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Протокол без поверки прибора</b><span>результат не подтверждён — не принимать</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Мерит электролаборатория</b><span>обученный персонал по распоряжению (ПОТЭЭ, п. 39.28)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="kontaktor">
        <details class="acc" data-acc="kontaktor">
          <summary><span class="acc-t"><span class="eyebrow">Т7.8 · разделы 1–2 из 3 · контактор, схема пуска, тепловое реле</span>
          <h2>Контактор и схема пуска двигателя</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Слабая катушка включает сильные контакты.</b> Для мотора контактор выбирают по току AC-3. «Стоп» — НЗ,
          «Пуск» — НР, параллельно «Пуску» — блок-контакт (самоподхват). От КЗ — автомат, от перегрузки — тепловое реле.
          Шкаф 400 В собирает и подключает электрик при отключённом вводе; пробный пуск под напряжением — тоже он.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>KM, KK</b></td><td>контактор (магнитный пускатель); реле электротепловое (ГОСТ 2.710-81)</td></tr>
            <tr><td><b>SB, HL, QF, M</b></td><td>кнопка; сигнальная лампа; автомат; двигатель</td></tr>
            <tr><td><b>НЗ / НР</b></td><td>нормально замкнутый / нормально разомкнутый (Т1.8)</td></tr>
            <tr><td><b>AC-1, AC-3</b></td><td>категории: нагреватели; пуск двигателя (ГОСТ Р 50030.4.1-2002, табл. 1)</td></tr>
            <tr><td><b>Uc</b></td><td>напряжение катушки: 24, 230, 400 В~</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: пуск с самоподхватом</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Силовая цепь: три фазы через автомат QF, силовые контакты контактора KM и тепловое реле KK к двигателю M. Цепь управления: фаза, кнопка Стоп нормально замкнутая, кнопка Пуск нормально разомкнутая, параллельно ей блок-контакт KM 13-14, дальше катушка KM, контакт теплового реле 95-96 и ноль. Нажал Пуск — контактор включился и держит сам себя через блок-контакт.">
            <text class="t b" x="10" y="28">Силовая</text>
            <text class="t" x="130" y="28">L1 L2 L3 ── QF (КЗ) ── KM ── KK (перегрузка) ── M</text>
            <text class="t b" x="10" y="74">Управление</text>
            <text class="t" x="130" y="74">L ── QF2 ── SB1 «Стоп» НЗ ── SB2 «Пуск» НР ── катушка KM ── KK 95-96 НЗ ── N</text>
            <text class="t b" x="130" y="104" style="fill:var(--ok)">параллельно SB2 «Пуск» — блок-контакт KM 13-14 НР: самоподхват</text>
            <text class="t" x="10" y="170">«Пуск» → катушка → KM 13-14 замкнулся → кнопку отпустил — KM держит сам себя</text>
            <text class="t m" x="10" y="200" style="fill:var(--warn)">пропало напряжение → KM отпал → сам не включится (ГОСТ Р МЭК 60204-1, п. 7.5)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: схема пуска</h4></summary>
          <p class="note" style="margin:0 0 12px">Собери цепь управления от фазы к нулю: нажимай элементы по порядку. Это работа на бумаге — шкаф собирает электрик при отключённом вводе.</p>
          <ol class="ord-done" id="pkD"></ol>
          <div class="pd-pts" id="pkO"></div>
          <div class="mm-msg" id="pkMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="pkNext">↺ Заново</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Контактор</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Для мотора</b></td><td>ток по AC-3 не меньше тока мотора: КМИ-11810 — 18 А AC-3 (7,5 кВт/400 В), 32 А AC-1</td></tr>
              <tr><td><b>Катушка</b></td><td>притягивает при 0,8–1,1 Uc, отпускает при 0,3–0,6 Uc; 60 ВА пуск, 7 ВА удержание (каталог IEK)</td></tr>
              <tr><td><b>Блок-контакты</b></td><td>встроенный один (13-14) — самоподхват в цепи 230 В; сигнал «включён» на прибор — отдельный контакт приставки ПКИ</td></tr>
              <tr><td><b>На схеме</b></td><td>контакты в начальном положении: катушки без тока (ГОСТ 2.755-87, п. 1.1)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Ток мотора (с КПД): <button type="button" class="preset" data-zk="i3f">Посчитать</button></p>
          </details>
          <details class="panel fold">
            <summary><h4>Тепловое реле и кнопки</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Тепловое реле</b></td><td>от перегрузки, не от КЗ; уставка — ток с шильдика; 95-96 НЗ в цепь катушки, 97-98 НР — «авария»</td></tr>
              <tr><td><b>Классы</b></td><td>при 7,2 × уставки: 10A — 2–10 с, 10 — 4–10 с, 20 — 6–20 с, 30 — 9–30 с (ГОСТ Р 50030.4.1, табл. 2–3); РТИ — класс 10</td></tr>
              <tr><td><b>«Пуск»</b></td><td>белый, серый, чёрный или зелёный; не красный (ГОСТ Р МЭК 60204-1, п. 10.2.1)</td></tr>
              <tr><td><b>«Стоп»</b></td><td>чёрный, серый, белый; красный — можно, но не рядом с аварийной кнопкой; не зелёный</td></tr>
              <tr><td><b>Аварийный стоп</b></td><td>красный на жёлтом фоне (п. 10.7.3)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Можно и нельзя</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Контактор для мотора по AC-1</b><span>контакты обгорят на пусках — смотри AC-3</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Тепловое реле — от КЗ»</b><span>только от перегрузки; от КЗ — автомат</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>95-96 не в цепи катушки</b><span>реле сработает, а мотор продолжит греться</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Самоподхват</b><span>после пропадания напряжения мотор сам не стартует</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="pozhavt">
        <details class="acc" data-acc="pozhavt">
          <summary><span class="acc-t"><span class="eyebrow">Т7.8 · раздел 3 из 3 · ШКП, КПБ, частотник</span>
          <h2>Шкаф пожарной автоматики: как АПС пускает вентилятор</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Прибор даёт 24 В на вход шкафа — шкаф сам пускает мотор 400 В и докладывает «пущен».</b> В цепях
          противодымной вентиляции нет тепловых расцепителей. Ключ шкафа — в «Автоматическом». Частотник шумит: 300 мм и экран.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПДВ, ДУ</b></td><td>противодымная вентиляция; дымоудаление</td></tr>
            <tr><td><b>ШКП</b></td><td>шкаф контрольно-пусковой Болид: пускает насос или вентилятор</td></tr>
            <tr><td><b>С2000-КПБ</b></td><td>контрольно-пусковой блок Болид: 6 выходов 24 В</td></tr>
            <tr><td><b>ППКП, ППУ, АУПТ</b></td><td>прибор приёмно-контрольный; прибор управления; автоматическая установка пожаротушения</td></tr>
            <tr><td><b>ПЧ</b></td><td>преобразователь частоты (частотник)</td></tr>
            <tr><td><b>МПН, УДП</b></td><td>модуль подключения нагрузки (контроль линии КПБ); устройство дистанционного пуска</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: от прибора до вентилятора</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Прибор пожарный управляет блоком С2000-КПБ. Выход 24 вольта с контролем цепи идёт на клеммы Автоматическое шкафа ШКП. Ключ шкафа в положении Автоматическое. Контактор шкафа пускает вентилятор дымоудаления 400 вольт. Сигнальный выход шкафа Двигатель возвращает на прибор сигнал вентилятор пущен. Вытяжная включается раньше приточной на 20–30 секунд.">
            <rect class="box" x="6" y="10" width="200" height="60" rx="6"/>
            <text class="t b" x="16" y="36">ППКП / ППУ</text><text class="t" x="16" y="58">С2000-КПБ</text>
            <text class="t" x="214" y="36">── 24 В, контроль ──►</text>
            <rect class="box" x="420" y="10" width="200" height="60" rx="6"/>
            <text class="t b" x="430" y="36">ШКП</text><text class="t" x="430" y="58">ключ «Автомат.»</text>
            <text class="t" x="628" y="36">── 400 В ──► M</text>
            <text class="t" x="214" y="98">◄── выход ШКП «Двигатель»: «ДУ пущен» ──</text>
            <text class="t b" x="10" y="146" style="fill:var(--ok)">вытяжная ДУ — раньше приточной на 20–30 с; общеобменная — отключить (СП 7.13130, п. 7.20)</text>
            <text class="t b" x="10" y="178" style="fill:var(--bad)">в цепях ПДВ — без тепловых расцепителей (СП 7.13130, п. 7.22)</text>
            <text class="t m" x="10" y="208">выход КПБ: 10,2–28,4 В от своего питания, до 2,5 А; внешний источник — нельзя</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: пожарная автоматика на ПНР</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на наладке — выбери, что делать. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="pfaQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="pfaO"></div>
          <div class="mm-msg" id="pfaMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="pfaNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Нормы пуска</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Пуск ПДВ</b></td><td>автоматически и дистанционно (пульт, УДП у выходов и в пожарных шкафах) (СП 7.13130, п. 7.20)</td></tr>
              <tr><td><b>Общеобменная</b></td><td>отключается при пожаре (пп. 6.24, 7.20; СП 484, пп. 7.7.1–7.7.7)</td></tr>
              <tr><td><b>Без теплового</b></td><td>в цепях ПДВ нельзя тепловые расцепители; вентиляторы — без термоконтактов (п. 7.22); советуют автомат МА — только от КЗ</td></tr>
              <tr><td><b>Линии управления</b></td><td>с контролем исправности (СП 484, п. 5.17); без — только если обрыв сам ведёт в безопасное состояние (клапан закрылся); пуск ДУ — с контролем</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Выходы и частотник</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>С2000-КПБ</b></td><td>напряжение своего питания (от РИП-24 — 24 В), 5 мА–2,5 А, всего ≤ 6 А; тип 4 — обрыв и КЗ, с МПН у нагрузки (табл. 3)</td></tr>
              <tr><td><b>Катушка 230 В</b></td><td>не на выход КПБ: вход 24 В шкафа или промежуточное реле</td></tr>
              <tr><td><b>ПЧ: кабели</b></td><td>свои — от моторного ≥ 300 мм; экран моторного — с двух концов хомутом (РЭ ОВЕН ПЧВ1)</td></tr>
              <tr><td><b>ПЧ: УЗО, ПДВ</b></td><td>УЗО — только вне СПЗ: F — однофазный ПЧ, B — трёхфазный; в вытяжке ПДВ — только в составе вентилятора по ГОСТ Р 53302</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что делает слаботочник</h4></summary>
            <ul class="mistakes" aria-label="Что делает слаботочник">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Даёт 24 В на клеммы по проекту</b><span>подключает электрик при отключённом QF1; в шкаф под напряжением не лезть</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Проверяет ключ «Автоматическое»</b><span>в «Ручном» сигнал АПС мотор не пустит</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Заводит «пущен» на прибор</b><span>выход ШКП «Двигатель», не контакт самоподхвата 230 В</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Шлейф рядом с кабелем ПЧ</b><span>помехи и ложные сработки (Т2.4)</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="normy">
        <details class="acc" data-acc="normy">
          <summary><span class="acc-t"><span class="eyebrow">Т7.9 · разделы 1–4 из 4 · документы, группы, наряд, первая помощь</span>
          <h2>Нормы и допуск: кто кому что разрешает</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>ПУЭ — как построить, ПТЭЭП № 811 — как содержать, ПОТЭЭ № 903н — как работать.</b> Группа — ступень
          знаний; работу разрешает наряд, письменное распоряжение или перечень. При поражении током ток отключают сразу, без
          разрешения.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ПУЭ, ПТЭЭП, ПОТЭЭ</b></td><td>правила устройства; технической эксплуатации (приказ № 811); по охране труда (приказ № 903н)</td></tr>
            <tr><td><b>ОЭХ, АТП</b></td><td>ответственный за электрохозяйство; административно-технический персонал</td></tr>
            <tr><td><b>ОРД</b></td><td>организационно-распорядительный документ: приказ, распоряжение</td></tr>
            <tr><td><b>220н, ПП 2464, 29н</b></td><td>первая помощь; обучение по охране труда; медосмотры</td></tr>
            <tr><td><b>СЛР, ВЛ</b></td><td>сердечно-лёгочная реанимация; воздушная линия</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: кто допускает к работе</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Выдающий наряд с группой IV выдаёт наряд или письменное распоряжение. Допускающий с группой III готовит место работы. Производитель работ с группой III и бригада работают; с группой II не больше одного на каждого с третьей и всего не больше трёх. Без наряда — только работы из перечня текущей эксплуатации.">
            <rect class="box" x="6" y="10" width="250" height="56" rx="6"/>
            <text class="t b" x="16" y="34">Выдающий · IV</text><text class="t" x="16" y="56">наряд или распоряжение</text>
            <text class="t" x="264" y="40">──►</text>
            <rect class="box" x="300" y="10" width="230" height="56" rx="6"/>
            <text class="t b" x="310" y="34">Допускающий · III</text><text class="t" x="310" y="56">готовит место</text>
            <text class="t" x="538" y="40">──►</text>
            <rect class="box" x="574" y="10" width="246" height="56" rx="6"/>
            <text class="t b" x="584" y="34">Производитель · III</text><text class="t" x="584" y="56">и бригада</text>
            <text class="t" x="10" y="106">бригада: III; с группой II — не больше одного на каждого с III, всего ≤ 3 (п. 5.15)</text>
            <text class="t" x="10" y="136">распоряжение — письменное, на день или смену (п. 7.1); наряд — до 15 дней (п. 6.3)</text>
            <text class="t b" x="10" y="172" style="fill:var(--ok)">без наряда — только работы из перечня текущей эксплуатации (пп. 8.1, 8.2)</text>
            <text class="t b" x="10" y="204" style="fill:var(--bad)">группа в удостоверении сама работу не разрешает (п. 4.1)</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: кому что можно</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери, кто может и как. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="kcmQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="kcmO"></div>
          <div class="mm-msg" id="kcmMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="kcmNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Группы и проверка знаний</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>I</b></td><td>инструктаж и опрос, журнал; периодичности в ПОТЭЭ нет — по локальному акту (п. 2.3)</td></tr>
              <tr><td><b>II</b></td><td>экзамен; при общем образовании обучение ≥ 72 ч (прил. 1)</td></tr>
              <tr><td><b>III</b></td><td>с 18 лет; стаж на II: 3 мес. (основное общее), 2 (среднее общее, СПО — техникум, или высшее техническое), 1 (высшее электроэнергетическое)</td></tr>
              <tr><td><b>IV, V</b></td><td>выдающий наряд, ОЭХ (IV до 1000 В, V выше; ПТЭЭП, п. 10)</td></tr>
              <tr><td><b>Проверка знаний</b></td><td>раз в 12 мес. — кто проводит работы; раз в 3 года — остальной АТП (ПТЭЭП, п. 43)</td></tr>
              <tr><td><b>Медосмотр</b></td><td>от 50 В~ — раз в 2 года; высота — раз в год (29н, разд. VI, пп. 9, 6)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Наряд, распоряжение, осмотр</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Работы</b></td><td>только по наряду, распоряжению или перечню; самовольно нельзя (ПОТЭЭ, пп. 4.1, 4.2)</td></tr>
              <tr><td><b>Распоряжение</b></td><td>письменное; по телефону — запись в двух журналах (п. 7.1)</td></tr>
              <tr><td><b>Единолично</b></td><td>до 1000 В, кроме особо опасных помещений, — III с правом производителя (п. 7.10)</td></tr>
              <tr><td><b>Осмотр</b></td><td>единолично — оперативный III или АТП IV по ОРД (п. 3.4); дверцы открывать можно, работать — нет (п. 3.6)</td></tr>
              <tr><td><b>Чужой объект</b></td><td>место готовит и допускает хозяин (пп. 46.8, 46.9); монтажная организация — по акту-допуску (гл. XLVII)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Первая помощь: нормы</h4></summary>
            <ul class="mistakes" aria-label="Первая помощь">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Отключить сразу</b><span>без разрешения оперативного персонала (ПОТЭЭ, п. 3.8)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>220н, прил. 2</b><span>обстановка (п. 1), признаки жизни (п. 3), скорая и СЛР (п. 4.1), на бок (п. 4.2)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Подойти к проводу ВЛ на земле</b><span>выше 1000 В — не ближе 8 м (п. 38.75)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Порядок по шагам</b><span><a href="#udar">«Ударило током»</a>; числа СЛР — из памяток, в 220н их нет</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="uzip">
        <details class="acc" data-acc="uzip">
          <summary><span class="acc-t"><span class="eyebrow">Т7.10 · разделы 1–4 из 4 · импульс, УЗИП, слаботочные линии, реле напряжения</span>
          <h2>Перенапряжения: УЗИП и реле напряжения</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Импульс (микросекунды, киловольты) гасит УЗИП, долгое повышение (обрыв нуля) — реле напряжения.</b>
          Одно не заменяет другое. УЗИП в щите ставит электрик; на линиях RS-485 и Ethernet — слаботочник, вплотную к прибору
          и обязательно с PE.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>УЗИП</b></td><td>устройство защиты от импульсных перенапряжений; в СП 256 — «разрядники (ограничители перенапряжений)»</td></tr>
            <tr><td><b>Up, Uc</b></td><td>сколько вольт УЗИП пропустит к прибору; до какого напряжения он «молчит»</td></tr>
            <tr><td><b>10/350, 8/20</b></td><td>форма импульса в микросекундах: ток молнии (класс I); наведённый (класс II)</td></tr>
            <tr><td><b>LPZ, LPL</b></td><td>зона молниезащиты (0A, 0B, 1, 2); уровень молниезащиты I–IV (ГОСТ Р МЭК 62305-1)</td></tr>
            <tr><td><b>TVS, АПВ</b></td><td>быстрый защитный диод; автоматическое повторное включение</td></tr>
            <tr><td><b>ГРЩ, ВРУ, PE</b></td><td>главный щит; вводное устройство; защитный проводник</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: каскад УЗИП</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 236" role="img" aria-label="Ввод, затем ВРУ или ГРЩ с УЗИП класса I или I+II, затем этажный щит с УЗИП класса II, затем у прибора УЗИП класса III. Каждый подключён к PE не меньше 4 квадратных миллиметров, с молниезащитой и классом I — 16. Провода к УЗИП в сумме не длиннее 0,5 метра. Если УЗИП после УЗО — УЗО на 3 килоампера, тип S.">
            <rect class="box" x="6" y="10" width="250" height="56" rx="6"/>
            <text class="t b" x="16" y="34">ВРУ, ГРЩ · класс I, I+II</text><text class="t" x="16" y="56">ток молнии 10/350</text>
            <text class="t" x="264" y="40">──►</text>
            <rect class="box" x="300" y="10" width="230" height="56" rx="6"/>
            <text class="t b" x="310" y="34">Этажный щит · II</text><text class="t" x="310" y="56">наведённый 8/20</text>
            <text class="t" x="538" y="40">──►</text>
            <rect class="box" x="574" y="10" width="208" height="56" rx="6"/>
            <text class="t b" x="584" y="34">У прибора · III</text><text class="t" x="584" y="56">РИП, коммутатор</text>
            <text class="t" x="10" y="106">PE к УЗИП: ≥ 4 мм² меди; с молниезащитой и классом I — ≥ 16 мм² (ГОСТ Р 50571.5.53, п. 534.2.10)</text>
            <text class="t" x="10" y="136">Up ≤ 2,5 кВ (п. 534.2.3.1); УЗИП после УЗО — УЗО на 3 кА 8/20, тип S (п. 534.2.6)</text>
            <text class="t b" x="10" y="172" style="fill:var(--ok)">провода к УЗИП в сумме ≤ 0,5 м (п. 534.2.9)</text>
            <text class="t b" x="10" y="204" style="fill:var(--bad)">реле напряжения импульс не ловит: оно в тысячи раз медленнее</text>
          </svg></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: УЗИП или реле</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация на объекте — выбери, что поможет. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="upnQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="upnO"></div>
          <div class="mm-msg" id="upnMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="upnNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Сколько выдерживает и когда обязательно</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>IV · 6 кВ</b></td><td>у ввода: счётчик, вводной аппарат</td></tr>
              <tr><td><b>III · 4 кВ</b></td><td>проводка, щиты, автоматы</td></tr>
              <tr><td><b>II · 2,5 кВ</b></td><td>приборы в розетку</td></tr>
              <tr><td><b>I · 1,5 кВ</b></td><td>чувствительная электроника (ГОСТ Р 50571.4.44-2019, табл. 443.2)</td></tr>
              <tr><td><b>Обязательно</b></td><td>жизнь людей и системы безопасности; коммунальные службы, ЦОД, музеи; коммерция, промышленность; нет оценки риска — ставят (п. 443.4); воздушный ввод (ПУЭ, п. 7.1.22); СПЗ — СП 6.13130.2025, п. 7.25</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Слаботочные линии и молния</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>RS-485</b></td><td>УЗИП вплотную к прибору, с обеих сторон линии; на вводе в здание — УЗИП границы зон; PE обязателен (паспорт «Тахион» УЗЛ-И2)</td></tr>
              <tr><td><b>Ethernet, PoE</b></td><td>у камеры — плата в гермобокс, на входе в здание — УЗИП в шкаф; с PoE — УЗЛ-ЕП, без PoE — УЗЛ-Е («Тахион»)</td></tr>
              <tr><td><b>Оптика</b></td><td>импульс не переносит (Т3.5); защищают питание конвертеров</td></tr>
              <tr><td><b>Зоны</b></td><td>LPZ 0A — прямой удар, 0B — поле, 1 — здание: УЗИП на каждой линии через границу</td></tr>
              <tr><td><b>Молниезащита</b></td><td>РД 34.21.122-87, СО 153-34.21.122-2003 (письмо Ростехнадзора 2004 г.); LPL I–IV: 200/150/100/100 кА</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Реле напряжения</h4></summary>
            <ul class="mistakes" aria-label="Реле напряжения">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>От чего</b><span>долгое повышение и просадка: обрыв нуля (<a href="#trifaz">Т7.5</a>)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>РН-260t</b><span>пороги 160–220 / 230–280 В; выше 430 В — 0,05 с; АПВ 1–900 с (РЭ)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Где</b><span>СП 256, п. 12.3 — рекомендация; ставит электрик</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Реле защитит от молнии»</b><span>импульс — микросекунды; нужен УЗИП</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>АПВ выключено</b><span>после первой просадки РИП останется на АКБ</span></div></li>
            </ul>
          </details>
        </div>
          </div>
        </details>
      </section>

      <section class="sec" id="rozetki">
        <details class="acc" data-acc="rozetki">
          <summary><span class="acc-t"><span class="eyebrow">Т7.11 · разделы 1–4 из 4 · розетки, ванные, коробки, аварийный свет</span>
          <h2>Розетки, коробки, аварийное освещение</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Розетка — с защитным контактом и через УЗО 30 мА; выключатель — у дверной ручки до 1 м; коробка — доступна
          и без слаботочки внутри.</b> Аварийный свет — от независимого источника, не меньше часа; на путях эвакуации — без
          датчиков движения. Ставит всё это электрик; слаботочник отвечает за табло «Выход» в СОУЭ.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>IPX4, IPX7</b></td><td>защита от воды: брызги; погружение (вторая цифра IP)</td></tr>
            <tr><td><b>Зоны 0–3</b></td><td>части ванной: 0 — внутри ванны, 2 — 0,6 м вокруг, 3 — ещё 2,4 м (ПУЭ, п. 7.1.47; ГОСТ Р 50571.7.701-2024)</td></tr>
            <tr><td><b>МГН</b></td><td>маломобильные группы населения: колясочники, пожилые</td></tr>
            <tr><td><b>лк</b></td><td>люкс, освещённость: 0,2–0,3 лк — полная луна, 300–500 лк — офис</td></tr>
            <tr><td><b>СОУЭ, ППКП</b></td><td>оповещение и управление эвакуацией; прибор пожарный</td></tr>
          </table></div>
        </details>
        <details class="panel fold">
          <summary><h4>Схема: высоты на стене</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 830 236" role="img" aria-label="Знак Выход над дверью на высоте 2–3 метра до нижнего края, на стене 1,5–2 метра. Выключатель у дверной ручки до 1 метра, в детских учреждениях 1,8 метра, для колясочника 0,85–1,1 метра. Розетки для колясочника 0,4–0,8 метра. Розетки и выключатели не ближе 0,5 метра от газовой трубы.">
            <rect class="box" x="6" y="10" width="250" height="56" rx="6"/>
            <text class="t b" x="16" y="34">Знак «Выход»</text><text class="t" x="16" y="56">над дверью 2,0–3,0 м</text>
            <rect class="box" x="300" y="10" width="230" height="56" rx="6"/>
            <text class="t b" x="310" y="34">Выключатель</text><text class="t" x="310" y="56">у ручки, до 1 м</text>
            <rect class="box" x="574" y="10" width="208" height="56" rx="6"/>
            <text class="t b" x="584" y="34">Колясочник</text><text class="t" x="584" y="56">0,85–1,1 м; розетки 0,4–0,8</text>
            <text class="t" x="10" y="106">школы, детсады — выключатели 1,8 м (ПУЭ, п. 7.1.51); розетки 1,8 м, ниже — только при 4 условиях (СП 256, п. 15.36)</text>
            <text class="t" x="10" y="136">«Выход» на стене — 1,5–2,0 м; и на поворотах, прямых участках &gt; 20 м (СП 3.13130, пп. 9.3.5–9.3.7)</text>
            <text class="t b" x="10" y="172" style="fill:var(--ok)">розетка: ≥ 10 А, защитный контакт (п. 7.1.49), УЗО ≤ 30 мА (п. 7.1.79)</text>
            <text class="t b" x="10" y="204" style="fill:var(--bad)">от газовой трубы — не ближе 0,5 м (п. 7.1.50)</text>
          </svg></div>
          <p class="note" style="margin:8px 0 0">Розетки ниже 1,8 м в помещениях для детей — только всё сразу: встроенный АВДТ на 4 мА, крышка с замком или шторки, отключение со стола учителя (стены рядом) или дистанционно, автомат не больше 16 А (СП 256, п. 15.36 в ред. изм. № 9).</p>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: так можно?</h4></summary>
          <p class="note" style="margin:0 0 12px">Что видишь на объекте — выбери, по норме ли это. Почему — появится сразу.</p>
          <div class="mm-msg warn" id="rzvQ" style="margin:0 0 12px" aria-live="polite"></div>
          <div class="pd-pts" id="rzvO"></div>
          <div class="mm-msg" id="rzvMsg" aria-live="polite"></div>
          <div style="margin-top:12px"><button type="button" class="preset" id="rzvNext">🎲 Следующий вопрос</button></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Ванная: зоны и IP</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Зона 0</b></td><td>внутри ванны, поддона: IPX7</td></tr>
              <tr><td><b>Зона 1</b></td><td>над ванной: IPX5</td></tr>
              <tr><td><b>Зона 2</b></td><td>0,6 м вокруг: IPX4; в 0–2 нет коробок и аппаратов (п. 7.1.47)</td></tr>
              <tr><td><b>Зона 3</b></td><td>IPX1; розетка — только в квартире и гостинице, УЗО (ВДТ) ≤ 30 мА, ≥ 0,6 м от дверного проёма душевой (ПУЭ, п. 7.1.48; СП 256, п. 15.41). В зонах 1–2 — только БСНН ≤ 25 В~ и IPX4</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Распаечная коробка</h4></summary>
            <ul class="mistakes" aria-label="Распаечная коробка">
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Соединения</b><span>опрессовка, сварка, пайка, сжимы (ПУЭ, п. 2.1.21; <a href="#soedin">Т2.6</a>)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Доступна</b><span>для осмотра и ремонта (п. 2.1.23)</span></div></li>
              <li><span class="n ok" aria-hidden="true">✓</span><div><b>Алюминиевые сплавы</b><span>8030, 8176: винты, алюминиевые гильзы, опрессовка, сварка (СП 256, п. 15.47)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Слаботочка в силовой коробке</b><span>до 42 В — отдельно от 230 В (по смыслу п. 2.1.16)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Аварийное освещение</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Путь эвакуации</b></td><td>≥ 1 лк на полу по оси; у выходов и пожарного оборудования — 5 лк (СП 52, табл. 7.28)</td></tr>
              <tr><td><b>Антипаническое</b></td><td>&gt; 60 м² и ≥ 30 человек; МГН, дошкольники — ≥ 0,5 лк (п. 7.6.4)</td></tr>
              <tr><td><b>Время</b></td><td>≥ 1 ч; 50 % за 5 с; СП 439 — 100 % за 60 с, СП 52 — за 10 с: решает проект</td></tr>
              <tr><td><b>Нельзя</b></td><td>датчики движения на путях эвакуации (СП 6, п. 5.24); розетки на линии (СП 256, п. 15.40)</td></tr>
              <tr><td><b>При пожаре</b></td><td>эвакуационный свет и подсветка знаков включаются автоматически (СП 3.13130, пп. 7.2.4, 9.5.1) — сигнал от ППКП</td></tr>
            </table></div>
          </details>
        </div>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
