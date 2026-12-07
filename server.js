
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Configuración del mundo
const WORLD_WIDTH = 2400;
const WORLD_HEIGHT = 1800;
const PLAYER_SPEED = 190;
const TICK_RATE = 50;

app.use(express.static("public"));

const players = new Map();

function createPlayer(id, name) {
  return {
    id,
    name,
    x: 1200 + (Math.random() * 100 - 50),
    y: 900 + (Math.random() * 100 - 50),
    directionX: 0,
    directionY: 0,
    moving: false
  };
}

function getWorldState() {
  return Array.from(players.values()).map(player => ({
    id: player.id,
    name: player.name,
    x: player.x,
    y: player.y,
    moving: player.moving
  }));
}

io.on("connection", socket => {
  console.log("Jugador conectado:", socket.id);

  socket.on("joinGame", data => {
    const name = String(data?.name || "Aventurero")
      .trim()
      .slice(0, 16);

    if (players.has(socket.id)) return;

    const player = createPlayer(socket.id, name || "Aventurero");
    players.set(socket.id, player);

    socket.emit("init", {
      id: socket.id,
      worldWidth: WORLD_WIDTH,
      worldHeight: WORLD_HEIGHT
    });

    io.emit("worldState", getWorldState());
    io.emit("onlineCount", players.size);

    console.log(name, "ha entrado en ETERNIA");
  });

  socket.on("input", data => {
    const player = players.get(socket.id);
    if (!player || !data) return;

    let x = Number(data.x) || 0;
    let y = Number(data.y) || 0;

    // Limitar las direcciones recibidas
    x = Math.max(-1, Math.min(1, x));
    y = Math.max(-1, Math.min(1, y));

    // Evitar que el movimiento diagonal sea más rápido
    const length = Math.hypot(x, y);

    if (length > 1) {
      x /= length;
      y /= length;
    }

    player.directionX = x;
    player.directionY = y;
    player.moving = x !== 0 || y !== 0;
  });

  socket.on("disconnect", () => {
    if (players.delete(socket.id)) {
      io.emit("worldState", getWorldState());
      io.emit("onlineCount", players.size);
    }

    console.log("Jugador desconectado:", socket.id);
  });
});

// Movimiento de los jugadores
setInterval(() => {
  const delta = TICK_RATE / 1000;

  for (const player of players.values()) {
    if (!player.moving) continue;

    player.x += player.directionX * PLAYER_SPEED * delta;
    player.y += player.directionY * PLAYER_SPEED * delta;

    // Límites del mapa
    player.x = Math.max(20, Math.min(WORLD_WIDTH - 20, player.x));
    player.y = Math.max(20, Math.min(WORLD_HEIGHT - 20, player.y));
  }

  io.emit("worldState", getWorldState());
}, TICK_RATE);

server.listen(PORT, () => {
  console.log(`ETERNIA funcionando en el puerto ${PORT}`);
});
