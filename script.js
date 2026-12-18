const $ = (id) => document.getElementById(id);

const modes = [
  { name: "генератор слов", difficulty: "0", reward: "0" },
  { name: "тренировка прицела", difficulty: "3", reward: "5" },
  { name: "магазин", difficulty: "—", reward: "—" },
  { name: "русская рулетка", difficulty: "5", reward: "50" },
  { name: "общение с ии", difficulty: "0", reward: "0" },
  { name: "проверка реакции", difficulty: "3", reward: "2" },
  { name: "курсдодж", difficulty: "6", reward: "15" },
  { name: "викторина", difficulty: "5", reward: "2" }
];

const words = [
  "абажур","абрикос","автобус","автор","агат","адрес","аквариум","аккорд","алмаз","апельсин",
  "арена","астероид","аэропорт","багаж","балкон","банан","барабан","бархат","бассейн","батарея",
  "бегемот","берёза","библиотека","билет","бинокль","блокнот","болото","бочка","бриллиант","будильник",
  "вагон","валенок","варенье","ведро","велосипед","вертолёт","ветер","виноград","витрина","воробей",
  "газета","галактика","гараж","гвоздика","гитара","глобус","гнездо","город","горошина","грамота",
  "диван","дневник","дорога","дракон","дуб","ёжик","железо","жираф","завтрак","замок",
  "звезда","зеркало","зонт","изумруд","иней","кабан","кактус","календарь","камень","карандаш",
  "картина","карман","кастрюля","клавиатура","клубника","кнопка","корабль","корзина","космос","котёнок",
  "кровать","крыло","кувшин","лампа","ландыш","лестница","листок","ложка","луна","магазин",
  "малина","маркер","машина","медведь","мелодия","метель","молоко","монета","мост","музей",
  "наушники","облако","огурец","океан","орех","осьминог","палатка","панда","папоротник","пароход",
  "пейзаж","перчатка","пингвин","пирамида","планета","платформа","подушка","помидор","портфель","почта",
  "радуга","ракета","рассвет","робот","ромашка","рубашка","самолёт","сапфир","сверчок","светофор",
  "сирень","скворец","снегирь","собака","солнце","стакан","столица","стрекоза","сумерки","телефон",
  "телескоп","тетрадь","тигр","трамвай","тропинка","улитка","улыбка","фабрика","фонарь","футбол",
  "хлопушка","хомяк","цветок","чемодан","черепаха","шарф","шахматы","шоколад","экран","эскимо",
  "яблоко","ягода","ящерица"
];

const products = [
  { name: "оперативная память", price: 12, image: "" },
  { name: "процессор", price: 25, image: "" },
  { name: "бетон", price: 8, image: "" },
  { name: "видеокарта", price: 35, image: "" },
  { name: "подписка на chatgpt", price: 40, image: "" },
  { name: "дональд трамп", price: 18, image: "" }
];

