// Schematic classroom models. Particle sizes and distances are illustrative.
const diagrams = (() => {
  const ink = "#30242d";
  const accent = "#741b47";
  const waterBlue = "#246087";
  const teal = "#21695f";
  const gold = "#a56312";

  function prepare(canvas) {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return null;
    const ratio = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx, width, height };
  }

  function circle(ctx, x, y, radius, color, label = "") {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (label) {
      ctx.fillStyle = "#fff";
      ctx.font = `700 ${Math.max(11, radius)}px system-ui`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x, y);
    }
  }

  function arrow(ctx, x, y, dx, dy, color = ink) {
    const angle = Math.atan2(dy, dx);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.lineTo(x + dx - 7 * Math.cos(angle - .5), y + dy - 7 * Math.sin(angle - .5));
    ctx.moveTo(x + dx, y + dy);
    ctx.lineTo(x + dx - 7 * Math.cos(angle + .5), y + dy - 7 * Math.sin(angle + .5));
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.7;
    ctx.stroke();
  }

  function draw(canvas, type) {
    const surface = prepare(canvas);
    if (!surface) return;
    const { ctx, width, height } = surface;
    if (type === "particle-model") {
      const gap = 12;
      const boxWidth = (width - gap * 4) / 3;
      const boxHeight = height - 54;
      const radius = Math.max(3, Math.min(7, boxWidth / 15));
      const arrangements = [
        [[.32,.52],[.5,.52],[.68,.52],[.32,.68],[.5,.68],[.68,.68],[.32,.84],[.5,.84],[.68,.84]],
        [[.25,.48],[.43,.55],[.65,.47],[.31,.67],[.54,.69],[.73,.67],[.22,.83],[.46,.86],[.66,.86]],
        [[.16,.14],[.55,.12],[.83,.24],[.34,.37],[.66,.47],[.15,.66],[.48,.70],[.82,.70],[.58,.88]],
      ];
      ["Solid", "Liquid", "Gas"].forEach((name, i) => {
        const left = gap + i * (boxWidth + gap);
        ctx.fillStyle = "#f7eaf0";
        ctx.fillRect(left, 14, boxWidth, boxHeight);
        ctx.strokeStyle = accent;
        ctx.strokeRect(left, 14, boxWidth, boxHeight);
        arrangements[i].forEach(([x, y]) => circle(ctx, left + x * boxWidth, 14 + y * boxHeight, radius, accent));
        ctx.font = "700 13px system-ui";
        ctx.textAlign = "center";
        ctx.fillStyle = ink;
        ctx.fillText(name, left + boxWidth / 2, height - 20);
      });
      return;
    }
    if (type === "graduated-cylinder") {
      const left = width * .29, right = width * .62, bottom = height - 35;
      const top = 25, range = bottom - top;
      const meniscus = bottom - range * .6;
      ctx.fillStyle = "#c4e7f4";
      ctx.beginPath();
      ctx.moveTo(left, meniscus - 8);
      ctx.quadraticCurveTo((left + right) / 2, meniscus + 8, right, meniscus - 8);
      ctx.lineTo(right, bottom);
      ctx.lineTo(left, bottom);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(left, bottom);
      ctx.lineTo(right, bottom);
      ctx.lineTo(right, top);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(left - 15, bottom + 6);
      ctx.lineTo(right + 15, bottom + 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(left, meniscus - 8);
      ctx.quadraticCurveTo((left + right) / 2, meniscus + 8, right, meniscus - 8);
      ctx.stroke();
      ctx.font = "12px system-ui";
      ctx.fillStyle = ink;
      ctx.textAlign = "right";
      for (let amount = 10; amount <= 100; amount += 10) {
        const y = bottom - range * amount / 100;
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(left + (amount % 20 ? 7 : 15), y);
        ctx.stroke();
        if (amount % 20 === 0) ctx.fillText(String(amount), left - 7, y + 4);
      }
      ctx.textAlign = "center";
      ctx.font = "700 13px system-ui";
      ctx.fillText("mL", (left + right) / 2, top - 7);
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = teal;
      ctx.beginPath();
      ctx.moveTo((left + right) / 2, meniscus);
      ctx.lineTo(width - 8, meniscus);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = teal;
      ctx.textAlign = "left";
      ctx.fillText("60 mL", right + 7, meniscus - 8);
      ctx.font = "12px system-ui";
      ctx.fillText("Eye level", right + 7, meniscus + 15);
      return;
    }
    if (type === "student-compression") {
      const positions = [[.2,.18],[.7,.2],[.42,.4],[.78,.42],[.16,.58],[.56,.65],[.3,.83],[.76,.83]];
      const base = height - 25;
      const chamberWidth = Math.min(width * .28, 150);
      const chamberHeight = Math.max(60, height - 90);
      const initialRadius = Math.min(8, chamberWidth / 16);
      for (const [i, scale] of [1, .55].entries()) {
        const center = width * (i ? .75 : .25);
        const left = center - chamberWidth / 2;
        const plunger = base - chamberHeight * scale;
        ctx.fillStyle = "#f7eaf0";
        ctx.fillRect(left, plunger, chamberWidth, base - plunger);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(left, base - chamberHeight, chamberWidth, chamberHeight);
        ctx.fillStyle = ink;
        ctx.fillRect(left, plunger - 4, chamberWidth, 8);
        ctx.fillRect(center - 3, 28, 6, plunger - 28);
        ctx.fillRect(center - 22, 24, 44, 5);
        for (const [x, y] of positions) circle(ctx, left + x * chamberWidth, plunger + 6 + y * (base - plunger - 12), initialRadius * scale, accent);
        ctx.textAlign = "center";
        ctx.font = "700 13px system-ui";
        ctx.fillStyle = ink;
        ctx.fillText(i ? "After · student drawing" : "Before", center, 15);
      }
      arrow(ctx, width * .46, height * .53, width * .08, 0, gold);
      return;
    }
    const radius = Math.min(width / 17, height / 11, 17);
    const x = column => width * (.17 + column * .22);
    const y = row => height * (.19 + row * .30);
    if (type === "ionic" || type === "metal" || type === "steel") {
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
          const ion = type === "ionic" && (row + col) % 2;
          const label = type === "steel" ? "Fe" : ion ? "−" : "+";
          circle(ctx, x(col), y(row), radius, ion ? gold : accent, label);
        }
      }
      if (type === "metal") {
        for (const [col, row] of [[.5, .5], [1.5, .5], [2.5, 1.5], [.5, 1.5]]) {
          circle(ctx, x(col), y(row), radius * .53, teal, "−");
          arrow(ctx, x(col) + radius * .65, y(row), radius, 0, teal);
        }
      }
      if (type === "steel") {
        for (const [col, row] of [[.5, .5], [2.5, 1.5]]) circle(ctx, x(col), y(row), radius * .58, gold, "C");
      }
      return;
    }
    if (type === "molecular") {
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
          const mx = width * (.19 + col * .30);
          const my = height * (.29 + row * .42);
          circle(ctx, mx - radius * .57, my, radius * .85, accent);
          circle(ctx, mx + radius * .65, my, radius * .63, teal);
          if (col < 2) {
            ctx.beginPath();
            ctx.setLineDash([3, 4]);
            ctx.moveTo(mx + radius * 1.4, my);
            ctx.lineTo(mx + width * .30 - radius * 1.5, my);
            ctx.strokeStyle = gold;
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }
      return;
    }
    // Water particles at a surface and in the interior. Arrows show attraction.
    const waterRadius = Math.min(width / 15, height / 12, 18);
    ctx.fillStyle = "#dfedf8";
    ctx.fillRect(0, height * .23, width, height * .77);
    ctx.strokeStyle = waterBlue;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, height * .23);
    ctx.lineTo(width, height * .23);
    ctx.stroke();
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 5; col++) {
        circle(ctx, width * (.12 + .19 * col), height * (.29 + .27 * row), waterRadius, waterBlue);
      }
    }
    const center = width * .5;
    const top = height * .29;
    const interior = height * .56;
    arrow(ctx, center, top + waterRadius, 0, height * .15, gold);
    arrow(ctx, center - waterRadius, top, -width * .12, 0, gold);
    arrow(ctx, center + waterRadius, top, width * .12, 0, gold);
    arrow(ctx, center, interior - waterRadius, 0, -height * .12, teal);
    arrow(ctx, center, interior + waterRadius, 0, height * .12, teal);
    arrow(ctx, center - waterRadius, interior, -width * .12, 0, teal);
    arrow(ctx, center + waterRadius, interior, width * .12, 0, teal);
  }

  function compression(canvas, volume, pressures = null) {
    const surface = prepare(canvas);
    if (!surface) return;
    const { ctx, width, height } = surface;
    const area = (width - 34) / 2;
    const top = 62;
    const boxHeight = height - top - 38;
    const radius = Math.max(3, Math.min(9, area / 27, boxHeight / 15));
    const positions = [[.19,.19],[.67,.18],[.37,.39],[.82,.40],[.16,.58],[.57,.62],[.32,.83],[.77,.83]];
    for (const [index, amount] of [30, volume].entries()) {
      const left = 10 + index * (area + 14);
      const boxWidth = area * amount / 40;
      ctx.font = "700 15px system-ui";
      ctx.fillStyle = ink;
      ctx.textAlign = "left";
      ctx.fillText(`${index ? "B" : "A"} · ${amount} mL`, left, 28);
      if (pressures) {
        ctx.font = "700 14px system-ui";
        ctx.fillStyle = teal;
        ctx.fillText(`${pressures[index]} kPa`, left, 48);
      }
      ctx.fillStyle = "#f7eaf0";
      ctx.fillRect(left, top, boxWidth, boxHeight);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(left, top, boxWidth, boxHeight);
      positions.forEach(([px, py], i) => {
        const cx = left + 2 * radius + px * (boxWidth - 4 * radius);
        const cy = top + boxHeight * py;
        circle(ctx, cx, cy, radius, accent);
        arrow(ctx, cx, cy, Math.cos(i * 2.4) * radius * 1.9, Math.sin(i * 2.4) * radius * 1.9);
      });
    }
    ctx.fillStyle = ink;
    ctx.font = "13px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Eight same-sized particles in each box · equal temperature", width / 2, height - 12);
  }

  return { draw, compression };
})();
