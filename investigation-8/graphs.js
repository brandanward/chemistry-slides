const graphs = (() => {
  const colors = {
    ink: "#30242d", muted: "#695565", grid: "#e9dce4", axis: "#a68a9b",
    accent: "#741b47", teal: "#21695f", gold: "#a56312",
  };

  const phaseEdges = {
    sublimation: [[0, 9], [30, 40]],
    melting: [[30, 40], [55, 150]],
    vaporization: [[30, 40], [120, 112]],
  };

  function xAtPressure(edge, pressure) {
    const [[x1, y1], [x2, y2]] = edge;
    return x1 + (pressure - y1) * (x2 - x1) / (y2 - y1);
  }

  function phaseAt(temperature, pressure) {
    const near = (a, b) => Math.abs(a - b) < 0.03;
    if (near(temperature, 30) && near(pressure, 40)) return "Triple point · solid, liquid, and gas";
    if (pressure < 40) {
      const boundary = xAtPressure(phaseEdges.sublimation, pressure);
      if (near(temperature, boundary)) return "Solid–gas boundary";
      return temperature < boundary ? "Solid" : "Gas";
    }
    const melting = xAtPressure(phaseEdges.melting, pressure);
    const boiling = xAtPressure(phaseEdges.vaporization, pressure);
    if (near(temperature, melting)) return "Solid–liquid boundary";
    if (near(temperature, boiling)) return "Liquid–gas boundary";
    if (temperature < melting) return "Solid";
    return temperature < boiling ? "Liquid" : "Gas";
  }

  function modelAt(points, time) {
    const next = points.findIndex(([t]) => t > time);
    const end = next < 0 ? points.length - 1 : Math.max(1, next);
    const [a, b] = [points[end - 1], points[end]];
    const fraction = Math.max(0, Math.min(1, (time - a[0]) / (b[0] - a[0])));
    return { temperature: a[1] + fraction * (b[1] - a[1]), segment: end - 1 };
  }

  function ticks(min, max, increment) {
    const values = [];
    for (let n = Math.ceil(min / increment); n <= Math.floor(max / increment); n++) {
      values.push(n * increment);
    }
    return values;
  }

  function niceStep(span) {
    const raw = span / 6;
    const order = 10 ** Math.floor(Math.log10(raw));
    return [1, 2, 5, 10].find(value => value >= raw / order) * order;
  }

  function setup(canvas, xRange, yRange) {
    const bounds = canvas.getBoundingClientRect();
    const width = bounds.width;
    const height = bounds.height;
    if (width < 140 || height < 120) return null;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
    const targetWidth = Math.round(width * pixelRatio);
    const targetHeight = Math.round(height * pixelRatio);
    if (canvas.width !== targetWidth) canvas.width = targetWidth;
    if (canvas.height !== targetHeight) canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const large = width > 455;
    const box = { left: large ? 62 : 52, right: width - 14, top: 13, bottom: height - 42 };
    const [xmin, xmax] = xRange;
    const [ymin, ymax] = yRange;
    const x = value => box.left + (value - xmin) / (xmax - xmin) * (box.right - box.left);
    const y = value => box.bottom - (value - ymin) / (ymax - ymin) * (box.bottom - box.top);

    function line(points, color, thickness = 2, dash = []) {
      ctx.beginPath();
      points.forEach(([a, b], index) => {
        if (index === 0) ctx.moveTo(x(a), y(b));
        else ctx.lineTo(x(a), y(b));
      });
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.lineJoin = "round";
      ctx.setLineDash(dash);
      ctx.stroke();
      ctx.restore();
    }
    function text(value, xp, yp, options = {}) {
      const { align = "center", weight = "500", size = large ? 14 : 12, color = colors.ink } = options;
      ctx.font = `${weight} ${size}px system-ui, sans-serif`;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.fillStyle = color;
      ctx.fillText(value, xp, yp);
    }
    function polygon(points, color) {
      ctx.beginPath();
      points.forEach(([a, b], index) => {
        if (index === 0) ctx.moveTo(x(a), y(b));
        else ctx.lineTo(x(a), y(b));
      });
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }
    function dot(a, b, color, radius = 5) {
      ctx.beginPath();
      ctx.arc(x(a), y(b), radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    function axes(xStep, yStep, xlabel, ylabel) {
      const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
      for (const tick of ticks(xmin, xmax, xStep)) {
        line([[tick, ymin], [tick, ymax]], colors.grid, 1);
        text(format.format(tick), x(tick), box.bottom + 13, { color: colors.muted });
      }
      for (const tick of ticks(ymin, ymax, yStep)) {
        line([[xmin, tick], [xmax, tick]], colors.grid, 1);
        text(format.format(tick), box.left - 8, y(tick), { align: "right", color: colors.muted });
      }
      line([[xmin, ymax], [xmin, ymin], [xmax, ymin]], colors.axis, 1.5);
      text(xlabel, (box.left + box.right) / 2, height - 8, { weight: "650" });
      ctx.save();
      ctx.translate(12, (box.top + box.bottom) / 2);
      ctx.rotate(-Math.PI / 2);
      text(ylabel, 0, 0, { weight: "650" });
      ctx.restore();
    }
    return { box, x, y, line, text, polygon, dot, axes };
  }

  function drawHeating(canvas, { readings = [], model = [], marker = null, highlightSegment = null } = {}) {
    const extents = [...readings, ...model];
    const xMax = Math.max(9, ...extents.map(point => point[0]));
    const yMin = Math.min(-15, ...extents.map(point => point[1]));
    const yMax = Math.max(40, ...extents.map(point => point[1]));
    const xStep = niceStep(xMax);
    const yStep = niceStep(yMax - yMin);
    const bottom = Math.floor(yMin / yStep) * yStep;
    const top = Math.ceil(yMax / yStep) * yStep;
    const graph = setup(canvas, [0, Math.ceil(xMax / xStep) * xStep], [bottom, top]);
    if (!graph) return;
    const marked = highlightSegment === null ? null : model.slice(highlightSegment, highlightSegment + 2);
    if (marked) {
      const [[start], [end]] = marked;
      graph.polygon([[start, bottom], [end, bottom], [end, top], [start, top]], "#dcefed");
    }
    graph.axes(xStep, yStep, "Elapsed time (min)", "Temperature (°C)");

    if (model.length) {
      graph.line(model, colors.gold, 3, marker === null && !marked ? [8, 5] : []);
    }
    if (marked) graph.line(marked, colors.teal, 5);
    if (readings.length) {
      graph.line(readings, colors.accent, 3);
      readings.forEach(([time, temp]) => graph.dot(time, temp, colors.accent, 5));
    }
    if (marker !== null || marked) {
      model.slice(1).forEach(([endTime, endTemp], index) => {
        const [startTime, startTemp] = model[index];
        const highlighted = index === highlightSegment;
        graph.text(String.fromCharCode(65 + index),
          graph.x((startTime + endTime) / 2), graph.y((startTemp + endTemp) / 2) - 14,
          highlighted ? { weight: "800", color: colors.teal, size: 16 } : {});
      });
    }
    if (marker !== null) graph.dot(marker, modelAt(model, marker).temperature, colors.teal, 8);
  }

  function drawPhase(canvas, { temperature, pressure, anchor, reveal }) {
    const graph = setup(canvas, [0, 120], [0, 150]);
    if (!graph) return;
    if (reveal) {
      graph.polygon([[0, 0], [120, 0], [120, 112], [30, 40], [0, 9]], "#f7ecd7");
      graph.polygon([[0, 9], [30, 40], [55, 150], [0, 150]], "#f3dfeb");
      graph.polygon([[30, 40], [55, 150], [120, 150], [120, 112]], "#dcefed");
    }
    graph.axes(20, 25, "Temperature (°C)", "Pressure (kPa)");
    Object.values(phaseEdges).forEach(edge => graph.line(edge, colors.accent, 2.5));
    if (reveal) {
      graph.text("Solid", graph.x(16), graph.y(113), { weight: "750" });
      graph.text("Liquid", graph.x(82), graph.y(131), { weight: "750" });
      graph.text("Gas", graph.x(95), graph.y(32), { weight: "750" });
    }
    graph.line([[0, pressure], [120, pressure]], colors.teal, 1.5, [5, 5]);
    if (anchor !== temperature) {
      graph.line([[anchor, pressure], [temperature, pressure]], colors.teal, 3);
      graph.dot(anchor, pressure, "#987589", 5);
    }
    graph.dot(temperature, pressure, colors.teal, 8);
  }

  function drawSolubility(canvas, { temperature, mass, reveal }) {
    const graph = setup(canvas, [10, 70], [10, 90]);
    if (!graph) return;
    graph.axes(10, 10, "Temperature (°C)", "Solubility (g R / 100 g water)");
    graph.line([[10, 20], [70, 80]], colors.accent, 3);
    graph.text("Solute R", graph.x(57), graph.y(72) - 13, { weight: "750" });
    const limit = temperature + 10;
    graph.line([[temperature, 10], [temperature, limit]], colors.teal, 1.5, [5, 5]);
    graph.dot(temperature, mass, colors.gold, 6);
    if (reveal) {
      graph.line([[10, limit], [temperature, limit]], colors.teal, 1.5, [5, 5]);
      graph.dot(temperature, limit, colors.teal, 7);
    }
  }

  return { modelAt, phaseAt, drawHeating, drawPhase, drawSolubility };
})();
