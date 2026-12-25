"use client";

import { useEffect, useRef } from "react";

const vertex = "attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }";

// Bends flat color into slow folds of cloth. The brightest fold is only a touch
// lighter than the page's vermilion, so white text on top always stays readable.
const fragment = `
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;
uniform float night;
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = (gl_FragCoord.xy - 0.5 * size) / min(size.x, size.y) * 1.35;
  p = mat2(0.84, -0.54, 0.54, 0.84) * p + pointer * 0.22;
  for (int i = 1; i < 5; i++) {
    float f = float(i);
    p.x += 0.55 / f * sin(f * 1.7 * p.y + time * 0.32 + f * 1.3);
    p.y += 0.42 / f * cos(f * 1.5 * p.x + time * 0.25 + f * 2.1);
  }
  float fold = 0.5 + 0.5 * sin(p.x * 2.2 + p.y * 1.4);
  float sheen = pow(0.5 + 0.5 * sin(p.x * 3.1 - p.y * 1.2 + 1.0), 6.0);
  float light = clamp(fold * fold * (3.0 - 2.0 * fold) * 0.72 + sheen * 0.4, 0.0, 1.0);
  vec3 day = mix(vec3(0.42, 0.065, 0.02), vec3(0.83, 0.212, 0.102), light);
  vec3 dark = mix(vec3(0.05, 0.026, 0.022), vec3(0.6, 0.13, 0.055), light * light);
  vec3 color = mix(day, dark, night);
  vec3 page = mix(vec3(0.812, 0.204, 0.098), vec3(0.0745, 0.0431, 0.0353), night);
  color = mix(page, color, smoothstep(0.0, 0.3, uv.y));
  color -= fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 0.018;
  gl_FragColor = vec4(color, 1.0);
}`;

export function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return; // The CSS gradient behind the canvas stays visible.
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = { size: at("size"), pointer: at("pointer"), time: at("time"), night: at("night") };

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isNight = () => (document.documentElement.dataset.theme === "dark" ? 1 : 0);
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let frame = 0;
    let onScreen = false;

    function draw(time: number) {
      if (!canvas || !gl) return;
      // Cloth is soft, so fewer pixels look the same and save battery.
      const ratio = Math.min(window.devicePixelRatio, 1.5) * 0.7;
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      gl.viewport(0, 0, width, height);
      eased.x += (target.x - eased.x) * 0.025;
      eased.y += (target.y - eased.y) * 0.025;
      gl.uniform2f(uniforms.size, width, height);
      gl.uniform2f(uniforms.pointer, eased.x, eased.y);
      gl.uniform1f(uniforms.time, 12 + time / 1000);
      gl.uniform1f(uniforms.night, isNight());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(time: number) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }
    function restart() {
      cancelAnimationFrame(frame);
      if (motion.matches) draw(0);
      else if (onScreen) frame = requestAnimationFrame(loop);
    }
    function follow(event: PointerEvent) {
      target.x = event.clientX / window.innerWidth - 0.5;
      target.y = 0.5 - event.clientY / window.innerHeight;
    }

    const visible = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; restart(); });
    const theme = new MutationObserver(restart);
    visible.observe(canvas);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    motion.addEventListener("change", restart);
    window.addEventListener("resize", restart);
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", restart);
      window.removeEventListener("resize", restart);
      window.removeEventListener("pointermove", follow);
    };
  }, []);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
