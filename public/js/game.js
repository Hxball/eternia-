
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const loginScreen = document.getElementById("loginScreen");
const gameUI = document.getElementById("gameUI");
const nameInput = document.getElementById("playerName");
const joinButton = document.getElementById("joinButton");
const loginError = document.getElementById("loginError");

let camera = { x: 0, y: 0 };
let worldReady = false;
let lastInputX = 0;
let lastInputY = 0;

const keys = {};

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();

  if (
    ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)
  ) {
    event.preventDefault();
  }

  keys[key] = true;
});

window.addEventListener("keyup", event => {
  keys[event.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {
  Object.keys(keys).forEach(key => keys[key] = false);
  sendMovement();
});

function getMovement() {
  let x = 0;
  let y = 0;

  if (keys["w"] || keys["arrowup"]) y -= 1;
  if (keys["s"] || keys["arrowdown"]) y += 1;
  if (keys["a"] || keys["arrowleft"]) x -= 1;
  if (keys["d"] || keys["arrowright"]) x += 1;

  const length = Math.hypot(x, y);

  if (length > 1) {
    x /= length;
    y /= length;
  }

  return { x, y };
}

function sendMovement() {
  const movement = getMovement();

  if (
    movement.x !== lastInputX ||
    movement.y !== lastInputY
  ) {
    lastInputX = movement.x;
    lastInputY = movement.y;

    Multiplayer.sendInput(movement.x, movement.y);
  }
}

function update() {
  if (!worldReady) return;

  sendMovement();

  const players = Multiplayer.getPlayers();
  const me = players.find(p => p.id === Multiplayer.myId);

  if (me) {
    const screenWidth = canvas.clientWidth;
    const screenHeight = canvas.clientHeight;

    camera.x = me.x - screenWidth / 2;
    camera.y = me.y - screenHeight / 2;

    camera.x = Math.max(
      0,
      Math.min(World.width - screenWidth, camera.x)
    );

    camera.y = Math.max(
      0,
      Math.min(World.height - screenHeight, camera.y)
    );
  }
}

function render() {
  if (!worldReady) return;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(-camera.x, -camera.y);

  World.draw(ctx);

  const players = Multiplayer.getPlayers();

  // Dibujar jugadores ordenados por su posición vertical
  const sortedPlayers = [...players].sort((a, b) => a.y - b.y);

  for (const player of sortedPlayers) {
    PlayerRenderer.draw(
      ctx,
      player,
      player.id === Multiplayer.myId
    );
  }

  ctx.restore();

  requestAnimationFrame(render);
}

async function startGame() {
  const name = nameInput.value.trim();

  if (!name) {
    loginError.textContent = "Escribe un nombre para continuar.";
    return;
  }

  joinButton.disabled = true;
  joinButton.textContent = "CONECTANDO...";
  loginError.textContent = "";

  try {
    await Multiplayer.connect(name);

    document.getElementById("hudName").textContent = name;

    loginScreen.classList.add("hidden");
    gameUI.classList.remove("hidden");

    resizeCanvas();

    worldReady = true;

    requestAnimationFrame(render);

    setInterval(update, 50);

  } catch (error) {
    loginError.textContent = error.message || "Error al conectar.";
    joinButton.disabled = false;
    joinButton.textContent = "ENTRAR AL MUNDO";
  }
}

joinButton.addEventListener("click", startGame);

nameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    startGame();
  }
});

resizeCanvas();
