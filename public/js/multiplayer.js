
const Multiplayer = {
  socket: null,
  myId: null,
  players: [],

  connect(name) {
    return new Promise((resolve, reject) => {
      this.socket = io();

      this.socket.on("connect", () => {
        this.socket.emit("joinGame", { name });
      });

      this.socket.on("init", data => {
        this.myId = data.id;
        resolve(data);
      });

      this.socket.on("connect_error", () => {
        reject(new Error("No se pudo conectar al servidor."));
      });

      this.socket.on("worldState", players => {
        this.players = players;
      });

      this.socket.on("onlineCount", count => {
        const element = document.getElementById("onlineCount");
        if (element) element.textContent = count;
      });
    });
  },

  sendInput(x, y) {
    if (!this.socket || !this.socket.connected) return;

    this.socket.emit("input", { x, y });
  },

  getPlayers() {
    return this.players;
  }
};
