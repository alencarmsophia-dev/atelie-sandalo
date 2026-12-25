/* ==========================================================================
   SILK CAUSTIC WEBGL SHADER v10 — 60 fps Mobile & Desktop
   Ondas de seda marfim, areia rosada e reflexos champanhe reativos ao toque/scroll
   ========================================================================== */
(function initSilkShader() {
  const canvas = document.getElementById("silkShader");
  if (!canvas) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  const vsSrc = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uPointer;
    uniform float uScroll;

    float wave(vec2 p, float t) {
      float w = sin(p.x * 2.4 + t * 0.65 + sin(p.y * 2.1 - t * 0.4));
      w += 0.55 * cos(p.y * 3.1 - t * 0.5 + sin(p.x * 1.8 + t * 0.35));
      w += 0.35 * sin((p.x + p.y) * 2.6 + t * 0.45);
      return w * 0.5 + 0.5;
    }

    void main() {
      vec2 uv = vUv;
      vec2 p = uv * 2.2 - 1.1;
      p.y += uScroll * 0.28;
      float t = uTime * 0.55;

      float dist = length(uv - uPointer);
      float touchGlow = exp(-dist * 3.2) * 0.22;

      float n1 = wave(p + vec2(0.0, uScroll * 0.15), t);
      float n2 = wave(p * 1.35 + vec2(n1 * 0.45, -n1 * 0.35), t * 0.8 + 1.4);
      float silk = smoothstep(0.18, 0.88, n2);

      vec3 ivory = vec3(0.984, 0.969, 0.949);      // #FBF7F2
      vec3 blush = vec3(0.949, 0.914, 0.871);      // #F2E9DE
      vec3 champagne = vec3(0.865, 0.775, 0.665);  // #DDC6AA

      vec3 col = mix(ivory, blush, silk * 0.78);
      float caustic = pow(max(0.0, sin(n2 * 6.2831 - t * 0.9) * 0.5 + 0.5), 4.0);
      col = mix(col, champagne, caustic * 0.24 + touchGlow * 0.55);

      gl_FragColor = vec4(col, 0.92);
    }
  `;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uTime = gl.getUniformLocation(prog, "uTime");
  const uPointer = gl.getUniformLocation(prog, "uPointer");
  const uScroll = gl.getUniformLocation(prog, "uScroll");

  let px = 0.65, py = 0.42, tx = 0.65, ty = 0.42, scrollNorm = 0;
  let visible = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  window.addEventListener("pointermove", (e) => {
    tx = e.clientX / Math.max(1, window.innerWidth);
    ty = 1.0 - (e.clientY / Math.max(1, window.innerHeight));
  }, { passive: true });

  window.addEventListener("scroll", () => {
    scrollNorm = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }).observe(canvas);
  }

  const start = performance.now();
  const render = (now) => {
    requestAnimationFrame(render);
    if (!visible || document.hidden) return;
    px += (tx - px) * 0.06;
    py += (ty - py) * 0.06;
    gl.uniform1f(uTime, (now - start) * 0.001);
    gl.uniform2f(uPointer, px, py);
    gl.uniform1f(uScroll, scrollNorm);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  requestAnimationFrame(render);
})();