const quiz = [
["кто император?",["император","я","не я"],0],
["сколько будет 7 × 8?",["54","56","64"],1],
["какой океан самый большой?",["атлантический","индийский","тихий"],2],
["столица японии?",["токио","киото","осака"],0],
["какой газ нужен человеку для дыхания?",["токсичный","кислород","угарный"],1],
["сколько сторон у шестиугольника?",["5","6","8"],1],
["какой гений написал «евгения онегина»?",["пушкин","толстой","гоголь"],0],
["какое животное является млекопитающим?",["акула","дельфин","форель"],1],
["какая самая большая планета солнечной системы?",["земля","сатурн","юпитер"],2],
["сколько минут в двух часах?",["100","120","140"],1],
["какой цвет получится при смешении синего и жёлтого?",["зелёный","фиолетовый","оранжевый"],0],
["какая часть растения обычно поглощает воду из почвы?",["цветок","корень","лист"],1],
["на каком материке находится египет?",["африка","европа","австралия"],0],
["какое число является простым?",["21","29","35"],1],
["какая птица не умеет летать?",["ласточка","страус","орёл"],1],
["сколько дней в високосном году?",["365","366","367"],1],
["какой прибор измеряет температуру?",["барометр","термометр","компас"],1],
["какая река протекает через париж?",["темза","сена","рейн"],1],
["какой металл обозначается символом fe?",["железо","золото","серебро"],0],
["сколько будет 144 ÷ 12?",["10","12","14"],1],
["какая страна известна пирамидами гизы?",["мексика","египет","индия"],1],
["какое время года идёт после весны?",["осень","зима","лето"],2],
["какая фигура имеет три стороны?",["треугольник","квадрат","ромб"],0],
["кто создал картину «мона лиза»?",["ван гог","леонардо да винчи","пикассо"],1],
["какая планета известна своими кольцами?",["сатурн","марс","меркурий"],0],
["сколько лап у паука?",["6","8","10"],1],
["какой язык является государственным в бразилии?",["испанский","португальский","французский"],1],
["что замерзает при температуре около 0 °c?",["вода","масло","ртуть"],0],
["какой материк самый маленький?",["австралия","африка","антарктида"],0],
["сколько букв в русском алфавите?",["31","33","35"],1],
["какая звезда находится ближе всего к земле?",["сириус","полярная","солнце"],2],
["какой орган перекачивает кровь?",["лёгкие","сердце","печень"],1],
["вам нравится сайт?",["-->","к сожалению","<--"],1],
["какой транспорт движется по рельсам?",["трамвай","самокат","лодка"],0],
["какое животное называют царём зверей?",["тигр","лев","слон"],1],
["в какой единице измеряют силу тока?",["вольт","ампер","ватт"],1],
["какой материк покрыт льдом почти полностью?",["южная америка","антарктида","евразия"],1],
["сколько граней у куба?",["4","6","8"],1],
["какой фрукт обычно жёлтый и изогнутый?",["банан","слива","вишня"],0],
["какая столица казахстана?",["алматы","астана","шымкент"],1],
["что изучает астрономия?",["звёзды и космос","древние языки","погоду"],0],
["какой океан омывает восточное побережье африки?",["индийский","северный ледовитый","южный"],0],
["сколько будет 9²?",["18","81","99"],1],
["какое из этих слов — глагол?",["быстрый","бежать","синий"],1],
["какое животное является самым крупным современным?",["африканский слон","синий кит","жираф"],1],
["какая форма у футбольного мяча обычно?",["куб","шар","пирамида"],1],
["какой прибор показывает стороны света?",["компас","микроскоп","секундомер"],0],
["сколько месяцев в году?",["10","12","14"],1],
["какая часть суток наступает после дня?",["утро","ночь","полдень"],1],
["какая наука изучает живые организмы?",["биология","геология","геометрия"],0]
];

let balance = Number(localStorage.getItem("hubBalance"));
if (!Number.isFinite(balance)) balance = 2;
let basket = JSON.parse(localStorage.getItem("hubBasket") || "{}");
let currentMode = 0;
let cleanup = [];
let gameActive = false;

function save() {
  localStorage.setItem("hubBalance", String(balance));
  localStorage.setItem("hubBasket", JSON.stringify(basket));
  $("money").textContent = `${balance} тенге`;
  $("cartCount").textContent = Object.values(basket).reduce((a,b) => a+b, 0);
}
function clearTimers() {
  cleanup.forEach(id => { clearTimeout(id); clearInterval(id); });
  cleanup = [];
  gameActive = false;
}
function later(fn, ms) {
  const id = setTimeout(fn, ms);
  cleanup.push(id);
  return id;
}
function every(fn, ms) {
  const id = setInterval(fn, ms);
  cleanup.push(id);
  return id;
}
function setMode() {
  const m = modes[currentMode];
  $("modeName").textContent = m.name;
  $("modeDifficulty").textContent = m.difficulty;
  $("modeReward").textContent = m.reward;
}
function openMode() {
  clearTimers();
  $("home").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  $("gameTitle").textContent = modes[currentMode].name;
  $("cartBtn").classList.toggle("hidden", currentMode !== 2);
  renderMode();
}
function goHome() {
  clearTimers();
  $("gameScreen").classList.add("hidden");
  $("home").classList.remove("hidden");
  setMode();
}
function panel(html) { $("gameContent").innerHTML = html; }

