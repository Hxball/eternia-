
const PlayerRenderer = {
  draw(ctx, player, isLocal) {
    const x = player.x;
    const y = player.y;

    // Sombra
    ctx.fillStyle = "#17221788";
    ctx.fillRect(x - 13, y + 13, 26, 7);

    // Cuerpo
    ctx.fillStyle = isLocal ? "#d7d9d2" : "#d7bd83";
    ctx.fillRect(x - 10, y - 4, 20, 21);

    // Cabeza
    ctx.fillStyle = "#e7bb91";
    ctx.fillRect(x - 8, y - 17, 16, 15);

    // Pelo
    ctx.fillStyle = "#493729";
    ctx.fillRect(x - 9, y - 19, 18, 6);

    // Brazos
    ctx.fillStyle = "#bd9b73";
    ctx.fillRect(x - 15, y, 5, 14);
    ctx.fillRect(x + 10, y, 5, 14);

    // Piernas
    ctx.fillStyle = "#303b4b";
    ctx.fillRect(x - 9, y + 16, 7, 9);
    ctx.fillRect(x + 2, y + 16, 7, 9);

    // Nombre
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = "#111";
    ctx.fillText(player.name, x + 1, y - 27);
    ctx.fillStyle = isLocal ? "#e9f3bd" : "#ffffff";
    ctx.fillText(player.name, x, y - 28);
  }
};
