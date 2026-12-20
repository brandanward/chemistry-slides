const particles = (() => {
  const colors = { solid: "#741b47", liquid: "#21695f", gas: "#a56312" };

  function create(canvas) {
    const ctx = canvas.getContext("2d");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const molecules = Array.from({ length: 24 }, (_, i) => ({
      anchorX: .28 + (i % 6) * .088,
      anchorY: .51 + Math.floor(i / 6) * .116,
      x: .28 + (i % 6) * .088,
      y: .51 + Math.floor(i / 6) * .116,
      vx: Math.cos(i * 2.39996),
      vy: Math.sin(i * 2.39996),
      // Spread phase changes across the lattice rather than changing an entire row at once.
      order: ((i * 11) % 24 + .5) / 24,
    }));
    let state = { temperature: 0, solid: 1, gas: 0 };
    let active = false;
    let frame = null;
    let previous = null;

    function paint(now, dt) {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // A common temperature scale keeps each phase-change plateau at the same motion setting.
      const thermal = Math.sqrt(Math.max(1, state.temperature + 273.15) / 273.15);
      const speed = thermal * (0.70 + Math.max(0, state.temperature + 15) / 175);
      const edge = 10;
      const boxW = width - edge * 2;
      const boxH = height - edge * 2;
      ctx.fillStyle = "#f9eff4";
      ctx.fillRect(edge, edge, boxW, boxH);
      ctx.strokeStyle = "#dec6d4";
      ctx.strokeRect(edge, edge, boxW, boxH);
      const radius = Math.max(2.6, Math.min(5.4, boxW * .024, boxH * .045));

      for (const [i, molecule] of molecules.entries()) {
        let x;
        let y;
        let key;
        if (molecule.order <= state.solid) {
          key = "solid";
          const vibration = (0.004 + Math.max(0, state.temperature + 15) / 4200) * thermal;
          x = molecule.anchorX + Math.sin(now * 16 * thermal + i) * vibration;
          y = molecule.anchorY + Math.cos(now * 19 * thermal + i * 1.7) * vibration;
          molecule.x = x;
          molecule.y = y;
        } else {
          const isGas = molecule.order >= 1 - state.gas;
          key = isGas ? "gas" : "liquid";
          const multiplier = isGas ? .61 : .19;
          const bounds = isGas ? [.045, .955, .07, .94] : [.20, .80, .46, .93];
          x = molecule.x + molecule.vx * speed * multiplier * dt;
          y = molecule.y + molecule.vy * speed * multiplier * dt * boxW / boxH;
          if (x < bounds[0] || x > bounds[1]) {
            molecule.vx = x < bounds[0] ? Math.abs(molecule.vx) : -Math.abs(molecule.vx);
            x = Math.max(bounds[0], Math.min(bounds[1], x));
          }
          if (y < bounds[2] || y > bounds[3]) {
            molecule.vy = y < bounds[2] ? Math.abs(molecule.vy) : -Math.abs(molecule.vy);
            y = Math.max(bounds[2], Math.min(bounds[3], y));
          }
          molecule.x = x;
          molecule.y = y;
        }
        ctx.beginPath();
        ctx.arc(edge + x * boxW, edge + y * boxH, radius, 0, Math.PI * 2);
        ctx.fillStyle = colors[key];
        ctx.fill();
        ctx.strokeStyle = "#ffffffb4";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (!dt || state.gas === 0) return;
      // Approximate deflections when two freely moving particles meet.
      const gas = molecules.filter(molecule => molecule.order >= 1 - state.gas);
      for (let a = 0; a < gas.length - 1; a++) {
        for (let b = a + 1; b < gas.length; b++) {
          const first = gas[a];
          const second = gas[b];
          const dx = (first.x - second.x) * boxW;
          const dy = (first.y - second.y) * boxH;
          const distance = Math.hypot(dx, dy);
          if (distance <= 0 || distance >= radius * 2) continue;
          const nx = dx / distance;
          const ny = dy / distance;
          const approach = (first.vx - second.vx) * nx + (first.vy - second.vy) * ny;
          if (approach >= 0) continue;
          first.vx -= approach * nx;
          first.vy -= approach * ny;
          second.vx += approach * nx;
          second.vy += approach * ny;
        }
      }
    }

    function tick(time) {
      const delta = previous === null ? 0 : Math.min(0.034, (time - previous) / 1000);
      previous = time;
      paint(time / 1000, delta);
      frame = requestAnimationFrame(tick);
    }

    function redraw() {
      if (active && !document.hidden) paint(0, 0);
    }

    function sync() {
      if (active && !document.hidden && !motion.matches) {
        if (frame === null) frame = requestAnimationFrame(tick);
      } else {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = previous = null;
        redraw();
      }
    }

    new ResizeObserver(redraw).observe(canvas);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener?.("change", sync);

    return {
      update(next) {
        const prior = state;
        state = next;
        if (motion.matches && (prior.solid !== state.solid || prior.gas !== state.gas)) {
          // Distribute the static gas view over the full chamber.
          for (const [i, m] of molecules.entries()) {
            m.x = m.order >= 1 - state.gas ? .06 + ((i * 7) % 23) * .039 : m.anchorX;
            m.y = m.order >= 1 - state.gas ? .08 + ((i * 13) % 23) * .036 : m.anchorY;
          }
        }
        if (frame === null) redraw();
      },
      show(visible) {
        active = visible;
        sync();
      },
    };
  }

  return { create };
})();
