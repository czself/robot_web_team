import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import art from "./artwork.json";

// REV 02 artwork is in mm, viewed from the front with the Y axis pointing down.
const points = (path: number[][]) => path.map(([x, y]) => new THREE.Vector2(x, -y));
function outline([outer, ...holes]: number[][][]) {
  const shape = new THREE.Shape(points(outer));
  shape.holes = holes.map((hole) => new THREE.Path(points(hole)));
  return shape;
}

// A studio reflection in view space keeps the metal legible without an HDR download.
function finish(color: number[], gloss: number, grain = 0) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      base: { value: new THREE.Vector3(...color) },
      gloss: { value: gloss },
      grain: { value: grain },
    },
    vertexShader: `
      varying vec3 n, p, eye;
      void main() {
        n = normalMatrix * normal;
        p = position;
        vec4 view = modelViewMatrix * vec4(position, 1.);
        eye = -view.xyz;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying vec3 n, p, eye;
      uniform vec3 base;
      uniform float gloss, grain;
      float band(float x, float w) { return exp(-x*x/(w*w)); }
      void main() {
        vec3 N = normalize(n) * (gl_FrontFacing ? 1. : -1.);
        vec3 V = normalize(eye);
        vec3 R = reflect(-V, N);
        float edge = pow(1. - abs(dot(V,N)), 3.);
        float s = R.x - .58*R.y;
        float t = R.y + .36*R.x;
        float key = max(dot(N,normalize(vec3(-.55,.78,.58))),0.);
        float fleck = fract(52.982 * fract(dot(p.xy,vec2(15.673,27.837))))-.5;
        float panel = .45*band(s+.6,.27) + .56*band(t-.72,.13)
                    + 1.2*band(s+.86,.042) + .9*band(s-.72,.07)
                    + .64*band(t+.16,.026) + .25*band(R.z+.2,.45);
        vec3 glow = vec3(.62,.35,1.) * (band(t+.73,.18) + .48*band(s-1.,.14));
        vec3 tint = base * (.55 + .65*key + .25*R.y);
        vec3 light = vec3(.88,.93,1.) * panel + glow;
        vec3 col = tint + (gloss + .47*edge)*light*(base*.55+.45);
        // A lavender rim outlines the dark PCB while the exposed copper stays warm.
        col += vec3(.59,.75,1.) * (gloss*.45+.08) * band(s+.64,.085);
        col += vec3(.63,.48,1.)*edge*max(N.x,0.);
        col += grain*fleck + edge*vec3(.14,.13,.11);
        gl_FragColor = vec4(col,1.);
      }`,
  });
}

// Keep distance along all six turns so the highlight actually follows the trace.
function antenna() {
  const path = points(art.coil);
  const vertices: number[] = [], uv: number[] = [], indices: number[] = [];
  let length = 0;
  const normals = path.slice(1).map((p, i) => {
    const direction = p.clone().sub(path[i]).normalize();
    return new THREE.Vector2(-direction.y, direction.x);
  });
  path.forEach((p, i) => {
    const normal = normals[i] ?? normals[i - 1];
    const join = normal.clone().add(normals[i - 1] ?? normal).normalize();
    join.multiplyScalar(.42 / join.dot(normal));
    if (i) length += p.distanceTo(path[i - 1]);
    for (const side of [-1, 1]) {
      vertices.push(p.x + side * join.x, p.y + side * join.y, .85);
      uv.push(length, side);
    }
    const end = i * 2;
    if (i) indices.push(end - 2, end, end - 1, end, end + 1, end - 1);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  const paint = new THREE.ShaderMaterial({
    depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
    uniforms: { distance: { value: length }, sweep: { value: 0 } },
    vertexShader: `
      varying vec2 trace;
      void main() {
        trace = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 trace;
      uniform float distance, sweep;
      void main() {
        float delta = sweep - trace.x/distance;
        float bloom = exp(-delta*delta*54.);
        float core = 1.-smoothstep(.11,.36,abs(trace.y));
        float power = .32 + .62*smoothstep(-.06,.01,delta) + .73*bloom;
        vec3 energy = vec3(.60,.40,1.) + bloom*vec3(.25,.34,.07);
        gl_FragColor = vec4(energy*power, .7*core + .3*(1.-abs(trace.y)));
      }`,
  });
  return new THREE.Mesh(g, paint);
}

export function makeKeychain() {
  const model = new THREE.Group();
  const pcb = new THREE.Group();
  pcb.position.set(-21.6, 17.6, 0);
  model.add(pcb);
  const resin = finish([.066,.060,.105], .109, .03);
  const edge = finish([.39,.205,.099], .51, .036);
  const copper = finish([.88,.45,.25], .51, .033);
  const ink = finish([.89,.89,.86], .17);
  const track = finish([.17,.165,.16], .22);
  const chrome = finish([.20,.19,.23], .98, .016);
  const chip = finish([.021,.022,.027], .09);

  const blank = new THREE.ExtrudeGeometry(outline([art.edge, art.cut, ...art.slots]), {
    depth: 1.38, bevelThickness: .11, bevelSize: .085, bevelSegments: 2,
  });
  blank.translate(0, 0, -.69);
  pcb.add(new THREE.Mesh(blank, [resin, edge]));

  function print(polys: number[][][][], material: THREE.Material, z: number) {
    const face = new THREE.Mesh(new THREE.ShapeGeometry(polys.map(outline)), material);
    face.position.z = z;
    pcb.add(face);
  }
  print(art.dark, track, .814);
  print(art.metal, copper, .82);
  print(art.front, ink, .83);
  print(art.reverse, track, -.814);
  print(art.metalback, copper, -.82);
  print(art.back, ink, -.83);

  function part(x: number, y: number, z: number, w: number, h: number, d: number, mat: THREE.Material) {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, .24), mat);
    mesh.position.set(x, -y, z);
    pcb.add(mesh);
  }
  part(17.35, 26.21, -.33, 5.16, 5.16, 1.25, track);
  part(17.35, 26.21, .24, 4.48, 4.48, .97, chip);
  part(17.35, 26.21, -1.07, 8, 5, .54, finish([.55,.5,.4], .52));
  for (const x of [12.78,21.92]) part(x, 26.21, -1.02, 1.62, 4.1, .46, chrome);
  part(16.6, 19.83, -1.04, 1.67, .89, .5, chrome);
  part(16.6, 19.83, -1.15, 1.03, .9, .5, chip);

  // Two turns of steel pass through the 4.4 mm mounting hole.
  const ring = new THREE.Group();
  ring.position.set(14.03, -4.47, 0);
  ring.rotation.order = "ZXY";
  ring.rotation.z = -.93;
  for (const z of [-.63,.63]) {
    const turn = new THREE.Mesh(new THREE.TorusGeometry(12, .68, 20, 144), chrome);
    turn.position.set(-12, 0, z);
    ring.add(turn);
  }
  pcb.add(ring);
  const coil = antenna();
  pcb.add(coil);
  return { model, ring, coil };
}