$("prevMode").onclick = () => { currentMode = (currentMode + modes.length - 1) % modes.length; setMode(); };
$("nextMode").onclick = () => { currentMode = (currentMode + 1) % modes.length; setMode(); };
$("modeName").onclick = openMode;
$("home").querySelector(".mode-card").onclick = openMode;
$("backBtn").onclick = goHome;
$("donateBtn").onclick = () => showModal("донат", "донат пока отключён. баланс можно заработать в игровых режимах.");
$("accountBtn").onclick = () => showModal("аккаунт", "это локальный профиль. баланс и корзина сохраняются в этом браузере.");
$("logoutBtn").onclick = () => showModal("выход", "в этой демо-версии вход в аккаунт не подключён.");
$("settingsBtn").onclick = () => showModal("настройки", "прогресс хранится в localstorage этого браузера. очистка данных браузера сбросит баланс и корзину.");
$("modalClose").onclick = () => $("modal").classList.add("hidden");
$("modal").onclick = (e) => { if (e.target.id === "modal") $("modal").classList.add("hidden"); };
function showModal(title, body) {
  $("modalTitle").textContent = title;
  $("modalBody").textContent = body;
  $("modal").classList.remove("hidden");
}

function renderMode() {
  if (currentMode === 0) renderWords();
  if (currentMode === 1) renderAim();
  if (currentMode === 2) renderShop();
  if (currentMode === 3) renderRisk();
  if (currentMode === 4) renderAI();
  if (currentMode === 5) renderReaction();
  if (currentMode === 6) renderDodge();
  if (currentMode === 7) renderQuiz();
}

function renderWords() {
  panel(`<div class="word-row"><button class="action-btn" id="generateWord">генерация</button><input class="word-output" id="wordOutput" readonly placeholder="здесь появится слово"></div><div class="sub-panel">нажми «генерация», чтобы получить случайное русское слово.</div>`);
  $("generateWord").onclick = () => {
    const word = words[Math.floor(Math.random() * words.length)];
    $("wordOutput").value = word;
  };
}

