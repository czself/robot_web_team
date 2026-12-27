import { Mesh, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { makeKeychain } from "./model";

export function mount(canvas: HTMLCanvasElement, back: boolean) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 60, 240);
  camera.position.z = 152;
  const { model, ring, coil } = makeKeychain();
  scene.add(model);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let goal = back ? Math.PI : 0;
  let angle = goal + (reduced.matches ? 0 : -.46);
  let started = performance.now(), previous = started, frame = 0;
  let origin: number | null = null;
  let tilt = 0, targetTilt = 0;

  function draw(now: number) {
    const dt = Math.max(0, Math.min(60, now - previous));
    previous = now;
    const still = reduced.matches;
    const elapsed = (now - started) / 1000;
    const delta = goal - angle;
    angle += delta * (still ? 1 : 1 - Math.exp(-dt / (origin === null ? 90 : 38)));
    const swing = still ? 0 : Math.sin(10 * elapsed) * Math.exp(-3 * elapsed);
    tilt += (targetTilt - tilt) * (1 - Math.exp(-dt / 95));
    model.rotation.set(-.19, angle - .3 + tilt, .13, "ZXY");
    model.position.y = -1.9 * Math.sin(angle - .3);
    ring.rotation.x = .82 + .15 * swing;
    coil.material.uniforms.sweep.value = still ? 1.35 : Math.min(1.35, elapsed * .79);
    renderer.render(scene, camera);
    // Stop drawing when the flip, ring and trace have all settled.
    frame = !still && (Math.abs(delta) > .0005 || Math.abs(tilt - targetTilt) > .0005 || elapsed < 2.25)
      ? requestAnimationFrame(draw) : 0;
  }
  function redraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const side = Math.min(1200, Math.ceil(canvas.clientWidth * Math.max(1.75, window.devicePixelRatio)));
    renderer.setSize(side, side, false);
    redraw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    hover(x: number) {
      if (reduced.matches) return;
      targetTilt = x * .24;
      redraw();
    },
    drag(dx: number) {
      targetTilt = 0;
      origin ??= goal;
      goal = origin + dx * Math.PI * 1.48 / canvas.clientWidth;
      redraw();
    },
    turn(flip: boolean) {
      goal = Math.round(goal / Math.PI) * Math.PI + (flip ? Math.PI : 0);
      origin = null;
      started = performance.now();
      redraw();
      return Math.abs(Math.round(goal / Math.PI)) % 2 === 1;
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          for (const paint of [object.material].flat()) paint.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
