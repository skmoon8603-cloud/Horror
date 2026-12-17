import * as THREE from 'three';

function guiCanvas(g, sx, sy) {
  const W = Math.round(sx * g.pps), H = Math.round(sy * g.pps);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const els = g.el.slice().sort((a, b) => a.z - b.z);
  for (const e of els) {
    const w = e.s[0] * W + e.s[1], h = e.s[2] * H + e.s[3];
    const px = e.p[0] * W + e.p[1], py = e.p[2] * H + e.p[3];
    const cx = px - e.a[0] * w + w / 2, cy = py - e.a[1] * h + h / 2;
    c.save(); c.translate(cx, cy); c.rotate(e.r * Math.PI / 180);
    const rad = (e.cr || 0) * Math.min(w, h);
    const path = () => { c.beginPath(); if (c.roundRect) c.roundRect(-w / 2, -h / 2, w, h, rad); else c.rect(-w/2,-h/2,w,h); };
    if (e.c === 'TextLabel') {
      c.fillStyle = `rgb(${e.tc})`; c.font = `bold ${Math.floor(h * 0.85)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(e.tx, 0, 0);
    } else {
      if (e.bt < 1) { path(); c.globalAlpha = 1 - e.bt; c.fillStyle = `rgb(${e.bg})`; c.fill(); }
      if (e.st) { c.globalAlpha = 1 - e.st[2]; c.lineWidth = e.st[1]; c.strokeStyle = `rgb(${e.st[0]})`;
        c.beginPath(); const t = e.st[1] / 2; if (c.roundRect) c.roundRect(-w / 2 - t, -h / 2 - t, w + 2*t, h + 2*t, rad + t); c.stroke(); }
    }
    c.restore();
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function wedgeGeo() {
  const g = new THREE.BufferGeometry();
  // Roblox wedge: 경사면이 앞(-Z)위(+Y)를 향함. 뒤(+Z)는 전체 높이.
  const v = [
    [-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5], // bottom
    [-.5,.5,.5],[.5,.5,.5] // top back
  ];
  const f = [[0,2,1],[0,3,2],[3,5,2],[3,4,5],[0,1,5],[0,5,4],[0,4,3],[1,2,5]];
  const pos = [];
  for (const t of f) for (const i of t) pos.push(...v[i]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
const WEDGE = wedgeGeo();

function buildModel(parts) {
  const grp = new THREE.Group();
  for (const p of parts) {
    const [x, y, z, a, b, cc, d, e, f, g, h, i] = p.cf;
    const m4 = new THREE.Matrix4().set(a, b, cc, x, d, e, f, y, g, h, i, z, 0, 0, 0, 1);
    const col = new THREE.Color(`rgb(${p.c})`);
    let mat;
    if (p.m === 'Neon') mat = new THREE.MeshBasicMaterial({ color: col });
    else if (p.m === 'Glass') mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.05, metalness: 0.1, transparent: true, opacity: Math.max(0.12, 1 - p.t) * 0.7 });
    else mat = new THREE.MeshStandardMaterial({ color: col, roughness: p.m === 'Metal' ? 0.35 : 0.8, metalness: p.m === 'Metal' ? 0.6 : 0 });
    if (p.t > 0 && p.m !== 'Glass') { mat.transparent = true; mat.opacity = 1 - p.t; }
    let geo, scale = new THREE.Vector3(...p.s), rot = null;
    if (p.sh === 'box') geo = new THREE.BoxGeometry(1, 1, 1);
    else if (p.sh === 'ell') geo = new THREE.SphereGeometry(0.5, 20, 14);
    else if (p.sh === 'ball') { geo = new THREE.SphereGeometry(0.5, 28, 20); const s = Math.min(...p.s); scale.set(s, s, s); }
    else if (p.sh === 'cyl') { geo = new THREE.CylinderGeometry(0.5, 0.5, 1, 20); geo.rotateZ(Math.PI / 2); const r = Math.min(p.s[1], p.s[2]); scale.set(p.s[0], r, r); }
    else geo = WEDGE;
    if (p.t < 1 || p.m === 'Glass') {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.matrixAutoUpdate = false;
      mesh.matrix.copy(m4).multiply(new THREE.Matrix4().makeScale(scale.x, scale.y, scale.z));
      grp.add(mesh);
    }
    if (p.g && p.g.en && p.g.face === 'Front') {
      const tex = guiCanvas(p.g, p.s[0], p.s[1]);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(p.s[0], p.s[1]), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      pl.matrixAutoUpdate = false;
      pl.matrix.copy(m4).multiply(new THREE.Matrix4().makeTranslation(0, 0, -p.s[2] / 2 - 0.01)).multiply(new THREE.Matrix4().makeRotationY(Math.PI));
      grp.add(pl);
    }
    if (p.fire) {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(p.fire * 0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff8030, transparent: true, opacity: 0.5 }));
      fl.position.set(x, y + p.fire * 0.15, z); grp.add(fl);
      const pl = new THREE.PointLight(0xff9050, 6, 14, 1.2); pl.position.set(x, y, z); grp.add(pl);
    }
  }
  return grp;
}

window.render = async function (name, view, W = 600, H = 700) {
  const data = await (await fetch('../models.json')).json();
  const item = data.find(d => d.name === name);
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setSize(W, H); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  document.body.innerHTML = ''; document.body.appendChild(r.domElement);
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x141418);
  sc.add(new THREE.HemisphereLight(0xbfc8d8, 0x302820, 0.9));
  const m = buildModel(item.parts); sc.add(m); m.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(m); const c = box.getCenter(new THREE.Vector3()); const sz = box.getSize(new THREE.Vector3());
  const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 200);
  const dist = Math.max(sz.y, sz.x, sz.z) * 1.55;
  const ang = view === 'side' ? Math.PI / 2 : (view === 'q' ? 0.6 : 0);
  cam.position.set(c.x + Math.sin(ang) * -dist * 0 + Math.sin(ang) * dist, c.y + sz.y * 0.05, c.z - Math.cos(ang) * dist);
  cam.lookAt(c);
  const sp = new THREE.SpotLight(0xfff2dd, 120, 0, 0.6, 0.5, 1.2); sp.position.copy(cam.position).add(new THREE.Vector3(1, 2, 0)); sp.target.position.copy(c); sc.add(sp, sp.target);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x55504a })); fl.rotation.x = -Math.PI / 2; sc.add(fl);
  r.render(sc, cam); window.dbg = [box.min.toArray(), box.max.toArray(), cam.position.toArray()];
  return r.domElement.toDataURL('image/jpeg', 0.88);
};
window.ready = true;

window.renderMap = async function (file, cam, look, W = 800, H = 600, top = false) {
  const parts = await (await fetch('../' + file)).json();
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setSize(W, H); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  document.body.innerHTML = ''; document.body.appendChild(r.domElement);
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x050506);
  sc.add(new THREE.HemisphereLight(0xc8ccd8, 0x302820, top ? 2.0 : 0.55));
  const filtered = parts.filter(p => !(top && p.cf[1] > 13.5));
  const m = buildModel(filtered); sc.add(m);
  let nl = 0;
  for (const p of parts) if (p.n === 'Light' && p.m === 'Neon' && nl < 40) { const l = new THREE.PointLight(0xfff4e0, 30, 30, 1.6); l.position.set(p.cf[0], p.cf[1] - 1, p.cf[2]); sc.add(l); nl++; }
  const c = top ? new THREE.OrthographicCamera(-160, 160, 70, -70, 0.1, 500) : new THREE.PerspectiveCamera(70, W / H, 0.1, 400);
  c.position.set(...cam); if (top) c.up.set(0, 0, -1); c.lookAt(new THREE.Vector3(...look));
  if (!top) { const sp = new THREE.SpotLight(0xfff2dd, 200, 60, 0.5, 0.5, 1.2); sp.position.copy(c.position); sp.target.position.set(...look); sc.add(sp, sp.target); }
  r.render(sc, c);
  return r.domElement.toDataURL('image/jpeg', 0.85);
};
