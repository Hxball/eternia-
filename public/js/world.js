
const World = {
  width: 2400,
  height: 1800,

  draw(ctx) {
    // Hierba
    ctx.fillStyle = "#477442";
    ctx.fillRect(0, 0, this.width, this.height);

    // Manchas de hierba
    for (let x = 0; x < this.width; x += 80) {
      for (let y = 0; y < this.height; y += 80) {
        const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const value = seed - Math.floor(seed);

        ctx.fillStyle = value > 0.5 ? "#4c7b46" : "#416b3e";
        ctx.fillRect(x + 10, y + 10, 35, 25);
      }
    }

    // Río
    ctx.fillStyle = "#367d9b";
    ctx.beginPath();
    ctx.moveTo(0, 350);
    ctx.lineTo(500, 400);
    ctx.lineTo(900, 520);
    ctx.lineTo(1400, 480);
    ctx.lineTo(1900, 650);
    ctx.lineTo(2400, 600);
    ctx.lineTo(2400, 760);
    ctx.lineTo(1900, 810);
    ctx.lineTo(1400, 640);
    ctx.lineTo(900, 680);
    ctx.lineTo(500, 560);
    ctx.lineTo(0, 510);
    ctx.closePath();
    ctx.fill();

    // Camino
    ctx.strokeStyle = "#b5a078";
    ctx.lineWidth = 75;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(1200, 900);
    ctx.lineTo(1100, 700);
    ctx.lineTo(900, 600);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(1200, 900);
    ctx.lineTo(1450, 1050);
    ctx.lineTo(1800, 1100);
    ctx.stroke();

    // Plaza
    ctx.fillStyle = "#bba77c";
    ctx.beginPath();
    ctx.arc(1200, 900, 170, 0, Math.PI * 2);
    ctx.fill();

    // Fuente
    ctx.fillStyle = "#7e9f9e";
    ctx.beginPath();
    ctx.arc(1200, 900, 35, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#a9d2d1";
    ctx.beginPath();
    ctx.arc(1200, 900, 23, 0, Math.PI * 2);
    ctx.fill();

    // Casas
    this.drawHouse(ctx, 970, 790, "#91613f");
    this.drawHouse(ctx, 1360, 780, "#a17b4c");
    this.drawHouse(ctx, 970, 1030, "#8a5940");
    this.drawHouse(ctx, 1380, 1030, "#9d7046");

    // Árboles decorativos
    for (let i = 0; i < 170; i++) {
      const x = (Math.sin(i * 127.1) * 0.5 + 0.5) * this.width;
      const y = (Math.sin(i * 311.7) * 0.5 + 0.5) * this.height;

      // Dejar libre la plaza
      if (Math.hypot(x - 1200, y - 900) < 260) continue;

      // Dejar libre la zona del río
      if (y > 340 && y < 820 && x < 2100) continue;

      this.drawTree(ctx, x, y);
    }

    // Rocas
    for (let i = 0; i < 55; i++) {
      const x = (Math.sin(i * 91.3) * 0.5 + 0.5) * this.width;
      const y = (Math.cos(i * 37.9) * 0.5 + 0.5) * this.height;

      ctx.fillStyle = "#777b6d";
      ctx.fillRect(x, y, 22, 16);
      ctx.fillStyle = "#999c8b";
      ctx.fillRect(x + 4, y + 3, 10, 5);
    }
  },

  drawHouse(ctx, x, y, color) {
    ctx.fillStyle = "#60452e";
    ctx.fillRect(x, y + 30, 105, 75);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 35);
    ctx.lineTo(x + 52, y - 15);
    ctx.lineTo(x + 117, y + 35);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#3b3024";
    ctx.fillRect(x + 40, y + 65, 25, 40);
  },

  drawTree(ctx, x, y) {
    ctx.fillStyle = "#65452e";
    ctx.fillRect(x - 6, y + 12, 12, 25);

    ctx.fillStyle = "#254d2c";
    ctx.fillRect(x - 24, y - 15, 48, 38);

    ctx.fillStyle = "#36713b";
    ctx.fillRect(x - 18, y - 22, 36, 25);

    ctx.fillStyle = "#4d8846";
    ctx.fillRect(x - 8, y - 20, 15, 12);
  }
};
