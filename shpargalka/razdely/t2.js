// docs/shpargalka/razdely/t2.js — разделы уроков Т2 (поток А).
// Это HTML: index.html подключает файл на месте разделов, и он вставляет текст ниже туда же (решение 23.12 —
// страница поделена на файлы, docs/content-plan.md, «Деление на файлы»). Правь как обычный HTML между первой и
// последней обратной кавычкой; новый раздел — в конец. Внутри HTML нельзя: обратную кавычку и знак доллара
// с фигурной скобкой (check.cjs проверит).
document.currentScript.insertAdjacentHTML("beforebegin", String.raw`
      <!-- ===== Т2.1, раздел 1: три коробки — БП, РИП, ИБП (16.12) ===== -->
      <section class="sec" id="korobki">
        <details class="acc" data-acc="korobki">
          <summary><span class="acc-t"><span class="eyebrow">Т2.1 · раздел 1 из 5 · что на выходе и кто узнает</span>
          <h2>Три коробки: блок питания, РИП, ИБП</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Все три делают питание из розетки. Разница — что на выходе, что будет без сети и кто об этом узнает.</b>
          БП — кран от водопровода. РИП — водопровод и бак на той же трубе. ИБП — бак и насос, который выдаёт «городскую» воду 230 В~.</p>
        <details class="panel fold">
          <summary><h4>Сокращения раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>БП</b></td><td>блок питания: из 230 В~ делает 12 или 24 В⎓. Аккумулятора нет — нет сети, нет питания</td></tr>
            <tr><td><b>РИП</b></td><td>резервированный источник питания: блок питания + АКБ внутри. Выход 12 (24) В⎓, есть контакт «Авария»</td></tr>
            <tr><td><b>ИБП</b></td><td>источник бесперебойного питания: коробка с розетками, на выходе 230 В~, внутри АКБ</td></tr>
            <tr><td><b>АКБ</b></td><td>аккумуляторная батарея — «бак» с запасом энергии, в РИП и ИБП обычно свинцовая 12 В</td></tr>
            <tr><td><b>Инвертор</b></td><td>часть ИБП: из 12 В⎓ аккумулятора делает 230 В~ для розеток</td></tr>
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации: следит за шлейфами и «Аварией», сообщает на пульт</td></tr>
            <tr><td><b>ПЦН</b></td><td>пульт централизованного наблюдения — пульт охраны</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: пропала сеть — что с нагрузкой и кто узнает</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 220" role="img" aria-label="Щит 230 вольт, коробка питания (блок питания, РИП или ИБП) с тем, что у неё внутри, и нагрузка: камера, ППК или регистратор.">
            <g id="kbG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><span class="lbl">Коробка</span><div class="seg" id="kbDev">
                <button type="button" data-v="bp" aria-pressed="false">БП → камера</button><button type="button" data-v="rip" aria-pressed="true">РИП → ППК</button><button type="button" data-v="ibp" aria-pressed="false">ИБП → регистратор</button></div></div>
              <div><span class="lbl">Сеть 230 В</span><div class="seg" id="kbNet">
                <button type="button" data-v="on" aria-pressed="true">Есть</button><button type="button" data-v="off" aria-pressed="false">Пропала</button><button type="button" data-v="dead" aria-pressed="false">Давно нет — АКБ сел</button></div></div>
              <div><button type="button" class="preset" id="kbRnd">🎲 Угадай: что с нагрузкой</button></div>
              <div id="kbGuess" hidden><span class="lbl">Что с нагрузкой и кто знает?</span><div class="pd-pts">
                <button type="button" class="preset" data-v="known">Работает, пульт знает</button><button type="button" class="preset" data-v="silent">Работает, никто не знает</button><button type="button" class="preset" data-v="dead">Погасла</button></div></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="kbOut"></b><span>на выходе</span></div>
                <div><b class="txt" id="kbLoad"></b><span>нагрузка</span></div>
                <div><b class="txt" id="kbWho"></b><span>кто узнает</span></div>
                <div><b class="txt" id="kbTime"></b><span>сколько продержится</span></div>
              </div>
              <div class="mm-msg" id="kbMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: как из 12 В⎓ получается 230 В~</h4></summary>
          <div class="tbl"><svg class="sch" viewBox="0 0 760 210" role="img" aria-label="Аккумулятор 12 вольт, электронные ключи, трансформатор с двумя катушками, розетка. Под каждым блоком — форма напряжения.">
            <g id="nvG"></g>
          </svg></div>
          <div class="psu-grid" style="margin-top:12px">
            <div class="ctl">
              <div><span class="lbl">Электронные ключи</span><div class="seg" id="nvKey">
                <button type="button" data-v="on" aria-pressed="true">Переворачивают 100 раз/с</button><button type="button" data-v="off" aria-pressed="false">Стоят на месте</button></div></div>
              <div><label class="lbl" for="nvP">Нагрузка в розетке ИБП: <b id="nvPv"></b></label>
                <input id="nvP" type="range" min="23" max="230" step="23" value="46"></div>
            </div>
            <div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="nvU"></b><span>в розетке ИБП</span></div>
                <div><b class="txt" id="nvI2"></b><span>ток в розетке</span></div>
                <div><b class="txt" id="nvI1"></b><span>ток из АКБ (с потерями 20 %)</span></div>
              </div>
              <div class="mm-msg" id="nvMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Три коробки — таблица</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>БП</b></td><td>выход 12/24 В⎓ · сеть пропала — <b>всё гаснет</b> · никто не узнает · камеры, считыватели, где резерв не нужен</td></tr>
              <tr><td><b>РИП</b></td><td>выход 12/24 В⎓ · АКБ держит <b>сутки и больше</b> · узнаёт <b>ППК</b> через «Аварию» → пульт · АПС, охрана, СКУД</td></tr>
              <tr><td><b>ИБП</b></td><td>выход <b>230 В~</b> · держит <b>минуты — около часа</b> · ИБП только пищит · регистратор, коммутатор, роутер</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Почему у ИБП на выходе 230 В~</h4></summary>
            <p class="note" style="margin:0">Регистратор, коммутатор, компьютер — с <b>вилкой</b>: блок питания у них свой, им нужна «городская» 230 В~.
              Значит, ИБП должен <b>сделать</b> 230 В~ из 12 В⎓ аккумулятора — это <b>инвертор</b>. Трансформатором не выйдет:
              он работает только на <b>переменном</b> токе (Т1.2), постоянные 12 В он не повысит.</p>
            <p class="note" style="margin:8px 0 0"><b>Переключает только ИБП.</b> Пока сеть есть, розетки берут её напрямую через реле.
              Пропала — реле за несколько миллисекунд переводит розетки на инвертор, регистратор не перезагрузится.
              В РИП переключать нечего: АКБ <b>всегда</b> стоит на выходе (Т1.6).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Пожарную сигнализацию — не от ИБП: три «почему»</h4></summary>
            <p class="note" style="margin:0"><b>1. Время.</b> Норма АПС — сутки дежурного режима + час тревоги (Т1.6). ИБП держит минуты:
              12 В⎓ → 230 В~ в инверторе, потом ППК своим блоком снова 230 В~ → 12 В⎓. Два преобразования подряд — двойные потери.</p>
            <p class="note" style="margin:8px 0 0"><b>2. Кто узнает.</b> ИБП пищит в пустом здании ночью. Контакта «Авария» для шлейфа нет —
              ППК и пульт не узнают. ИБП сел — объект молча без сигнализации.</p>
            <p class="note" style="margin:8px 0 0"><b>3. Документы.</b> Источник питания систем противопожарной защиты — с сертификатом на пожарные
              требования (ГОСТ Р 53325 — сверять редакцию). У компьютерного ИБП его нет — при сдаче не примут.</p>
            <p class="note" style="margin:8px 0 0"><b>«230 В не подходит оповещателям» — не главная причина.</b> После ИБП можно поставить блок питания
              12 В, и напряжение подойдёт. А три причины выше останутся.</p>
          </details>
          <details class="panel fold">
            <summary><h4>На объекте: два шкафа рядом</h4></summary>
            <p class="note" style="margin:0"><b>Видео:</b> щит → ИБП → регистратор и коммутатор PoE (питание камер по сетевому кабелю).
              Свет мигнул на 2 секунды — запись не прервалась. Без ИБП регистратор перезапускается минуту-две, бывает, портит диск.</p>
            <p class="note" style="margin:8px 0 0"><b>Пожарная:</b> щит → отдельный автомат «АПС» → РИП (АКБ внутри) → ППКП и оповещатели;
              «Авария» РИП → шлейф ППКП. Свет пропал на ночь — всё работает, пульт знает.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Обычный БП для ППК — «он же тоже 12 В»</b><span>напряжение то же, но резерва нет и сообщить некому: свет пропал — сигнализация молча выключилась.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>ИБП для пожарной сигнализации — «он же с батареей»</b><span>минуты вместо суток, ППК не узнает, нет сертификата.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Камеры на РИП, а регистратор в обычной розетке</b><span>камеры живы, а писать некому. Резерв — всей цепочке: камера → коммутатор → регистратор.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«РИП переключает на АКБ»</b><span>в РИП АКБ всегда на выходе, переключать нечего. Реле-переключатель — в ИБП.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«РИП сообщил на пульт»</b><span>РИП только разомкнул контакт «Авария». Заметил и сообщил ППК.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Сеть выключили — в розетках ИБП безопасно»</b><span>там 230 В~ от аккумулятора, бьют так же. Не проверил — считай, что под напряжением.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Т2.1, раздел 2: паспорт РИП — номинальный ток, заряд, диапазон вольт (17.12) ===== -->
      <section class="sec" id="pasport">
        <details class="acc" data-acc="pasport">
          <summary><span class="acc-t"><span class="eyebrow">Т2.1 · раздел 2 из 5 · сколько вольт и сколько ампер</span>
          <h2>Паспорт РИП: ток, напряжение, выходы</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Вольты задаёт РИП (резервированный источник питания), амперы берут приборы.</b>
          Номинальный ток — сколько ампер РИП может отдавать сутками. Его не меряют и не считают: он написан на наклейке.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Номинальный ток</b></td><td>сколько ампер РИП <b>может</b> отдавать постоянно и не перегреваться. Написан на наклейке и в паспорте</td></tr>
            <tr><td><b>Максимальный ток</b></td><td>больше номинального, но только на минуты — сколько минут, сказано в паспорте</td></tr>
            <tr><td><b>Ток нагрузки</b></td><td>сколько ампер <b>берут</b> приборы. Складываем из их паспортов</td></tr>
            <tr><td><b>Ток заряда</b></td><td>сколько ампер берёт АКБ, пока заряжается</td></tr>
            <tr><td><b>РИП</b></td><td>резервированный источник питания: блок питания + АКБ внутри</td></tr>
            <tr><td><b>АКБ</b></td><td>аккумуляторная батарея — «бак» с запасом энергии</td></tr>
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации, сообщает на пульт</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: номинальный ток — сколько РИП выдержит</h4></summary>
          <p class="note" style="margin:0 0 12px">Числа — из этикетки Болид РИП-12 исп. 50: номинальный ток 3 А, максимальный 4 А — до 10 минут.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><label class="lbl" for="nmI">Сколько берут приборы: <b id="nmIv"></b></label>
                <input id="nmI" type="range" min="0.2" max="5" step="0.1" value="0.8"></div>
              <div><span class="lbl">Примеры</span><div class="pd-pts" id="nmEx">
                <button type="button" class="preset" data-v="0.3">Всё спокойно: 0,3 А</button><button type="button" class="preset" data-v="0.8">Тревога: 0,8 А</button><button type="button" class="preset" data-v="3">Ровно номинал: 3 А</button><button type="button" class="preset" data-v="3.8">Много сирен: 3,8 А</button><button type="button" class="preset" data-v="4.5">Перебор: 4,5 А</button></div></div>
            </div>
            <div>
              <div class="meter" aria-hidden="true"><div class="fill" id="nmFill"></div><span class="mk" style="left:60%"></span><span class="mk" style="left:80%;border-left-style:dashed"></span></div>
              <div class="meter-scale" aria-hidden="true"><span style="left:0">0</span><span style="left:60%">3 А</span><span style="left:80%">4 А</span></div>
              <div class="meter-scale" aria-hidden="true" style="margin-top:0"><span></span><span style="left:60%">номинал</span><span style="left:80%">макс.</span></div>
              <svg class="mini" viewBox="0 0 340 160" role="img" aria-label="График: как РИП нагревается за час при выбранном токе. Пунктир — предел нагрева."><g id="nmG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="nmOut"></b><span>РИП отдаёт</span></div>
                <div><b class="txt" id="nmT"></b><span>сколько так можно</span></div>
                <div><b class="txt" id="nmC"></b><span>заряд АКБ</span></div>
              </div>
              <div class="mm-msg" id="nmMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: приборы и заряд АКБ — вольты одни, амперы складываются</h4></summary>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что написано в паспорте РИП</span><div class="seg" id="prK">
                <button type="button" data-v="load" aria-pressed="true">«Ток нагрузки»</button><button type="button" data-v="sum" aria-pressed="false">«Включая ток заряда АКБ»</button></div></div>
              <div><span class="lbl">Номинальный ток РИП</span><div class="seg" id="prN">
                <button type="button" data-v="1" aria-pressed="false">1 А</button><button type="button" data-v="2" aria-pressed="true">2 А</button><button type="button" data-v="3" aria-pressed="false">3 А</button></div></div>
              <div><label class="lbl" for="prL">Приборы в тревоге берут: <b id="prLv"></b></label>
                <input id="prL" type="range" min="0.2" max="3" step="0.1" value="0.8"></div>
              <div><label class="lbl" for="prC">АКБ на заряде берёт: <b id="prCv"></b></label>
                <input id="prC" type="range" min="0.3" max="1" step="0.1" value="0.7"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 162" role="img" aria-label="РИП питает приборы и заряжает аккумулятор. Напряжение у обоих одинаковое, ток у каждого свой."><g id="prG"></g></svg>
              <div class="meter" aria-hidden="true" style="display:flex;margin-top:10px"><div class="fill" id="prF1"></div><div class="fill" id="prF2"></div><span class="mk" id="prMk"></span></div>
              <div class="meter-scale" aria-hidden="true"><span style="left:0">0</span><span id="prMkT"></span></div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="prU"></b><span>вольты — у всех одни</span></div>
                <div><b class="txt" id="prSum"></b><span id="prSumT"></span></div>
                <div><b class="txt" id="prRes"></b><span>с запасом × 1,25</span></div>
              </div>
              <div class="mm-msg" id="prMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сколько вольт придёт и сколько прибор терпит</h4></summary>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">В паспорте прибора</span><div class="seg" id="dvD">
                <button type="button" data-v="p5" aria-pressed="true">12 В ± 5 %</button><button type="button" data-v="p10" aria-pressed="false">12 В ± 10 %</button><button type="button" data-v="wide" aria-pressed="false">10–15 В</button></div></div>
              <div><label class="lbl" for="dvU">РИП сейчас даёт: <b id="dvUv"></b></label>
                <input id="dvU" type="range" min="10.5" max="13.6" step="0.1" value="13.6"></div>
              <div class="pd-pts" id="dvEx">
                <button type="button" class="preset" data-v="13.6">Сеть есть: 13,6 В</button><button type="button" class="preset" data-v="12.7">Сети нет, АКБ полный: 12,7 В</button><button type="button" class="preset" data-v="10.5">АКБ почти сел: 10,5 В</button></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 150" role="img" aria-label="Две полосы: сколько вольт терпит прибор и сколько даёт РИП. Линия — сколько приходит сейчас."><g id="dvG"></g></svg>
              <div class="mm-msg" id="dvMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Номинальный ток: что это и где его взять</h4></summary>
            <p class="note" style="margin:0 0 8px">Сколько ампер источник <b>может</b> отдавать сутками и не перегреваться. Завод рассчитал, проверил
              и написал — нам остаётся прочитать:</p>
            <div class="tbl"><table class="pick">
              <tr><td>Зарядка телефона</td><td>Output 5 V ⎓ <b>2 A</b></td></tr>
              <tr><td>Зарядка ноутбука USB-C</td><td>5 V ⎓ <b>2 A</b>, 15 V ⎓ <b>3 A</b>, 20 V ⎓ <b>3,25 A</b> — у каждого напряжения свой</td></tr>
              <tr><td>Розетка</td><td><b>16 A</b> 250 V</td></tr>
              <tr><td>Автомат в щитке</td><td>C<b>16</b></td></tr>
              <tr><td>РИП</td><td>Выход 12 В⎓ <b>3 А</b></td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Как табличка «400 кг» в лифте: сколько он <b>может</b>, а не сколько людей в нём сейчас.
              РИП на 3 А отдаёт не 3 А, а столько, сколько <b>берут</b> приборы.</p>
            <p class="note" style="margin:8px 0 0">Ноутбук по кабелю USB-C <b>просит</b> нужное напряжение, зарядка его включает. У РИП напряжение одно:
              подойдёт ли оно прибору, проверяем сами.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Максимальный ток: больше, но недолго</h4></summary>
            <p class="note" style="margin:0">Ток греет. До номинального тепло успевает уходить: РИП нагрелся и держится. Больше — не успевает,
              он всё горячее. Поэтому у РИП-12 исп. 50 в этикетке: 4 А — не дольше 10 минут и не чаще раза в час.</p>
            <p class="note" style="margin:8px 0 0"><b>Выбираем по номинальному:</b> система работает круглые сутки, а тревогу по норме держит час.
              Это дольше 10 минут.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как выбрать РИП по току — 3 шага</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Сложить, сколько берут приборы в тревоге</b><span>0,3 + 0,5 (две сирены) = 0,8 А</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Прибавить запас</b><span>0,8 × 1,25 = 1 А</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Сравнить с номинальным током</b><span>1 А ≤ 3 А — подходит</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">В паспорте РИП «<b>включая ток заряда АКБ</b>» — в шаге 1 прибавь и заряд. Непонятно — тоже прибавь:
              РИП будет с запасом.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Ампер не хватает — что сделает РИП</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>до 3 А</b></td><td>приборы работают, АКБ заряжается</td></tr>
              <tr><td><b>больше 3,5 А</b></td><td>перестал заряжать АКБ, приборы питает</td></tr>
              <tr><td><b>больше 4 А</b></td><td>отключил выход: приборы погасли</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Это РИП-12 исп. 50 (этикетка, п. 1.2.5). У других моделей числа свои.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему на выходе не ровно 12 В</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>13,6 В⎓</b></td><td>сеть есть: чтобы АКБ заряжался, нужно больше, чем у него самого (12,7 В)</td></tr>
              <tr><td><b>12,7 → 11 В⎓</b></td><td>сети нет: держит АКБ и постепенно садится</td></tr>
              <tr><td><b>~10,5 В⎓</b></td><td>АКБ почти пуст: РИП отключает выход, чтобы его не испортить. Число круглое — порог своего РИП из паспорта: у РИП-12 исп. 50 — 10,2 ± 0,6 В, на выходе от АКБ бывает до 9,5 В (Т2.3)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Прибор вольты не выбирает. «12 В ± 5 %» — это от 11,4 до 12,6 В: 5 % от 12 — 0,6 В. От сети ему много,
              от севшего АКБ мало.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Что РИП сообщает</h4></summary>
            <p class="note" style="margin:0"><b>Контакт «Авария»</b> — в шлейф ППК (прибора приёмно-контрольного): он сообщит на пульт.
              <b>Лампочки «Сеть» и «АКБ»</b> видит только тот, кто стоит рядом.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«РИП на 3 А отдаёт 3 А»</b><span>он отдаёт столько, сколько берут приборы. 3 А — сколько он может.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«АКБ заряжается и забирает вольты у приборов»</b><span>вольты у всех одни, 13,6. Забирает он амперы.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Выбирают по максимальному току</b><span>он только на минуты, дальше перегрев и отключение.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Не смотрят, входит ли заряд в ток РИП</b><span>написано «включая ток заряда АКБ» — прибавь его к приборам.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Прибор на 12 В — значит, подойдёт»</b><span>от РИП приходит от 10,5 до 13,6 В: смотри диапазон в паспорте прибора.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Т2.1, раздел 3: аккумулятор — уровень, старение, проверка, замена, два АКБ вместе (17.12) ===== -->
      <section class="sec" id="akb">
        <details class="acc" data-acc="akb">
          <summary><span class="acc-t"><span class="eyebrow">Т2.1 · раздел 3 из 5 · проверка и замена</span>
          <h2>Аккумулятор: сколько в нём и жив ли он</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>АКБ (аккумуляторная батарея) — это бак.</b> Вольты показывают высоту воды, ампер-часы — сколько её всего.
          У старого АКБ высота та же, а бак зарос. Поэтому проверяют его одним способом: выключают сеть и смотрят, держит ли.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>АКБ</b></td><td>аккумуляторная батарея — «бак» с запасом энергии внутри РИП</td></tr>
            <tr><td><b>Ёмкость, А·ч</b></td><td>величина бака. 7 А·ч — это 1 А в течение 7 часов. Написана на корпусе</td></tr>
            <tr><td><b>В покое</b></td><td>АКБ не заряжают, от него никто не питается, после заряда прошло хотя бы 4 часа</td></tr>
            <tr><td><b>Под нагрузкой</b></td><td>от АКБ работают приборы, ток идёт</td></tr>
            <tr><td><b>Просел</b></td><td>включились приборы — и вольт стало меньше: часть потерялась внутри АКБ</td></tr>
            <tr><td><b>РИП</b></td><td>резервированный источник питания: блок питания + АКБ внутри</td></tr>
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации, сообщает на пульт</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: новый или старый АКБ — что покажет мультиметр</h4></summary>
          <p class="note" style="margin:0 0 12px">Найди, где видно разницу между новым и старым. Приборы берут 0,7 А.
            У ППК вольты те же, что на АКБ, а крышку РИП открывать не надо: под ней 230 В.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div id="akBBox"><span class="lbl">Какой АКБ</span><div class="seg" id="akB">
                <button type="button" data-v="new" aria-pressed="true">Новый: 7 А·ч</button><button type="button" data-v="old" aria-pressed="false">Старый: осталось 1,4 А·ч</button></div></div>
              <div><span class="lbl">Где меряем</span><div class="seg" id="akP">
                <button type="button" data-v="net" aria-pressed="true">У ППК, сеть есть</button><button type="button" data-v="work" aria-pressed="false">У ППК, сети нет</button><button type="button" data-v="rest" aria-pressed="false">АКБ на столе, в покое</button></div></div>
              <div id="akTBox" hidden><label class="lbl" for="akT">Без сети уже: <b id="akTv"></b></label>
                <input id="akT" type="range" min="0" max="10" step="0.5" value="0"></div>
              <div><button type="button" class="preset" id="akRnd">🎲 Угадай, какой АКБ</button></div>
              <div id="akGuess" hidden><span class="lbl">Померь где хочешь, потом ответь</span><div class="pd-pts">
                <button type="button" class="preset" data-v="new">Это новый</button><button type="button" class="preset" data-v="old">Это старый</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 186" role="img" aria-label="Аккумулятор как бак с водой и мультиметр. Высота воды — это вольты, ширина бака — ампер-часы."><g id="akG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="akU"></b><span>мультиметр, V⎓</span></div>
                <div><b class="txt" id="akW"></b><span>чьи это вольты</span></div>
                <div><b class="txt" id="akL"></b><span>сколько осталось</span></div>
              </div>
              <div class="mm-msg" id="akMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: два АКБ вместе — что сложится</h4></summary>
          <p class="note" style="margin:0 0 12px">Приборы берут 1 А. Подвигай время и посмотри, как пустеет каждый.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Как соединены</span><div class="seg" id="paK">
                <button type="button" data-v="ser" aria-pressed="true">Друг за другом (РИП-24)</button><button type="button" data-v="par" aria-pressed="false">Рядом, плюс к плюсу</button></div></div>
              <div><span class="lbl">Второй АКБ</span><div class="seg" id="paB">
                <button type="button" data-v="same" aria-pressed="true">Такой же: 7 А·ч</button><button type="button" data-v="old" aria-pressed="false">Старый: 2 А·ч</button></div></div>
              <div><label class="lbl" for="paT">Без сети уже: <b id="paTv"></b></label>
                <input id="paT" type="range" min="0" max="14" step="0.5" value="0"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 204" role="img" aria-label="Два аккумулятора и приборы. Заливка показывает, сколько осталось в каждом."><g id="paG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="paU"></b><span>вольты вместе</span></div>
                <div><b class="txt" id="paC"></b><span>ампер-часов вместе</span></div>
                <div><b class="txt" id="paH"></b><span>хватит на</span></div>
              </div>
              <div class="mm-msg" id="paMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Что написано на корпусе</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>АБ 1207К</b></td><td>12 — вольты, 07 — ампер-часы, К — служит 5 лет (у «Болида» С — 12, М — 15)</td></tr>
              <tr><td><b>7 А·ч</b></td><td>величина бака: 1 А в течение 7 часов. Мерить не надо — читаем</td></tr>
              <tr><td><b>Дата</b></td><td>от неё считаем возраст. Бывает кодом. АКБ стареет, даже если просто стоит</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Вольты в покое: сколько осталось</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>12,7–12,9 В</b></td><td>полный</td></tr>
              <tr><td><b>12,2 В</b></td><td>половина</td></tr>
              <tr><td><b>11,6 В и ниже</b></td><td>почти пуст</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">От полного до половины — всего полвольта. Смотри на десятые: V⎓, предел 60. Сразу после заряда
              вольты завышены, как пена в стакане газировки: дай постоять 4 часа.</p>
          </details>
          <details class="panel fold">
            <summary><h4>13,6 В — это РИП, а не АКБ</h4></summary>
            <p class="note" style="margin:0">Блок РИП, АКБ и ППК соединены параллельно, а вольты задаёт РИП. Пока сеть есть, мультиметр показывает
              его 13,6 В — и при полном АКБ, и при старом.</p>
            <p class="note" style="margin:8px 0 0"><b>Где мерить:</b> на клеммах питания ППК, если к нему не заведены 230 В. Крышку РИП при включённой сети
              не открываем: под ней 230 В (РИП-12 исп. 50, п. 2.2).</p>
            <p class="note" style="margin:8px 0 0"><b>Зачем мерить?</b> Видно, что РИП работает и заряжает. Сеть включена, а на выходе РИП не 13,0–14,2 В (исп. 50), а 12,5 и меньше —
              блок РИП не работает: приборы живут от АКБ, и никто его не заряжает. Мерить на выходе РИП и смотреть «СЕТЬ»: 12,5 В у
              дальнего прибора даёт и потеря в проводах (Т2.3, Т4.4).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Старый АКБ притворяется новым</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Новый</b></td><td><b>Старый</b></td></tr>
              <tr><td>в покое</td><td>12,7 В</td><td>12,7 В</td></tr>
              <tr><td>приборы берут 0,7 А</td><td>12,7 В</td><td><b>12,0 В</b> — сразу просел</td></tr>
              <tr><td>сколько в нём</td><td>7 А·ч</td><td><b>1,4 А·ч</b></td></tr>
              <tr><td>на сколько хватит</td><td>7 ÷ 0,7 = 10 ч</td><td>1,4 ÷ 0,7 = <b>2 ч</b></td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Почему бак узкий:</b> свинцовые пластины внутри с годами разрушаются. <b>Почему просел:</b> внутри
              как будто спрятан тонкий провод, ΔU = I × R (Т1.1). Нет тока — нет и потерь, поэтому в покое разницы не видно.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Проверка АКБ — 5 шагов</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Сеть есть: у ППК 13,6 В</b><span>мерим на клеммах питания ППК, РИП закрыт. РИП работает и заряжает</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Сеть выключили</b><span>автомат — электрик; пульт предупредили заранее. Приборы работают — АКБ подхватил</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Не меньше 5 минут смотрим на вольты у ППК</b><span>встал около 12,7 — держит. Сразу 12,0 и едет вниз — старый</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Пока сети нет — открыли РИП</b><span>сначала проверили прибором, что сети нет. Дата, ровный и сухой корпус, чистые клеммы</span></div></li>
              <li><span class="n" aria-hidden="true">5</span><div><b>Сеть включили</b><span>снова 13,6 В, ППК показывает «норма»</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">5 минут, раз в год, группа не ниже III — руководство на РИП-12 исп. 116, пп. 3.1–3.4. Осмотр — раз в 3 месяца. В регламент — строже, по ГОСТ Р 59638 (табл. 1): осмотр ИБЭ раз в месяц, контроль — раз в 6 месяцев.
              Ампер-часы так не узнать: 5 минут продержит и АКБ, в котором осталось 2 А·ч. Поэтому меняют по сроку.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Когда менять</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Вышел срок</b>, чаще всего 5 лет</td><td>менять, даже если работает: ёмкости осталось меньше 80&nbsp;%, а запас ×&nbsp;1,25 рассчитан на 80&nbsp;% (100 ÷ 80)</td></tr>
              <tr><td><b>Вздулся, треснул, течёт</b>, клеммы в налёте</td><td>менять сразу, не заряжать: внутри кислота, возможны пожар и взрыв</td></tr>
              <tr><td><b>РИП пишет «Ошибка теста АБ»</b></td><td>менять срочно: РИП сам измерил сопротивление внутри</td></tr>
              <tr><td><b>Без сети вольты быстро падают</b></td><td>менять: на сутки не хватит</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Этикетка РИП-12 исп. 50, п. 4.1.1; руководство на АБ «Болид», разд. 7 и 10. У долгоживущих АКБ срок больше — смотри паспорт.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Осторожно: 230 В, кислота и ток</h4></summary>
            <ul class="mistakes" aria-label="Осторожно">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не открывать РИП при включённой сети</b><span>под крышкой 230 В, паспорт запрещает. 13,6 В есть на клеммах питания ППК</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не трогать потёкший голыми руками</b><span>перчатки и очки. На кожу — вода с мылом. В глаза — промывать водой несколько минут и к врачу</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не замыкать клеммы</b><span>маленький АБ 1207К отдаёт 130 А: ключ на клеммах раскалится</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Снимаем: сеть 230 В → АКБ → приборы</b><span>внутрь РИП — когда сеть отключена и это проверено прибором</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Ставим: провода → АКБ, красный к «+» → сеть 230 В</b><span>порядок из руководства на РИП-12 исп. 116; у своего РИП — в его руководстве</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Старый — в переработку</b><span>клеммы заклеить изолентой. В мусор нельзя</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>РИП-24: два АКБ друг за другом</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Вольты</b></td><td><b>А·ч</b></td></tr>
              <tr><td><b>Друг за другом</b>: «+» первого к «−» второго</td><td>12 + 12 = <b>24 В</b></td><td><b>7</b> — ток один на двоих</td></tr>
              <tr><td><b>Рядом</b>: плюс к плюсу</td><td><b>12 В</b></td><td>7 + 7 = <b>14</b> — ток поделился</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Как два лифта:</b> первый поднял на 12 этажей, второй ещё на 12 — вышло 24. А людей столько же.</p>
            <p class="note" style="margin:8px 0 0"><b>Умер один — меняют оба.</b> Путь один: слабый опустеет первым, и РИП отключит выход, хотя в новом ещё много.
              Новые — одинаковые, из одной партии (этикетка РИП-24 исп. 06, п. 4.4).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Мультиметр показал 13,6 В — АКБ полный»</b><span>это вольты РИП. АКБ видно, когда сеть выключена.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«В покое 12,7 В — АКБ хороший»</b><span>он полный, но бак может быть узким. Хороший — тот, что держит под нагрузкой.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Пять минут продержал — и на сутки хватит»</b><span>пять минут показывают только, что АКБ жив и подключён.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Работает — не трогай»</b><span>срок вышел — меняем. Иначе узнаем ночью, когда пропадёт свет.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Два по 7 А·ч друг за другом — 14 А·ч»</b><span>нет: 24 В 7 А·ч.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меняют один АКБ из двух</b><span>старый опустеет первым и остановит обоих.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Т2.1, раздел 4: ИБП для видео и сети ===== -->
      <section class="sec" id="ibp">
        <details class="acc" data-acc="ibp">
          <summary><span class="acc-t"><span class="eyebrow">Т2.1 · раздел 4 из 5 · какой взять и на сколько хватит</span>
          <h2>ИБП для видео и сети</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>ИБП выбирают по ваттам, а держит его аккумулятор.</b> Ватты на наклейке — предел, как номинальный ток РИП.
          На сколько хватит, считают по шагам: ÷ 0,8 на инвертор, ÷ 12 В, а минуты — по таблице разряда АКБ: большим током он отдаёт меньше надписи.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ИБП</b></td><td>источник бесперебойного питания: коробка с розетками, на выходе 230 В~, внутри АКБ</td></tr>
            <tr><td><b>АКБ</b></td><td>аккумуляторная батарея — «бак» с запасом энергии, в ИБП обычно 12 В 7 А·ч</td></tr>
            <tr><td><b>Резервный ИБП</b></td><td>сеть идёт в розетки напрямую; пропала — реле переключает на инвертор</td></tr>
            <tr><td><b>Линейно-интерактивный</b></td><td>то же, плюс стабилизатор: просевшую сеть подравнивает, не тратя АКБ. Самый частый в шкафу видео</td></tr>
            <tr><td><b>Онлайн</b></td><td>двойное преобразование: розетки всегда от инвертора, переключать нечего</td></tr>
            <tr><td><b>мс</b></td><td>миллисекунда — тысячная доля секунды. Столько длится переключение на АКБ: обычно до 10 мс, бывает 12</td></tr>
            <tr><td><b>ВА</b></td><td>вольт-амперы — «полная мощность»: вольты × амперы в проводе. Больше, чем ватты</td></tr>
            <tr><td><b>Вт</b></td><td>ватты — сколько работы ИБП может отдать. По ним и выбирают</td></tr>
            <tr><td><b>Таблица разряда</b></td><td>в паспорте АКБ: при каком токе сколько он продержит</td></tr>
            <tr><td><b>PoE</b></td><td>питание камер по сетевому кабелю: камеры живут, пока жив коммутатор</td></tr>
            <tr><td><b>USB</b></td><td>разъём для связи с компьютером: по нему ИБП сообщает «сеть пропала» программе</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сколько продержит ИБП</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ИБП и нагрузку. Сначала проверь ватты, потом смотри, сколько он продержит: по наклейке АКБ,
            по таблице разряда и к концу срока АКБ. Таблица — паспорт АКБ CSB GP1272; это прикидка, точнее — таблица в паспорте ИБП.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">ИБП</span><div class="seg" id="ibU">
                <button type="button" data-v="s" aria-pressed="true">650 ВА / 360 Вт · АКБ 12 В 7 А·ч</button><button type="button" data-v="b" aria-pressed="false">1600 ВА / 900 Вт · два АКБ, 24 В 7 А·ч</button></div></div>
              <div><label class="lbl" for="ibP">Нагрузка — ватты всех вилок: <b id="ibPv"></b></label>
                <input id="ibP" type="range" min="10" max="1000" step="5" value="60"></div>
              <div><span class="lbl">Что включено</span><div class="pd-pts" id="ibPre">
                <button type="button" class="preset" data-p="15">Только регистратор: 15 Вт</button><button type="button" class="preset" data-p="60">Шкаф видео ночью: 60 Вт</button>
                <button type="button" class="preset" data-p="108">Треть предела: 108 Вт</button><button type="button" class="preset" data-p="400">Включили принтер: 400 Вт</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 150" role="img" aria-label="Три полосы: сколько минут продержит ИБП по наклейке аккумулятора, по таблице разряда и к концу срока аккумулятора."><g id="ibG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="ibW"></b><span>ватты × 1,25 и предел</span></div>
                <div><b class="txt" id="ibI"></b><span>ток из АКБ</span></div>
                <div><b class="txt" id="ibM"></b><span>по таблице разряда</span></div>
              </div>
              <div class="mm-msg" id="ibMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Три вида ИБП — как переключается</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 760 330" role="img" aria-label="Три схемы ИБП. Резервный: сеть идёт в розетки через реле, при пропаже сети реле переключает на инвертор. Линейно-интерактивный: то же, плюс стабилизатор на входе. Онлайн: розетки всегда питает инвертор, аккумулятор стоит между выпрямителем и инвертором.">
              <!-- 1) резервный -->
              <text class="t b" x="10" y="38">1. Резервный</text><text class="t mu" x="10" y="56">VFD · несколько мс</text>
              <text class="t m" x="160" y="34">сеть 230 В~</text>
              <line x1="160" y1="42" x2="560" y2="42" stroke="var(--ok)" stroke-width="3"/>
              <rect class="box" x="235" y="72" width="80" height="30" rx="4"/><text class="t" x="275" y="92" text-anchor="middle">зарядка</text>
              <rect class="box" x="335" y="72" width="80" height="30" rx="4"/><text class="t b" x="375" y="92" text-anchor="middle">АКБ 12 В</text>
              <rect class="box" x="435" y="72" width="110" height="30" rx="4"/><text class="t m" x="490" y="92" text-anchor="middle">12⎓ → 230~</text>
              <line x1="200" y1="42" x2="200" y2="87" stroke="var(--ok)" stroke-width="2"/><line x1="200" y1="87" x2="235" y2="87" stroke="var(--ok)" stroke-width="2"/>
              <line x1="315" y1="87" x2="335" y2="87" stroke="currentColor" stroke-width="2"/><line x1="415" y1="87" x2="435" y2="87" stroke="currentColor" stroke-width="2"/>
              <polyline points="545,87 575,87 575,52" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 4"/>
              <circle cx="575" cy="42" r="4" fill="currentColor"/><text class="t mu" x="585" y="72">реле</text>
              <line x1="575" y1="42" x2="640" y2="42" stroke="var(--ok)" stroke-width="3"/>
              <rect class="box" x="640" y="27" width="110" height="30" rx="4"/><text class="t b" x="695" y="47" text-anchor="middle">розетки</text>
              <!-- 2) линейно-интерактивный -->
              <text class="t b" x="10" y="148">2. Линейно-</text><text class="t b" x="10" y="164">интерактивный</text><text class="t mu" x="10" y="182">VI · обычно до 10 мс</text>
              <text class="t m" x="160" y="144">сеть 230 В~</text>
              <line x1="160" y1="152" x2="560" y2="152" stroke="var(--ok)" stroke-width="3"/>
              <rect class="box" x="300" y="137" width="160" height="30" rx="4"/><text class="t" x="380" y="157" text-anchor="middle">стабилизатор 190 → 220</text>
              <rect class="box" x="235" y="182" width="80" height="30" rx="4"/><text class="t" x="275" y="202" text-anchor="middle">зарядка</text>
              <rect class="box" x="335" y="182" width="80" height="30" rx="4"/><text class="t b" x="375" y="202" text-anchor="middle">АКБ 12 В</text>
              <rect class="box" x="435" y="182" width="110" height="30" rx="4"/><text class="t m" x="490" y="202" text-anchor="middle">12⎓ → 230~</text>
              <line x1="200" y1="152" x2="200" y2="197" stroke="var(--ok)" stroke-width="2"/><line x1="200" y1="197" x2="235" y2="197" stroke="var(--ok)" stroke-width="2"/>
              <line x1="315" y1="197" x2="335" y2="197" stroke="currentColor" stroke-width="2"/><line x1="415" y1="197" x2="435" y2="197" stroke="currentColor" stroke-width="2"/>
              <polyline points="545,197 575,197 575,162" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 4"/>
              <circle cx="575" cy="152" r="4" fill="currentColor"/><text class="t mu" x="585" y="182">реле</text>
              <line x1="575" y1="152" x2="640" y2="152" stroke="var(--ok)" stroke-width="3"/>
              <rect class="box" x="640" y="137" width="110" height="30" rx="4"/><text class="t b" x="695" y="157" text-anchor="middle">розетки</text>
              <!-- 3) онлайн -->
              <text class="t b" x="10" y="258">3. Онлайн</text><text class="t mu" x="10" y="276">VFI · 0 мс</text>
              <text class="t m" x="160" y="240">сеть 230 В~</text>
              <line x1="160" y1="262" x2="235" y2="262" stroke="var(--ok)" stroke-width="3"/>
              <rect class="box" x="235" y="247" width="100" height="30" rx="4"/><text class="t m" x="285" y="267" text-anchor="middle">230~ → ⎓</text>
              <line x1="335" y1="262" x2="435" y2="262" stroke="currentColor" stroke-width="3"/>
              <line x1="385" y1="262" x2="385" y2="292" stroke="currentColor" stroke-width="2"/>
              <rect class="box" x="345" y="292" width="80" height="30" rx="4"/><text class="t b" x="385" y="312" text-anchor="middle">АКБ</text>
              <rect class="box" x="435" y="247" width="140" height="30" rx="4"/><text class="t m" x="505" y="267" text-anchor="middle">инвертор ⎓ → 230~</text>
              <line x1="575" y1="262" x2="640" y2="262" stroke="var(--ok)" stroke-width="3"/>
              <rect class="box" x="640" y="247" width="110" height="30" rx="4"/><text class="t b" x="695" y="267" text-anchor="middle">розетки</text>
              <text class="t mu" x="440" y="304">розетки всегда от инвертора:</text><text class="t mu" x="440" y="320">переключать нечего</text>
            </svg></div>
            <div class="tbl"><table class="pick">
              <tr><td><b>Резервный</b></td><td>роутер, домашний регистратор — самый дешёвый</td></tr>
              <tr><td><b>Линейно-интерактивный</b></td><td><b>шкаф видео: регистратор + коммутатор</b> — недорогой, на просадках не тратит АКБ</td></tr>
              <tr><td><b>Онлайн</b></td><td>серверная, «грязная» сеть — дорогой, греется, шумит</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Почему регистратор не перезагрузится:</b> конденсаторы в его блоке питания держат выход дольше,
              чем длится переключение (обычно 10–20 мс). Ippon Back Power Pro II 650 переключается за 2–6 мс, не больше 10 (руководство, с. 16).
              Бывает и 12 мс (APC BR650MI) — запас небольшой, слабый блок питания может перезагрузиться.</p>
            <p class="note" style="margin:8px 0 0"><b>От АКБ в розетках — «ступеньки»</b>, а не плавная синусоида (Ippon: «модифицированная синусоида»).
              Блокам питания хватает; мультиметр без True RMS покажет неточно (Т1.4).
              Буквы: V — напряжение, F — частота, D — зависит, I — не зависит. VFD — выход зависит от сети, VI — не зависит от напряжения,
              VFI — ни от напряжения, ни от частоты (ГОСТ IEC 62040-3, п. 5.3.4).</p>
          </details>
          <details class="panel fold">
            <summary><h4>ВА и Вт: по какому числу выбирать</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>650 ВА</b></td><td>полная мощность: вольты × амперы в проводе. Тоже предел, но первыми кончаются ватты</td></tr>
              <tr><td><b>360 Вт</b></td><td>сколько работы ИБП отдаст — <b>предел</b>. По нему выбираем</td></tr>
              <tr><td><b>АКБ 12 В 7 А·ч</b></td><td>бак: от него зависит, на сколько хватит</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Почему ВА больше:</b> блок питания регистратора берёт ток рывками, у вершины синусоиды. Ток в проводе есть,
              а работы от его части нет. Как кружка кваса с пеной: вся кружка — ВА, квас без пены — Вт.</p>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Сложить ватты всех вилок</b><span>регистратор 15 + коммутатор 5 + 4 камеры × 9,6 Вт ночью (Т1.1) = 58,4 — округляем вверх до 60: PoE-коммутатор ещё теряет часть мощности. Регистратор со встроенным PoE берёт из розетки и ватты камер — складывай вместе</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Запас × 1,25</b><span>60 × 1,25 = 75 Вт — тот же запас, что у блока питания камер</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Сравнить с ВАТТАМИ ИБП</b><span>75 ≤ 360 Вт — подходит. 400 Вт на 650 ВА / 360 Вт — перегрузка</span></div></li>
            </ol>
          </details>
          <details class="panel fold">
            <summary><h4>Сколько продержит — 6 шагов</h4></summary>
            <ol class="mistakes steps" aria-label="Шаги">
              <li><span class="n" aria-hidden="true">1</span><div><b>Нагрузка: 60 Вт</b><span>ватты всех вилок, ночью — с подсветкой камер</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Из АКБ больше: 60 ÷ 0,8 = 75 Вт</b><span>инвертор теряет около 20 % в тепло</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Ток из АКБ: 75 ÷ 12 ≈ 6,25 А</b><span>I = P ÷ U. В розетке всего 0,26 А: вольт в 19 раз меньше — ампер в 19 раз больше, да ещё ÷ 0,8 на инвертор</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>По наклейке: 7 ÷ 6,25 ≈ 67 минут</b><span>часы = А·ч ÷ А. Это ещё не ответ</span></div></li>
              <li><span class="n" aria-hidden="true">5</span><div><b>По таблице разряда: около 45 минут</b><span>6,25 А — между часом (5,1 А) и получасом (8,7 А)</span></div></li>
              <li><span class="n" aria-hidden="true">6</span><div><b>К концу срока АКБ: × 0,8 ≈ 35 минут</b><span>старение то же, что «× 1,25» в РИП: 100 ÷ 80</span></div></li>
            </ol>
            <p class="note" style="margin:8px 0 0">Есть таблица времени работы в паспорте ИБП — верим ей. Ippon Back Power Pro II 650 (руководство, с. 16):
              30 % нагрузки (108 Вт) — 18 минут, шаги дают около 20; 50 % (180 Вт) — 5 минут, шаги дают около 10. У APC при половине нагрузки
              шаги совпали с паспортом точно. <b>Малая нагрузка</b> — шаги завышают: ИБП сам тратит ватты. Для 15 Вт шаги дают больше 4 часов, а у APC BX750MI
              с тем же АКБ в паспорте самое большое — 120 минут. Вышло больше 2 часов — смотри график в паспорте ИБП.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Таблица разряда: почему меньше наклейки</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Ток из АКБ</b></td><td><b>Продержит</b></td><td><b>По наклейке</b></td><td><b>Отдал</b></td></tr>
              <tr><td>0,4 А</td><td>20 ч</td><td>18 ч</td><td>всё</td></tr>
              <tr><td>1,4 А</td><td>5 ч</td><td>5 ч</td><td>всё</td></tr>
              <tr><td>2,1 А</td><td>3 ч</td><td>3,3 ч</td><td>~90 %</td></tr>
              <tr><td>5,1 А</td><td>1 ч</td><td>1,4 ч</td><td>~70 %</td></tr>
              <tr><td>8,7 А</td><td>30 мин</td><td>50 мин</td><td>~60 %</td></tr>
              <tr><td>14,8 А</td><td>15 мин</td><td>30 мин</td><td>~50 %</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">АКБ 12 В 7 А·ч — паспорт CSB GP1272 (модель «12 В 7,2 А·ч», за 20 часов отдаёт даже 8,2 А·ч), разряд до 10,5 В при 25 °С.
              Надпись меряют разрядом за 20 часов.</p>
            <p class="note" style="margin:8px 0 0"><b>Почему:</b> химия не успевает — кислота у пластин кончается быстрее, чем подходит новая. Вольты раньше
              падают до 10,5 В, и ИБП отключается, хотя в баке ещё есть. Внутреннее сопротивление (~0,023 Ом) добавляет немного: при 6,25 А — 0,15 В. В СП 6.13130.2025 (приложение Б) это поправка на токоразрядные характеристики АКБ.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Шкаф видео: что включать и кто узнает</h4></summary>
            <ul class="mistakes" aria-label="Правила">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>В ИБП — вся цепочка</b><span>регистратор, коммутатор PoE (через него — камеры), роутер, если видео смотрят с телефона</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ИБП — в розетку с заземлением</b><span>удлинитель руководство Ippon «не рекомендует» (с. 11)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не включать принтер, копир, обогреватель, пылесос, фен</b><span>руководство запрещает (Ippon, с. 11, п. 5.1; с. 6): сотни ватт, рывками — перегрузка</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«ИБП пищит — пульт знает»</b><span>пищит рядом; по USB — только компьютеру. Контакта «Авария» нет: пульт узнаёт от ППК с его РИП</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>АКБ ИБП — менять по сроку</b><span>3–5 лет (паспорт APC BX750MI), как в РИП</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Свет дали — ИБП снова готов»</b><span>АКБ заряжается около 8 часов (Ippon: 8 ч до 90 %). Второе отключение в тот же день — меньше минут</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Осторожно: 230 В в розетках ИБП</h4></summary>
            <ul class="mistakes" aria-label="Осторожно">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Вилку выдернул — розетки ИБП безопасны»</b><span>там 230 В~ от АКБ. Руководство: «могут быть под опасным напряжением при отключенном от питания входе»</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не выдёргивать вилку работающего ИБП</b><span>руководство запрещает: рвётся защитное заземление корпуса</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не вскрывать корпус ИБП</b><span>«батарея может создавать опасные напряжения внутри устройства» (Ippon, с. 5)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Отключить: кнопка «Откл.» → вилка → проверить</b><span>двухполюсным указателем: напряжения нет на входе, выходе и корпусе (Ippon, с. 5; Т1.5)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Работа в шкафу — отключить со всех сторон</b><span>сеть, ИБП, генератор (Т1.5). Работы на 230 В — работник с группой по электробезопасности; новичку — понимать порядок</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>АКБ меняют по руководству своего ИБП</b><span>APC Back-UPS — пользователь, через отсек; Ippon — специалисты (с. 7). Кольца и часы снять, инструмент с изолированными ручками, перчатки</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Не замыкать клеммы</b><span>ток короткого замыкания АКБ 12 В 7 А·ч — 276 А (паспорт CSB GP1272): металл раскалится, ожог</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«650 ВА, нагрузка 400 Вт — влезет»</b><span>предел — 360 Вт. Сравнивают ватты.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Делят А·ч на ток из розетки</b><span>«7 ÷ 0,26 = 27 часов». Из АКБ уходит 6,25 А.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Время — по наклейке АКБ</b><span>большим током он отдаёт меньше: смотри таблицу разряда.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«ИБП по ваттам побольше — продержит дольше»</b><span>ватты — предел, держит АКБ.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Считают дневные ватты камер</b><span>ночью с подсветкой больше: 9,6 Вт вместо 6.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Онлайн лучше — берём в шкаф видео»</b><span>переплата: регистратору хватает переключения за 10 мс.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Т2.1, раздел 5: расчёт резерва — РИП и ИБП рядом ===== -->
      <section class="sec" id="rezerv">
        <details class="acc" data-acc="rezerv">
          <summary><span class="acc-t"><span class="eyebrow">Т2.1 · раздел 5 из 5 · РИП и ИБП рядом</span>
          <h2>Расчёт резерва: РИП и ИБП в одном шкафу</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Для РИП ищем ёмкость АКБ, для ИБП — время.</b> Часы АПС задаёт норма, 24 ч + 1 ч, и под них выбирают АКБ. В ИБП АКБ уже
          стоит, поэтому считают, на сколько его хватит. А запись идёт столько, сколько живёт самое короткое звено цепочки.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>РИП</b></td><td>резервированный источник питания: блок питания + АКБ, на выходе 12 В⎓</td></tr>
            <tr><td><b>ИБП</b></td><td>источник бесперебойного питания: на выходе 230 В~ для приборов с вилкой</td></tr>
            <tr><td><b>АПС</b></td><td>автоматическая пожарная сигнализация: по норме держится без сети 24 ч + 1 ч тревоги</td></tr>
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации, сообщает на пульт</td></tr>
            <tr><td><b>«Ток наклейки»</b></td><td>А·ч ÷ 20: таким током меряют ёмкость на корпусе. Меньше — АКБ отдаст всё</td></tr>
            <tr><td><b>Самое короткое звено</b></td><td>прибор цепочки, который погаснет первым. По нему и ответ</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: РИП и ИБП в одном шкафу</h4></summary>
          <p class="note" style="margin:0 0 12px">Шкаф склада: пожарная сигнализация на своём РИП и видео — 4 камеры, коммутатор, регистратор. Выбери, от чего
            что питается, и подвигай время без света. Смотри, сколько идёт запись и кто сообщил на пульт.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Камеры (4 × 9,6 Вт ночью)</span><div class="seg" id="rzC">
                <button type="button" data-v="poe" aria-pressed="true">По PoE от коммутатора</button><button type="button" data-v="rip" aria-pressed="false">Свой РИП-12, АКБ 17 А·ч</button></div></div>
              <div><span class="lbl">Коммутатор (5 Вт)</span><div class="seg" id="rzS">
                <button type="button" data-v="ibp" aria-pressed="true">В ИБП</button><button type="button" data-v="roz" aria-pressed="false">В обычную розетку</button></div></div>
              <div><span class="lbl">Регистратор (15 Вт)</span><div class="seg" id="rzR">
                <button type="button" data-v="ibp" aria-pressed="true">В ИБП</button><button type="button" data-v="roz" aria-pressed="false">В обычную розетку</button></div></div>
              <div><span class="lbl">Аккумуляторы</span><div class="seg" id="rzA">
                <button type="button" data-v="0" aria-pressed="true">Новые</button><button type="button" data-v="1" aria-pressed="false">К концу срока (80 %)</button></div></div>
              <div><label class="lbl" for="rzT">Без света уже: <b id="rzTv"></b></label>
                <input id="rzT" type="range" min="0" max="8" step="1" value="1"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 196" role="img" aria-label="Четыре прибора шкафа: камеры, коммутатор, регистратор, прибор пожарной сигнализации. У каждого — от чего питается и работает ли он сейчас."><g id="rzG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="rzRec"></b><span>запись видео</span></div>
                <div><b class="txt" id="rzAps"></b><span>пожарная сигнализация</span></div>
                <div><b class="txt" id="rzPult"></b><span>пульт</span></div>
              </div>
              <div class="mm-msg" id="rzMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Два расчёта рядом</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>РИП для АПС (Т1.6)</b></td><td><b>ИБП для видео</b></td></tr>
              <tr><td>Знаю</td><td>0,3 А дежурный, 0,8 А тревога, РИП 0,085 А</td><td>60 Вт вилок</td></tr>
              <tr><td>Шаг 1</td><td>0,385 × 24 = 9,24 А·ч</td><td>60 ÷ 0,8 = 75 Вт из АКБ</td></tr>
              <tr><td>Шаг 2</td><td>+ 0,885 × 1 ≈ 10,1 А·ч</td><td>75 ÷ 12 ≈ 6,25 А</td></tr>
              <tr><td>Шаг 3</td><td>× 1,25 ≈ 12,7 А·ч</td><td>таблица разряда: ~45 мин</td></tr>
              <tr><td>Ответ</td><td><b>АКБ 17 А·ч</b> (ближайший больший)</td><td>× 0,8 → <b>~35 минут</b></td></tr>
              <tr><td>Проверка</td><td>номинальный ток РИП ≥ 0,8 × 1,25 = 1 А</td><td>ватты ИБП ≥ 60 × 1,25 = 75 Вт</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Старение одно и то же:</b> в РИП бак выбирают — ёмкость × 1,25; в ИБП бак уже стоит — время × 0,8. 100 ÷ 80 = 1,25.
              Часы АПС — СП 6.13130.2025, приложение Б: 24 ч дежурства и 1 ч «Пожар». Видео — ГОСТ Р 51558-2014, п. 5.9.8: резерв не меньше 0,5 ч
              (нужен ли — по группе системы, п. 5.9.4); больше — по заданию заказчика. Наши ~35 минут проходят впритык.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Почему РИП отдаёт всю ёмкость, а ИБП — нет</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>«Ток наклейки» = А·ч ÷ 20</b></td><td><b>Берём</b></td><td><b>Итог</b></td></tr>
              <tr><td><b>РИП, 17 А·ч</b></td><td>0,85 А</td><td>0,385 А — меньше</td><td>надписи верим</td></tr>
              <tr><td><b>ИБП, 7 А·ч</b></td><td>0,35 А</td><td>6,25 А — в 18 раз больше</td><td>таблица разряда: ~70 %</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Как бак с узкой трубой: РИП цедит по капле — бак выливается до дна. ИБП открыл кран на всю — давление у крана
              просело, и насос отключился, когда в баке ещё треть.</p>
          </details>
          <details class="panel fold">
            <summary><h4>«Нужен час видео» — ИБП на 24 В</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>12 В · 7 А·ч</b></td><td><b>24 В · 7 А·ч (два АКБ друг за другом)</b></td></tr>
              <tr><td>Ток из АКБ, 75 Вт</td><td>6,25 А</td><td>3,1 А — вдвое меньше</td></tr>
              <tr><td>По таблице разряда</td><td>~45 мин</td><td>~1 ч 50 мин</td></tr>
              <tr><td>К концу срока, × 0,8</td><td>~35 мин</td><td><b>~1,5 ч</b> — час есть</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Больше чем вдвое:</b> энергии вдвое больше (168 Вт·ч вместо 84), а ток вдвое меньше — медленный разряд, АКБ отдаёт
              бо́льшую часть надписи. Пример — APC BX1600MI-GR: 900 Вт, батарея 24 В 7 А·ч. ИБП «по ваттам побольше» с тем же АКБ не поможет.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Резерв цепочки: держит самое короткое звено</h4></summary>
            <ul class="mistakes" aria-label="Цепочка">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Камеры на РИП, коммутатор в обычной розетке</b><span>коммутатор погас сразу — запись 0 минут, хотя камеры живут часами</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Резерв — камере, коммутатору и регистратору вместе</b><span>ответ — по самому короткому звену</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Пульт узнаёт от ППК</b><span>контакт «Авария» РИП → шлейф ППК → пульт, с первой секунды. ИБП только пищит</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Для ИБП верят ёмкости на корпусе, как для РИП</b><span>ток в разы больше «тока наклейки» — АКБ отдаст меньше.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Время ИБП умножают на 1,25</b><span>бак уже стоит: время × 0,8. × 1,25 — когда бак выбирают.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Норму 24 ч + 1 ч переносят на видео</b><span>это норма АПС. Для видео — ГОСТ Р 51558-2014: не меньше 0,5 ч, больше — по заданию заказчика.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Камеры на РИП — сутки записи»</b><span>запись идёт столько, сколько живёт самое короткое звено.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="marka">
        <details class="acc" data-acc="marka">
          <summary><span class="acc-t"><span class="eyebrow">Т2.2 · раздел 1 из 5 · буквы и цифры</span>
          <h2>Марка кабеля: как читать</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Имя кабеля — его паспорт.</b> Порядок почти всегда один: что это → из чего жила, изоляция и оболочка →
          как ведёт себя в огне → сколько жил × какие. Читай марку на оболочке: бирку на бухте могли перепутать.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Жила</b></td><td>один провод внутри кабеля: металл + своя изоляция</td></tr>
            <tr><td><b>Оболочка</b></td><td>общий «чулок» поверх всех жил: от трения, воды, солнца</td></tr>
            <tr><td><b>В, П</b></td><td>В — ПВХ (поливинилхлорид), П — полиэтилен: из чего изоляция и оболочка</td></tr>
            <tr><td><b>Г</b></td><td>в КСПВГ, КСВВГ — многопроволочная жила, в марке сечение. В ВВГ — «без брони»</td></tr>
            <tr><td><b>Э</b></td><td>экран: фольга + голая дренажная жила (Т1.6)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: расшифруй марку</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери марку и нажми на любую её часть. Потом «Угадай часть»: часть подсвечена — выбери, что она значит.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что делаем</span><div class="seg" id="mkM">
                <button type="button" data-v="read" aria-pressed="true">Разобрать марку</button><button type="button" data-v="quiz" aria-pressed="false">🎲 Угадай часть</button></div></div>
              <div id="mkBBox"><span class="lbl">Марка</span><div class="seg" id="mkB"></div></div>
              <div class="readout" id="mkSc" hidden>
                <div><b id="mkScore"></b><span>верно</span></div>
              </div>
            </div>
            <div>
              <div class="mk-chips" id="mkChips" role="group" aria-label="Части марки"></div>
              <div class="ug-opts" id="mkOpts" style="margin-top:10px"></div>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="mkZh"></b><span>последнее число</span></div>
                <div><b class="txt" id="mkF"></b><span>в огне</span></div>
                <div><b class="txt" id="mkK"></b><span>куда</span></div>
              </div>
              <div class="mm-msg" id="mkMsg" aria-live="polite"></div>
              <button type="button" class="preset" id="mkNext" style="margin-top:8px" hidden>Дальше →</button>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: как читается марка</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 258" role="img" aria-label="Две марки по частям. КСПВ 4×0,5: кабель, сигнализация, изоляция полиэтилен, оболочка ПВХ, 4 жилы, диаметр 0,5 мм. КПСнг(А)-FRLS 1×2×0,75: кабель пожарной сигнализации, не распространяет горение, работает в огне, мало дыма, 1 пара по 2 жилы, сечение 0,75 мм².">
              <rect class="box" x="10" y="14" width="124" height="40" rx="4"/><text class="t b" x="72" y="40" text-anchor="middle">К</text><text class="t" x="72" y="76" text-anchor="middle">кабель</text><rect class="box" x="146" y="14" width="124" height="40" rx="4"/><text class="t b" x="208" y="40" text-anchor="middle">С</text><text class="t" x="208" y="76" text-anchor="middle">сигнализация</text><rect class="box" x="282" y="14" width="124" height="40" rx="4"/><text class="t b" x="344" y="40" text-anchor="middle">П</text><text class="t" x="344" y="76" text-anchor="middle">изоляция жил:</text><text class="t mu" x="344" y="94" text-anchor="middle">полиэтилен</text><rect class="box" x="418" y="14" width="124" height="40" rx="4"/><text class="t b" x="480" y="40" text-anchor="middle">В</text><text class="t" x="480" y="76" text-anchor="middle">оболочка:</text><text class="t mu" x="480" y="94" text-anchor="middle">ПВХ</text><rect class="box" x="554" y="14" width="124" height="40" rx="4"/><text class="t b" x="616" y="40" text-anchor="middle">4 ×</text><text class="t" x="616" y="76" text-anchor="middle">4 жилы</text><rect class="box" x="690" y="14" width="124" height="40" rx="4"/><text class="t b" x="752" y="40" text-anchor="middle">0,5</text><text class="t b" x="752" y="76" text-anchor="middle">ДИАМЕТР</text><text class="t mu" x="752" y="94" text-anchor="middle">0,5 мм</text><rect class="box" x="10" y="124" width="124" height="40" rx="4"/><text class="t b" x="72" y="150" text-anchor="middle">КПС</text><text class="t" x="72" y="186" text-anchor="middle">кабель пожарной</text><text class="t mu" x="72" y="204" text-anchor="middle">сигнализации</text><rect class="box" x="146" y="124" width="124" height="40" rx="4"/><text class="t b" x="208" y="150" text-anchor="middle">нг(А)</text><text class="t" x="208" y="186" text-anchor="middle">пучок не</text><text class="t mu" x="208" y="204" text-anchor="middle">распространяет горение</text><rect class="box" x="282" y="124" width="124" height="40" rx="4"/><text class="t b" x="344" y="150" text-anchor="middle">FR</text><text class="t" x="344" y="186" text-anchor="middle">работает</text><text class="t mu" x="344" y="204" text-anchor="middle">в огне</text><rect class="box" x="418" y="124" width="124" height="40" rx="4"/><text class="t b" x="480" y="150" text-anchor="middle">LS</text><text class="t" x="480" y="186" text-anchor="middle">мало дыма</text><text class="t mu" x="480" y="204" text-anchor="middle">и газа</text><rect class="box" x="554" y="124" width="124" height="40" rx="4"/><text class="t b" x="616" y="150" text-anchor="middle">1 × 2 ×</text><text class="t" x="616" y="186" text-anchor="middle">1 пара</text><text class="t mu" x="616" y="204" text-anchor="middle">по 2 жилы</text><rect class="box" x="690" y="124" width="124" height="40" rx="4"/><text class="t b" x="752" y="150" text-anchor="middle">0,75</text><text class="t b" x="752" y="186" text-anchor="middle">СЕЧЕНИЕ</text><text class="t mu" x="752" y="204" text-anchor="middle">0,75 мм²</text><text class="t m" x="10" y="246">что это → из чего → как в огне → жил × толщина. Читай с оболочки и по паспорту.</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>КСПВ 4×0,5 — по буквам</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>К</b></td><td>кабель</td></tr>
              <tr><td><b>С</b></td><td>для сигнализации и передачи данных; до 250 В</td></tr>
              <tr><td><b>П</b></td><td>изоляция жил — полиэтилен (он горит, раздел 4)</td></tr>
              <tr><td><b>В</b></td><td>оболочка — ПВХ, белая</td></tr>
              <tr><td><b>4×0,5</b></td><td>4 жилы, <b>диаметр</b> каждой 0,5 мм ≈ 0,2 мм²</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Паспорт: медные однопроволочные жилы, только <b>внутренняя неподвижная</b> прокладка, монтаж не ниже 0 °C.
              На улицу и на изгибы (двери, ворота) — нет: так написано в паспорте.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Цифры: жил × пар × толщина</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>КСПВ 4×0,5</b></td><td>4 жилы, диаметр 0,5 мм</td></tr>
              <tr><td><b>КПСнг(А)-FRLS 1×2×0,75</b></td><td>1 пара, 2 жилы в паре скручены, сечение 0,75 мм²</td></tr>
              <tr><td><b>U/UTP 4×2×24 AWG</b></td><td>4 пары, жила 24 AWG ≈ 0,51 мм</td></tr>
              <tr><td><b>ВВГнг(А)-LS 3×1,5</b></td><td>3 жилы по 1,5 мм² — силовой, работа электрика</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>«2» в середине</b> — жилы скручены попарно: помеха садится на обе одинаково, прибор смотрит на разницу (Т1.7).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Одна буква — разный смысл</h4></summary>
            <ul class="mistakes" aria-label="Буква Г">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ВВГ: Г — «голый», без брони</b><span>ГОСТ 31996-2012, п. 4.1. Нет буквы А в начале — жила медная</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>КСПВГ, КСВВГ: Г — многопроволочная жила</b><span>терпит изгибы, и в марке уже сечение, мм² (каталог «Паритета»)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Угадывать букву по другому кабелю</b><span>марку читают целиком, по паспорту</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Читают бирку, а не оболочку</b><span>марка на самом кабеле правдивее: бирку могли перепутать.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«0,5» у КСПВ — это 0,5 мм²</b><span>это диаметр: ≈ 0,2 мм². Раздел 2.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>КСПВ на улицу</b><span>паспорт: только внутренняя неподвижная прокладка.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="sechenie">
        <details class="acc" data-acc="sechenie">
          <summary><span class="acc-t"><span class="eyebrow">Т2.2 · раздел 2 из 5 · S = 0,785 × d²</span>
          <h2>Диаметр или сечение: одна цифра 0,5 — два кабеля</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Ток пропускает площадь жилы, а не её ширина.</b> У КСПВ в марке диаметр (мм), у КПС — сечение (мм²).
          КСПВ 0,5 — это 0,2 мм², в 2,5 раза тоньше КПС 0,5. Шлейфу хватит, питанию камеры — нет.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Диаметр, мм</b></td><td>толщина жилы поперёк. Так пишут у КСПВ, КСВВ</td></tr>
            <tr><td><b>Сечение, мм²</b></td><td>площадь среза жилы. Так пишут у КПС, КСПВГ, КСВВГ, ВВГ. По нему считают R (Т1.1)</td></tr>
            <tr><td><b>ΔU</b></td><td>потеря вольт на проводе: ток × сопротивление (Т1.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: одна цифра — два кабеля</h4></summary>
          <p class="note" style="margin:0 0 12px">Камера на 12 В. Выбери кабель питания, ток и расстояние. Камере нужно от 10,8 В (Т1.1).</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Кабель</span><div class="seg" id="dsK">
                <button type="button" data-v="0" aria-pressed="true">КСПВ 2×0,5</button><button type="button" data-v="1" aria-pressed="false">КСПВ 2×0,8</button><button type="button" data-v="2" aria-pressed="false">КПС 1×2×0,5</button><button type="button" data-v="3" aria-pressed="false">КСВВГ 2×0,75</button><button type="button" data-v="4" aria-pressed="false">2 × 1,5 мм²</button></div></div>
              <div><span class="lbl">Ток камеры</span><div class="seg" id="dsI">
                <button type="button" data-v="0.3" aria-pressed="false">0,3 А</button><button type="button" data-v="0.5" aria-pressed="true">0,5 А</button><button type="button" data-v="0.8" aria-pressed="false">0,8 А ночью</button></div></div>
              <div><label class="lbl" for="dsL">До камеры: <b id="dsLv"></b></label>
                <input id="dsL" type="range" min="5" max="100" step="5" value="25"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 170" role="img" aria-label="Срез жилы в масштабе и полоса вольт у камеры: сколько дошло и где граница 10,8 В."><g id="dsG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="dsS"></b><span>сечение</span></div>
                <div><b class="txt" id="dsR"></b><span>R провода</span></div>
                <div><b class="txt" id="dsU"></b><span>у камеры</span></div>
              </div>
              <div class="mm-msg" id="dsMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: одна цифра 0,5 — два кабеля</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Срез жилы в масштабе. КСПВ 0,5 — диаметр 0,5 мм, сечение 0,2 мм². КПС 0,5 — сечение 0,5 мм², в 2,5 раза больше. Камера 0,5 ампера в 25 метрах получит 9,8 вольта по КСПВ и 11,1 вольта по КПС.">
              <circle cx="110" cy="96" r="37.6" fill="var(--gold)" stroke="currentColor"/><line x1="72.4" y1="96" x2="147.6" y2="96" stroke="currentColor" stroke-width="2"/><text class="t b" x="110" y="28" text-anchor="middle">КСПВ 2×0,5</text><text class="t" x="110" y="180" text-anchor="middle">⌀ 0,5 мм → 0,785 × 0,5² ≈ 0,2 мм²</text><circle cx="340" cy="96" r="60" fill="var(--gold)" stroke="currentColor"/><text class="t b" x="340" y="28" text-anchor="middle">КПС 1×2×0,5</text><text class="t" x="340" y="180" text-anchor="middle">в марке сечение: 0,5 мм² (⌀ 0,8 мм)</text><text class="t b" x="480" y="60">Камера 0,5 А в 25 м — провод 50 м:</text><text class="t" x="480" y="92">КСПВ: 0,0175 × 50 ÷ 0,2 ≈ 4,5 Ом → −2,2 В</text><text class="t" x="480" y="116">→ у камеры <tspan style="fill:var(--bad);font-weight:600">9,8 В — мало</tspan></text><text class="t" x="480" y="148">КПС: 0,0175 × 50 ÷ 0,5 = 1,75 Ом → −0,9 В</text><text class="t" x="480" y="172">→ у камеры <tspan style="fill:var(--ok);font-weight:600">11,1 В — норма</tspan></text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Диаметр → сечение: S = 0,785 × d²</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Диаметр</b></td><td><b>Считаем</b></td><td><b>Сечение</b></td></tr>
              <tr><td>0,4 мм</td><td>0,785 × 0,16</td><td>0,13 мм²</td></tr>
              <tr><td>0,5 мм</td><td>0,785 × 0,25</td><td><b>0,2 мм²</b> — как в паспорте КСПВ</td></tr>
              <tr><td>0,64 мм</td><td>0,785 × 0,41</td><td>0,32 мм²</td></tr>
              <tr><td>0,8 мм</td><td>0,785 × 0,64</td><td><b>0,5 мм²</b></td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Площадь круга: π × d² ÷ 4 (геометрия; в ПУЭ и ГОСТ формулы нет — общая практика). Жила вдвое толще — площадь вчетверо.
              Проверка единицами: мм × мм = мм². Калькулятор — «Что считаю на объекте», «Сечение по диаметру».</p>
          </details>
          <details class="panel fold">
            <summary><h4>Камера в 25 м: КСПВ 0,5 и КПС 0,5</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>КСПВ 2×0,5</b></td><td><b>КПС 1×2×0,5</b></td></tr>
              <tr><td>Сечение</td><td>≈ 0,2 мм²</td><td>0,5 мм²</td></tr>
              <tr><td>R, 50 м туда-обратно</td><td>0,0175 × 50 ÷ 0,2 ≈ 4,5 Ом</td><td>1,75 Ом</td></tr>
              <tr><td>Потеря ΔU при 0,5 А</td><td>≈ 2,2 В</td><td>≈ 0,9 В</td></tr>
              <tr><td>У камеры</td><td><b>9,8 В</b> — мало</td><td><b>11,1 В</b> — норма</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">0,0175 — медь (Т1.1). Паспорт КСПВ: жила 0,5 мм — не больше 94 Ом на км, на 50 м ≈ 4,7 Ом. Как подобрать сечение — Т2.3.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Диаметр считают сечением</b><span>ошибка в 2,5 раза у КСПВ 0,5.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Диаметр делят пополам</b><span>площадь растёт как квадрат: 0,785 × d².</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Питание камеры «тем, что осталось от шлейфов»</b><span>шлейф берёт миллиамперы, камера — сотни миллиампер: потеря в сотни раз больше.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="vitaya">
        <details class="acc" data-acc="vitaya">
          <summary><span class="acc-t"><span class="eyebrow">Т2.2 · раздел 3 из 5 · UTP, медь, улица</span>
          <h2>Витая пара: из чего и как отличить плохую</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Четыре скрученные пары, жила 24 AWG ≈ 0,5 мм.</b> Скрутка гасит помеху. Хорошую от плохой отличают три вещи:
          медь, а не CCA; оболочка по месту (PE на улицу); экран — только с землёй.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>U/UTP, F/UTP</b></td><td>до «/» — экран кабеля, после — экран пар. U — нет, F — фольга, S — оплётка</td></tr>
            <tr><td><b>AWG</b></td><td>номер толщины жилы: больше номер — тоньше. 24 AWG ≈ 0,51 мм ≈ 0,2 мм²</td></tr>
            <tr><td><b>CCA</b></td><td>алюминий, покрытый медью. Похож на медь, сопротивление ≈ в 1,6 раза больше</td></tr>
            <tr><td><b>PE, PVC</b></td><td>оболочка: полиэтилен — улица, ПВХ — помещение. Офисная ПВХ испытана одиночно — открыто в здании нужна нг(А) по зданию</td></tr>
            <tr><td><b>Тракт</b></td><td>вся линия от коммутатора до прибора со шнурами: не больше 100 м</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: срез витой пары — есть ли экран</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Три среза кабеля по 4 пары. U/UTP без экранов. F/UTP с общей фольгой. S/FTP с общей оплёткой и фольгой на каждой паре.">
              <circle cx="120" cy="90" r="52" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="94" cy="70" r="6" fill="var(--plus)"/><circle cx="106" cy="70" r="6" fill="var(--minus)"/><circle cx="134" cy="70" r="6" fill="var(--plus)"/><circle cx="146" cy="70" r="6" fill="var(--minus)"/><circle cx="94" cy="110" r="6" fill="var(--plus)"/><circle cx="106" cy="110" r="6" fill="var(--minus)"/><circle cx="134" cy="110" r="6" fill="var(--plus)"/><circle cx="146" cy="110" r="6" fill="var(--minus)"/><text class="t b" x="120" y="24" text-anchor="middle">U/UTP</text><text class="t" x="120" y="166" text-anchor="middle">экранов нет</text><text class="t mu" x="120" y="186" text-anchor="middle">офис, склад — чаще всего</text><circle cx="400" cy="90" r="52" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="400" cy="90" r="46" fill="none" stroke="var(--warn)" stroke-width="3" stroke-dasharray="6 3"/><circle cx="374" cy="70" r="6" fill="var(--plus)"/><circle cx="386" cy="70" r="6" fill="var(--minus)"/><circle cx="414" cy="70" r="6" fill="var(--plus)"/><circle cx="426" cy="70" r="6" fill="var(--minus)"/><circle cx="374" cy="110" r="6" fill="var(--plus)"/><circle cx="386" cy="110" r="6" fill="var(--minus)"/><circle cx="414" cy="110" r="6" fill="var(--plus)"/><circle cx="426" cy="110" r="6" fill="var(--minus)"/><text class="t b" x="400" y="24" text-anchor="middle">F/UTP</text><text class="t" x="400" y="166" text-anchor="middle">общая фольга, пары без экрана</text><text class="t mu" x="400" y="186" text-anchor="middle">работает только с землёй</text><circle cx="680" cy="90" r="54" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="680" cy="90" r="49" fill="none" stroke="var(--warn)" stroke-width="4" stroke-dasharray="1 3"/><circle cx="660" cy="70" r="15" fill="none" stroke="var(--muted)" stroke-dasharray="3 2"/><circle cx="654" cy="70" r="6" fill="var(--plus)"/><circle cx="666" cy="70" r="6" fill="var(--minus)"/><circle cx="700" cy="70" r="15" fill="none" stroke="var(--muted)" stroke-dasharray="3 2"/><circle cx="694" cy="70" r="6" fill="var(--plus)"/><circle cx="706" cy="70" r="6" fill="var(--minus)"/><circle cx="660" cy="110" r="15" fill="none" stroke="var(--muted)" stroke-dasharray="3 2"/><circle cx="654" cy="110" r="6" fill="var(--plus)"/><circle cx="666" cy="110" r="6" fill="var(--minus)"/><circle cx="700" cy="110" r="15" fill="none" stroke="var(--muted)" stroke-dasharray="3 2"/><circle cx="694" cy="110" r="6" fill="var(--plus)"/><circle cx="706" cy="110" r="6" fill="var(--minus)"/><text class="t b" x="680" y="24" text-anchor="middle">S/FTP</text><text class="t" x="680" y="166" text-anchor="middle">оплётка + фольга на каждой паре</text><text class="t mu" x="680" y="186" text-anchor="middle">до «/» — кабель, после — пары</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Медь или CCA</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Медь</b></td><td><b>CCA</b></td></tr>
              <tr><td>Сопротивление</td><td>0,0175 Ом·мм²/м</td><td>≈ в 1,6 раза больше (0,028 ÷ 0,0175; Fluke: на 55 %)</td></tr>
              <tr><td>PoE</td><td>расчёт сходится</td><td>больше потеря вольт, жила греется</td></tr>
              <tr><td>Стандарт</td><td>кабель СКС — медь</td><td>Fluke: «нельзя называть категорийным»</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Как отличить</b> (общая практика): поскоблить жилу на обрезке, не на подключённой линии, — под медью белый металл; бухта легче; в марке «CCA», нет «copper»;
              цена ниже рынка. В договоре пишут «медь».</p>
          </details>
          <details class="panel fold">
            <summary><h4>Улица или помещение</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>IN-PVC</b></td><td>ПВХ, «для внутренней прокладки», от −20 до +75 °C</td></tr>
              <tr><td><b>OUT-PE</b></td><td>полиэтилен, чёрный, стойкий к солнцу, «для внешней прокладки», от −40 до +60 °C</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Паспорта Hyperline Cat5e. На фасад — только уличный: офисная оболочка трескается от солнца и мороза (общая практика).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Цифры из ГОСТ Р 53246-2025</h4></summary>
            <ul class="mistakes" aria-label="Цифры">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Тракт — не больше 100 м</b><span>со шнурами (ГОСТ Р 53245-2008, п. 3.1.2.1; в 53246-2025 — раздел о магистрали). Как делят на кабель и шнуры, категории 5e и 6 — Т4.8</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Жила 0,4–0,8 мм</b><span>тоньше 0,5 и толще 0,65 мм может не встать в разъёмы (табл. 69)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Экран работает с землёй</b><span>F/UTP без заземления — просто фольга (Т1.6, Т2.4)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Дешёвая «витая пара» с CCA под PoE</b><span>дальние камеры перезагружаются: потеря вольт больше.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Экранированная без земли</b><span>экран не работает.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>100 м — только кабель в стене</b><span>100 м — весь тракт, со шнурами.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="pozhkab">
        <details class="acc" data-acc="pozhkab">
          <summary><span class="acc-t"><span class="eyebrow">Т2.2 · раздел 4 из 5 · нг(А), LS, HF, FR</span>
          <h2>Кабель и пожар</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Три задачи в огне:</b> не стать фитилём (нг), не задымить коридор (LS, HF, LTx), продолжать работать (FR).
          Пожарной сигнализации и оповещению нужны все три: они работают, когда горит.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>нг(А)</b></td><td>пучок не распространяет горение, категория А: обгорает у огня не выше 2,5 м и дальше не бежит. Это не «негорючий»</td></tr>
            <tr><td><b>LS</b></td><td>мало дыма и газа</td></tr>
            <tr><td><b>HF</b></td><td>при горении нет едких (коррозионных) газов</td></tr>
            <tr><td><b>LTx</b></td><td>мало ядовитых газов: детские сады, больницы</td></tr>
            <tr><td><b>FR</b></td><td>огнестойкий: работает в огне. ПО1 — не менее 180 минут</td></tr>
            <tr><td><b>ГОСТ Р 53316</b></td><td>огнестойкие кабельные линии: кабель вместе с крепежом и коробом</td></tr>
            <tr><td><b>СПЗ</b></td><td>системы противопожарной защиты: сигнализация, оповещение, дымоудаление…</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: код класса П1б.1.2.2.2</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 240" role="img" aria-label="Код класса пожарной опасности кабеля по местам: горение в пучке, огнестойкость, едкость газов, токсичность, дым. Ниже — пределы огнестойкости от ПО1, 180 минут, до ПО8 — без требований.">
              <rect class="box" x="10" y="14" width="130" height="44" rx="4"/><text class="t b" x="75" y="42" text-anchor="middle">П1б</text><text class="t" x="75" y="82" text-anchor="middle">горение в пучке:</text><text class="t mu" x="75" y="100" text-anchor="middle">категория А = нг(А)</text><text class="t b" x="158" y="44" text-anchor="middle">.</text><rect class="box" x="176" y="14" width="130" height="44" rx="4"/><text class="t b" x="241" y="42" text-anchor="middle">1</text><text class="t" x="241" y="82" text-anchor="middle">огнестойкость:</text><text class="t mu" x="241" y="100" text-anchor="middle">ПО1 — 180 мин</text><text class="t b" x="324" y="44" text-anchor="middle">.</text><rect class="box" x="342" y="14" width="130" height="44" rx="4"/><text class="t b" x="407" y="42" text-anchor="middle">2</text><text class="t" x="407" y="82" text-anchor="middle">едкость газов</text><text class="t mu" x="407" y="100" text-anchor="middle">(коррозия)</text><text class="t b" x="490" y="44" text-anchor="middle">.</text><rect class="box" x="508" y="14" width="130" height="44" rx="4"/><text class="t b" x="573" y="42" text-anchor="middle">2</text><text class="t" x="573" y="82" text-anchor="middle">токсичность</text><text class="t mu" x="573" y="100" text-anchor="middle">дыма</text><text class="t b" x="656" y="44" text-anchor="middle">.</text><rect class="box" x="674" y="14" width="130" height="44" rx="4"/><text class="t b" x="739" y="42" text-anchor="middle">2</text><text class="t" x="739" y="82" text-anchor="middle">дымо-</text><text class="t mu" x="739" y="100" text-anchor="middle">образование</text><text class="t" x="10" y="146">Огнестойкость, минут (ГОСТ 31565, табл. 1):</text><rect class="box" x="10" y="160" width="92" height="36" rx="4"/><text class="t" x="56" y="184" text-anchor="middle">ПО1 · 180</text><rect class="box" x="112" y="160" width="92" height="36" rx="4"/><text class="t" x="158" y="184" text-anchor="middle">ПО2 · 150</text><rect class="box" x="214" y="160" width="92" height="36" rx="4"/><text class="t" x="260" y="184" text-anchor="middle">ПО3 · 120</text><rect class="box" x="316" y="160" width="92" height="36" rx="4"/><text class="t" x="362" y="184" text-anchor="middle">ПО4 · 90</text><rect class="box" x="418" y="160" width="92" height="36" rx="4"/><text class="t" x="464" y="184" text-anchor="middle">ПО5 · 60</text><rect class="box" x="520" y="160" width="92" height="36" rx="4"/><text class="t" x="566" y="184" text-anchor="middle">ПО6 · 45</text><rect class="box" x="622" y="160" width="92" height="36" rx="4"/><text class="t" x="668" y="184" text-anchor="middle">ПО7 · 30</text><rect class="box" x="724" y="160" width="92" height="36" rx="4"/><text class="t" x="770" y="184" text-anchor="middle">ПО8 · —</text><text class="t mu" x="10" y="226">ПО8 — без требований: кабель не огнестойкий. Меньше цифра — строже. Код — в паспорте и сертификате.</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Код класса: П1б.1.2.2.2</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>П1б</b></td><td>горение в пучке: групповая прокладка, категория А — то же, что нг(А)</td></tr>
              <tr><td><b>1</b></td><td>огнестойкость ПО1 — не менее 180 минут</td></tr>
              <tr><td><b>2</b></td><td>едкость газов (коррозия)</td></tr>
              <tr><td><b>2</b></td><td>токсичность дыма</td></tr>
              <tr><td><b>2</b></td><td>дымообразование</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">ГОСТ 31565-2012, п. 4.2, табл. 1: ПО1 — 180, ПО2 — 150, ПО3 — 120, ПО4 — 90, ПО5 — 60, ПО6 — 45, ПО7 — 30 мин, <b>ПО8 — без
              требований</b> (не огнестойкий). Меньше цифра — строже. Код — в паспорте и сертификате: так проверяют, тот ли кабель привезли.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Что требует закон</h4></summary>
            <ul class="mistakes" aria-label="Нормы">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Открыто — только не распространяющий горение</b><span>123-ФЗ, ст. 82, ч. 8. Открыто — в т. ч. в трубах, коробах, на лотках (ПУЭ, п. 2.1.4)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Тип — по зданию, для любого открытого кабеля</b><span>СП 6.13130.2025, п. 7.2, табл. Г.1: жилые до 75 м, склады — LS; школы, офисы, ТЦ, театры — HF; детсады, больницы — LTx. Лучше нужного можно, хуже — нет</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Линии СПЗ — с FR, медь</b><span>123-ФЗ, ст. 82, ч. 2; СП 6.13130.2025, п. 6.2. Сколько работать — п. 6.17, табл. 6.2: оповещение 1,0 ч (меньше — не меньше времени эвакуации)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Огнестойкая — вся линия</b><span>кабель + крепёж + короб, по ГОСТ Р 53316. FR на пластиковых дюбелях в огне упадёт (Т2.5)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Без FR можно — по п. 6.3</b><span>а) безадресный шлейф; б) кольцо с изоляторами КЗ; г) клапаны; ж) питание с резервом от АКБ. Тип по зданию — всё равно</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Почему КПС работает в огне</h4></summary>
            <p class="note" style="margin:0">Изоляция жил — кремнийорганическая резина (паспорт КПСнг(А)-FRLS): в огне она становится твёрдой коркой, жилы остаются
              изолированы (общая практика объяснения; паспорт — «работоспособность 180 минут»). Обычная изоляция плавится → жилы касаются → короткое замыкание → сирены молчат.
              А нг проверяют <b>пучком</b>: один кабель может погаснуть сам, в лотке пищи для огня много. Кабель без «нг» проверен только одиночно (ГОСТ 31565, п. 5.11).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>нг(А) = огнестойкий</b><span>нг — пучок не горит. FR — кабель работает в огне.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>LS или FRLS в офис, школу, ТЦ</b><span>там HF и FRHF (СП 6.13130.2025, п. 7.2, табл. Г.1). Лучше нужного — можно, хуже — нет.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>FR-кабель на пластиковом крепеже</b><span>огнестойкая — вся линия с крепежом (ГОСТ Р 53316).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Марка на оболочке = документ</b><span>документ — сертификат с классом.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="kuda">
        <details class="acc" data-acc="kuda">
          <summary><span class="acc-t"><span class="eyebrow">Т2.2 · раздел 5 из 5 · шлейф, пожарная, камера</span>
          <h2>Какой кабель куда</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Решают три вопроса:</b> что за линия (охранка, пожарная, видео, питание), как ведём (открыто или скрыто) и где
          (помещение, улица, какое здание). На каждый — документ.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Открыто</b></td><td>по стене, потолку, в коробе, трубе, на лотке (ПУЭ, п. 2.1.4)</td></tr>
            <tr><td><b>Скрыто</b></td><td>внутри стен, полов, перекрытий, под штукатуркой. Труба по стене — уже открыто</td></tr>
            <tr><td><b>ИКЗ</b></td><td>изолятор короткого замыкания на кольцевой адресной линии</td></tr>
            <tr><td><b>СОУЭ</b></td><td>оповещение: сирены, табло «Выход», речь</td></tr>
            <tr><td><b>КВК</b></td><td>коаксиал 75 Ом + 2 жилы питания: аналоговые камеры. П — для наружной прокладки, В — помещение</td></tr>
            <tr><td><b>ПВС, ШВВП</b></td><td>шнуры для вилки: прибор → розетка (ГОСТ 7399-97)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: какой кабель куда</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери ситуацию и кабель. Правильных может быть два — тогда скажу, какой берут чаще.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Ситуация</span><div class="seg" id="kkS"></div></div>
              <div><button type="button" class="preset" id="kkRnd">🎲 Случайная ситуация</button></div>
              <div class="readout">
                <div><b id="kkScore"></b><span>верно сразу</span></div>
              </div>
            </div>
            <div>
              <p class="note" id="kkTxt" style="margin:0 0 10px" aria-live="polite"></p>
              <div class="ug-opts" id="kkO"></div>
              <div class="mm-msg" id="kkMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: какой кабель куда</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 262" role="img" aria-label="Здание: охранка открыто — кабель нг(А) по зданию, скрыто — КСПВ; пожарная линия — КПСнг(А)-FRLS или FRHF в своём коробе; IP-камера внутри — витая пара медь; прибор к розетке — шнур ПВС или ШВВП. Улица: фасад — витая пара в оболочке PE, забор — КВК-П.">
              <rect x="8" y="14" width="590" height="236" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text class="t b" x="22" y="40">Здание (тип кабеля — по зданию, СП 6.13130.2025, табл. Г.1)</text><text class="t" x="22" y="74">охранка открыто</text><line x1="180" y1="69" x2="250" y2="69" stroke="var(--ok)" stroke-width="4"/><text class="t b" x="260" y="74">нг(А)-LS / HF по зданию</text><text class="t" x="22" y="110">охранка скрыто</text><line x1="180" y1="105" x2="250" y2="105" stroke="var(--ok)" stroke-width="4"/><text class="t b" x="260" y="110">КСПВ, если разрешает проект</text><text class="t" x="22" y="146">пожарная, СОУЭ</text><line x1="180" y1="141" x2="250" y2="141" stroke="var(--bad)" stroke-width="4"/><text class="t b" x="260" y="146">КПСнг(А)-FRLS / FRHF — свой короб</text><text class="t" x="22" y="182">IP-камера внутри</text><line x1="180" y1="177" x2="250" y2="177" stroke="var(--minus)" stroke-width="4"/><text class="t b" x="260" y="182">U/UTP, медь, нг(А) по зданию</text><text class="t" x="22" y="218">прибор → розетка</text><line x1="180" y1="213" x2="250" y2="213" stroke="var(--muted)" stroke-width="4"/><text class="t b" x="260" y="218">ПВС, ШВВП</text><line x1="598" y1="70" x2="660" y2="70" stroke="var(--minus)" stroke-width="4"/><text class="t b" x="668" y="66">фасад: U/UTP,</text><text class="t" x="668" y="86">медь, оболочка PE</text><line x1="598" y1="160" x2="660" y2="160" stroke="var(--warn)" stroke-width="4"/><text class="t b" x="668" y="156">забор: КВК-П</text><text class="t" x="668" y="176">видео + питание</text><text class="t mu" x="610" y="230">улица</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Таблица «куда»</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Задача</b></td><td><b>Кабель</b></td><td><b>Документ</b></td></tr>
              <tr><td>Охранка открыто: жилой дом, склад</td><td>КСВВнг(А)-LS 4×0,5</td><td>123-ФЗ, ст. 82, ч. 8; СП 6.13130.2025, п. 7.2, табл. Г.1</td></tr>
              <tr><td>Охранка открыто: офис, школа, ТЦ</td><td>кабель сигнализации нг(А)-HF</td><td>СП 6.13130.2025, табл. Г.1</td></tr>
              <tr><td>Охранка скрыто</td><td>КСПВ 4×0,5 — где разрешает проект</td><td>паспорт КСПВ</td></tr>
              <tr><td>Пожарная сигнализация, оповещение</td><td>КПСнг(А)-FRLS; офис, школа, ТЦ — FRHF</td><td>СП 6.13130.2025, пп. 6.2, 6.17, табл. Г.1</td></tr>
              <tr><td>Безадресный шлейф, кольцо с ИКЗ</td><td>можно без FR, тип по зданию; решает проект</td><td>СП 6.13130.2025, п. 6.3, а, б</td></tr>
              <tr><td>IP-камера внутри, открыто</td><td>U/UTP, медь, оболочка нг(А) по зданию</td><td>СП 6.13130.2025, п. 7.2</td></tr>
              <tr><td>IP-камера на фасаде</td><td>U/UTP cat.5e, медь, PE</td><td>паспорт кабеля</td></tr>
              <tr><td>Аналоговая камера на улице</td><td>КВК-П</td><td>паспорт КВК</td></tr>
              <tr><td>Прибор → розетка</td><td>ПВС, ШВВП</td><td>ГОСТ 7399-97</td></tr>
              <tr><td>230 В к щиту</td><td>ВВГнг(А)-LS — работа электрика</td><td>ГОСТ 31996-2012</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Пожарная линия: с кем рядом нельзя</h4></summary>
            <ul class="mistakes" aria-label="Разнос">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>В одном жгуте, трубе, неметаллическом коробе с чужой проводкой</b><span>СП 6.13130.2025, п. 6.6</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>В одном коробе или лотке с чужой проводкой</b><span>п. 6.7. На общем креплении — только разные системы лотков с работоспособностью по ГОСТ Р 53316; эстакады — свои исключения</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Параллельно проводке выше 50 В~ / 75 В⎓ — не ближе 300 мм</b><span>п. 6.4, иначе защита от помех. Кроме участков до 1 м и пересечений. Подробно — Т2.4</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>КСПВ открыто в коробе с другими кабелями</b><span>открыто — нг(А), тип по зданию: жилой дом — КСВВнг(А)-LS, офис — нг(А)-HF.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>LS в офисе</b><span>офисы, школы, ТЦ — HF (табл. Г.1).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Пожарная линия в коробе с розетками</b><span>СП 6.13130.2025, пп. 6.6–6.7.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Офисная витая пара на фасаде</b><span>на улицу — оболочка PE.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>ШВВП в стену под питание камер</b><span>это шнур для вилки, не кабель проводки (ГОСТ 7399-97).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="zapas">
        <details class="acc" data-acc="zapas">
          <summary><span class="acc-t"><span class="eyebrow">Т2.3 · раздел 1 из 5 · ΔUдоп = Uист − Umin</span>
          <h2>Сколько вольт можно потерять</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Запас считают по двум паспортам:</b> самое маленькое, что даст источник, минус самое маленькое, на чём работает прибор.
          Процентной нормы для 12–24 В нет — есть диапазон прибора из паспорта.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ΔU</b></td><td>потеря напряжения на проводах: ΔU = I × R (Т1.1)</td></tr>
            <tr><td><b>ΔUдоп</b></td><td>сколько вольт можно отдать проводу, чтобы прибору хватило</td></tr>
            <tr><td><b>Umin, Umax</b></td><td>самое маленькое и самое большое напряжение, на котором прибор работает, — паспорт</td></tr>
            <tr><td><b>Худший случай</b></td><td>самое маленькое, что даст источник: у РИП — сети нет, АКБ в конце разряда (исп. 01 — до 9,6 В)</td></tr>
            <tr><td><b>БП, РИП, АКБ</b></td><td>блок питания без аккумулятора; резервированный источник питания — БП + аккумулятор; аккумуляторная батарея (Т2.1)</td></tr>
            <tr><td><b>ППК</b></td><td>прибор приёмно-контрольный — «мозг» сигнализации (Т2.1)</td></tr>
            <tr><td><b>Сверхнизкое напряжение</b></td><td>так нормы называют наши 12 и 24 В⎓ (граница — 50 В~ и 120 В⎓)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: сколько можно потерять</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери источник и прибор. Полоса сверху — что даёт источник, снизу — что терпит прибор. Запас — между их нижними краями.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Источник</span><div class="seg" id="zpS">
                <button type="button" data-v="0" aria-pressed="true">БП 12 В</button><button type="button" data-v="1" aria-pressed="false">РИП-12, сеть есть</button><button type="button" data-v="2" aria-pressed="false">РИП-12, сеть пропала</button></div></div>
              <div><span class="lbl">Прибор</span><div class="seg" id="zpD">
                <button type="button" data-v="0" aria-pressed="true">Камера, паспорта нет</button><button type="button" data-v="1" aria-pressed="false">Камера 12 В ± 25 %</button><button type="button" data-v="2" aria-pressed="false">ППК «Сигнал-20М»</button><button type="button" data-v="3" aria-pressed="false">Оповещатель МАЯК-12</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 150" role="img" aria-label="Две полосы напряжения: что даёт источник и что терпит прибор. Расстояние между нижними краями — сколько вольт можно потерять."><g id="zpG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="zpU"></b><span>источник, худший</span></div>
                <div><b class="txt" id="zpM"></b><span>прибору нужно</span></div>
                <div><b class="txt" id="zpA"></b><span>можно потерять</span></div>
              </div>
              <div class="mm-msg" id="zpMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: сколько можно потерять</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Блок питания даёт напряжение, провод съедает часть, прибору нужно не меньше своего минимума. Камера на блоке 12 вольт: можно потерять 1,2 вольта. Прибор сигнализации на РИП без сети: 0,8 вольта.">
              <rect class="box" x="10" y="30" width="150" height="44" rx="4"/><text class="t b" x="85" y="58" text-anchor="middle">Источник: Uист</text>
              <line x1="160" y1="52" x2="640" y2="52" stroke="var(--plus)" stroke-width="4"/>
              <text class="t" x="400" y="40" text-anchor="middle">провод съедает ΔU = I × R</text>
              <rect class="box" x="640" y="30" width="180" height="44" rx="4"/><text class="t b" x="730" y="58" text-anchor="middle">Прибор: ≥ Umin</text>
              <text class="t m" x="10" y="112">ΔUдоп = Uист (худший случай) − Umin прибора (паспорт)</text>
              <text class="t" x="10" y="146">Камера на БП 12 В, паспорта нет:  12 − 10,8 = <tspan class="b">1,2 В</tspan></text>
              <text class="t" x="10" y="174">РИП-12, АКБ в конце разряда, 9,6 В: МАЯК-12 — <tspan class="b">0,6 В</tspan>; «Сигнал-20М» (от 10,2) — <tspan class="b" style="fill:var(--bad)">запаса нет</tspan></text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Два числа: откуда</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>БП 12 В</b></td><td>12 В ± 1 % (Mean Well LRS-50-12) → 11,88; считаем ≈ 12, поправка — в разделе 2</td></tr>
              <tr><td><b>РИП-12, сеть есть</b></td><td>13,6 ± 0,6 В → худший 13,0</td></tr>
              <tr><td><b>РИП-12, сети нет</b></td><td>паспорт: «не меньше 11,0 В», но АКБ отключает при 10,2 ± 0,6 → худший <b>9,6 В</b> (исп. 01; исп. 50 — 9,5)</td></tr>
              <tr><td><b>Камера без паспорта</b></td><td>10,8 В (−10 %, как в Т1.1) — с запасом</td></tr>
              <tr><td><b>Hikvision DS-2CD1043G0-I-C</b></td><td>12 В ± 25 % → 9,0 В</td></tr>
              <tr><td><b>«Сигнал-20М»</b></td><td>10,2–28,4 В</td></tr>
              <tr><td><b>МАЯК-12-КП</b></td><td>12 В +1,8 / −3,0 → 9,0–13,8 В</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0"><b>Верх тоже:</b> ближний прибор получает почти всё, что даёт источник. РИП от сети — до 14,2 В, а МАЯК-12
              терпит до 13,8: <b>больше паспорта</b> — проверь замером (Т2.1, раздел 2д).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Нормы: процентов для 12 В нет</h4></summary>
            <ul class="mistakes" aria-label="Нормы">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Силовая сеть — проценты</b><span>ГОСТ Р 50571.5.52-2011, прил. G (справочное), табл. G.52.1: например, 5 % — рекомендация, не обязательная норма</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сверхнизкое напряжение — по работе прибора</b><span>там же, прим. 4: пределы не обязательны, если оборудование работает правильно</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Пожарные щиты — по диапазону прибора</b><span>СП 6.13130.2025, п. 5.7: место щита (НКУ) для удалённых приборов — по расчёту потери под диапазон оборудования. Для линий 12–24 В от РИП нормы нет — логика та же</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Считают от надписи «12 В»</b><span>РИП в конце разряда АКБ — до 9,6 В (исп. 01).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Норма 5 %»</b><span>это силовая сеть. Для 12–24 В — паспорт прибора.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Паспорт прибора не открыли</b><span>без Umin считать нечего.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="sechnuzh">
        <details class="acc" data-acc="sechnuzh">
          <summary><span class="acc-t"><span class="eyebrow">Т2.3 · раздел 2 из 5 · S ≥ 0,0175 × 2L × I ÷ ΔUдоп</span>
          <h2>Какое сечение нужно</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Формула Т1.1, переставленная.</b> Знаю ток, длину и запас — нахожу сечение и беру ближайшее большее из ряда.
          Или знаю сечение — нахожу, на сколько метров хватит.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Ряд сечений</b></td><td>какие бывают: 0,2; 0,35; 0,5; 0,75; 1,0; 1,5; 2,5; 4; 6 мм² (ГОСТ 22483-2021, табл. 3)</td></tr>
            <tr><td><b>Ближайшее большее</b></td><td>вышло 1,17 мм² — берём 1,5, не 1,0</td></tr>
            <tr><td><b>Тяжёлый режим</b></td><td>камера — ночью с ИК, ППК — верх паспорта: по нему и считают</td></tr>
            <tr><td><b>ИК</b></td><td>инфракрасная подсветка камеры: включается ночью, ток растёт (Т1.1)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: подбери сечение</h4></summary>
          <p class="note" style="margin:0 0 12px">Подвигай длину и ток, выбери сечение. Линия на графике — напряжение вдоль кабеля, пунктир — минимум прибора.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Что питаем</span><div class="seg" id="slP">
                <button type="button" data-v="0" aria-pressed="true">Камера на БП 12 В</button><button type="button" data-v="1" aria-pressed="false">Камера на 24 В</button><button type="button" data-v="2" aria-pressed="false">Оповещатели на РИП без сети</button></div></div>
              <div><label class="lbl" for="slL">До прибора: <b id="slLv"></b></label>
                <input id="slL" type="range" min="5" max="150" step="5" value="50"></div>
              <div><label class="lbl" for="slI">Ток прибора: <b id="slIv"></b></label>
                <input id="slI" type="range" min="0.1" max="2" step="0.05" value="0.8"></div>
              <div><span class="lbl">Сечение жилы</span><div class="seg" id="slS">
                <button type="button" data-v="0.5" aria-pressed="false">0,5</button><button type="button" data-v="0.75" aria-pressed="false">0,75</button><button type="button" data-v="1" aria-pressed="true">1,0</button><button type="button" data-v="1.5" aria-pressed="false">1,5</button><button type="button" data-v="2.5" aria-pressed="false">2,5 мм²</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 170" role="img" aria-label="График: напряжение вдоль кабеля от источника до прибора и минимальное напряжение прибора."><g id="slG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="slU"></b><span>дошло</span></div>
                <div><b class="txt" id="slN"></b><span>нужно сечение</span></div>
                <div><b class="txt" id="slX"></b><span>предел длины</span></div>
              </div>
              <div class="mm-msg" id="slMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: прямая и обратная задача</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 210" role="img" aria-label="Прямая задача Т1.1: знаю сечение и длину, нахожу, сколько дойдёт. Обратная задача Т2.3: знаю допустимую потерю, нахожу сечение или предел длины. Пример: камера 0,8 ампера, 50 метров, запас 1,2 вольта — нужно 1,17, берём 1,5 квадрата.">
              <text class="t b" x="10" y="30">Т1.1, прямая:</text><text class="t" x="170" y="30">знаю S и L → R → ΔU = I × R → дойдёт ли?</text>
              <text class="t b" x="10" y="62">Т2.3, обратная:</text><text class="t" x="170" y="62">знаю ΔUдоп → какое S?  или  на сколько L хватит?</text>
              <rect class="box" x="10" y="84" width="390" height="44" rx="4"/><text class="t m" x="205" y="112" text-anchor="middle">S ≥ 0,0175 × 2L × I ÷ ΔUдоп</text>
              <rect class="box" x="430" y="84" width="390" height="44" rx="4"/><text class="t m" x="625" y="112" text-anchor="middle">L ≤ ΔUдоп × S ÷ (0,035 × I)</text>
              <text class="t" x="10" y="164">Камера 0,8 А, 50 м, ΔUдоп 1,2 В:  0,0175 × 100 × 0,8 ÷ 1,2 ≈ 1,17 мм²</text>
              <text class="t" x="10" y="192">Ряд: 0,75 · 1,0 · <tspan class="b" style="fill:var(--ok)">1,5</tspan> · 2,5  →  ближайшее БОЛЬШЕЕ — 1,5 мм². Запас 0,27 В — впритык (см. ниже)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Почему на деле хуже расчёта</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Таблица жилы</b></td><td>ГОСТ 22483-2021, табл. 3: 1,5 мм² — не больше 12,1 Ом/км (наш счёт 11,7). Гибкая (класс 5) — 13,3</td></tr>
              <tr><td><b>Жара</b></td><td>+0,4 % на градус (прил. A: 0,004 К⁻¹): при +40 °C провод на ≈ 8 % хуже</td></tr>
              <tr><td><b>Мало вольт — больше ток</b></td><td>камера берёт ватты: при 10,8 В — 0,89 А, не 0,8 (Т1.1). БП ± 1 % — до 11,88 В</td></tr>
              <tr><td><b>0,0175</b></td><td>принятое число: чуть больше чистой меди (0,01724), но меньше предела ГОСТ 22483</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Камера 50 м со всеми поправками: 1,5 мм² — 1,31 Ом × 0,89 А ≈ 1,16 В → 11,88 − 1,16 ≈ <b>10,72 В — не проходит</b>; 2,5 мм² — 11,17 В. Запас меньше 0,3–0,5 В — бери сечение больше (общая практика). Предел длины на 1,5 мм² с поправками — около 46 м, не 64.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Дневной ток вместо ночного</b><span>считают по тяжёлому режиму: ИК, тревога.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сечение округляют вниз</b><span>1,17 → 1,5, не 1,0.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыли × 2</b><span>ток идёт туда и обратно.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="girlyanda">
        <details class="acc" data-acc="girlyanda">
          <summary><span class="acc-t"><span class="eyebrow">Т2.3 · раздел 3 из 5 · ток участка = сумма всех дальше</span>
          <h2>Несколько приборов на одной линии</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>По первому участку гирлянды идёт ток всех приборов.</b> Поэтому больше всего вольт теряется у начала, а меньше всех получает
          последний. Считают по участкам или прикидкой «всё в конце» — она с запасом.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Гирлянда</b></td><td>приборы друг за другом на одном кабеле</td></tr>
            <tr><td><b>Звезда</b></td><td>у каждого прибора свой кабель от блока</td></tr>
            <tr><td><b>Участок</b></td><td>кабель между соседними приборами</td></tr>
            <tr><td><b>ИК</b></td><td>инфракрасная подсветка камеры: ночью ток больше (Т1.1)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: гирлянда из 4 камер</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 190" role="img" aria-label="Гирлянда: блок питания и четыре камеры через 20 метров на кабеле 1,5 квадрата, по 0,8 ампера. Ток участков 3,2; 2,4; 1,6; 0,8 ампера. До камер доходит 10,51; 9,39; 8,64; 8,27 вольта.">
              <rect class="box" x="10" y="40" width="90" height="40" rx="4"/><text class="t b" x="55" y="66" text-anchor="middle">БП 12 В</text>
              <line x1="100" y1="60" x2="790" y2="60" stroke="var(--plus)" stroke-width="3"/>
              <circle cx="250" cy="60" r="14" fill="var(--bad)"/><circle cx="430" cy="60" r="14" fill="var(--bad)"/><circle cx="610" cy="60" r="14" fill="var(--bad)"/><circle cx="790" cy="60" r="14" fill="var(--bad)"/>
              <text class="t b" x="250" y="30" text-anchor="middle">№1</text><text class="t b" x="430" y="30" text-anchor="middle">№2</text><text class="t b" x="610" y="30" text-anchor="middle">№3</text><text class="t b" x="780" y="30" text-anchor="middle">№4</text>
              <text class="t" x="175" y="100" text-anchor="middle">3,2 А</text><text class="t" x="340" y="100" text-anchor="middle">2,4 А</text><text class="t" x="520" y="100" text-anchor="middle">1,6 А</text><text class="t" x="700" y="100" text-anchor="middle">0,8 А</text>
              <text class="t mu" x="175" y="120" text-anchor="middle">−1,49 В</text><text class="t mu" x="340" y="120" text-anchor="middle">−1,12 В</text><text class="t mu" x="520" y="120" text-anchor="middle">−0,75 В</text><text class="t mu" x="700" y="120" text-anchor="middle">−0,37 В</text>
              <text class="t b" x="250" y="150" text-anchor="middle">10,51 В</text><text class="t b" x="430" y="150" text-anchor="middle">9,39 В</text><text class="t b" x="610" y="150" text-anchor="middle">8,64 В</text><text class="t b" x="780" y="150" text-anchor="middle">8,27 В</text>
              <text class="t mu" x="10" y="180">1,5 мм², участки по 20 м (R ≈ 0,467 Ом), 0,8 А на камеру ночью. Минимум 10,8 В — не дотягивает даже №1</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Прикидка «всё в конце»</h4></summary>
            <p class="note" style="margin:0">Весь ток 3,2 А — до дальней точки 80 м: R = 0,0175 × 160 ÷ 1,5 ≈ 1,87 Ом, ΔU ≈ 6,0 В. На деле — 3,7 В. Прикидка всегда хуже настоящего:
              прошла она — пройдёт и точный расчёт. Не прошла — считай по участкам (общая практика).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Гирлянда или звезда</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Гирлянда</b></td><td><b>Звезда</b></td></tr>
              <tr><td>Кабеля</td><td>меньше</td><td>больше</td></tr>
              <tr><td>Первый участок</td><td>ток всех — толстый</td><td>ток одного</td></tr>
              <tr><td>Обрыв</td><td>гаснут все за ним</td><td>гаснет один</td></tr>
              <tr><td>Годится</td><td>малые токи: оповещатели, датчики</td><td>камеры на заборе</td></tr>
            </table></div>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Считают одну камеру и «умножают на всех»</b><span>первый участок несёт ток всех.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Днём работает — значит, всё хорошо</b><span>ночью ИК: ток больше, гирлянда «моргает» с дальнего конца.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="mestobp">
        <details class="acc" data-acc="mestobp">
          <summary><span class="acc-t"><span class="eyebrow">Т2.3 · раздел 4 из 5 · середина, ближе, 24 В</span>
          <h2>Где поставить блок питания</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сильнее всего помогает место блока, а не толщина кабеля.</b> Блок в середине гирлянды: ток на каждую сторону вдвое меньше, а до дальней камеры
          30 м вместо 80 (нужна розетка 230 В — электрик). 24 В вместо 12: ток вдвое меньше, а допуск вдвое больше. «Блок помощнее» не помогает.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Подстройка</b></td><td>винт «V adj» на блоке: Mean Well LRS-50-12 — от 10,2 до 13,8 В</td></tr>
            <tr><td><b>VDC, VAC</b></td><td>постоянное и переменное: «12 VDC & 24 VAC» — два входа камеры</td></tr>
            <tr><td><b>«Авария»</b></td><td>контакт РИП: сообщает ППК о пропаже сети (Т2.1)</td></tr>
            <tr><td><b>ППК, РИП, АКБ</b></td><td>прибор приёмно-контрольный; резервированный источник питания; его аккумулятор (Т2.1)</td></tr>
            <tr><td><b>ИБЭ, ППКП</b></td><td>источник бесперебойного электропитания (так нормы называют РИП); прибор приёмно-контрольный пожарный</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: где поставить блок питания</h4></summary>
          <p class="note" style="margin:0 0 12px">Забор, 4 камеры через 20 м (9,6 Вт ночью, 6 Вт днём). Двигай блок, меняй кабель и напряжение — смотри, сколько доходит до каждой.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Где блок</span><div class="seg" id="gpP">
                <button type="button" data-v="0" aria-pressed="true">У дома</button><button type="button" data-v="1" aria-pressed="false">В середине</button><button type="button" data-v="2" aria-pressed="false">У каждой камеры свой</button></div></div>
              <div><span class="lbl">Напряжение</span><div class="seg" id="gpU">
                <button type="button" data-v="12" aria-pressed="true">12 В</button><button type="button" data-v="24" aria-pressed="false">24 В</button></div></div>
              <div><span class="lbl">Кабель</span><div class="seg" id="gpS">
                <button type="button" data-v="0.75" aria-pressed="false">0,75</button><button type="button" data-v="1.5" aria-pressed="true">1,5</button><button type="button" data-v="2.5" aria-pressed="false">2,5 мм²</button></div></div>
              <div><span class="lbl">Когда</span><div class="seg" id="gpT">
                <button type="button" data-v="day" aria-pressed="false">День</button><button type="button" data-v="night" aria-pressed="true">Ночь (ИК)</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 150" role="img" aria-label="Забор с четырьмя камерами и блоком питания. Под каждой камерой — сколько вольт до неё доходит; зелёная — хватает, красная — нет."><g id="gpG"></g></svg>
              <div class="readout" aria-live="polite">
                <div><b class="txt" id="gpW"></b><span>худшая камера</span></div>
                <div><b class="txt" id="gpM"></b><span>нужно</span></div>
                <div><b class="txt" id="gpI"></b><span>ток 1-го участка</span></div>
              </div>
              <div class="mm-msg" id="gpMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: блок в середине</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 160" role="img" aria-label="Та же гирлянда, блок питания в середине между второй и третьей камерой. Ток на каждую сторону 1,6 ампера, до крайних камер доходит 11,25 вольта, до ближних 11,63.">
              <line x1="70" y1="60" x2="770" y2="60" stroke="var(--plus)" stroke-width="3"/>
              <circle cx="70" cy="60" r="14" fill="var(--ok)"/><circle cx="270" cy="60" r="14" fill="var(--ok)"/><circle cx="570" cy="60" r="14" fill="var(--ok)"/><circle cx="770" cy="60" r="14" fill="var(--ok)"/>
              <rect class="box" x="370" y="40" width="100" height="40" rx="4"/><text class="t b" x="420" y="66" text-anchor="middle">БП 12 В</text>
              <text class="t b" x="70" y="30" text-anchor="middle">№1</text><text class="t b" x="270" y="30" text-anchor="middle">№2</text><text class="t b" x="570" y="30" text-anchor="middle">№3</text><text class="t b" x="770" y="30" text-anchor="middle">№4</text>
              <text class="t" x="320" y="100" text-anchor="middle">1,6 А · 10 м</text><text class="t" x="520" y="100" text-anchor="middle">1,6 А · 10 м</text>
              <text class="t" x="170" y="100" text-anchor="middle">0,8 А · 20 м</text><text class="t" x="670" y="100" text-anchor="middle">0,8 А · 20 м</text>
              <text class="t b" x="70" y="130" text-anchor="middle">11,25 В</text><text class="t b" x="270" y="130" text-anchor="middle">11,63 В</text><text class="t b" x="570" y="130" text-anchor="middle">11,63 В</text><text class="t b" x="770" y="130" text-anchor="middle">11,25 В</text>
              <text class="t mu" x="10" y="154">Блок у дома: худшая 8,27 В. В середине — 11,25 В: ток вдвое меньше, до дальней 30 м вместо 80</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Пять способов, по силе</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Блок в середину</b></td><td>худшая 8,27 → 11,25 В: потеря 0,75 вместо 3,7. Нужна розетка 230 В в середине — электрик</td></tr>
              <tr><td><b>Блок у камер</b></td><td>своя розетка 230 В у забора — делает электрик (Т1.5)</td></tr>
              <tr><td><b>24 В вместо 12</b></td><td>0,4 А на камеру: худшая 22,13 В при минимуме 21,6. Расчёт для 24 В⎓ — только если так в паспорте; 24 В~ — свой расчёт</td></tr>
              <tr><td><b>Толще кабель</b></td><td>2,5 мм² от дома: R в 1,7 раза меньше, худшая 9,76 В — мало</td></tr>
              <tr><td><b>Подстройка блока</b></td><td>последний способ: ближний прибор получит больше своего Umax</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>РИП для пожарной — ближе к приборам</h4></summary>
            <ul class="mistakes" aria-label="РИП">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>ППК прямо у РИП</b><span>в конце разряда запаса нет: 9,6 − 10,2 &lt; 0</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>К дальним приборам — свой РИП рядом</b><span>общая практика; для щитов то же — СП 6.13130.2025, п. 5.7</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Там прибор или модуль ППКП</b><span>п. 5.17 того же СП: резерв питания от двух независимых ИБЭ — по проекту</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>«Авария» каждого РИП — в ППК</b><span>иначе пропажу сети у дальнего РИП никто не увидит (Т2.1)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Подстраивать выход РИП</b><span>13,6 В нужны для заряда АКБ</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Блок помощнее, на 10 А»</b><span>амперы — предел; вольты те же, потеря та же (Т1.1).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Подстройка до упора</b><span>ближний прибор получит больше своего Umax; камера «12 В ± 10 %» — до 13,2 В.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>24 В~ в камеру, которая умеет только 12 В⎓</b><span>два входа — только если так в паспорте.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="zamer">
        <details class="acc" data-acc="zamer">
          <summary><span class="acc-t"><span class="eyebrow">Т2.3 · раздел 5 из 5 · ΔU = замер 1 − замер 2</span>
          <h2>Проверка на объекте: замер под нагрузкой</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Без тока потери нет.</b> Поэтому мерят под нагрузкой — ночью или в ночном режиме — у блока и на клеммах прибора.
          Разница — настоящая потеря. Больше расчёта — ищи тонкий кабель или плохой контакт.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Под нагрузкой</b></td><td>прибор работает и берёт свой ток</td></tr>
            <tr><td><b>ИК, Smart IR</b></td><td>инфракрасная подсветка камеры; «умная» — сама ослабевает, когда близко светло</td></tr>
            <tr><td><b>КСПВ, CCA</b></td><td>кабель сигнализации с жилами 0,5 мм диаметром (≈ 0,2 мм²); алюминий, покрытый медью (Т2.2)</td></tr>
            <tr><td><b>V⎓</b></td><td>режим мультиметра «постоянное напряжение» (Т1.4)</td></tr>
            <tr><td><b>Плохой контакт</b></td><td>скрутка, ослабший винт, окисел: маленькое сопротивление, на котором теряются вольты (Т2.6)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: два замера</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 160" role="img" aria-label="Замер 1 на колодке 12 вольт у блока, замер 2 на клеммах камеры, оба под нагрузкой. Разница — настоящая потеря на кабеле.">
              <rect class="box" x="10" y="40" width="120" height="44" rx="4"/><text class="t b" x="70" y="68" text-anchor="middle">колодка 12 В</text>
              <line x1="130" y1="62" x2="680" y2="62" stroke="var(--plus)" stroke-width="3"/>
              <rect class="box" x="680" y="40" width="140" height="44" rx="4"/><text class="t b" x="750" y="68" text-anchor="middle">камера, ночь</text>
              <text class="t b" x="140" y="110">▲ замер 1: 12,0 В</text><text class="t b" x="600" y="110">▲ замер 2: 11,1 В</text>
              <text class="t m" x="10" y="146">ΔU = 12,0 − 11,1 = 0,9 В → сравнить с расчётом и с Umin. Без нагрузки покажет 12 и там, и там</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Потеря больше расчёта — где искать</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>В 1,5–2 раза больше</b></td><td>кабель тоньше, чем думали: КСПВ 0,5 — это 0,2 мм² (Т2.2), CCA</td></tr>
              <tr><td><b>Скачет, клемма тёплая</b></td><td>плохой контакт: мерить по участкам, переоконцевать (Т2.6)</td></tr>
              <tr><td><b>По расчёту, а камера сбоит</b></td><td>замер 1 под нагрузкой: блок перегружен (Т1.1) или Umin камеры выше</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Порядок</h4></summary>
            <ul class="mistakes" aria-label="Порядок">
              <li><span class="n yes" aria-hidden="true">1</span><div><b>Самый большой ток</b><span>камера — ночь или ночной режим из веб-интерфейса, Smart IR выключить (общая практика); ППК — «тревога» только по согласованию, пульт предупредить</span></div></li>
              <li><span class="n yes" aria-hidden="true">2</span><div><b>Мультиметр V⎓</b><span>замер 1 — на колодке 12 В после блока (у LRS-50 рядом клеммы 230 В — на самом блоке не мерить без допуска), у РИП — на клеммах ППК; замер 2 — на клеммах прибора, не в коробке</span></div></li>
              <li><span class="n yes" aria-hidden="true">3</span><div><b>РИП — и без сети</b><span>как — Т2.1, раздел 3д. Крышку РИП не открывать: под ней 230 В</span></div></li>
              <li><span class="n no" aria-hidden="true">!</span><div><b>Высота</b><span>риск падения с 1,8 м и более — только после обучения и с допуском (приказ Минтруда № 782н, п. 3; Т2.7); одному не лезть</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меряют без нагрузки</b><span>ΔU = I × R = 0 — увидишь 12 В и решишь, что всё хорошо.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меряют днём</b><span>ИК выключена, ток меньше.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меряют в коробке</b><span>плохой контакт на последнем метре не виден.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="pomeha">
        <details class="acc" data-acc="pomeha">
          <summary><span class="acc-t"><span class="eyebrow">Т2.4 · раздел 1 из 5 · источник → путь → приёмник</span>
          <h2>Откуда помеха</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>У любой помехи три части:</b> кто шумит, как шум доходит и кто его слышит. Путей три — по полю напряжения, по полю тока
          и по проводам, — и лечат их по-разному. Сначала найди путь, потом лечи.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Помеха</b></td><td>чужое электричество в сигнале: лишние вольты, которые прибор принимает за сигнал</td></tr>
            <tr><td><b>Наводка</b></td><td>помеха «по воздуху» от соседнего провода (Т1.7)</td></tr>
            <tr><td><b>Петля</b></td><td>круг «туда — обратно» из двух жил: чем он шире, тем больше поля тока ловит</td></tr>
            <tr><td><b>Частотник</b></td><td>преобразователь частоты: крутит насосы, вентиляторы, лифты — сильно шумит</td></tr>
            <tr><td><b>Степень жёсткости</b></td><td>уровень испытания прибора на помехи: выше номер — сильнее импульсы (ГОСТ Р 53325)</td></tr>
            <tr><td><b>АПС, ППК, RS-485</b></td><td>пожарная сигнализация; её прибор-«мозг»; интерфейс, по которому приборы говорят по одной паре (Т5.1)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: источник, путь, приёмник</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Три колонки. Источники: силовой кабель, двигатель, частотник, сварка, молния. Пути: поле напряжения, поле тока через петлю, по проводам через общую землю. Приёмники: шлейф, RS-485, коаксиал, аудио. Лечат: разнос, закрыть путь, крепче приёмник.">
              <text class="t b" x="10" y="24">ИСТОЧНИК</text><text class="t b" x="300" y="24">ПУТЬ</text><text class="t b" x="610" y="24">ПРИЁМНИК</text>
              <rect class="box" x="10" y="36" width="230" height="112" rx="4"/>
              <text class="t" x="20" y="60">силовой кабель 230 В</text><text class="t" x="20" y="84">насос, лифт, двигатель</text><text class="t" x="20" y="108">частотник, сварка</text><text class="t" x="20" y="132">молния, включение</text>
              <rect class="box" x="300" y="36" width="250" height="112" rx="4"/>
              <text class="t" x="310" y="64">по полю напряжения</text><text class="t" x="310" y="96">по полю тока (петля)</text><text class="t" x="310" y="128">по проводам: земля, «0 В»</text>
              <rect class="box" x="610" y="36" width="210" height="112" rx="4"/>
              <text class="t" x="620" y="60">шлейф: ложная тревога</text><text class="t" x="620" y="84">RS-485: нет связи</text><text class="t" x="620" y="108">коаксиал: полосы</text><text class="t" x="620" y="132">аудио: гул</text>
              <line x1="240" y1="92" x2="296" y2="92" stroke="var(--plus)" stroke-width="3"/><line x1="550" y1="92" x2="606" y2="92" stroke="var(--plus)" stroke-width="3"/>
              <text class="t m" x="10" y="186">Лечат там, где дешевле: источник дальше (разнос) → путь закрыть (витая пара,</text>
              <text class="t m" x="10" y="210">экран, развязка) → приёмник крепче (прибор с нужной помехоустойчивостью)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Три пути — три лечения</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Откуда</b></td><td><b>Лечат</b></td><td><b>Не поможет</b></td></tr>
              <tr><td><b>Поле напряжения</b></td><td>рядом 230 В, даже без тока («призрак», Т1.7)</td><td>экран на земле, разнос</td><td>—</td></tr>
              <tr><td><b>Поле тока</b></td><td>рядом большой ток: насос, сварка</td><td>разнос, туда-обратно в одной паре, стальная труба</td><td>тонкая фольга на 50 Гц (общая практика)</td></tr>
              <tr><td><b>По проводам</b></td><td>две земли, разные блоки, общий блок с мотором</td><td>одна точка земли, общий «0 В», развязка</td><td>«заземлить везде»</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Почему петля</h4></summary>
            <p class="note" style="margin:0">Поле тока наводит вольты в <b>круге</b> «туда — обратно». Жилы в одном кабеле — круг в миллиметры, поля через него мало.
              «Плюс» по одной стене, «минус» по другой — круг шириной в коридор, поля много. Правило: туда и обратно — рядом, в одном кабеле или паре.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Импульсы и ГОСТ</h4></summary>
            <p class="note" style="margin:0">Включение двигателя, сварка, молния — микросекунды, но вольт много. ГОСТ Р 53325-2012, прил. Б (обязательное): приборы пожарной
              автоматики испытывают на импульсы, провалы, статику, радиополе — степень жёсткости не ниже 2-й («Сигнал-20П» — 3-я). Разнос это не отменяет.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сразу экранированный кабель</b><span>если шум идёт по земле, экран не поможет, а лишняя земля сделает хуже.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Плюс» и «минус» разными трассами</b><span>большая петля — большая наводка.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут в приборе</b><span>а шумит насос за стеной: сначала «когда» и «где» (раздел 5).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="raznos">
        <details class="acc" data-acc="raznos">
          <summary><span class="acc-t"><span class="eyebrow">Т2.4 · раздел 2 из 5 · 300 мм, пересечение под 90°</span>
          <h2>Разнос и пересечения</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Пожарная линия — не ближе 300 мм вдоль силовой выше 50 В~ / 75 В⎓</b> (СП 6.13130.2025, п. 6.4), кроме участков до 1 м и пересечений.
          Любая слаботочка до 42 В — не в одной трубе с цепями выше 42 В, а в коробе и на лотке — только через сплошную перегородку (ПУЭ, п. 2.1.16).</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СПЗ</b></td><td>системы противопожарной защиты: пожарная сигнализация, оповещение, дымоудаление и др.</td></tr>
            <tr><td><b>Параллельная прокладка</b></td><td>линия идёт вдоль силовой. Сетчатый и лестничный лоток — тоже «параллельно»: сетка не защищает</td></tr>
            <tr><td><b>Защита от помех</b></td><td>когда можно ближе 300 мм: у каждой линии свой сплошной металлический короб, перфорированный лоток с крышкой, труба или металлорукав (п. 6.4) — для линий СПЗ до 162 В⎓; линии оповещения 100 В~ без защиты от помех — не ближе 300 мм к линиям питания выше 110 В~ (Т4.5)</td></tr>
            <tr><td><b>СКС</b></td><td>сеть здания на витой паре (Т2.2, Т4.8)</td></tr>
            <tr><td><b>ПУЭ</b></td><td>Правила устройства электроустановок — главный свод правил для электропроводки</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: можно ли так проложить</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери линию и как она идёт рядом с кабелем 230 В. Подвигай расстояние и длину — скажу, что говорит норма и какой пункт.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Наша линия</span><div class="seg" id="rnL">
                <button type="button" data-v="0" aria-pressed="true">Пожарная (СПЗ)</button><button type="button" data-v="1" aria-pressed="false">Охрана, видео 12 В</button><button type="button" data-v="2" aria-pressed="false">СКС, витая пара</button></div></div>
              <div><span class="lbl">Как идёт рядом с 230 В</span><div class="seg" id="rnH">
                <button type="button" data-v="0" aria-pressed="true">Открыто вдоль</button><button type="button" data-v="1" aria-pressed="false">Сетчатый лоток рядом</button><button type="button" data-v="2" aria-pressed="false">В одном лотке</button><button type="button" data-v="3" aria-pressed="false">Один лоток, перегородка</button><button type="button" data-v="4" aria-pressed="false">В своей металлической трубе</button><button type="button" data-v="5" aria-pressed="false">Пересекаются</button></div></div>
              <div><span class="lbl">Расстояние: <b id="rnDv">150 мм</b></span>
                <input id="rnD" type="range" min="0" max="500" step="10" value="150"></div>
              <div><span class="lbl">Длина вдоль: <b id="rnLv">20 м</b></span>
                <input id="rnLen" type="range" min="0.5" max="60" step="0.5" value="20"></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 140" role="img" aria-label="Силовой кабель и наша линия: расстояние между ними и как они идут."><g id="rnG"></g></svg>
              <div class="mm-msg" id="rnMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: вдоль и поперёк</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Слева: силовой кабель и линия пожарной сигнализации параллельно, не ближе 300 миллиметров. Справа: пересечение под прямым углом — можно. Внизу: в одном лотке, коробе, трубе с чужой проводкой — нельзя.">
              <line x1="10" y1="50" x2="420" y2="50" stroke="var(--bad)" stroke-width="6"/><text class="t b" x="10" y="36">силовой 230 В</text>
              <line x1="10" y1="130" x2="420" y2="130" stroke="var(--minus)" stroke-width="3"/><text class="t b" x="10" y="156">линия связи СПЗ</text>
              <line x1="215" y1="58" x2="215" y2="122" stroke="currentColor" stroke-dasharray="4 3"/><text class="t" x="225" y="96">≥ 300 мм</text>
              <line x1="640" y1="20" x2="640" y2="160" stroke="var(--bad)" stroke-width="6"/><line x1="480" y1="100" x2="800" y2="100" stroke="var(--minus)" stroke-width="3"/>
              <text class="t" x="655" y="40">пересечение под 90° —</text><text class="t" x="655" y="62">можно (п. 6.4)</text>
              <text class="t m" x="10" y="200">В одном лотке, коробе, трубе с чужой проводкой — нельзя (п. 6.6, 6.7; ПУЭ, п. 2.1.16)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Пожарная: п. 6.4</h4></summary>
            <ul class="mistakes" aria-label="Пункт 6.4">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Не ближе 300 мм</b><span>вдоль линий выше 50 В~ / 75 В⎓ без защиты от помех</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Можно ближе</b><span>участки до 1 м, пересечения; или у каждой линии свой сплошной металлический короб, перфорированный лоток с крышкой, труба, металлорукав (силовая до 230 В~, линия СПЗ до 162 В⎓; оповещению 100 В~ так нельзя)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Лотки на общей консоли</b><span>п. 6.7: только разные системы лотков и работоспособность линий СПЗ по ГОСТ Р 53316 — по проекту</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Сетчатый, лестничный лоток</b><span>это параллельная прокладка — не защита</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Оптика и чужие системы</b><span>на оптику и кабели связи других систем (охрана, СКС) пункт не распространяется — примечание</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Всё остальное и СКС</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Любая до 42 В</b></td><td>ПУЭ, п. 2.1.16: не в одной трубе, коробе, пучке, на одном лотке с цепями выше 42 В. В коробе и на лотке можно — в разных отсеках со сплошной несгораемой перегородкой (0,25 ч); в трубе — нельзя</td></tr>
              <tr><td><b>Охрана, видео вдоль</b></td><td>в СП числа нет; старое Пособие к РД 78.145-93 давало 0,5 м (не применяется, но бывает в ТЗ); ориентир — 300 мм (общая практика)</td></tr>
              <tr><td><b>СКС в общем лотке</b></td><td>разделители по всей длине (ГОСТ Р 58238-2018, п. 7.3)</td></tr>
              <tr><td><b>СКС вдоль</b></td><td>без указаний изготовителя — 200 мм; металлическая перегородка: сетчатый лоток 150, перфорированный (стенка ≥ 1 мм, перфорация ≤ 20 %) 100, стальная труба (стенка ≥ 1,5 мм) 0 мм (ГОСТ Р 50571.4.44-2019, п. 444.6.2, табл. 444.1). Длина в редакции 2019 г. не нормируется. Не нужно: кат. 5+, офис (E1), силовые в общей оболочке до 100 А (п. 444.6.3). RS-485 пожарки по витой паре — линия СПЗ: 300 мм</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Почему расстояние работает</h4></summary>
            <p class="note" style="margin:0">Поле кабеля, где фаза и ноль рядом, слабеет быстро: вдвое дальше — примерно вчетверо слабее (общая практика, физика поля).
              Поэтому 30 см дают много, а «впритык» — худшее. Если «туда» и «обратно» силового идут разными путями, поле спадает медленнее — разнос помогает хуже.
              Пересечение — короткий кусок рядом с источником, вдоль — вся длина.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сетчатый лоток «рядом, не вместе»</b><span>для п. 6.4 — параллельная прокладка: нужно 300 мм.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Охранке можно всё»</b><span>ПУЭ, п. 2.1.16: не в одном лотке с 230 В без перегородки.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«20 см — почти 30»</b><span>норма — не ближе 300 мм.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="paraekran">
        <details class="acc" data-acc="paraekran">
          <summary><span class="acc-t"><span class="eyebrow">Т2.4 · раздел 3 из 5 · одна пара, одна точка</span>
          <h2>Витая пара и экран на практике</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>A и B — из одной пары, экран — в одной точке, «0 В» приборов — общий.</b> Витая пара вычитает помеху, если провода свиты
          друг с другом. Экран нужен на тяжёлых объектах и работает, только когда подключён правильно.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>A, B, «0 В»</b></td><td>два провода пары RS-485 и общий минус приборов</td></tr>
            <tr><td><b>Разбитая пара</b></td><td>A взяли из одной пары, B — из другой: скрутки между ними нет</td></tr>
            <tr><td><b>Дренажная жила</b></td><td>голая медь вдоль фольги экрана — за неё подключают (Т1.6)</td></tr>
            <tr><td><b>F/UTP</b></td><td>витая пара с общим экраном из фольги (Т2.2)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: пара и экран</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Сверху: хорошо — туда и обратно в одной паре, петля в миллиметры. Плохо — плюс и минус разными стенами, петля большая. Снизу: экран заземлён у прибора в одной точке, в коробке соединён, у дальнего конца изолирован.">
              <text class="t b" x="10" y="24">ХОРОШО: одна пара</text>
              <path d="M20 50 q15 -12 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="var(--plus)" stroke-width="3"/>
              <path d="M20 50 q15 12 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="var(--minus)" stroke-width="3"/>
              <text class="t" x="20" y="84">петля в миллиметры — поля мало</text>
              <text class="t b" x="450" y="24">ПЛОХО: разными стенами</text>
              <line x1="450" y1="44" x2="800" y2="44" stroke="var(--plus)" stroke-width="3"/><line x1="450" y1="88" x2="800" y2="88" stroke="var(--minus)" stroke-width="3"/>
              <text class="t" x="560" y="72">петля большая — наводка</text>
              <rect class="box" x="10" y="128" width="90" height="40" rx="4"/><text class="t b" x="55" y="154" text-anchor="middle">ППК</text>
              <line x1="100" y1="148" x2="740" y2="148" stroke="var(--line)" stroke-width="10" opacity=".5"/>
              <line x1="55" y1="168" x2="55" y2="190" stroke="currentColor"/><text class="t b" x="55" y="210" text-anchor="middle">⏚ одна точка</text>
              <rect class="box" x="400" y="130" width="70" height="36" rx="4"/><text class="t" x="435" y="200" text-anchor="middle">в коробке — соединить</text>
              <circle cx="750" cy="148" r="8" fill="none" stroke="currentColor"/><text class="t" x="790" y="200" text-anchor="end">у конца — изолировать</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Витая пара: три правила</h4></summary>
            <ul class="mistakes" aria-label="Витая пара">
              <li><span class="n yes" aria-hidden="true">1</span><div><b>A и B — одна пара</b><span>«Болид»: кабель парной скрутки, от 100 м — обязательно (РЭ «С2000М», п. 2.2.4.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">2</span><div><b>Пары не разбивать</b><span>из разных пар помеха не вычитается (Т3.3)</span></div></li>
              <li><span class="n yes" aria-hidden="true">3</span><div><b>Раскрутка — минимум</b><span>у клемм и разъёмов; у СКС — не больше 13 мм (Т3.3)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Экран: когда и как</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Когда</b></td><td>«тяжёлая электромагнитная обстановка» («С2000М»): производство, насосные, частотники, сварка. Линия с экраном бывает короче — больше ёмкость</td></tr>
              <tr><td><b>Одна точка</b></td><td>обычно у прибора; или куски, изолированные друг от друга, у каждого своя точка («С2000М», рис. 8)</td></tr>
              <tr><td><b>Непрерывно</b></td><td>в коробках экраны соединить; у дальнего конца — обрезать и закрыть термоусадкой (Т1.6)</td></tr>
              <tr><td><b>Пожарная линия</b></td><td>СП 6.13130.2025, п. 6.4: экран витой пары для цифровых систем (ГОСТ Р 54429) — по ГОСТ Р 70303, если документация изготовителя не говорит иное; другие экраны (КПСЭ), короба, трубы — по ГОСТ Р 50571.5.54</td></tr>
              <tr><td><b>СКС, F/UTP</b></td><td>через разъёмы и шкаф по ГОСТ Р 70303-2022: горизонталь — в этажном шкафу (п. 9.3), магистраль — с обоих концов (п. 9.4) — не путать со шлейфом</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Общий «0 В»</h4></summary>
            <p class="note" style="margin:0">Приборы RS-485 от <b>разных</b> блоков питания: «0 В» всех объединяют — свободной парой или незаземлённым экраном. «0 В» не заземляют,
              в крайнем случае — в одной точке; иначе разность бывает до десятков вольт («С2000М», п. 2.2.4.1). Тот же контур, что в Т1.7, только на «0 В».</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Экран не подключили</b><span>просто фольга (Т2.2).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Экран с двух сторон</b><span>контур, ток по экрану (Т1.6).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Только A и B</b><span>без общего «0 В» у приборов на разных блоках.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="polosy">
        <details class="acc" data-acc="polosy">
          <summary><span class="acc-t"><span class="eyebrow">Т2.4 · раздел 4 из 5 · контур, наводка или лампы</span>
          <h2>Полосы на видео</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Плывущие полосы на аналоговой камере — чаще всего контур заземления:</b> лечат изолятором у регистратора. Полосы, которые есть только
          при включённом свете, — не помеха, а мерцание. У IP-камеры полос 50 Гц нет: порт развязан (обычно трансформатором).</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>AHD, TVI, CVI</b></td><td>аналоговое HD-видео по коаксиалу — три похожих стандарта</td></tr>
            <tr><td><b>Изолятор</b></td><td>коробочка на коаксиал: вход и выход не соединены металлом — круг контура разорван (Т1.7)</td></tr>
            <tr><td><b>Приёмопередатчик (балун)</b></td><td>переходник «коаксиал — витая пара»: видео идёт разницей по паре</td></tr>
            <tr><td><b>PE</b></td><td>защитный провод в вилке и розетке — его не отключают (Т1.6)</td></tr>
            <tr><td><b>IP-камера, CCA</b></td><td>камера, которая передаёт видео по сети; алюминиевая жила, покрытая медью (Т2.2)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: контур на коаксиале</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 210" role="img" aria-label="Камера заземлена через кронштейн, регистратор — через вилку с защитным проводом. Оплётка коаксиала замыкает круг, по ней течёт ток, на видео полосы. Изолятор у регистратора разрывает круг.">
              <rect class="box" x="10" y="40" width="120" height="44" rx="4"/><text class="t b" x="70" y="68" text-anchor="middle">камера</text>
              <rect class="box" x="560" y="40" width="150" height="44" rx="4"/><text class="t b" x="635" y="68" text-anchor="middle">регистратор</text>
              <rect x="440" y="48" width="90" height="28" rx="4" fill="var(--gold)" opacity=".8"/><text class="t b" x="485" y="67" text-anchor="middle">изолятор</text>
              <line x1="130" y1="62" x2="440" y2="62" stroke="var(--plus)" stroke-width="3"/><line x1="530" y1="62" x2="560" y2="62" stroke="var(--plus)" stroke-width="3"/>
              <text class="t" x="285" y="52" text-anchor="middle">коаксиал: оплётка = «ноль»</text>
              <line x1="70" y1="84" x2="70" y2="130" stroke="currentColor"/><text class="t" x="70" y="150" text-anchor="middle">кронштейн → земля №1</text>
              <line x1="635" y1="84" x2="635" y2="130" stroke="currentColor"/><text class="t" x="635" y="150" text-anchor="middle">вилка с PE → земля №2</text>
              <text class="t m" x="10" y="194">Без изолятора: круг замкнут → ток 50 Гц по оплётке → полосы. С изолятором — круга нет</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что видно → что это</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Плывущие полосы</b></td><td>контур заземления → изолятор у регистратора на время: пропали? Лечение — изолятор. Камеру изолировать от кронштейна — плановой работой: только с питанием 12/24 В, на высоте — с допуском (Т2.7)</td></tr>
              <tr><td><b>Полосы, «снег» при работе насоса, лифта</b></td><td>наводка от силового → перекладка своей линии (силовой двигает только электрик), витая пара с приёмопередатчиками</td></tr>
              <tr><td><b>Только при включённом свете</b></td><td>не помеха: мерцание (Т1.7) → выключи свет или выдержка 1/100 — ушли? Настройки камеры, 50 Гц</td></tr>
              <tr><td><b>IP: замирания, квадраты, обрывы</b></td><td>чаще кабель: обжим, раскрутка, CCA, &gt; 100 м (Т3.3, Т3.4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Изолятор и IP</h4></summary>
            <p class="note" style="margin:0">Изолятор HD-видео (например, OSNOVO I-HC) ставят у регистратора — против «паразитных „земляных“ токов» (руководство).
              Нужен, когда кабель идёт между точками с разными «нулями», — по одному в каждый кабель. У IP-камеры порт Ethernet развязан
              (обычно трансформатором): изоляция испытывается 1500 В~ 60 с (IEEE 802.3, прил. J) — контура по сигналу нет.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Отключают PE регистратора</b><span>полосы уйдут, а корпус при пробое — под 230 В.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Мерцание лечат изолятором</b><span>контуру всё равно, горит ли свет (Т1.7).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>У IP ищут наводку</b><span>а виноват обжим или CCA.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="poisk">
        <details class="acc" data-acc="poisk">
          <summary><span class="acc-t"><span class="eyebrow">Т2.4 · раздел 5 из 5 · когда → где → замер → опыт</span>
          <h2>Поиск помехи на объекте</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сначала «когда» и «где», потом лечение.</b> Помеха совпадает по времени с работой источника. Замер V~ на клеммах 12/24 В и
          опыт с временным кабелем или изолятором показывают путь.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Журнал ППК</b></td><td>список событий прибора со временем — по нему видно, когда тревоги</td></tr>
            <tr><td><b>V~ на шлейфе</b></td><td>переменное напряжение поверх постоянного: в норме почти 0 (Т1.7)</td></tr>
            <tr><td><b>Опыт</b></td><td>временно убрать путь (кабель поверху, изолятор) и посмотреть, пропало ли</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: откуда помеха</h4></summary>
          <p class="note" style="margin:0 0 12px">Симптом с объекта — выбери причину. Объясню, почему так и как проверить.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Ситуация</span><div class="seg" id="pmS"></div></div>
              <div><button type="button" class="preset" id="pmRnd">🎲 Случайная ситуация</button></div>
              <div class="readout">
                <div><b id="pmScore"></b><span>верно сразу</span></div>
              </div>
            </div>
            <div>
              <p class="note" id="pmTxt" style="margin:0 0 10px" aria-live="polite"></p>
              <div class="ug-opts" id="pmO"></div>
              <div class="mm-msg" id="pmMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: пять шагов</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 120" role="img" aria-label="Пять шагов поиска помехи: когда, где, замер V~, экран, опыт.">
              <rect class="box" x="10" y="30" width="140" height="52" rx="4"/><text class="t b" x="80" y="52" text-anchor="middle">1. Когда?</text><text class="t" x="80" y="72" text-anchor="middle">журнал, архив</text>
              <rect class="box" x="175" y="30" width="140" height="52" rx="4"/><text class="t b" x="245" y="52" text-anchor="middle">2. Где?</text><text class="t" x="245" y="72" text-anchor="middle">одна линия, все</text>
              <rect class="box" x="340" y="30" width="140" height="52" rx="4"/><text class="t b" x="410" y="52" text-anchor="middle">3. Замер V~</text><text class="t" x="410" y="72" text-anchor="middle">на клеммах 12 В</text>
              <rect class="box" x="505" y="30" width="140" height="52" rx="4"/><text class="t b" x="575" y="52" text-anchor="middle">4. Экран</text><text class="t" x="575" y="72" text-anchor="middle">прозвонка (Т1.6)</text>
              <rect class="box" x="670" y="30" width="150" height="52" rx="4"/><text class="t b" x="745" y="52" text-anchor="middle">5. Опыт</text><text class="t" x="745" y="72" text-anchor="middle">пропало → путь</text>
              <text class="t m" x="10" y="110">Совпало по времени с насосом или сваркой — источник почти найден</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Ложная тревога — не всегда помеха</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>В одно время с оборудованием</b></td><td>наводка — этот урок</td></tr>
              <tr><td><b>При вибрации, винт ослаб</b></td><td>плохой контакт (Т2.6)</td></tr>
              <tr><td><b>Один извещатель, пыль</b></td><td>грязный извещатель — техобслуживание</td></tr>
              <tr><td><b>Все линии вместе с пропажей сети</b></td><td>питание, РИП (Т2.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасно</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Мерить на клеммах 12/24 В</b><span>в силовой щит и к сетевому вводу 230 В в корпусе ППК или РИП не лезть (Т1.5)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Перекладываем свою линию</b><span>силовой кабель двигает только электрик со снятым напряжением</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Шлейф отключить — по согласованию</b><span>пульт предупредить (Т2.1, раздел 3д)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Насос или станок выключает хозяин</b><span>не ты (общая практика)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меняют прибор</b><span>не посмотрев журнал по времени.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Экран там, где контакт</b><span>помеха — по времени, контакт — по вибрации.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Пугаются «призрака»</b><span>V~ на отключённом проводе — наводка через ёмкость (Т1.7).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="chemvesti">
        <details class="acc" data-acc="chemvesti">
          <summary><span class="acc-t"><span class="eyebrow">Т2.5 · раздел 1 из 5 · короб, лоток, гофра, труба</span>
          <h2>Чем вести кабель</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Короб защищает, лоток — нет</b> (ПУЭ, пп. 2.1.10, 2.1.11). Где бьют — металлический короб или труба; пожарную линию там
          защищают <b>до 1,5 м от пола</b> (СП 6.13130.2025, п. 6.12). Пластик — с сертификатом по ГОСТ 35043; ниже −15 °C проводку не прокладывают.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Кабель-канал (короб)</b></td><td>жёлоб с крышкой. По ПУЭ защищает от механических повреждений</td></tr>
            <tr><td><b>Лоток</b></td><td>открытый жёлоб или сетка на много кабелей. От ударов не защищает</td></tr>
            <tr><td><b>Гофра, металлорукав</b></td><td>гибкая рифлёная труба — пластиковая или металлическая</td></tr>
            <tr><td><b>Горючее основание</b></td><td>стена или потолок, которые горят: дерево, ДСП</td></tr>
            <tr><td><b>УФ</b></td><td>ультрафиолет: солнце разрушает обычный пластик</td></tr>
            <tr><td><b>ПВХ, ПП, ПЭ</b></td><td>поливинилхлорид, полипропилен, полиэтилен — пластики труб; по-разному боятся мороза</td></tr>
            <tr><td><b>СП 76</b></td><td>СП 76.13330.2016 «Электротехнические устройства» — как монтировать</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: чем вести и чем крепить</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта — выбери, как проложить. Объясню, почему и какой пункт.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Ситуация</span><div class="seg" id="cvS"></div></div>
              <div><button type="button" class="preset" id="cvRnd">🎲 Случайная ситуация</button></div>
              <div class="readout">
                <div><b id="cvScore"></b><span>верно сразу</span></div>
              </div>
            </div>
            <div>
              <p class="note" id="cvTxt" style="margin:0 0 10px" aria-live="polite"></p>
              <div class="ug-opts" id="cvO"></div>
              <div class="mm-msg" id="cvMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: где чем вести</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 240" role="img" aria-label="Разрез помещения. Под потолком — лоток с кабелями. По стене офиса — кабель-канал с крышкой. На складе внизу до 1,5 метра — металлический короб. Снаружи по фасаду — гофра для улицы.">
              <line x1="10" y1="20" x2="600" y2="20" stroke="currentColor" stroke-width="3"/><text class="t mu" x="14" y="14">перекрытие</text>
              <line x1="10" y1="60" x2="600" y2="60" stroke="currentColor" stroke-dasharray="6 4"/><text class="t mu" x="14" y="76">подвесной потолок</text>
              <rect class="box" x="200" y="32" width="200" height="14" rx="2"/><text class="t" x="410" y="44">лоток: много кабелей, доступ</text>
              <line x1="10" y1="220" x2="600" y2="220" stroke="currentColor" stroke-width="3"/><text class="t mu" x="14" y="236">пол</text>
              <rect class="box" x="60" y="110" width="160" height="16" rx="2"/><text class="t" x="60" y="100">офис: короб с крышкой</text>
              <rect x="320" y="146" width="230" height="16" rx="2" fill="var(--line)" stroke="currentColor" stroke-width="2"/><text class="t" x="320" y="138">склад: металлический короб, труба</text>
              <line x1="575" y1="220" x2="575" y2="150" stroke="var(--bad)" stroke-dasharray="4 3"/><text class="t b" x="580" y="190">1,5 м</text>
              <line x1="640" y1="10" x2="640" y2="230" stroke="currentColor" stroke-width="4"/><text class="t mu" x="650" y="24">фасад</text>
              <path d="M660 60 q6 -6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="currentColor" stroke-width="3"/>
              <text class="t" x="650" y="90">улица: гофра или</text><text class="t" x="650" y="110">труба для улицы (УФ)</text>
              <text class="t m" x="650" y="150">ПВХ ≥ −15 °C</text><text class="t m" x="650" y="170">ПЭ ≥ −30 °C</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что выбрать</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Офис, коридор</b></td><td>кабель-канал с крышкой: аккуратно, защищает, легко добавить кабель</td></tr>
              <tr><td><b>За подвесным потолком</b></td><td>лоток или гофра на клипсах; на плиты потолка кабель не бросают (общая практика)</td></tr>
              <tr><td><b>В стене под штукатурку</b></td><td>гофра — кабель можно заменить (общая практика)</td></tr>
              <tr><td><b>Склад, цех, низко</b></td><td>металлический короб или труба; пожарная линия — защита до 1,5 м (п. 6.12)</td></tr>
              <tr><td><b>Улица</b></td><td>гофра или труба, которую производитель разрешает на улице (общая практика, паспорт)</td></tr>
              <tr><td><b>Пожарная линия с FR</b></td><td>только то, что в сертификате ОКЛ (раздел 4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Материал и пожар</h4></summary>
            <ul class="mistakes" aria-label="Материал">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Пластик — по ГОСТ 35043-2023</b><span>не распространяет горение, выдерживает пламя (СП 6.13130.2025, п. 7.3)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Лотки — по ГОСТ Р 52868</b><span>СП 6.13130.2025, п. 7.4</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>По дереву</b><span>в металлической трубе или в коробе, трубе по ГОСТ 35043; кабели «нг(...)» (СП 6.13130.2025, п. 7.3)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мороз</b><span>ниже −15 °C проводку не прокладывают (СП 76, п. 6.3.5.1); трубы: ПВХ — до −15 °C, полипропилен — −5 °C, полиэтилен — −30 °C (п. 6.3.7.1)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Тонкий пластик на складе</b><span>первая тележка сломает: металлический короб или труба.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Гофра «подешевле»</b><span>без сертификата: может гореть и нести огонь по трассе.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Лоток там, где бьют</b><span>лоток не защищает от ударов (ПУЭ, п. 2.1.11).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="krepezh">
        <details class="acc" data-acc="krepezh">
          <summary><span class="acc-t"><span class="eyebrow">Т2.5 · раздел 2 из 5 · 40 %, шаг, радиус, мороз</span>
          <h2>Заполнение и крепёж</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Короб — не больше 40 % (с крышкой) или 35 % (глухой)</b>, считая по наружным диаметрам кабелей (ПУЭ, п. 2.1.61). Крепёж — 50–100 мм
          от коробки, 10–15 мм от изгиба. Радиус изгиба и силу протяжки — из паспорта кабеля.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Сечение в свету</b></td><td>внутренняя площадь короба: ширина × высота изнутри, по каталогу</td></tr>
            <tr><td><b>D</b></td><td>наружный диаметр кабеля: «радиус 10 D» — десять диаметров</td></tr>
            <tr><td><b>Подвижное крепление</b></td><td>клипса держит трубу, но даёт ей удлиняться от тепла</td></tr>
            <tr><td><b>Протяжная коробка</b></td><td>коробка на трассе трубы: через неё тянут кабель дальше</td></tr>
            <tr><td><b>Н (ньютон)</b></td><td>сила: 110 Н — примерно как поднять 11 кг</td></tr>
            <tr><td><b>КСПВ, КПСнг, RG-6</b></td><td>марки кабелей: охранный, пожарный, коаксиальный для видео (Т2.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: влезет ли в короб</h4></summary>
          <p class="note" style="margin:0 0 12px">Задай короб изнутри, кабель и сколько штук. Скажу процент заполнения и сколько можно по ПУЭ.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Короб</span><div class="seg" id="kfC">
                <button type="button" data-v="0" aria-pressed="true">С крышкой — 40 %</button><button type="button" data-v="1" aria-pressed="false">Глухой — 35 %</button></div></div>
              <div><span class="lbl">Ширина изнутри: <b id="kfWv">40 мм</b></span>
                <input id="kfW" type="range" min="10" max="100" step="1" value="40"></div>
              <div><span class="lbl">Высота изнутри: <b id="kfHv">25 мм</b></span>
                <input id="kfH" type="range" min="10" max="60" step="1" value="25"></div>
              <div><span class="lbl">Кабель</span><div class="seg" id="kfK">
                <button type="button" data-v="0" aria-pressed="false">КСПВ 2×0,5 — ≈ Ø 3,5</button><button type="button" data-v="1" aria-pressed="true">КПСнг 1×2×0,75 — ≈ Ø 6</button><button type="button" data-v="2" aria-pressed="false">Витая пара — ≈ Ø 5</button><button type="button" data-v="3" aria-pressed="false">Коаксиал RG-6 — ≈ Ø 7</button></div></div>
              <div><span class="lbl">Сколько кабелей: <b id="kfNv">10</b></span>
                <input id="kfN" type="range" min="1" max="60" step="1" value="10"></div>
              <div class="readout">
                <div><b id="kfP"></b><span>заполнено</span></div>
                <div><b id="kfMax"></b><span>можно по ПУЭ</span></div>
              </div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 170" role="img" aria-label="Разрез короба и кабели в нём."><g id="kfG"></g></svg>
              <div class="mm-msg" id="kfMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: заполнение и крепёж</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 220" role="img" aria-label="Слева разрез короба 40 на 25 миллиметров с четырнадцатью кабелями диаметром 6 — сорок процентов. Справа трасса: крепёж в 50–100 миллиметрах от коробки и в 10–15 от изгиба, радиус изгиба не меньше 10 диаметров.">
              <rect class="box" x="20" y="40" width="240" height="150" rx="4"/>
              <g fill="none" stroke="var(--minus)" stroke-width="2">
                <circle cx="44" cy="166" r="18"/><circle cx="82" cy="166" r="18"/><circle cx="120" cy="166" r="18"/><circle cx="158" cy="166" r="18"/><circle cx="196" cy="166" r="18"/><circle cx="234" cy="166" r="18"/>
                <circle cx="44" cy="128" r="18"/><circle cx="82" cy="128" r="18"/><circle cx="120" cy="128" r="18"/><circle cx="158" cy="128" r="18"/><circle cx="196" cy="128" r="18"/><circle cx="234" cy="128" r="18"/>
                <circle cx="44" cy="90" r="18"/><circle cx="82" cy="90" r="18"/>
              </g>
              <text class="t b" x="20" y="30">короб 40 × 25 = 1000 мм²</text>
              <text class="t" x="120" y="96">14 × Ø 6 ≈ 396 мм²</text><text class="t b" x="120" y="74">≈ 40 % — предел</text>
              <rect class="box" x="330" y="70" width="40" height="40" rx="3"/><text class="t" x="320" y="130">коробка</text>
              <line x1="370" y1="90" x2="650" y2="90" stroke="var(--minus)" stroke-width="4"/>
              <path d="M650 90 q60 0 60 60 l0 50" fill="none" stroke="var(--minus)" stroke-width="4"/>
              <g stroke="currentColor" stroke-width="3"><line x1="400" y1="80" x2="400" y2="100"/><line x1="500" y1="80" x2="500" y2="100"/><line x1="600" y1="80" x2="600" y2="100"/><line x1="636" y1="80" x2="636" y2="100"/><line x1="700" y1="172" x2="720" y2="172"/></g>
              <text class="t" x="372" y="64">50–100 мм</text><text class="t" x="590" y="64">10–15 мм от изгиба</text>
              <text class="t" x="560" y="130">радиус R ≥ 10 D</text><text class="t mu" x="560" y="148">(КПСнг(А)-FRLS)</text>
              <text class="t m" x="330" y="200">дальше шаг — по проекту и каталогу крепежа</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Шаг крепления</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>У коробки и изгиба</b></td><td>50–100 мм от коробки, 10–15 мм от начала изгиба (СП 76, п. 6.3.1.16)</td></tr>
              <tr><td><b>Кабель открыто</b></td><td>в п. 6.3.1.16 «0,5 м по горизонтали, 1 м по вертикали» с «не менее» — похоже на опечатку; шаг — по проекту и каталогу. Пожарная сигнализация — не реже 0,5 м по горизонтали и 1,0 м по вертикали (ГОСТ Р 59638, п. 5.4.8; Т4.4)</td></tr>
              <tr><td><b>Кабели в коробе</b></td><td>крышка сверху — без крепления; сбоку — через 3 м; снизу — 1,5 м; вертикально — 1 м (п. 6.3.2.7)</td></tr>
              <tr><td><b>Гофра открыто</b></td><td>Ø 20 — 0,5 м, Ø 25 — 0,55 м, Ø 32 — 0,7 м (табл. 3); крепление подвижное, жёсткое — у коробок, в проходах, на вертикалях (п. 6.3.7.2)</td></tr>
              <tr><td><b>Огнестойкая линия</b></td><td>шаг и крепёж — только из инструкции ОКЛ (раздел 4)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Изгиб, протяжка, мороз</h4></summary>
            <ul class="mistakes" aria-label="Изгиб и протяжка">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Радиус — из паспорта</b><span>КПСнг(А)-FRLS ≥ 10 D, витая пара при монтаже ≥ 8 D (СП 76, п. 6.3.1.11; паспорт)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Тянуть — не сильнее паспорта</b><span>витая пара ≤ 110 Н; в трубе кабель лежит свободно</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Протяжные коробки</b><span>прямо ≤ 75 м, 1 изгиб ≤ 50 м, 2 — 40 м, 3 — 20 м (СП 76, п. 6.3.6.10)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Мороз</b><span>ниже −15 °C проводку не прокладывают (СП 76, п. 6.3.5.1); паспорт бывает строже — витая пара от 0 °C</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Короб «пока лезет»</b><span>греются, не добавить, рвут соседей при протяжке.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Гофра скобой намертво</b><span>от тепла её выгнет — на прямых участках клипсы.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Изгиб «по углу стены»</b><span>жилы ломаются внутри — без радиуса нельзя.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="prohody">
        <details class="acc" data-acc="prohody">
          <summary><span class="acc-t"><span class="eyebrow">Т2.5 · раздел 3 из 5 · гильза, заделка, проходка</span>
          <h2>Проходы через стены</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Проход кабеля держит огонь не хуже стены:</b> EI 45 → проходка не меньше 45 минут (123-ФЗ, ст. 137, ч. 4; ст. 82, ч. 7).
          Зазоры — несгораемой массой, которую можно убрать (ПУЭ, п. 2.1.58). Проходку берут сертифицированную по ГОСТ Р 53310.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Гильза</b></td><td>отрезок трубы в стене: через него идёт кабель</td></tr>
            <tr><td><b>Проходка</b></td><td>заделанный проход: пена, герметик, подушки, муфта — испытанные на огонь</td></tr>
            <tr><td><b>EI 45</b></td><td>предел огнестойкости 45 минут: E — не трескается насквозь (целостность), I — не прогревается с другой стороны (теплоизоляция)</td></tr>
            <tr><td><b>Деформационный шов</b></td><td>разрез в здании, где его части двигаются друг относительно друга</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: проход через стену</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Стена EI 45 в разрезе. Через неё кабель в гильзе, зазоры заделаны несгораемой массой. Подпись: проходка не меньше 45 минут. Рядом: незаделанная дыра — огонь и дым идут в соседнее помещение.">
              <rect x="180" y="20" width="70" height="160" fill="var(--line)" stroke="currentColor"/><text class="t b" x="180" y="194">стена EI 45</text>
              <rect x="170" y="84" width="90" height="32" fill="none" stroke="currentColor" stroke-width="2"/>
              <rect x="180" y="86" width="70" height="8" fill="var(--gold)"/><rect x="180" y="106" width="70" height="8" fill="var(--gold)"/>
              <line x1="20" y1="100" x2="410" y2="100" stroke="var(--minus)" stroke-width="5"/>
              <text class="t" x="270" y="70">гильза, зазор — несгораемая</text><text class="t" x="270" y="88">масса, её можно убрать</text>
              <text class="t m" x="270" y="140">проходка ≥ 45 мин (ГОСТ Р 53310)</text>
              <rect x="560" y="20" width="70" height="160" fill="var(--line)" stroke="currentColor"/>
              <rect x="560" y="84" width="70" height="32" fill="var(--bg)" stroke="var(--bad)" stroke-dasharray="4 3"/>
              <line x1="450" y1="100" x2="790" y2="100" stroke="var(--minus)" stroke-width="5"/>
              <text class="t" x="640" y="60">дыра не заделана —</text><text class="t" x="640" y="78">огонь и дым пройдут</text>
              <text class="t b" x="440" y="40" style="fill:var(--bad)">✗</text><text class="t b" x="10" y="40" style="fill:var(--ok)">✓</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что требуют нормы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Как проходить</b></td><td>в трубе, коробе или проёме; зазор — легко удаляемой несгораемой массой; огнестойкость не ниже стены (ПУЭ, п. 2.1.58)</td></tr>
              <tr><td><b>Закон</b></td><td>узлы пересечения кабелями — предел не ниже конструкции (123-ФЗ, ст. 137, ч. 4; ст. 82, ч. 7; СП 2.13130.2020, п. 5.2.4)</td></tr>
              <tr><td><b>Чем подтверждают</b></td><td>испытание по ГОСТ Р 53310 (СП 76, п. 6.3.1.13; СП 6.13130.2025, п. 7.8): готовая проходка, по её инструкции</td></tr>
              <tr><td><b>Пожарные линии вверх</b></td><td>шахта, замкнутый канал, огнестойкий короб, сплошной металлический короб или лоток, стальная труба с заделкой торцов (СП 6.13130.2025, п. 6.13)</td></tr>
              <tr><td><b>Деформационный шов</b></td><td>без жёсткой связи сторон, с запасом длины кабеля (п. 7.22)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Трубопроводы рядом</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Пересечение</b></td><td><b>Параллельно</b></td></tr>
              <tr><td><b>Трубопровод</b></td><td>≥ 50 мм</td><td>≥ 100 мм</td></tr>
              <tr><td><b>С горючими жидкостями и газами</b></td><td>≥ 100 мм</td><td>≥ 400 мм</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">ПУЭ, пп. 2.1.56–2.1.57. Ближе 250 мм — кабель дополнительно защищают от повреждений на 250 мм в каждую сторону; вдоль горячей трубы — защита от тепла: она сушит и греет изоляцию.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасно</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>До сверления — детектор</b><span>скрытая проводка и трубы (Т2.7)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Несущая стена, перекрытие</b><span>только по проекту и с разрешения владельца (общая практика)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Проход оставили открытым</b><span>противопожарная стена больше не держит огонь.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Монтажная пена «из магазина»</b><span>обычная пена горит — нужна сертифицированная проходка.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Цементом наглухо</b><span>следующий кабель не протянуть, проходку ломают.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="okl">
        <details class="acc" data-acc="okl">
          <summary><span class="acc-t"><span class="eyebrow">Т2.5 · раздел 4 из 5 · ГОСТ Р 53316, кабель + крепёж</span>
          <h2>Огнестойкая кабельная линия</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Огнестойкой бывает только вся линия:</b> FR-кабель вместе с крепежом, коробом и коробками, испытанные по ГОСТ Р 53316
          (СП 6.13130.2025, п. 6.2). FR-кабель на пластиковых клипсах в огне упадёт. Монтируют строго по инструкции своего сертифицированного решения.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>ОКЛ</b></td><td>огнестойкая кабельная линия: кабель FR + крепёж + короб или труба, испытанные вместе</td></tr>
            <tr><td><b>ПО1</b></td><td>класс самого кабеля: ≥ 180 минут в пламени (ГОСТ 31565, Т2.2)</td></tr>
            <tr><td><b>Время работы линии</b></td><td>сколько минут работает весь комплект — по сертификату ОКЛ</td></tr>
            <tr><td><b>СОУЭ</b></td><td>оповещение и управление эвакуацией (Т2.2)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: кабель и крепёж в огне</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 210" role="img" aria-label="Сверху: FR-кабель на пластиковых клипсах — в огне клипсы плавятся, кабель провисает и рвётся. Снизу: FR-кабель на металлическом крепеже по сертификату ОКЛ — линия работает заданное время.">
              <line x1="10" y1="20" x2="560" y2="20" stroke="currentColor" stroke-width="3"/>
              <path d="M20 40 L180 40 Q280 110 380 40 L540 40" fill="none" stroke="var(--minus)" stroke-width="4"/>
              <g fill="var(--bad)"><rect x="60" y="24" width="10" height="20"/><rect x="460" y="24" width="10" height="20"/></g>
              <text class="t" x="232" y="118" style="fill:var(--bad)">клипсы расплавились</text>
              <text class="t b" x="580" y="40">FR + пластиковый крепёж</text><text class="t" x="580" y="60" style="fill:var(--bad)">✗ линия упадёт и порвётся</text>
              <line x1="10" y1="140" x2="560" y2="140" stroke="currentColor" stroke-width="3"/>
              <line x1="20" y1="160" x2="540" y2="160" stroke="var(--minus)" stroke-width="4"/>
              <g fill="currentColor"><rect x="60" y="144" width="8" height="22"/><rect x="160" y="144" width="8" height="22"/><rect x="260" y="144" width="8" height="22"/><rect x="360" y="144" width="8" height="22"/><rect x="460" y="144" width="8" height="22"/></g>
              <text class="t m" x="140" y="196">металлический крепёж, шаг — по инструкции ОКЛ</text>
              <text class="t b" x="580" y="160">FR + крепёж из сертификата</text><text class="t" x="580" y="180" style="fill:var(--ok)">✓ работает заданное время</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>ПО кабеля и время линии</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Что испытывают</b></td><td><b>Пример</b></td></tr>
              <tr><td><b>ГОСТ 31565</b></td><td>один кабель в пламени — класс ПО</td><td>ПО1 — ≥ 180 мин</td></tr>
              <tr><td><b>ГОСТ Р 53316-2021</b></td><td>вся электропроводка: кабель, крепёж, короба, коробки (пп. 3.1, 5.2.1)</td><td>62–98 мин у одной системы — по исполнению и марке кабеля</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">В проекте и акте пишут время линии. Сколько нужно — СП 6.13130.2025, табл. 6.2: СОУЭ — 1,0 ч (можно меньше, но не меньше эвакуации),
              клапаны и дымовые люки — 0,25 ч; безадресная пожарная сигнализация — не нормируется (Т2.2). ГОСТ Р 53316-2009 отменён с 01.01.2022.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как монтируют: пример инструкции</h4></summary>
            <ul class="mistakes" aria-label="Монтаж ОКЛ">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Металлорукав</b><span>металлический дюбель-хомут, шаг ≤ 350 мм, ≤ 50 мм от коробки, стыка, поворота («Спецкаблайн-Гефест»)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Стальная труба</b><span>стальные хомуты или скобы, шаг ≤ 1200 мм</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Основание</b><span>не слабее по огню, чем время линии (п. 4.2 руководства)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Вешать на ОКЛ чужое</b><span>крепёж испытан с весом только этой линии, в огне сталь слабеет; ведут выше менее огнестойких коммуникаций</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Менять элемент</b><span>свой дюбель, чужая гофра, другой шаг — уже не то, что испытывали</span></div></li>
            </ul>
            <p class="note" style="margin:8px 0 0">У других производителей свои решения, бывают и с ПВХ-коробом или гофрой («Промрукав»). Правило одно — инструкция своего сертификата.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Где без ОКЛ</h4></summary>
            <p class="note" style="margin:0">Линии, которым FR не нужен (СП 6.13130.2025, п. 6.3: например, безадресный шлейф с безадресными извещателями, Т2.2), ведут обычным
              способом — раздел 2. Но тип оболочки по зданию (нг(А)-LS — мало дыма, HF — без галогенов) остаётся. Решает проект.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>FR на пластиковых клипсах</b><span>в огне клипсы плавятся — кабель падает.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>ОКЛ под воздуховодом</b><span>в огне он упадёт на линию — вести выше.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«ПО1, 180 минут» в акте</b><span>а линия испытана на 60: пишут время линии.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="instrument">
        <details class="acc" data-acc="instrument">
          <summary><span class="acc-t"><span class="eyebrow">Т2.5 · раздел 5 из 5 · проект → проверка</span>
          <h2>Инструмент и порядок работ</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сначала проект, крепёж и проходы — потом кабель; прозвонка — до отделки.</b> Запас на концах, чтобы переоконцевать. Инструмент
          для 230 В — для электрика с допуском, не повод лезть в щит (ПОТЭЭ, п. 4.5).</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Протяжка (УЗК)</b></td><td>устройство закладки кабеля — стеклопруток: заталкивают в трубу, цепляют кабель, тянут обратно</td></tr>
            <tr><td><b>Детектор скрытой проводки</b></td><td>прибор: показывает провода и металл в стене до сверления</td></tr>
            <tr><td><b>ПОТЭЭ</b></td><td>Правила по охране труда при эксплуатации электроустановок (приказ Минтруда № 903н)</td></tr>
            <tr><td><b>Исполнительная документация</b></td><td>как сделано на самом деле: схемы, акты (Т6.1)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: порядок работ</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 130" role="img" aria-label="Семь шагов: проект, разметка, крепёж, протяжка, проходы, маркировка, проверка.">
              <rect class="box" x="10" y="30" width="105" height="52" rx="4"/><text class="t b" x="62" y="52" text-anchor="middle">1. Проект</text><text class="t" x="62" y="72" text-anchor="middle">трасса, ОКЛ</text>
              <rect class="box" x="127" y="30" width="105" height="52" rx="4"/><text class="t b" x="179" y="52" text-anchor="middle">2. Разметка</text><text class="t" x="179" y="72" text-anchor="middle">детектор</text>
              <rect class="box" x="244" y="30" width="105" height="52" rx="4"/><text class="t b" x="296" y="52" text-anchor="middle">3. Крепёж</text><text class="t" x="296" y="72" text-anchor="middle">короб, гофра</text>
              <rect class="box" x="361" y="30" width="105" height="52" rx="4"/><text class="t b" x="413" y="52" text-anchor="middle">4. Протяжка</text><text class="t" x="413" y="72" text-anchor="middle">без рывков</text>
              <rect class="box" x="478" y="30" width="105" height="52" rx="4"/><text class="t b" x="530" y="52" text-anchor="middle">5. Проходы</text><text class="t" x="530" y="72" text-anchor="middle">заделать</text>
              <rect class="box" x="595" y="30" width="105" height="52" rx="4"/><text class="t b" x="647" y="52" text-anchor="middle">6. Бирки</text><text class="t" x="647" y="72" text-anchor="middle">Т2.6</text>
              <rect class="box" x="712" y="30" width="108" height="52" rx="4"/><text class="t b" x="766" y="52" text-anchor="middle">7. Проверка</text><text class="t" x="766" y="72" text-anchor="middle">до отделки</text>
              <text class="t m" x="10" y="115">Закрыл короба и заштукатурил до прозвонки — обрыв потом ищут с перфоратором</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Инструмент монтажника</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Перфоратор, дрель</b></td><td>отверстия под дюбели и проходы — очки, наушники, перчатки (Т2.7)</td></tr>
              <tr><td><b>Детектор скрытой проводки</b></td><td>найти провода и трубы до сверления</td></tr>
              <tr><td><b>Уровень, шнур, рулетка</b></td><td>ровная трасса</td></tr>
              <tr><td><b>Резак для коробов, кусачки</b></td><td>резать по месту</td></tr>
              <tr><td><b>Протяжка (стеклопруток)</b></td><td>тянуть кабель в трубе и гофре</td></tr>
              <tr><td><b>Кабельный нож, стриппер</b></td><td>снять оболочку и изоляцию (Т2.6)</td></tr>
              <tr><td><b>Кримпер, тестер, мультиметр</b></td><td>обжать, проверить разъёмы, прозвонить (Т3.3, Т1.4)</td></tr>
              <tr><td><b>Стремянка</b></td><td>работа на высоте (риск падения с 1,8 м и более) — после обучения и с допуском (782н; Т2.7)</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Состав набора — общая практика.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасно</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Под напряжением до 1000 В</b><span>изолированный инструмент и диэлектрические перчатки (ПОТЭЭ, п. 4.5) — это работа электрика с допуском</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>«Перекинь провод в щите»</b><span>слаботочник в щит под напряжением не лезет (Т1.5)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Со стремянки</b><span>не работать перфоратором без страховки, не тянуть провода, не стоять на двух верхних ступеньках (782н, пп. 174, 175)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Мегаомметр</b><span>выдаёт сотни вольт — меряют обученные; приборы с линии снять, после замера снять заряд (общая практика)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«По месту» без проекта</b><span>пожарную линию потом не примут.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сверлят, не проверив стену</b><span>скрытая проводка — удар током (Т2.7).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Кабель «в размер»</b><span>запаса нет — не переоконцевать (0,3–0,5 м, общая практика).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="soedin">
        <details class="acc" data-acc="soedin">
          <summary><span class="acc-t"><span class="eyebrow">Т2.6 · раздел 1 из 5 · контакт, ПУЭ, винт и пружина</span>
          <h2>Контакт и способы соединения</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Сбои чаще всего — в контактах.</b> ПУЭ, п. 2.1.21: опрессовка, сварка, пайка или сжимы — скрутки в перечне нет. Соединять только
          в коробке или корпусе, доступно для осмотра, с запасом длины, без натяжения (пп. 2.1.22–2.1.26).</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Жила</b></td><td>металл провода: одна проволока (однопроволочная) или пучок тонких (многопроволочная)</td></tr>
            <tr><td><b>Оконцевание</b></td><td>как подготовлен конец жилы: голый, в гильзе, в наконечнике, облуженный</td></tr>
            <tr><td><b>Клемма, клеммник</b></td><td>зажим для жилы — винтовой или пружинный; ряд клемм на приборе или DIN-рейке (стандартная рейка в шкафу)</td></tr>
            <tr><td><b>НШВИ(2)</b></td><td>гильза на два провода одного сечения (раздел 2)</td></tr>
            <tr><td><b>Опрессовка</b></td><td>соединение сжатием гильзы кримпером</td></tr>
            <tr><td><b>ШС, ППК</b></td><td>шлейф сигнализации; прибор приёмно-контрольный (Т1.3)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: где теряется сигнал</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 210" role="img" aria-label="Жила, контакт, жила. Хороший контакт по сопротивлению как кусок жилы. Плохой — скрутка, ослабший винт, окисел — работает как лишний резистор, который меняется от вибрации.">
              <line x1="20" y1="60" x2="330" y2="60" stroke="var(--copper)" stroke-width="6"/><line x1="500" y1="60" x2="810" y2="60" stroke="var(--copper)" stroke-width="6"/>
              <rect class="box" x="330" y="34" width="170" height="52" rx="4"/><text class="t b" x="415" y="56" text-anchor="middle">контакт</text><text class="t" x="415" y="76" text-anchor="middle">здесь всё решается</text>
              <text class="t" x="20" y="40">жила: сопротивление мало и стабильно</text>
              <text class="t" x="20" y="118" style="fill:var(--ok)">✓ хорошо: винт затянут по паспорту, гильза, пружинная клемма — как кусок жилы (ГОСТ 10434)</text>
              <text class="t" x="20" y="146" style="fill:var(--bad)">✗ плохо: скрутка, ослабший винт, окисел, жила перерезана, олово под винтом</text>
              <text class="t m" x="20" y="182">лишний «резистор», который меняется от вибрации и тепла → ложные тревоги, теряются вольты (Т2.3)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что требует ПУЭ</h4></summary>
            <ul class="mistakes" aria-label="ПУЭ">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Способы</b><span>опрессовка, сварка, пайка, сжимы — винтовые, болтовые (п. 2.1.21). Скрутки нет</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Запас длины</b><span>чтобы соединить заново (п. 2.1.22)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Доступно</b><span>для осмотра и ремонта (п. 2.1.23); провода не натянуты (п. 2.1.24)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Изоляция</b><span>не хуже изоляции жил (п. 2.1.25)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Где</b><span>только в коробке, корпусе сжима или прибора, нише строительной конструкции (п. 2.1.26)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Винтовая и пружинная</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Винтовая</b></td><td><b>Пружинная (WAGO 221)</b></td></tr>
              <tr><td><b>Держит</b></td><td>винт прижимает жилу</td><td>пружина, сила задана заводом</td></tr>
              <tr><td><b>Важно</b></td><td>момент из паспорта, тарированной отвёрткой</td><td>зачистка ровно по паспорту (11 мм), до упора</td></tr>
              <tr><td><b>Жилы</b></td><td>однопроволочная — прямо, многопроволочная — в гильзе</td><td>0,2–4 мм², тонкопроволочные 0,14–4; только медь</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Под винтом</h4></summary>
            <ul class="mistakes" aria-label="Под винтом">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Рекомендуется не больше двух</b><span>ГОСТ 10434-82, п. 2.1.12 — если паспорт клеммы не говорит иное</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Два разных сечения</b><span>тонкий зажмётся слабо — НШВИ(2) одного сечения или клеммник (общая практика)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Сечение клемм прибора — из паспорта</b><span>клеммы RS-485 «С2000-КДЛ» — до 1,5 мм² (инструкция по монтажу, п. 4.1.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Момент — из паспорта</b><span>нет в паспорте — ГОСТ 10434-82, прил. 4: М3 (винт 3 мм) — 0,5 Н·м, М4 — 1,2 Н·м</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Скрутка под изолентой</b><span>«на время» остаётся навсегда и «плавает».</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Соединение посреди трассы</b><span>без коробки — нельзя (п. 2.1.26).</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Винт «от руки»</b><span>недотянул — греется, перетянул — перерезал жилу.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="gilza">
        <details class="acc" data-acc="gilza">
          <summary><span class="acc-t"><span class="eyebrow">Т2.6 · раздел 2 из 5 · НШВИ, кримпер</span>
          <h2>Гильзы НШВИ и обжимка</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Многопроволочная жила под винт — в гильзе</b>, однопроволочная — без. Гильзу берут по сечению, а не по цвету: цвета у стандартов
          и фирм разные. Обжимают кримпером, не пассатижами.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>НШВИ</b></td><td>наконечник штыревой втулочный изолированный: гильза с пластиковым воротником</td></tr>
            <tr><td><b>НШВИ(2)</b></td><td>гильза на два провода одного сечения в одну клемму</td></tr>
            <tr><td><b>Кримпер</b></td><td>клещи с матрицей: сжимают гильзу со всех сторон на заданную величину</td></tr>
            <tr><td><b>КСПВ, КПСнг</b></td><td>марки кабелей: охранный (жилы однопроволочные); пожарный — жилы бывают одно- и многопроволочные (Т2.2)</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: гильза под провод</h4></summary>
          <p class="note" style="margin:0 0 12px">Выбери жилу, сколько проводов и куда. Скажу, нужна ли гильза, какая и что проверить.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Жила</span><div class="seg" id="gzS">
                <button type="button" data-v="0" aria-pressed="false">КСПВ 0,5 мм (0,2 мм²)</button><button type="button" data-v="1" aria-pressed="false">0,5 мм²</button><button type="button" data-v="2" aria-pressed="true">0,75 мм²</button><button type="button" data-v="3" aria-pressed="false">1 мм²</button><button type="button" data-v="4" aria-pressed="false">1,5 мм²</button><button type="button" data-v="5" aria-pressed="false">2,5 мм²</button></div></div>
              <div><span class="lbl">Какая жила</span><div class="seg" id="gzT">
                <button type="button" data-v="0" aria-pressed="false">Однопроволочная</button><button type="button" data-v="1" aria-pressed="true">Многопроволочная</button></div></div>
              <div><span class="lbl">Проводов в клемму</span><div class="seg" id="gzN">
                <button type="button" data-v="1" aria-pressed="true">Один</button><button type="button" data-v="2" aria-pressed="false">Два одного сечения</button></div></div>
              <div><span class="lbl">Куда</span><div class="seg" id="gzC">
                <button type="button" data-v="0" aria-pressed="true">Винтовая клемма</button><button type="button" data-v="1" aria-pressed="false">Пружинная WAGO 221</button><button type="button" data-v="2" aria-pressed="false">Клемма RS-485 «С2000-КДЛ»</button></div></div>
            </div>
            <div>
              <svg class="mini" style="margin-top:0" viewBox="0 0 340 120" role="img" aria-label="Конец жилы: голый, в гильзе или в двойной гильзе."><g id="gzG"></g></svg>
              <div class="mm-msg" id="gzMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: с гильзой и без</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Сверху многопроволочная жила под винтом без гильзы — проволочки расползаются. В середине — в гильзе: одна палочка. Снизу однопроволочная — гильза не нужна.">
              <g stroke="var(--copper)" stroke-width="2" fill="none"><path d="M20 40 L300 40"/><path d="M20 44 L300 44"/><path d="M20 48 L300 48"/><path d="M300 40 L330 30"/><path d="M300 44 L335 44"/><path d="M300 48 L330 58"/></g>
              <rect x="300" y="14" width="24" height="10" fill="currentColor"/><line x1="312" y1="24" x2="312" y2="36" stroke="currentColor" stroke-width="3"/><text class="t" x="330" y="20">винт</text><text class="t" x="360" y="40" style="fill:var(--bad)">✗ без гильзы: проволочки расползаются, часть режется винтом</text>
              <line x1="20" y1="100" x2="230" y2="100" stroke="var(--copper)" stroke-width="6"/><rect x="230" y="90" width="30" height="20" rx="3" fill="var(--minus)"/>
              <rect x="260" y="93" width="70" height="14" fill="var(--line)" stroke="currentColor"/><rect x="290" y="74" width="24" height="10" fill="currentColor"/><line x1="302" y1="84" x2="302" y2="91" stroke="currentColor" stroke-width="3"/>
              <text class="t" x="360" y="104" style="fill:var(--ok)">✓ в гильзе: одна «палочка», винт давит на металл</text>
              <line x1="20" y1="160" x2="330" y2="160" stroke="var(--copper)" stroke-width="3"/><rect x="300" y="138" width="24" height="10" fill="currentColor"/><line x1="312" y1="148" x2="312" y2="157" stroke="currentColor" stroke-width="3"/>
              <text class="t" x="360" y="164">однопроволочная (КСПВ) — гильза не нужна</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Цвет — не правило</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>мм²</b></td><td><b>DIN 46228-4</b></td><td><b>Французский код</b></td></tr>
              <tr><td>0,5</td><td>белый</td><td>белый</td></tr>
              <tr><td>0,75</td><td>серый</td><td>синий</td></tr>
              <tr><td>1</td><td>красный</td><td>красный</td></tr>
              <tr><td>1,5</td><td>чёрный</td><td>чёрный</td></tr>
              <tr><td>2,5</td><td>синий</td><td>серый</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Есть и другие схемы. Своего ГОСТ на НШВИ не нашли — выпускают по ТУ (техническим условиям завода). Читай сечение на упаковке (каталог Phoenix Contact).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Как обжать</h4></summary>
            <ul class="mistakes" aria-label="Обжимка">
              <li><span class="n" aria-hidden="true">1</span><div><b>Зачистить по упаковке</b><span>жила до конца металла, выступает ~0,5 мм (Phoenix Contact)</span></div></li>
              <li><span class="n" aria-hidden="true">2</span><div><b>Чуть скрутить и вставить до упора</b><span>чтобы зашли все проволочки (общая практика)</span></div></li>
              <li><span class="n" aria-hidden="true">3</span><div><b>Кримпер под гильзы</b><span>квадрат или трапеция; пассатижи сплющивают в ленточку с пустотами</span></div></li>
              <li><span class="n" aria-hidden="true">4</span><div><b>Потянуть</b><span>гильза не слезает (общая практика)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Почему гильза</h4></summary>
            <p class="note" style="margin:0">Против распушения — подходящий зажим или обработка концов (ГОСТ Р 50571.5.52-2011, п. 526.8.1). Скрученные пальцами
              проволочки — «неподготовленный» проводник, с гильзой — «подготовленный» (ГОСТ IEC 60947-1-2017, пп. 2.3.27–2.3.28). ГОСТ 10434-82,
              п. 2.1.11: многопроволочная до 10 мм² — наконечник или кольцо с защитой от выдавливания.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Гильза больше сечения</b><span>жила болтается внутри.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Обжали пассатижами</b><span>гильза выскакивает.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>По цвету воротника</b><span>у разных фирм цвета разные.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="paika">
        <details class="acc" data-acc="paika">
          <summary><span class="acc-t"><span class="eyebrow">Т2.6 · раздел 3 из 5 · пайка, термоусадка, изолента</span>
          <h2>Пайка и термоусадка</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Пайка — в коробке и под термоусадкой, но не под винтом и не там, где провод двигается.</b> Облуженная гибкая жила в обычном винтовом
          зажиме: олово «течёт», контакт слабеет (ГОСТ Р 50030.7.1-2009, п. 7.1.1; теперь ГОСТ IEC 60947-7-1-2016). На улице — термоусадка с клеем.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Лужение</b></td><td>покрыть жилу оловом</td></tr>
            <tr><td><b>Холодная текучесть</b></td><td>олово под постоянным давлением медленно расплывается — как пластилин</td></tr>
            <tr><td><b>Термоусадка 2:1, 3:1</b></td><td>трубка сжимается от нагрева вдвое или втрое; с клеем — герметизирует</td></tr>
            <tr><td><b>Флюс</b></td><td>вещество для пайки: очищает металл, при нагреве дымит</td></tr>
            <tr><td><b>КВТ, ТУТнг, ТТК</b></td><td>производитель и названия его трубок; ПВХ — поливинилхлорид, пластик изоленты</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: где паять</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 200" role="img" aria-label="Три случая. Две жилы спаяны в коробке под термоусадкой — можно. Облуженная гибкая жила под винтом — нельзя, олово течёт. Пайка на проводе, который двигается, — нельзя, ломается на границе олова.">
              <line x1="20" y1="40" x2="150" y2="40" stroke="var(--copper)" stroke-width="5"/><line x1="190" y1="40" x2="320" y2="40" stroke="var(--copper)" stroke-width="5"/>
              <rect x="130" y="30" width="80" height="20" rx="8" fill="none" stroke="var(--minus)" stroke-width="3"/>
              <text class="t" x="360" y="44" style="fill:var(--ok)">✓ две жилы в коробке: пайка + термоусадка</text>
              <line x1="20" y1="100" x2="260" y2="100" stroke="var(--copper)" stroke-width="5"/><rect x="230" y="94" width="60" height="12" fill="var(--gold)"/><rect x="262" y="76" width="24" height="10" fill="currentColor"/><line x1="274" y1="86" x2="274" y2="93" stroke="currentColor" stroke-width="3"/>
              <text class="t" x="360" y="104" style="fill:var(--bad)">✗ облуженная гибкая жила в обычный винт: олово течёт</text>
              <path d="M20 160 L170 160 Q220 160 250 140 L320 120" fill="none" stroke="var(--copper)" stroke-width="5"/><rect x="150" y="153" width="30" height="14" fill="var(--gold)"/>
              <text class="t" x="360" y="164" style="fill:var(--bad)">✗ провод на двери, у поворотной камеры: ломается</text>
              <text class="t" x="360" y="184">на границе олова (ГОСТ Р 50571.5.52, п. 526.8.3)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Что говорят нормы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>СП 76, п. 6.3.1.12</b></td><td>пайки рекомендуется избегать, кроме коммуникационных схем</td></tr>
              <tr><td><b>ГОСТ 10434-82, п. 2.1.5</b></td><td>пайка — неразборное соединение, как опрессовка и сварка</td></tr>
              <tr><td><b>ГОСТ Р 50030.7.1, п. 7.1.1</b></td><td>резьбовые зажимы не для гибких жил с пропаянными концами</td></tr>
              <tr><td><b>ГОСТ Р 50571.5.52, п. 526.8.2</b></td><td>пропаянные концы — только в зажим, который это допускает</td></tr>
              <tr><td><b>ГОСТ Р 50571.5.52, п. 526.8.3</b></td><td>не паять тонкопроволочные там, где есть перемещение</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Термоусадка и изолента</h4></summary>
            <ul class="mistakes" aria-label="Изоляция">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>2:1 — в сухом</b><span>ТУТнг (КВТ): усадка 90–120 °C, работа −55…+125 °C</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>3:1 с клеем — улица, сырость</b><span>клей плавится и герметизирует (КВТ, ТТК)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Надеть до пайки</b><span>после не наденешь; заходит на изоляцию с обеих сторон</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Изолента надолго, на улице</b><span>на опрессовку лента допустима (СП 76, п. 6.3.1.12); на улице и надолго — термоусадка (общая практика)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасно</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Паять без питания линии</b><span>230 В снимает электрик с допуском (Т1.5); ты по согласованию отсоединяешь линию 12/24 В (Т2.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Паяльник и фен — 200–400 °C</b><span>подставка, не класть на кабели; дым флюса — проветривать</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Греть зажигалкой</b><span>пережигает изоляцию и коптит; открытый огонь на объекте — огневые работы, только с разрешением — фен</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Лудят «чтобы не распушалась»</b><span>и зажимают обычным винтом — нужна гильза.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Обычная трубка на улице</b><span>вода зайдёт — нужна с клеем.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Забыли надеть трубку</b><span>до пайки — переделывать.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="markirovka">
        <details class="acc" data-acc="markirovka">
          <summary><span class="acc-t"><span class="eyebrow">Т2.6 · раздел 4 из 5 · бирки, кембрики, цвета</span>
          <h2>Маркировка</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Проводники в коробах и на лотках маркируют в начале и в конце трассы, у оборудования; кабели — ещё на поворотах и ответвлениях</b> (СП 76, п. 6.3.2.11).
          Пишут то же, что на схеме и в кабельном журнале.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Бирка</b></td><td>табличка на кабеле со стяжкой</td></tr>
            <tr><td><b>Кембрик</b></td><td>трубочка или колечко с надписью на жиле</td></tr>
            <tr><td><b>Кабельный журнал</b></td><td>список всех кабелей объекта: откуда, куда, марка, длина (Т6.1)</td></tr>
            <tr><td><b>PE, N</b></td><td>защитный и нулевой проводники в цепях 230 В (Т1.6)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: где маркировать</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 190" role="img" aria-label="ППК, коробка, извещатель. Бирка с номером 12 в начале и в конце трассы и в коробке на повороте, кембрики ШС3 плюс и минус на жилах у клемм.">
              <rect class="box" x="10" y="40" width="110" height="70" rx="4"/><text class="t b" x="65" y="70" text-anchor="middle">ППК</text><text class="t" x="65" y="92" text-anchor="middle">ШС3</text>
              <rect class="box" x="370" y="40" width="90" height="70" rx="4"/><text class="t" x="415" y="128" text-anchor="middle">коробка</text>
              <rect class="box" x="710" y="40" width="110" height="70" rx="4"/><text class="t b" x="765" y="80" text-anchor="middle">извещатель</text>
              <line x1="120" y1="64" x2="710" y2="64" stroke="var(--plus)" stroke-width="3"/><line x1="120" y1="86" x2="710" y2="86" stroke="var(--minus)" stroke-width="3"/>
              <g fill="var(--gold)"><rect x="128" y="58" width="22" height="12"/><rect x="128" y="80" width="22" height="12"/><rect x="680" y="58" width="22" height="12"/><rect x="680" y="80" width="22" height="12"/></g>
              <text class="t" x="128" y="38">ШС3+ / ШС3−</text>
              <rect x="190" y="96" width="60" height="22" fill="none" stroke="currentColor" stroke-dasharray="3 2"/><text class="t" x="196" y="112">№ 12</text>
              <rect x="580" y="96" width="60" height="22" fill="none" stroke="currentColor" stroke-dasharray="3 2"/><text class="t" x="586" y="112">№ 12</text>
              <text class="t m" x="10" y="160">начало трассы · поворот, ответвление · конец трассы — одно имя, как в проекте и журнале (Т6.1)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Нормы</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Где</b></td><td>начало и конец трассы, у оборудования; кабели — на поворотах и ответвлениях (СП 76, п. 6.3.2.11)</td></tr>
              <tr><td><b>Что</b></td><td>обозначение цепи со схемы (ГОСТ 2.709-89) — то же на жилах; номер кабеля — из журнала (Т6.1)</td></tr>
              <tr><td><b>Цвета 230 В</b></td><td>PE — жёлто-зелёный, N — голубой (ГОСТ Р 50462-2009; СП 76, п. 6.1.6)</td></tr>
              <tr><td><b>Слаботочка</b></td><td>«+» красный, «−» синий или чёрный — общая практика; записать в исполнительную (Т6.1)</td></tr>
            </table></div>
          </details>
          <details class="panel fold">
            <summary><h4>Чем маркировать</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Бирка со стяжкой</b></td><td>кабель: концы, коробки, повороты</td></tr>
              <tr><td><b>Кембрик, кольцевой маркер</b></td><td>каждая жила у клеммы</td></tr>
              <tr><td><b>Термоусадочный маркер</b></td><td>надолго: не стирается, не слезает</td></tr>
              <tr><td><b>Наклейка</b></td><td>клеммник, коробка: что за линии внутри</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Писать несмываемым маркером или печатью; ручка по бумаге стирается (общая практика).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Только у ППК</b><span>в коробке потом не разобраться.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Камера у двери»</b><span>дверей много — имя из журнала.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Цвета вразнобой</b><span>красный — «минус» на одном этаже, «плюс» на другом.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="plavayu">
        <details class="acc" data-acc="plavayu">
          <summary><span class="acc-t"><span class="eyebrow">Т2.6 · раздел 5 из 5 · когда → замер → покачать → переоконцевать</span>
          <h2>Плавающая неисправность</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>«То есть, то нет» — сначала «когда»:</b> ветер и вибрация — контакт, погода — влага, работа оборудования — наводка (Т2.4).
          Потом замер по паспорту ППК, по участкам, «покачать» соединения. Чинят переоконцеванием, а не подтяжкой.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Плавающая неисправность</b></td><td>сбой появляется и пропадает: в момент проверки всё работает</td></tr>
            <tr><td><b>Изоляция шлейфа</b></td><td>сопротивление между проводами и на «землю»: чем больше, тем лучше</td></tr>
            <tr><td><b>ШС, ППК, ОР</b></td><td>шлейф сигнализации; прибор приёмно-контрольный; оконечный резистор в конце шлейфа (Т1.3)</td></tr>
            <tr><td><b>ТО</b></td><td>техническое обслуживание (Т6.3)</td></tr>
            <tr><td><b>Переоконцевать</b></td><td>отрезать испорченный конец и сделать заново</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: плавающая неисправность</h4></summary>
          <p class="note" style="margin:0 0 12px">Симптом с объекта — выбери причину. Объясню, почему и как проверить.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Ситуация</span><div class="seg" id="pvS"></div></div>
              <div><button type="button" class="preset" id="pvRnd">🎲 Случайная ситуация</button></div>
              <div class="readout">
                <div><b id="pvScore"></b><span>верно сразу</span></div>
              </div>
            </div>
            <div>
              <p class="note" id="pvTxt" style="margin:0 0 10px" aria-live="polite"></p>
              <div class="ug-opts" id="pvO"></div>
              <div class="mm-msg" id="pvMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: как искать</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 130" role="img" aria-label="Пять шагов: когда, замер по паспорту, по участкам, покачать соединения, переоконцевать.">
              <rect class="box" x="10" y="30" width="150" height="52" rx="4"/><text class="t b" x="85" y="52" text-anchor="middle">1. Когда?</text><text class="t" x="85" y="72" text-anchor="middle">журнал, погода</text>
              <rect class="box" x="175" y="30" width="150" height="52" rx="4"/><text class="t b" x="250" y="52" text-anchor="middle">2. Замер</text><text class="t" x="250" y="72" text-anchor="middle">сопротивление</text>
              <rect class="box" x="340" y="30" width="150" height="52" rx="4"/><text class="t b" x="415" y="52" text-anchor="middle">3. По участкам</text><text class="t" x="415" y="72" text-anchor="middle">Т1.4, Т2.3</text>
              <rect class="box" x="505" y="30" width="150" height="52" rx="4"/><text class="t b" x="580" y="52" text-anchor="middle">4. Покачать</text><text class="t" x="580" y="72" text-anchor="middle">скакнуло → нашёл</text>
              <rect class="box" x="670" y="30" width="150" height="52" rx="4"/><text class="t b" x="745" y="52" text-anchor="middle">5. Заново</text><text class="t" x="745" y="72" text-anchor="middle">переоконцевать</text>
              <text class="t m" x="10" y="114">ветер, дверь → контакт · дождь, ночь зимой → влага · насос, сварка → наводка (Т2.4)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Норма шлейфа «Сигнал-20М»</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Провода без ОР</b></td><td><b>Изоляция</b></td></tr>
              <tr><td><b>Пожарный ШС</b></td><td>≤ 100 Ом</td><td>≥ 50 кОм</td></tr>
              <tr><td><b>Охранный ШС</b></td><td>≤ 1 кОм</td><td>≥ 20 кОм</td></tr>
            </table></div>
            <p class="note" style="margin:8px 0 0">Руководство «Сигнал-20М» («Болид»), пп. 1.4.2.8–1.4.2.9; ОР — 4,7 кОм. Провода без ОР — перемычка вместо ОР на дальнем конце. Изоляция — при отключённых извещателях, мультиметром, не мегаомметром. У другого ППК — свой паспорт. Шлейф отключают от ППК по согласованию: пульт предупредить (Т2.1).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Падение на контакте</h4></summary>
            <p class="note" style="margin:0">Под током (питание камеры) щупы мультиметра — на жилу до и после клеммы. Хороший контакт — почти 0 В, плохой — десятые доли
              вольта, клемма тёплая: P = I²R (общая практика). В шлейфе миллиамперы — там клемма не нагреется. Хороший контакт по сопротивлению — как кусок жилы (ГОСТ 10434-82, п. 2.2.1).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Безопасно</h4></summary>
            <ul class="mistakes" aria-label="Безопасность">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Только 12/24 В</b><span>«покачать» в щите 230 В — нет (Т1.5)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Шлейф отключать по согласованию</b><span>пульт и ответственный предупреждены (Т2.1)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Коробка под потолком</b><span>риск падения с 1,8 м и более — работа на высоте: обучение и допуск (782н, п. 3; Т2.7)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Осмотр контактов — на ТО</b><span>«Сигнал-20М», п. 3.3.1; группа по электробезопасности не ниже II (п. 3.2)</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Меняют ППК</b><span>не посмотрев журнал по времени.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Подтягивают винт</b><span>окисел и надрезанная жила остались — сбой вернётся.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Ищут глазами</b><span>по всей трассе — быстрее замер по участкам.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <!-- ===== Т2.7: охрана труда монтажника ===== -->
      <section class="sec" id="vysota">
        <details class="acc" data-acc="vysota">
          <summary><span class="acc-t"><span class="eyebrow">Т2.7 · раздел 1 из 5 · 1,8 м, группы, наряд-допуск</span>
          <h2>Работа на высоте</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Высота — где можно упасть с 1,8 м и более</b> (782н, п. 3). Работают на высоте с 18 лет и после обучения; при высоком
          риске — по наряду-допуску, и тогда ещё с группой 1, 2 или 3. Монтажник слаботочки чаще
          травмируется не током 12 В, а падением со стремянки.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>782н</b></td><td>Правила по охране труда при работе на высоте (приказ Минтруда)</td></tr>
            <tr><td><b>Работа на высоте</b></td><td>риск падения с 1,8 м и более; ниже — если падать на механизмы, в воду, на торчащее</td></tr>
            <tr><td><b>Группа 1, 2, 3</b></td><td>для работ по наряду-допуску: 1 — в бригаде, 2 — бригадир, 3 — организует; не путать с группой по электробезопасности (Т1.5)</td></tr>
            <tr><td><b>Наряд-допуск</b></td><td>письменное задание на опасную работу: что, где, кто, какие меры</td></tr>
            <tr><td><b>Страховочная система</b></td><td>привязь с лямками, строп и точка крепления: держит, если сорвался</td></tr>
            <tr><td><b>Средства подмащивания</b></td><td>леса, подмости, вышки-туры — площадка вместо лестницы</td></tr>
            <tr><td><b>Технологическая карта</b></td><td>готовый порядок работы с мерами безопасности</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: где начинается высота</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 250" role="img" aria-label="Шкала высоты. Риск падения с 1,8 метра и более — работа на высоте: обучение, группа, допуск. Ниже 1,8 метра — тоже высота, если падать на механизмы, в воду или на торчащие предметы. Наряд-допуск — при высоком риске, например на 5 метрах без подмостей.">
              <line x1="120" y1="20" x2="120" y2="230" stroke="currentColor" stroke-width="2"/>
              <line x1="100" y1="230" x2="810" y2="230" stroke="currentColor" stroke-width="2"/><text class="t" x="20" y="234">пол</text>
              <line x1="100" y1="40" x2="810" y2="40" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/><text class="t" x="20" y="44">5 м</text>
              <text class="t" x="140" y="34" style="fill:var(--bad)">высокий риск: без подмостей от 5 м → наряд-допуск (пп. 7, 8)</text>
              <line x1="100" y1="120" x2="810" y2="120" stroke="var(--bad)" stroke-width="3"/><text class="t b" x="20" y="124">1,8 м</text>
              <text class="t" x="140" y="80">риск падения с 1,8 м и более — высота (п. 3): с 18 лет, после обучения</text>
              <text class="t" x="140" y="104">коробка под потолком, камера на фасаде, извещатель на складе</text>
              <text class="t" x="140" y="160">ниже 1,8 м — обычно не высота, но падать тоже больно</text>
              <text class="t" x="140" y="186" style="fill:var(--bad)">и ниже — высота, если внизу механизмы, вода, торчащая арматура (п. 3б)</text>
              <text class="t m" x="140" y="214">падение с 2 м ≈ удар о бетон на скорости больше 20 км/ч (общая практика, физика)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Кто допущен</h4></summary>
            <ul class="mistakes" aria-label="Кто допущен">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>С 18 лет</b><span>782н, п. 12; после обучения (п. 16), проверка знаний раз в год (п. 32)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Группа 1</b><span>нужна для работ по наряду-допуску (п. 14): работает в бригаде или под контролем (п. 15)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Группа 2</b><span>бригадир, мастер, ответственный исполнитель; стаж на высоте больше года (п. 20)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Группа 3</b><span>организует работы, выдаёт наряды, обучает</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Как часто учиться</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td></td><td><b>Обучение</b></td><td><b>Проверка знаний</b></td></tr>
              <tr><td><b>Без наряда</b></td><td>по программе работодателя (пп. 16, 22)</td><td>раз в год (п. 32)</td></tr>
              <tr><td><b>Группы 1 и 2</b></td><td>не реже раза в 3 года (п. 23)</td><td>раз в год (п. 32)</td></tr>
              <tr><td><b>Группа 3</b></td><td>раз в 5 лет (п. 23)</td><td>—</td></tr>
            </table></div>
            <p class="note">782н. Обучает организация, у которой есть на это право.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Наряд-допуск</h4></summary>
            <p class="note" style="margin:0">Нужен при высоком риске падения: например, без подмостей на 5 м и более, ближе 2 м от
              перепада выше 5 м (782н, пп. 7, 8). Риск снизили ограждениями и подмостями — работают по технологическим
              картам. Решает работодатель, а не монтажник.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Тут всего 2 метра»</b><span>риск падения с 1,8 м и более — уже работа на высоте.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«На минутку посмотреть коробку»</b><span>без обучения на высоту не поднимаются.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Высота — это крыша»</b><span>стремянка под потолком склада — тоже высота.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="lestnicy">
        <details class="acc" data-acc="lestnicy">
          <summary><span class="acc-t"><span class="eyebrow">Т2.7 · раздел 2 из 5 · стремянка, приставная, вышка-тур</span>
          <h2>Стремянки, лестницы, вышки-туры</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Лестница — не рабочее место для перфоратора.</b> С приставной электроинструментом нельзя совсем (835н, п. 44).
          Со стремянки нельзя работать с двух верхних ступенек, вдвоём, с инструментом на ступеньке и электроинструментом
          без систем безопасности (782н, пп. 174, 175). Сверлить под потолком
          удобнее и безопаснее с вышки-тура: площадка с ограждением, обе руки свободны.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Стремянка</b></td><td>лестница-«домик», стоит сама</td></tr>
            <tr><td><b>Приставная лестница</b></td><td>прислоняют к стене; угол не больше 75° без крепления сверху</td></tr>
            <tr><td><b>Вышка-тур</b></td><td>передвижные подмости на колёсах: площадка с ограждением из секций</td></tr>
            <tr><td><b>Испытание лестницы</b></td><td>проверка нагрузкой; дата следующего — на самой лестнице</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: стремянка и тур</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 260" role="img" aria-label="Слева стремянка: нельзя с двух верхних ступенек, нельзя вдвоём, нельзя оставлять инструмент на ступеньке, нельзя перфоратор без страховки. Справа вышка-тур: ограждение не ниже 1,1 метра, двигать только без людей и при ветре не больше 10 метров в секунду.">
              <line x1="120" y1="230" x2="180" y2="30" stroke="currentColor" stroke-width="4"/><line x1="240" y1="230" x2="180" y2="30" stroke="currentColor" stroke-width="4"/>
              <line x1="135" y1="180" x2="225" y2="180" stroke="currentColor" stroke-width="3"/><line x1="147" y1="140" x2="213" y2="140" stroke="currentColor" stroke-width="3"/>
              <line x1="159" y1="100" x2="201" y2="100" stroke="var(--bad)" stroke-width="3"/><line x1="171" y1="60" x2="189" y2="60" stroke="var(--bad)" stroke-width="3"/>
              <line x1="210" y1="80" x2="245" y2="80" stroke="var(--bad)" stroke-width="2"/>
              <text class="t" x="250" y="85" style="fill:var(--bad)">✗ две верхние ступеньки без перил (п. 174а)</text>
              <text class="t b" x="290" y="140">И ещё нельзя:</text>
              <text class="t" x="290" y="166" style="fill:var(--bad)">✗ вдвоём (174б)</text>
              <text class="t" x="290" y="192" style="fill:var(--bad)">✗ инструмент на ступеньке (174в)</text>
              <text class="t" x="290" y="218" style="fill:var(--bad)">✗ перфоратор без страховки (175б)</text>
              <text class="t m" x="20" y="252">приставная выше 1,8 м: страховка, не ближе 1 м от верха (п. 172)</text>
              <rect class="box" x="600" y="40" width="150" height="40" rx="2"/><text class="t" x="675" y="65" text-anchor="middle">площадка</text>
              <line x1="600" y1="40" x2="600" y2="10" stroke="currentColor" stroke-width="2"/><line x1="750" y1="40" x2="750" y2="10" stroke="currentColor" stroke-width="2"/><line x1="600" y1="10" x2="750" y2="10" stroke="currentColor" stroke-width="2"/>
              <text class="t" x="760" y="30">≥ 1,1 м</text>
              <line x1="600" y1="80" x2="750" y2="210" stroke="var(--line)" stroke-width="2"/><line x1="750" y1="80" x2="600" y2="210" stroke="var(--line)" stroke-width="2"/>
              <line x1="600" y1="80" x2="600" y2="210" stroke="currentColor" stroke-width="3"/><line x1="750" y1="80" x2="750" y2="210" stroke="currentColor" stroke-width="3"/>
              <circle cx="600" cy="220" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="750" cy="220" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
              <text class="t" x="520" y="252" style="fill:var(--bad)">двигать — без людей, ветер ≤ 10 м/с (п. 109)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Стремянка и приставная (782н)</h4></summary>
            <ul class="mistakes" aria-label="Стремянка">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Две верхние ступеньки</b><span>без перил или упоров (п. 174а)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Вдвоём</b><span>на одной лестнице (п. 174б)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Груз и инструмент</b><span>не поднимать по лестнице, не оставлять на ней (п. 174в)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Стул, ящик, стол</b><span>случайная подставка — работать с неё нельзя (п. 104): нет упоров, складывается, едет. Нужна стремянка</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Электроинструмент</b><span>с приставной — нельзя совсем (835н, п. 44); со стремянки — только с системами безопасности работ на высоте (п. 175б). Провода без систем безопасности не натягивать (п. 175г)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Приставная выше 1,8 м</b><span>страховочная система, не ближе 1 м от верхнего конца — выше не за что держаться (п. 172); угол не больше 75° без крепления сверху: круче — опрокинется назад (п. 174г; «почему» — общая практика)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Гладкий пол</b><span>не закрепить — внизу работник в каске держит лестницу (п. 177)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Испытания и осмотр</h4></summary>
            <div class="tbl"><table class="pick">
              <tr><td><b>Деревянные</b></td><td>раз в 6 месяцев</td></tr>
              <tr><td><b>Металлические</b></td><td>раз в 12 месяцев</td></tr>
              <tr><td><b>На лестнице</b></td><td>инвентарный номер и дата следующего испытания</td></tr>
              <tr><td><b>Перед работой</b></td><td>осмотр</td></tr>
            </table></div>
            <p class="note">782н, п. 179. Нет даты или она прошла — бери другую лестницу. Дерево проверяют чаще: сохнет, трескается, гниёт (общая практика).</p>
          </details>
          <details class="panel fold">
            <summary><h4>Вышка-тур</h4></summary>
            <ul class="mistakes" aria-label="Вышка-тур">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Ограждение</b><span>1,1 м и выше — общая мера защиты (782н, п. 6а); для тура — по паспорту</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Двигать с людьми</b><span>перед передвижением убрать материалы, людей на туре нет; ветер больше 10 м/с — не двигать (п. 109): высокий лёгкий тур парусит и опрокидывается (общая практика)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Колёса на стопорах, сборка по паспорту</b><span>общая практика: в 782н пункта нет, это паспорт изготовителя</span></div></li>
            </ul>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Последняя ступенька, «чтобы дотянуться»</b><span>переставь лестницу или возьми тур.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Перфоратор в потолок со стремянки</b><span>отдача и заклинивший бур сбрасывают.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Подвинь меня» на туре</b><span>двигают только пустой тур.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Тянуть кабель, стоя на лестнице</b><span>рывок сбрасывает (Т2.5).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="elinstr">
        <details class="acc" data-acc="elinstr">
          <summary><span class="acc-t"><span class="eyebrow">Т2.7 · раздел 3 из 5 · классы 0–III, проверка, запреты</span>
          <h2>Электроинструмент</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Класс инструмента — под место работы.</b> Перед работой — проверить кабель, вилку, УЗО и насадку; кабель
          не натягивать, на перерыв — вилку из розетки, насадку менять после полной остановки (835н, пп. 39, 43, 44, 50).</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>835н</b></td><td>Правила по охране труда при работе с инструментом и приспособлениями</td></tr>
            <tr><td><b>Класс 0, I, II, III</b></td><td>как инструмент защищает от удара током (схема ниже)</td></tr>
            <tr><td><b>УЗО</b></td><td>устройство защитного отключения: отключает сеть, если ток утекает через человека</td></tr>
            <tr><td><b>ПУЭ, ПОТЭЭ</b></td><td>Правила устройства электроустановок; Правила по охране труда при эксплуатации электроустановок (Т1.5)</td></tr>
            <tr><td><b>PE</b></td><td>защитный проводник (заземление) — третий контакт вилки класса I</td></tr>
            <tr><td><b>Повышенная опасность</b></td><td>сырость, токопроводящая пыль или пол, жара, рядом заземлённый металл (ПУЭ, п. 1.1.13)</td></tr>
            <tr><td><b>Особо опасное помещение</b></td><td>особая сырость, едкая среда или сразу два признака повышенной опасности (ПУЭ, п. 1.1.13)</td></tr>
            <tr><td><b>Особо неблагоприятные условия</b></td><td>внутри металлических ёмкостей и котлов: тесно, кругом заземлённый металл</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: классы инструмента</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 266" role="img" aria-label="Четыре класса. Класс 0 — только основная изоляция, нельзя в особо опасных помещениях и в особо неблагоприятных условиях. Класс I — изоляция и заземление, нельзя в особо неблагоприятных условиях, в остальных — через УЗО или в диэлектрических перчатках. Класс II — двойная изоляция, без электрозащитных средств, но не в особо неблагоприятных условиях. Класс III — питание не выше 50 вольт, везде, внутри металлических ёмкостей — только он.">
              <rect class="box" x="20" y="20" width="185" height="110" rx="4"/><text class="t b" x="112" y="46" text-anchor="middle">класс 0</text><text class="t" x="112" y="72" text-anchor="middle">основная изоляция</text><text class="t" x="112" y="98" text-anchor="middle">и всё</text>
              <rect class="box" x="225" y="20" width="185" height="110" rx="4"/><text class="t b" x="317" y="46" text-anchor="middle">класс I</text><text class="t" x="317" y="72" text-anchor="middle">изоляция</text><text class="t" x="317" y="98" text-anchor="middle">+ заземление</text>
              <rect class="box" x="430" y="20" width="185" height="110" rx="4"/><text class="t b" x="522" y="46" text-anchor="middle">класс II</text><text class="t" x="522" y="72" text-anchor="middle">двойная или</text><text class="t" x="522" y="98" text-anchor="middle">усиленная изоляция</text>
              <rect class="box" x="635" y="20" width="175" height="110" rx="4"/><text class="t b" x="722" y="46" text-anchor="middle">класс III</text><text class="t" x="722" y="72" text-anchor="middle">не выше 50 В</text><text class="t" x="722" y="98" text-anchor="middle">(безопасное)</text>
              <text class="t" x="112" y="158" text-anchor="middle" style="fill:var(--bad)">✗ особо опасные</text>
              <text class="t" x="112" y="180" text-anchor="middle" style="fill:var(--bad)">✗ особо неблагоприятные</text>
              <text class="t" x="317" y="158" text-anchor="middle" style="fill:var(--bad)">✗ особо неблагоприятные</text>
              <text class="t" x="317" y="180" text-anchor="middle">остальное — УЗО или</text>
              <text class="t" x="317" y="202" text-anchor="middle">перчатки (ПОТЭЭ)</text>
              <text class="t" x="522" y="158" text-anchor="middle" style="fill:var(--ok)">✓ без защитных средств</text>
              <text class="t" x="522" y="180" text-anchor="middle" style="fill:var(--bad)">✗ особо неблагоприятные</text>
              <text class="t" x="722" y="158" text-anchor="middle" style="fill:var(--ok)">✓ везде</text>
              <text class="t" x="722" y="180" text-anchor="middle" style="fill:var(--ok)">и в ёмкостях</text>
              <text class="t m" x="20" y="232">835н, пп. 39, 48, 49; ПОТЭЭ, п. 44.3, табл. 7</text>
              <text class="t m" x="20" y="254">особо неблагоприятные — внутри металлических ёмкостей: только III</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Перед работой (835н)</h4></summary>
            <ul class="mistakes" aria-label="Перед работой">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Класс — под место</b><span>внутри металлических ёмкостей — только III (пп. 48, 49); на улице и в сыром надёжнее II или аккумуляторный (общая практика)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Класс I — через УЗО</b><span>или в диэлектрических перчатках (ПОТЭЭ, п. 44.3, табл. 7): защищает заземление, а оно бывает оборвано</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Проверить</b><span>напряжение сети, крепление насадки, работу УЗО — если по условиям нужно (п. 39); кабель, вилку, выключатель, холостой ход (п. 38)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Периодическая проверка</b><span>раз в 6 месяцев, запись в журнал, делает работник с группой III и выше (п. 52)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Ударный инструмент</b><span>защитные очки и защита рук (п. 33)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Дождь без защиты от брызг</b><span>на улице — в сухую погоду или под навесом (п. 47)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Во время работы (835н)</h4></summary>
            <ul class="mistakes" aria-label="Во время работы">
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Натягивать кабель</b><span>перетирается, выдёргивается из вилки (п. 44)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>С ящика, стула, приставной лестницы</b><span>только с устойчивой опоры (п. 44)</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Оставить включённым, отдать другому</b><span>без надзора не оставлять, без права не передавать (п. 44)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Перерыв — вилку из розетки</b><span>и при переносе, и при внезапной остановке (п. 50)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Насадку — после полной остановки</b><span>п. 43</span></div></li>
              <li><span class="n no" aria-hidden="true">✗</span><div><b>Разбирать самому</b><span>ремонт — в мастерской (п. 44)</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Группа по электробезопасности</h4></summary>
            <p class="note" style="margin:0">Инструментом класса I в помещениях с повышенной опасностью работают с группой II (ПОТЭЭ —
              Правила по охране труда при эксплуатации электроустановок, п. 44.2). Почему: там проще получить удар — сырость, металл, токопроводящий пол (ПУЭ — Правила устройства электроустановок, п. 1.1.13).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Тянут дрель за шнур</b><span>к розетке подходят сами или берут удлинитель.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Перфоратор в розетке на обед</b><span>после перерыва бур закрутится в руке.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Бур меняют, пока патрон крутится</b><span>ждут полной остановки.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Старая дрель класса 0 в сырой подвал</b><span>класс — под условия.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="skrytaya">
        <details class="acc" data-acc="skrytaya">
          <summary><span class="acc-t"><span class="eyebrow">Т2.7 · раздел 4 из 5 · схема, детектор, сомнение — электрик</span>
          <h2>Скрытая проводка</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>До сверления — схема, логика, детектор.</b> Прямой нормы «проверь стену детектором» в правилах по охране труда
          мы не нашли: это общая практика и обычно пункт инструкции работодателя. NCV найдёт только провод под напряжением.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>Скрытая проводка</b></td><td>кабели в стене или под штукатуркой — снаружи не видно</td></tr>
            <tr><td><b>Детектор скрытой проводки</b></td><td>прибор, который ищет в стене металл и провода</td></tr>
            <tr><td><b>NCV</b></td><td>«пищалка»: чувствует только провод под напряжением (Т1.4)</td></tr>
          </table></div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: где в стене кабель</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 240" role="img" aria-label="Стена с розеткой и выключателем. От них проводка обычно идёт по вертикали и горизонтали — над и под розеткой не сверлить. Порядок: схема, логика, детектор, сомневаешься — другое место или электрик.">
              <rect x="20" y="20" width="420" height="200" fill="none" stroke="currentColor" stroke-width="2"/>
              <line x1="20" y1="50" x2="440" y2="50" stroke="var(--bad)" stroke-width="3" stroke-dasharray="8 5"/>
              <line x1="120" y1="50" x2="120" y2="180" stroke="var(--bad)" stroke-width="3" stroke-dasharray="8 5"/>
              <line x1="330" y1="50" x2="330" y2="110" stroke="var(--bad)" stroke-width="3" stroke-dasharray="8 5"/>
              <rect class="box" x="105" y="180" width="30" height="30" rx="4"/><text class="t" x="145" y="202">розетка</text>
              <rect class="box" x="318" y="110" width="24" height="34" rx="3"/><text class="t" x="350" y="134">выкл.</text>
              <text class="t" x="230" y="166" text-anchor="middle" style="fill:var(--ok)">✓ сверлить</text><text class="t" x="230" y="188" text-anchor="middle" style="fill:var(--ok)">в стороне</text>
              <text class="t m" x="30" y="40">обычно прямо; в старых домах — и наискось</text>
              <text class="t b" x="470" y="44">До сверления</text>
              <text class="t" x="470" y="76">1. схема, проект — где кабели и трубы</text>
              <text class="t" x="470" y="104">2. логика — не над и не под розеткой</text>
              <text class="t" x="470" y="132">3. детектор обязателен; NCV — только под напряжением</text>
              <text class="t" x="470" y="160" style="fill:var(--bad)">4. сомневаешься → другое место</text>
              <text class="t" x="470" y="182" style="fill:var(--bad)">   или электрик (Т1.5)</text>
              <text class="t m" x="470" y="214">сверлить в очках и перчатках (835н, п. 33)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>Почему NCV мало</h4></summary>
            <p class="note" style="margin:0">NCV чувствует поле провода под напряжением. Обесточенный кабель он не покажет, а его
              включат, когда ты уже просверлил (Т1.4). Детектор ищет металл и провода — но и он может ошибиться в
              армированном бетоне (общая практика). Поэтому первым идёт схема.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Попал в кабель</h4></summary>
            <p class="note" style="margin:0">Бур в кабеле 230 В — под напряжением бур, патрон и металл редуктора; КЗ (короткое
              замыкание), пожар. Поэтому держат перфоратор <b>только за изолированные рукоятки</b> (предупреждение в паспорте
              инструмента): класс II снижает риск, но не спасает. Ударило — <a href="#udar">«Ударило током — что делать»</a>.
              Отключает и чинит линию электрик (Т1.5).</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Тут вроде ничего»</b><span>сначала схема, потом прибор.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>NCV молчит — значит пусто</b><span>обесточенный кабель он не видит.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сверлят над розеткой</b><span>там чаще всего идёт кабель.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Сами выключают автомат в щите</b><span>это работа электрика (Т1.5).</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>

      <section class="sec" id="pomosch">
        <details class="acc" data-acc="pomosch">
          <summary><span class="acc-t"><span class="eyebrow">Т2.7 · раздел 5 из 5 · СИЗ, порядок первой помощи</span>
          <h2>СИЗ и первая помощь</h2></span><span class="acc-i" aria-hidden="true"></span></summary>
          <div class="acc-b">
        <p class="lead"><b>Без СИЗ к работе не допускают</b> (766н, п. 10). <b>Первую помощь оказывают, если тебе ничего не угрожает</b>
          (220н, п. 4): сначала убрать опасность, потом 112 и помощь. Ударило током — те же 8 шагов, что в
          <a href="#udar">«Ударило током — что делать»</a>.</p>
        <details class="panel fold">
          <summary><h4>Слова раздела — простыми словами</h4></summary>
          <div class="tbl"><table class="pick">
            <tr><td><b>СИЗ</b></td><td>средства индивидуальной защиты: очки, перчатки, каска, наушники, страховочная привязь</td></tr>
            <tr><td><b>766н</b></td><td>Правила обеспечения работников СИЗ (приказ Минтруда)</td></tr>
            <tr><td><b>220н</b></td><td>Порядок оказания первой помощи (приказ Минздрава, с 01.09.2024)</td></tr>
            <tr><td><b>СЛР</b></td><td>сердечно-лёгочная реанимация: надавливания на грудь и вдохи, когда человек не дышит</td></tr>
            <tr><td><b>Признаки жизни</b></td><td>сознание (отвечает, реагирует) и нормальное дыхание</td></tr>
            <tr><td><b>Дефибриллятор (АНД)</b></td><td>автоматический наружный дефибриллятор: сам анализирует ритм и голосом подсказывает, что делать</td></tr>
          </table></div>
        </details>
        <details class="panel fold trn">
          <summary><h4>🎛 Тренажёр: можно или нельзя</h4></summary>
          <p class="note" style="margin:0 0 12px">Ситуация с объекта по всему уроку Т2.7 — реши: можно, можно только при условии или нельзя. Отвечу пунктом правил.</p>
          <div class="psu-grid">
            <div class="ctl">
              <div><span class="lbl">Ситуация</span><div class="seg" id="mnS"></div></div>
              <div><button type="button" class="preset" id="mnRnd">🎲 Случайная ситуация</button></div>
              <div class="readout">
                <div><b id="mnScore"></b><span>верно сразу</span></div>
              </div>
            </div>
            <div>
              <p class="note" id="mnTxt" style="margin:0 0 10px" aria-live="polite"></p>
              <div class="ug-opts" id="mnO"></div>
              <div class="mm-msg" id="mnMsg" aria-live="polite"></div>
            </div>
          </div>
        </details>
        <div class="cards">
          <details class="panel fold">
            <summary><h4>Схема: порядок первой помощи</h4></summary>
            <div class="tbl"><svg class="sch" viewBox="0 0 830 230" role="img" aria-label="Порядок первой помощи: безопасно ли мне, убрать опасность, вызвать скорую 112, нет признаков жизни — СЛР 30 на 2 и дефибриллятор, дышит без сознания — на бок, передать скорой.">
              <rect class="box" x="20" y="20" width="150" height="70" rx="4"/><text class="t b" x="95" y="48" text-anchor="middle">1. мне</text><text class="t" x="95" y="72" text-anchor="middle">безопасно? (п. 4)</text>
              <rect class="box" x="185" y="20" width="150" height="70" rx="4"/><text class="t b" x="260" y="48" text-anchor="middle">2. опасность</text><text class="t" x="260" y="72" text-anchor="middle">убрать, обесточить</text>
              <rect class="box" x="350" y="20" width="140" height="70" rx="4"/><text class="t b" x="420" y="48" text-anchor="middle">3. скорая</text><text class="t" x="420" y="72" text-anchor="middle">112, громкая</text>
              <rect class="box" x="505" y="20" width="150" height="70" rx="4"/><text class="t b" x="580" y="48" text-anchor="middle">4. не дышит</text><text class="t" x="580" y="72" text-anchor="middle">СЛР 30 : 2</text>
              <rect class="box" x="670" y="20" width="140" height="70" rx="4"/><text class="t b" x="740" y="48" text-anchor="middle">5. на бок</text><text class="t" x="740" y="72" text-anchor="middle">ждать скорую</text>
              <text class="t" x="20" y="124" style="fill:var(--bad)">✗ опасно тебе — не подходи, звони 112 (провод на земле, человек под током)</text>
              <text class="t" x="20" y="150">опасно оставаться — перенести (220н, прил. 2, п. 1); нет опасности — упавшего не двигать (общая практика)</text>
              <text class="t" x="20" y="176">СЛР и дефибриллятор (прил. 2, п. 4.1); 30 : 2, 5–6 см, 100–120 в минуту — по памяткам МЧС</text>
              <text class="t m" x="20" y="206">дышит без сознания — на бок (п. 4.2); следить, передать скорой (п. 9)</text>
            </svg></div>
          </details>
          <details class="panel fold">
            <summary><h4>СИЗ монтажника</h4></summary>
            <ul class="mistakes" aria-label="СИЗ">
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Выдаёт работодатель бесплатно</b><span>по Единым типовым нормам (767н) и оценке рисков (766н, п. 4)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Работник обязан применять</b><span>766н, п. 12; без СИЗ не допускают (п. 10)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Очки</b><span>перфоратор и сверление (835н, п. 33)</span></div></li>
              <li><span class="n yes" aria-hidden="true">✓</span><div><b>Перчатки, наушники, каска, привязь</b><span>общая практика; точный перечень — в нормах работодателя</span></div></li>
            </ul>
          </details>
          <details class="panel fold">
            <summary><h4>Ударило током</h4></summary>
            <p class="note" style="margin:0">Те же 8 шагов, что в <a href="#udar">«Ударило током — что делать»</a> (Т1.4): не хватать руками →
              отключить ток (он на стремянке — подстраховать) → не отключить — сбросить провод сухой палкой → 112 →
              дыхание не дольше 10 секунд → не дышит — 30 : 2 → дышит без сознания — на бок → пришёл в себя — всё равно
              к врачу. Провод на земле или высокое напряжение — не подходи, звони 112.</p>
          </details>
          <details class="panel fold">
            <summary><h4>Кто учится первой помощи</h4></summary>
            <p class="note" style="margin:0">Первой помощи учатся все рабочие профессии, то есть и монтажник (постановление № 2464,
              п. 33б). Новичка — не позже 60 дней после приёма, дальше не реже раза в 3 года; не меньше 8 часов, половина —
              практика (п. 36). Шпаргалка не заменяет манекен и инструктора.</p>
          </details>
        </div>
        <details class="panel fold">
          <summary><h4>Где ошибаются</h4></summary>
          <ul class="mistakes" aria-label="Ошибки">
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Хватают того, кто под током</b><span>сначала обесточить.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>«Сам отойдёт»</b><span>звонят 112 всегда.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Упавшего сажают на стул</b><span>не поднимать: может быть травма позвоночника.</span></div></li>
            <li><span class="n no" aria-hidden="true">✗</span><div><b>Без очков, «потому что быстро»</b><span>осколок бетона летит быстрее.</span></div></li>
          </ul>
        </details>
          </div>
        </details>
      </section>
`);
document.currentScript.remove();