function renderAim() {
  panel(`<div class="target-game"><div class="play-area" id="aimField"><div class="status-line" id="aimIntro">нажми «начать», чтобы проверить меткость</div><div class="aim-result" id="aimResult" hidden></div></div><div class="game-controls"><span>время: <b id="aimTime">0</b> сек.</span><span>очки: <b id="aimScore">0</b></span><button class="action-btn" id="aimStart">начать</button></div></div>`);
  const field = $("aimField");
  let score = 0, seconds = 0, target = null, nextReward = 10;
  const update = () => { $("aimScore").textContent = score; $("aimTime").textContent = seconds; };

  function finishAim() {
    if (!gameActive) return;
    gameActive = false;
    if (target) { target.classList.add("target-fade"); target = null; }
    $("aimResult").hidden = false;
    $("aimResult").textContent = "поражение · счёт опустился до -1";
    $("aimStart").textContent = "начать заново";
    clearTimers();
  }

  function losePoint(node) {
    if (target !== node || !gameActive) return;
    target = null;
    node.classList.add("target-fade");
    later(() => node.remove(), 340);
    score--; update();
    if (score <= -1) { finishAim(); return; }
    later(spawn, 180);
  }

  field.addEventListener("click", (e) => {
    if (!gameActive || e.target.closest(".target")) return;
    score--;
    update();
    if (score <= -1) finishAim();
  });

  function spawn() {
    if (!gameActive) return;
    const old = target;
    if (old) losePoint(old);
    if (!gameActive) return;
    const x = 40 + Math.random() * Math.max(1, field.clientWidth - 80);
    const y = 50 + Math.random() * Math.max(1, field.clientHeight - 100);
    const node = document.createElement("button");
    node.className = "target";
    node.textContent = "🎯";
    node.style.left = x + "px";
    node.style.top = y + "px";
    node.setAttribute("aria-label", "мишень");
    field.appendChild(node);
    target = node;
    node.onclick = (e) => {
      e.stopPropagation();
      if (!gameActive || target !== node) return;
      target = null;
      node.classList.add("target-fade");
      later(() => node.remove(), 340);
      score++; update();
      if (score >= nextReward) { balance += 5; nextReward += 10; save(); }
      later(spawn, 220);
    };
    const life = Math.max(280, 1500 - seconds * 18);
    later(() => losePoint(node), life);
  }

  $("aimStart").onclick = () => {
    if (gameActive) {
      clearTimers();
      if (target) { target.classList.add("target-fade"); later(() => target && target.remove(), 340); }
      target = null;
      gameActive = false;
      $("aimStart").textContent = "начать";
      return;
    }
    clearTimers();
    field.querySelectorAll(".target").forEach(node => node.remove());
    gameActive = true; score = 0; seconds = 0; nextReward = 10; target = null;
    $("aimResult").hidden = true;
    update();
    $("aimIntro").textContent = "";
    $("aimStart").textContent = "остановить";
    every(() => { seconds++; update(); }, 1000);
    spawn();
  };
}
function renderShop() {
  const products = [
    {
      name: "оперативная память",
      price: 12000,
      image: "images/youcantaffordthatlmao.png"
    },
    {
      name: "процессор",
      price: 25,
      image: "images/fakecpu.png"
    },
    {
      name: "бетон",
      price: 5,
      image: "images/images.jfif"
    },
    {
      name: "видеокарта",
      price: 35,
      image: "images/ricardo.jfif"
    },
    {
      name: "подписка chatgpt",
      price: 3,
      image: "images/ch.gif"
    },
    {
      name: "дональд труп",
      price: 69,
      image: "images/trumpium.png"
    }
  ];

  const cards = products.map((p, i) =>
    `<div class="product" data-product="${i}">
      <div class="product-art">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}">`
          : `<span class="product-image-placeholder">фото товара</span>`
        }
      </div>
      <h3>${p.name}</h3>
      <p>${p.price} тенге</p>
    </div>`
  ).join("");

  panel(`<div class="shop-grid">${cards}</div>
    <div class="sub-panel">нажми на товар, чтобы купить его и добавить в корзину.</div>`);

  document.querySelectorAll(".product").forEach(card => {
    card.onclick = () => {
      const p = products[Number(card.dataset.product)];

      if (balance < p.price) {
        showModal("не хватает денег", `товар стоит ${p.price} тенге, а у тебя ${balance}.`);
        return;
      }

      balance -= p.price;
      basket[p.name] = (basket[p.name] || 0) + 1;
      save();
      card.querySelector("p").textContent = `добавлено · ${p.price} тенге`;
    };
  });
}
$("cartBtn").onclick = () => {
  const entries = Object.entries(basket);
  const body = entries.length ? entries.map(([name,count]) => `<div class="basket-item"><span>${name}</span><b>× ${count}</b></div>`).join("") : `<p>корзина пока пуста.</p>`;
  panel(`<h2>корзина</h2><div class="basket-list">${body}</div><div class="sub-panel">покупки уже оплачены и сохранены в корзине.</div>`);
};

function renderRisk() {
  panel(`<div class="play-area" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    <div class="status-line" id="riskTurn">твой ход</div>
    <div class="quiz-question" id="riskMessage">выбери действие: выстрелить в себя или в соперника.</div>
    <div id="riskCount" class="status-line">патроны: 6 · опасный: 1</div>
  </div>
  <div class="risk-actions">
    <button id="riskPlayer">стрелять в себя</button>
    <button id="riskBot">стрелять в соперника</button>
  </div>`);

  let cells = 6, turn = "player", finished = false;
  function updateCount() { $("riskCount").textContent = `патроны: ${cells} · опасный: 1`; }
  function endRisk(message, playerWon) {
    if (finished) return;
    finished = true;
    if (playerWon) { balance += 5; save(); }
    $("riskMessage").textContent = message;
    $("riskTurn").textContent = "раунд завершён";
    $("riskPlayer").disabled = true;
    $("riskBot").disabled = true;
  }
  function setTurn(nextTurn, message) {
    turn = nextTurn;
    $("riskTurn").textContent = turn === "player" ? "твой ход" : "ход соперника";
    $("riskMessage").textContent = message;
    $("riskPlayer").disabled = turn !== "player";
    $("riskBot").disabled = turn !== "player";
  }
  function resolveShot(shooter, target) {
    const hit = Math.random() < 1 / cells;
    if (hit) {
      if (target === "player") endRisk(shooter === "bot" ? "соперник выбрал стрелять в тебя и попал. ты проиграл раунд." : "ты выбрал стрелять в себя и попал. раунд проигран.", false);
      else endRisk(shooter === "bot" ? "соперник выбрал стрелять в себя и попал. ты выиграл 5 тенге." : "ты выбрал стрелять в соперника и попал. ты выиграл 5 тенге.", true);
      return;
    }
    cells--;
    updateCount();
    if (shooter === "player" && target === "player") {
      setTurn("player", "пусто. ты сохранил ход - можешь снова выбрать действие.");
    } else if (shooter === "player") {
      setTurn("bot", "пусто! теперь ход соперника.");
      later(botTurn, 800);
    } else if (target === "bot") {
      setTurn("bot", "соперник выбрал стрелять в себя. пусто - он сохраняет ход.");
      later(botTurn, 800);
    } else {
      setTurn("player", "соперник выбрал стрелять в тебя, но патрон оказался пустым. твой ход.");
    }
  }
  function botTurn() {
    if (finished || turn !== "bot") return;
    const choice = Math.random() < 0.5 ? "self" : "player";
    $("riskTurn").textContent = "ход соперника";
    $("riskMessage").textContent = `соперник выбрал ${choice === "self" ? "стр1" : "стр2"} ${choice === "self" ? "стрелять в себя" : "стрелять в тебя"}.`;
    later(() => {
      if (!finished && turn === "bot") resolveShot("bot", choice === "self" ? "bot" : "player");
    }, 650);
  }
  $("riskPlayer").onclick = () => { if (!finished && turn === "player") resolveShot("player", "player"); };
  $("riskBot").onclick = () => { if (!finished && turn === "player") resolveShot("player", "bot"); };
}
function renderAI() {
  panel(`<div class="chat-row"><input class="chat-input" id="aiInput" placeholder="напиши сообщение..."><button class="action-btn" id="aiSend">отправить</button></div><div class="sub-panel chat-answer" id="aiAnswer">gemini пока не подключён. здесь будут появляться ответы ии после добавления api.</div>`);
  $("aiSend").onclick = () => {
    const value = $("aiInput").value.trim();
    if (!value) return;
    $("aiAnswer").textContent = "твой запрос: " + value;
    $("aiInput").value = "";
  };
}

function renderReaction() {
  panel(`<div class="play-area reaction-area" id="reactionArea">нажми «играть»</div><div class="game-controls"><span id="reactionInfo">не торопись — жди зелёного цвета.</span><button class="action-btn" id="reactionStart">играть</button></div>`);
  const area = $("reactionArea");
  let phase = "idle", startAt = 0;
  $("reactionStart").onclick = () => {
    if (phase === "wait" || phase === "ready") return;
    clearTimers();
    phase = "wait";
    area.classList.remove("green");
    area.style.backgroundColor = "#ed4242";
    area.textContent = "жди зелёного...";
    $("reactionInfo").textContent = "не нажимай раньше времени";
    $("reactionStart").disabled = true;
    const waitMs = 2500 + Math.random() * 4500;
    later(() => {
      if (phase !== "wait") return;
      phase = "ready";
      area.style.backgroundColor = "#31c65c";
      area.classList.add("green");
      area.textContent = "ЖМИ!";
      startAt = performance.now();
      $("reactionInfo").textContent = "сейчас!";
    }, waitMs);
  };
  area.onclick = () => {
    if (phase === "wait") {
      phase = "idle"; clearTimers();
      area.classList.remove("green");
      area.style.backgroundColor = "#ed4242";
      area.textContent = "слишком рано!";
      $("reactionInfo").textContent = "попробуй ещё раз";
      $("reactionStart").disabled = false;
    } else if (phase === "ready") {
      const ms = performance.now() - startAt;
      phase = "idle";
      area.classList.remove("green");
      area.style.backgroundColor = "";
      area.textContent = `${Math.round(ms)} мс`;
      if (ms < 250) { balance += 2; save(); $("reactionInfo").textContent = "молниеносно! +2 тенге"; }
      else $("reactionInfo").textContent = "попробуй нажать быстрее 250 мс.";
      $("reactionStart").disabled = false;
    }
  };
}

function renderDodge() {
  panel(`<div class="play-area dodge-area" id="dodgeField"><div class="status-line" id="dodgeIntro">уворачивайся от препятствий, выходить за арену оптимально</div><button class="action-btn dodge-start" id="dodgeStart">играть</button></div><div class="game-controls"><span>время: <b id="dodgeTime">0</b> сек.</span><span>жизни: <b id="dodgeLives">3</b></span><span id="dodgeReward">награда: ожидается</span></div>`);
  const field = $("dodgeField");
  let px = field.clientWidth / 2, py = field.clientHeight / 2;
  let lives = 3, seconds = 0, last = performance.now();
  let hazards = [], raf = 0, outside = false, rewarded = false;
  const player = document.createElement("div");
  player.className = "dodge-player";

  function updatePlayer() {
    player.style.left = px + "px";
    player.style.top = py + "px";
  }

  function spawnHazard(type) {
    const w = field.clientWidth, h = field.clientHeight;
    const node = document.createElement("div");
    const item = { type, node, age: 0, hit: false, bounced: false, insideMs: 0, damageDone: false };

    if (type === "laser") {
      item.x = px;
      item.y = py;
      item.angle = Math.random() * Math.PI * 2;
      item.width = 15 + Math.random() * 17;
      node.className = "laser warning";
      node.style.width = Math.hypot(w, h) * 2.2 + "px";
      node.style.height = item.width + "px";
      node.style.left = item.x + "px";
      node.style.top = item.y + "px";
      node.style.transform = `translate(-50%, -50%) rotate(${item.angle}rad)`;
    } else {

      const rect = field.getBoundingClientRect();
      const screenW = window.innerWidth;
      const screenH = window.innerHeight;
      const margin = 65;
      const side = Math.floor(Math.random() * 4);
      if (side === 0) {
        item.x = Math.random() * screenW - rect.left;
        item.y = -margin - rect.top;
      }
      if (side === 1) {
        item.x = screenW + margin - rect.left;
        item.y = Math.random() * screenH - rect.top;
      }
      if (side === 2) {
        item.x = Math.random() * screenW - rect.left;
        item.y = screenH + margin - rect.top;
      }
      if (side === 3) {
        item.x = -margin - rect.left;
        item.y = Math.random() * screenH - rect.top;
      }

      const angle = Math.atan2(py - item.y, px - item.x);
      const speed = type === "blue" ? 1.8 : type === "black" ? 2.15 : 2.8;
      item.vx = Math.cos(angle) * speed;
      item.vy = Math.sin(angle) * speed;
      node.className = "obstacle";
      const size = type === "red" ? 48 : type === "black" ? 48 : 42;
      node.style.width = size + "px";
      node.style.height = size + "px";
      node.style.background = type === "red" ? "#e52e2e" : type === "black" ? "#000000" : "#167ee5";
      if (type === "black") node.classList.add("black-obstacle");
    }

    field.appendChild(node);
    hazards.push(item);
    if (type !== "laser") {
      node.style.left = item.x + "px";
      node.style.top = item.y + "px";
      node.style.transform = "translate(-50%, -50%)";
    }
  }

  function loseLife() {
    lives--;
    $("dodgeLives").textContent = lives;
    if (lives <= 0) {
      gameActive = false;
      cancelAnimationFrame(raf);
      $("dodgeIntro").textContent = rewarded ? "игра окончена. награда уже получена." : "игра окончена";
      $("dodgeStart").classList.remove("hidden");
      hazards.forEach(h => h.node.remove());
      hazards = [];
    }
  }

  function frame(now) {
    if (!gameActive) return;
    const dt = Math.min(40, now - last);
    last = now;
    const w = field.clientWidth, h = field.clientHeight;
    const outsideNow = px < 0 || py < 0 || px > w || py > h;

    if (outsideNow && !outside) {
      outside = true;
      $("dodgeIntro").textContent = "🐓🐓🐓🐓🐓";
    } else if (!outsideNow && outside) {
      outside = false;
      $("dodgeIntro").textContent = rewarded ? "награда получена. продолжай выживать!" : "держись до 60 секунд!";
    }

    for (const item of [...hazards]) {
      item.age += dt;
      const acceleration = 1 + seconds * 0.105;

      if (item.type === "laser") {
        const warningTime = 1500;
        const activeTime = 1050;
        const fadeTime = 750;
        if (item.age < warningTime) {
          item.node.className = "laser warning";
        } else if (item.age < warningTime + activeTime) {
          item.node.className = "laser active";
          const distance = Math.abs((px - item.x) * Math.sin(item.angle) - (py - item.y) * Math.cos(item.angle));
          if (!item.damageDone && distance < item.width / 2 + 11) {
            item.damageDone = true;
            loseLife();
            if (!gameActive) return;
          }
        } else {
          item.node.style.opacity = String(Math.max(0, 1 - (item.age - warningTime - activeTime) / fadeTime));
        }
        if (item.age > warningTime + activeTime + fadeTime) {
          item.node.remove();
          hazards = hazards.filter(h => h !== item);
        }
        continue;
      }

      if (item.type === "blue") {
        const angle = Math.atan2(py - item.y, px - item.x);
        item.vx += Math.cos(angle) * 0.025 * (dt / 16.67) * acceleration;
        item.vy += Math.sin(angle) * 0.025 * (dt / 16.67) * acceleration;
        const speed = Math.hypot(item.vx, item.vy) || 1;
        const desired = (1.8 + seconds * 0.12);
        item.vx = item.vx / speed * desired;
        item.vy = item.vy / speed * desired;
      } else {
        const factor = acceleration * (item.type === "black" ? 1.1 : 1);
        item.vx *= 1 + (factor - 1) * 0.002;
        item.vy *= 1 + (factor - 1) * 0.002;
      }

      item.x += item.vx * dt / 16.67;
      item.y += item.vy * dt / 16.67;

      if (item.type === "black") {
        const r = 24;
        const inside = item.x >= 0 && item.x <= w && item.y >= 0 && item.y <= h;
        if (inside) item.insideMs += dt;
        const touchedX = item.x < r || item.x > w - r;
        const touchedY = item.y < r || item.y > h - r;
        if (item.insideMs >= 1000 && !item.bounced && (touchedX || touchedY)) {
          if (touchedX) item.vx *= -1;
          if (touchedY) item.vy *= -1;
          item.x = Math.max(r, Math.min(w - r, item.x));
          item.y = Math.max(r, Math.min(h - r, item.y));
          item.bounced = true;
        }
      }

      item.node.style.left = item.x + "px";
      item.node.style.top = item.y + "px";

      const radius = item.type === "red" ? 26 : item.type === "black" ? 27 : 24;
      if (!item.hit && Math.hypot(px - item.x, py - item.y) < radius + 8) {
        item.hit = true;
        loseLife();
        if (!gameActive) return;
      }


      const outOfBounds = item.x < -180 || item.x > w + 180 || item.y < -180 || item.y > h + 180;
      if (item.age > 18000 || (item.type !== "blue" && outOfBounds)) {
        item.node.remove();
        hazards = hazards.filter(h => h !== item);
      }
    }

    raf = requestAnimationFrame(frame);
  }


  window.onpointermove = (e) => {
    if (!gameActive) return;
    const rect = field.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    updatePlayer();
  };

  $("dodgeStart").onclick = () => {
    clearTimers();
    cancelAnimationFrame(raf);
    hazards.forEach(h => h.node.remove());
    hazards = [];
    lives = 3; seconds = 0; rewarded = false; outside = false;
    px = field.clientWidth / 2; py = field.clientHeight / 2;
    $("dodgeLives").textContent = lives;
    $("dodgeTime").textContent = "0";
    $("dodgeReward").textContent = "награда: ожидается";
    $("dodgeIntro").textContent = "держись на арене и избегай препятствий";
    $("dodgeStart").classList.add("hidden");
    field.appendChild(player);
    updatePlayer();
    gameActive = true;
    last = performance.now();

    every(() => {
      if (!gameActive) return;
      seconds++;
      $("dodgeTime").textContent = seconds;
      if (seconds >= 60 && !rewarded) {
        rewarded = true;
        balance += 15;
        save();
        $("dodgeReward").textContent = "награда: +15 тенге получено";
        $("dodgeIntro").textContent = "минута пройдена! награда получена — игра продолжается.";
      }
    }, 1000);

    every(() => {
      if (!gameActive) return;
      const count = outside ? 5 : Math.min(5, 1 + Math.floor(seconds / 8));
      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        spawnHazard(roll < 0.34 ? "red" : roll < 0.57 ? "laser" : roll < 0.79 ? "black" : "blue");
      }
    }, 850);

    every(() => {
      if (!gameActive || !outside) return;
      for (let i = 0; i < 3; i++) {
        const roll = Math.random();
        spawnHazard(roll < 0.34 ? "red" : roll < 0.57 ? "laser" : roll < 0.79 ? "black" : "blue");
      }
    }, 170);

    raf = requestAnimationFrame(frame);
  };
}

function renderQuiz() {
  panel(`<div class="quiz-question" id="quizQuestion">готов проверить свои знания?</div><div class="quiz-options" id="quizOptions"><button id="quizStart">играть</button></div><div class="status-line" id="quizStatus">всего вопросов: ${quiz.length}</div>`);
  let index=0, answered=false;
  $("quizStart").onclick = nextQuestion;
  function nextQuestion() {
    if (index >= quiz.length) index=0;
    answered=false;
    const q=quiz[index];
    $("quizQuestion").textContent=q[0];
    $("quizOptions").innerHTML=q[1].map((a,i)=>`<button data-answer="${i}">${a}</button>`).join("");
    $("quizStatus").textContent=`вопрос ${index+1} из ${quiz.length}`;
    document.querySelectorAll("#quizOptions button").forEach(btn => btn.onclick=()=>{
      if(answered) return;
      answered=true;
      if(Number(btn.dataset.answer)===q[2]) { balance+=2; save(); $("quizStatus").textContent="верно! +2 тенге"; }
      else $("quizStatus").textContent=`неверно. правильный ответ: ${q[1][q[2]]}`;
      index++;
      const id=later(nextQuestion,900); 
    });
  }
}


save();
setMode();
