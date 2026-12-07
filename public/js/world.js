
const World = {
  width: 2400,
  height: 1800,
  cache: null,

  random(seed) {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  },

  draw(ctx) {
    if (!this.cache) {
      this.createMap();
    }

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.cache, 0, 0);
  },

  createMap() {
    const canvas = document.createElement("canvas");
    canvas.width = this.width;
    canvas.height = this.height;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    // ==================================
    // TERRENO BASE
    // ==================================

    ctx.fillStyle = "#527f45";
    ctx.fillRect(0, 0, this.width, this.height);

    // Textura de hierba
    for (let x = 0; x < this.width; x += 32) {
      for (let y = 0; y < this.height; y += 32) {
        const r = this.random(x * 13 + y * 7);

        ctx.fillStyle = r > 0.65 ? "#58864a" :
                        r < 0.18 ? "#47763f" : "#527f45";

        ctx.fillRect(x, y, 32, 32);

        if (r > 0.78) {
          ctx.fillStyle = "#709657";
          ctx.fillRect(x + 7, y + 9, 4, 4);
          ctx.fillRect(x + 19, y + 22, 4, 4);
        }
      }
    }

    // ==================================
    // RÍO DE ELDORIA
    // ==================================

    ctx.fillStyle = "#344f39";
    ctx.beginPath();
    ctx.moveTo(0, 360);
    ctx.lineTo(420, 400);
    ctx.lineTo(760, 500);
    ctx.lineTo(1100, 550);
    ctx.lineTo(1500, 520);
    ctx.lineTo(1900, 650);
    ctx.lineTo(2400, 610);
    ctx.lineTo(2400, 820);
    ctx.lineTo(1900, 850);
    ctx.lineTo(1500, 720);
    ctx.lineTo(1100, 750);
    ctx.lineTo(760, 700);
    ctx.lineTo(420, 590);
    ctx.lineTo(0, 550);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#397f9c";
    ctx.beginPath();
    ctx.moveTo(0, 370);
    ctx.lineTo(420, 410);
    ctx.lineTo(760, 510);
    ctx.lineTo(1100, 560);
    ctx.lineTo(1500, 530);
    ctx.lineTo(1900, 660);
    ctx.lineTo(2400, 620);
    ctx.lineTo(2400, 790);
    ctx.lineTo(1900, 820);
    ctx.lineTo(1500, 690);
    ctx.lineTo(1100, 720);
    ctx.lineTo(760, 670);
    ctx.lineTo(420, 560);
    ctx.lineTo(0, 520);
    ctx.closePath();
    ctx.fill();

    // Brillos del agua
    for (let i = 0; i < 100; i++) {
      const x = this.random(i + 100) * this.width;
      const y = 390 + this.random(i + 300) * 390;

      ctx.fillStyle = i % 2 === 0 ? "#65a9bd" : "#4b91ac";
      ctx.fillRect(x, y, 12 + this.random(i + 500) * 18, 3);
    }

    // Orillas de hierba
    ctx.fillStyle = "#75a451";
    for (let i = 0; i < 90; i++) {
      const x = i * 27;
      const y = 370 + Math.sin(i * 0.17) * 55;

      ctx.fillRect(x, y, 12, 8);
      ctx.fillRect(x + 10, y + 8, 8, 5);
    }

    // ==================================
    // PUENTE DE PIEDRA
    // ==================================

    this.drawBridge(ctx, 1080, 490);

    // ==================================
    // CAMINOS
    // ==================================

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Bordes del camino
    ctx.strokeStyle = "#806b4b";
    ctx.lineWidth = 94;
    ctx.beginPath();
    ctx.moveTo(1100, 510);
    ctx.lineTo(1080, 680);
    ctx.lineTo(1200, 900);
    ctx.lineTo(1430, 1050);
    ctx.lineTo(1800, 1100);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(1200, 900);
    ctx.lineTo(900, 1080);
    ctx.lineTo(600, 1250);
    ctx.stroke();

    // Interior de los caminos
    ctx.strokeStyle = "#c1a477";
    ctx.lineWidth = 78;
    ctx.beginPath();
    ctx.moveTo(1100, 510);
    ctx.lineTo(1080, 680);
    ctx.lineTo(1200, 900);
    ctx.lineTo(1430, 1050);
    ctx.lineTo(1800, 1100);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(1200, 900);
    ctx.lineTo(900, 1080);
    ctx.lineTo(600, 1250);
    ctx.stroke();

    // Pequeñas piedras en los caminos
    for (let i = 0; i < 120; i++) {
      const x = this.random(i + 700) * this.width;
      const y = this.random(i + 900) * this.height;

      ctx.fillStyle = "#d1bb91";
      ctx.fillRect(x, y, 5, 4);
    }

    // ==================================
    // PLAZA CENTRAL
    // ==================================

    ctx.fillStyle = "#78684b";
    ctx.beginPath();
    ctx.arc(1200, 900, 185, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#c2ad83";
    ctx.beginPath();
    ctx.arc(1200, 900, 173, 0, Math.PI * 2);
    ctx.fill();

    // Baldosas
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8;
      const x = 1200 + Math.cos(angle) * 120;
      const y = 900 + Math.sin(angle) * 120;

      ctx.fillStyle = "#ad9973";
      ctx.fillRect(x, y, 25, 16);
    }

    // Fuente
    ctx.fillStyle = "#777b75";
    ctx.fillRect(1150, 850, 100, 100);

    ctx.fillStyle = "#a3a99a";
    ctx.fillRect(1158, 858, 84, 84);

    ctx.fillStyle = "#438aa1";
    ctx.fillRect(1168, 868, 64, 64);

    ctx.fillStyle = "#80c6d0";
    ctx.fillRect(1180, 880, 40, 35);

    // ==================================
    // EDIFICIOS
    // ==================================

    this.drawHouse(ctx, 960, 760, "#a85d43", "TABERNA");
    this.drawHouse(ctx, 1350, 760, "#947348", "TIENDA");
    this.drawHouse(ctx, 960, 1040, "#8d6048", "CASA");
    this.drawHouse(ctx, 1360, 1040, "#a47d4e", "CASA");

    // Edificio del norte
    this.drawHouse(ctx, 1510, 370, "#9d7048", "MOLINO");

    // ==================================
    // BOSQUE
    // ==================================

    // Bosque occidental
    this.drawForestArea(ctx, 80, 850, 470, 850, 65, 1100);

    // Bosque oriental
    this.drawForestArea(ctx, 1900, 900, 450, 820, 65, 1300);

    // Bosque superior
    this.drawForestArea(ctx, 100, 70, 850, 230, 75, 1500);

    // Bosque inferior
    this.drawForestArea(ctx, 650, 1450, 1050, 280, 85, 1800);

    // Árboles individuales
    for (let i = 0; i < 100; i++) {
      const x = 80 + this.random(i + 2000) * 2240;
      const y = 80 + this.random(i + 3000) * 1640;

      if (Math.hypot(x - 1200, y - 900) < 280) continue;
      if (y > 350 && y < 800 && x < 2100) continue;

      this.drawTree(ctx, x, y, i);
    }

    // ==================================
    // ROCAS Y FLORES
    // ==================================

    for (let i = 0; i < 100; i++) {
      const x = this.random(i + 4000) * this.width;
      const y = this.random(i + 5000) * this.height;

      if (Math.hypot(x - 1200, y - 900) < 230) continue;

      this.drawRock(ctx, x, y);
    }

    for (let i = 0; i < 180; i++) {
      const x = this.random(i + 6000) * this.width;
      const y = this.random(i + 7000) * this.height;

      if (Math.hypot(x - 1200, y - 900) < 200) continue;
      if (y > 350 && y < 800 && x < 2100) continue;

      this.drawFlower(ctx, x, y, i);
    }

    // ==================================
    // SEÑALES DEL MUNDO
    // ==================================

    this.drawSign(ctx, 900, 1160, "BOSQUE");
    this.drawSign(ctx, 1740, 1100, "CAMINO");

    // Nombre de la región
    ctx.font = "bold 30px Georgia";
    ctx.textAlign = "center";
    ctx.fillStyle = "#203b24";
    ctx.fillText("BOSQUE DE ELDORIA", 1200, 170);

    ctx.fillStyle = "#e3e5b7";
    ctx.fillText("BOSQUE DE ELDORIA", 1200, 166);

    this.cache = canvas;
  },

  drawTree(ctx, x, y, seed) {
    const size = 25 + this.random(seed + 9000) * 14;

    // Sombra
    ctx.fillStyle = "#263b28";
    ctx.fillRect(x - size + 5, y + 13, size * 2, 12);

    // Tronco
    ctx.fillStyle = "#62432c";
    ctx.fillRect(x - 6, y, 12, 27);

    // Copa
    ctx.fillStyle = "#254d2c";
    ctx.fillRect(x - size, y - size, size * 2, size * 1.5);

    ctx.fillStyle = "#34703a";
    ctx.fillRect(x - size + 5, y - size - 7, size * 2 - 10, size);

    ctx.fillStyle = "#4b8944";
    ctx.fillRect(x - size + 12, y - size + 2, size, size - 5);

    ctx.fillStyle = "#659b4c";
    ctx.fillRect(x - 5, y - size + 5, 12, 8);
  },

  drawForestArea(ctx, x, y, width, height, count, seed) {
    for (let i = 0; i < count; i++) {
      const tx = x + this.random(seed + i * 2) * width;
      const ty = y + this.random(seed + i * 3) * height;

      if (Math.hypot(tx - 1200, ty - 900) < 260) continue;

      this.drawTree(ctx, tx, ty, seed + i);
    }
  },

  drawHouse(ctx, x, y, roofColor, label) {
    // Sombra
    ctx.fillStyle = "#293b28";
    ctx.fillRect(x - 5, y + 78, 140, 25);

    // Paredes
    ctx.fillStyle = "#6d513a";
    ctx.fillRect(x, y + 20, 125, 75);

    ctx.fillStyle = "#d0b38b";
    ctx.fillRect(x + 7, y + 25, 111, 63);

    // Tejado
    ctx.fillStyle = "#593d30";
    ctx.fillRect(x - 12, y + 7, 150, 30);

    ctx.fillStyle = roofColor;
    ctx.fillRect(x - 7, y, 140, 29);

    ctx.fillRect(x + 5, y - 8, 115, 10);

    // Tejas
    ctx.fillStyle = "#6d4c37";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(x + i * 21, y + 8, 10, 5);
    }

    // Puerta
    ctx.fillStyle = "#563b29";
    ctx.fillRect(x + 49, y + 48, 28, 47);

    ctx.fillStyle = "#c2a16b";
    ctx.fillRect(x + 68, y + 69, 4, 4);

    // Ventanas
    ctx.fillStyle = "#426e7a";
    ctx.fillRect(x + 15, y + 45, 22, 20);
    ctx.fillRect(x + 90, y + 45, 22, 20);

    ctx.fillStyle = "#d5d0a1";
    ctx.fillRect(x + 24, y + 45, 4, 20);
    ctx.fillRect(x + 15, y + 53, 22, 4);

    ctx.fillRect(x + 99, y + 45, 4, 20);
    ctx.fillRect(x + 90, y + 53, 22, 4);

    // Cartel
    if (label) {
      ctx.fillStyle = "#5b422e";
      ctx.fillRect(x + 35, y - 28, 55, 20);

      ctx.font = "bold 8px Arial";
      ctx.textAlign = "center";
      ctx.fillStyle = "#f4e3b8";
      ctx.fillText(label, x + 62, y - 15);
    }
  },

  drawBridge(ctx, x, y) {
    // Base de piedra
    ctx.fillStyle = "#554c40";
    ctx.fillRect(x - 25, y - 20, 100, 130);

    ctx.fillStyle = "#a99b7c";
    ctx.fillRect(x - 18, y - 15, 86, 120);

    // Baldosas
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#c5b796" : "#9f947a";
      ctx.fillRect(x - 15 + i * 17, y - 10, 14, 110);
    }

    // Barandillas
    ctx.fillStyle = "#624a31";
    ctx.fillRect(x - 25, y - 18, 10, 125);
    ctx.fillRect(x + 65, y - 18, 10, 125);

    for (let i = 0; i < 5; i++) {
      ctx.fillRect(x - 27, y - 18 + i * 29, 100, 5);
    }
  },

  drawRock(ctx, x, y) {
    ctx.fillStyle = "#555e54";
    ctx.fillRect(x, y, 20, 14);

    ctx.fillStyle = "#818a7b";
    ctx.fillRect(x + 4, y - 5, 11, 12);

    ctx.fillStyle = "#a3a996";
    ctx.fillRect(x + 6, y - 4, 5, 4);
  },

  drawFlower(ctx, x, y, seed) {
    const colors = ["#e6c45f", "#df8290", "#e7e1cf", "#a68bd3"];
    const color = colors[Math.floor(this.random(seed + 8000) * colors.length)];

    ctx.fillStyle = "#36723b";
    ctx.fillRect(x + 2, y + 4, 3, 8);

    ctx.fillStyle = color;
    ctx.fillRect(x, y, 5, 5);
    ctx.fillRect(x + 5, y + 3, 4, 4);
  },

  drawSign(ctx, x, y, label) {
    ctx.fillStyle = "#65442c";
    ctx.fillRect(x, y, 7, 38);

    ctx.fillStyle = "#8b623b";
    ctx.fillRect(x - 25, y - 18, 58, 23);

    ctx.fillStyle = "#e2c995";
    ctx.font = "bold 8px Arial";
    ctx.textAlign = "center";
    ctx.fillText(label, x + 4, y - 4);
  }
};
