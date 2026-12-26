/* ==========================================================================
   ATELIÊ SÂNDALO v13 — WEBGL VELVET ESPRESSO & CHAMPAGNE SILK SHADER (60 FPS)
   Reativo a mouse (desktop) e toque (mobile), DPR limitado a 1.5
   ========================================================================== */
(() => {
  const canvas = document.getElementById("silkShader");
  if (!canvas) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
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
    uniform vec2 uRes;
    uniform vec2 uTouch;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = rot * p * 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = vUv;
      vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
      vec2 p = (uv - 0.5) * aspect * 2.2;

      float t = uTime * 0.14;
      vec2 q = vec2(fbm(p + vec2(t, t * 0.6)), fbm(p + vec2(-t * 0.5, t * 0.8) + 4.1));
      float silk = fbm(p + 1.55 * q + vec2(t * 0.25, -t * 0.2));

      float distTouch = length((uv - uTouch) * aspect);
      float touchGlow = exp(-distTouch * 3.8) * 0.34;

      vec3 espresso  = vec3(0.086, 0.067, 0.059);
      vec3 cocoa     = vec3(0.165, 0.122, 0.098);
      vec3 champagne = vec3(0.835, 0.690, 0.494);

      vec3 col = mix(espresso, cocoa, smoothstep(0.18, 0.86, silk));
      float caustic = smoothstep(0.60, 0.90, silk) * 0.24;
      col = mix(col, champagne, caustic + touchGlow * 0.35);

      gl_FragColor = vec4(col, 0.96);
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
  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTouch = gl.getUniformLocation(prog, "uTouch");

  let tx = 0.68, ty = 0.38, cx = 0.68, cy = 0.38;
  const setPoint = (clientX, clientY) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    tx = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    ty = Math.min(1, Math.max(0, 1 - (clientY - r.top) / r.height));
  };
  window.addEventListener("pointermove", (e) => setPoint(e.clientX, e.clientY), { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) setPoint(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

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

  let visible = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => { visible = en[0]?.isIntersecting ?? true; }, { threshold: 0.02 });
    io.observe(canvas);
  }

  const start = performance.now();
  const render = (now) => {
    if (visible && !document.hidden) {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uTouch, cx, cy);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
})();
