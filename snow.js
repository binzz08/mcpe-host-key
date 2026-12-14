/**
 * Ultra-lightweight Snowfall + Drop Shadow Canvas effect
 * Design by sbbmod (https://www.youtube.com/@SakuraSenpai08)
 */
(function initSnowfall() {
  const canvas = document.createElement("canvas");
  canvas.id = "snowCanvas";
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "0"
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const flakes = [];
  const count = window.innerWidth < 600 ? 42 : 68;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 2.8,
      sy: 0.55 + Math.random() * 1.25,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55
    });
  }

  let tick = 0;
  function frame() {
    ctx.clearRect(0, 0, w, h);
    tick += 0.015;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.sy;
      f.x += Math.sin(tick + f.phase) * 0.45;
      if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
      if (f.x < -8) f.x = w + 8;
      if (f.x > w + 8) f.x = -8;

      ctx.beginPath();
      ctx.shadowColor = "rgba(0, 168, 255, 0.75)";
      ctx.shadowBlur = 8;
      ctx.fillStyle = `rgba(240, 249, 255, ${f.alpha})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
