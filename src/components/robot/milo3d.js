import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const COLORS = {
  cream: '#EADFE6',
  navy: '#1D2236',
  black: '#0B0D14',
  gold: '#E6B85C',
  eye: '#FFF0C4',
  coral: '#FF8FA3',
}

// Har pose mein jism ke jodon ke zawiye (radians)
const POSES = {
  wave: { aLx: 0, aLz: -0.18, eL: -0.15, aRx: 0, aRz: 2.5, eR: -0.35, leg: 0 },
  code: { aLx: -0.95, aLz: 0.1, eL: -0.7, aRx: -0.95, aRz: -0.1, eR: -0.7, leg: -1.25 },
  read: { aLx: -0.8, aLz: 0.35, eL: -1.0, aRx: -0.8, aRz: -0.35, eR: -1.0, leg: -1.1 },
  star: { aLx: -0.9, aLz: 0.4, eL: -1.0, aRx: -0.9, aRz: -0.4, eR: -1.0, leg: -1.2 },
  fly: { aLx: 0.35, aLz: -0.7, eL: -0.2, aRx: 0.35, aRz: 0.7, eR: -0.2, leg: 0.55 },
  peek: { aLx: 0, aLz: -0.18, eL: 0, aRx: 0, aRz: 0.18, eR: 0, leg: 0 },
}

// Har mood ka chehra
const FACES = {
  excited: { eyes: 'open', mouth: 'big', eyeScale: 1.15, tilt: 0 },
  happy: { eyes: 'happy', mouth: 'smile', eyeScale: 1, tilt: 0 },
  sleepy: { eyes: 'closed', mouth: 'tiny', eyeScale: 1, tilt: 0.1 },
  curious: { eyes: 'open', mouth: 'tiny', eyeScale: 1, tilt: 0.2 },
  confused: { eyes: 'open', mouth: 'flat', eyeScale: 1, tilt: -0.2, leftBig: true },
  proud: { eyes: 'happy', mouth: 'smile', eyeScale: 1, tilt: 0 },
  thinking: { eyes: 'open', mouth: 'flat', eyeScale: 1, tilt: 0.1, up: true },
}

const MOUTHS = { smile: [1, 1], big: [1.55, 1.55], tiny: [0.6, 0.6], flat: [1, 0.12] }

function starShape(outer, inner, points) {
  const shape = new THREE.Shape()
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
}

export function createMilo() {
  const root = new THREE.Group()
  const geos = []
  const gloss = (color, extra = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.15, ...extra })
  const M = {
    cream: gloss(COLORS.cream),
    navy: gloss(COLORS.navy, { roughness: 0.4 }),
    screen: gloss(COLORS.black, { roughness: 0.08, metalness: 0.3 }),
    gold: new THREE.MeshStandardMaterial({ color: COLORS.gold, emissive: COLORS.gold, emissiveIntensity: 0.8, roughness: 0.4 }),
    star: new THREE.MeshStandardMaterial({ color: '#FFE9A6', emissive: '#FFD27A', emissiveIntensity: 0.9, roughness: 0.5 }),
    eye: new THREE.MeshBasicMaterial({ color: COLORS.eye }),
    halo: new THREE.MeshBasicMaterial({ color: COLORS.gold, transparent: true, opacity: 0.16, depthWrite: false }),
    mouth: new THREE.MeshBasicMaterial({ color: COLORS.gold }),
    blush: new THREE.MeshBasicMaterial({ color: COLORS.coral, transparent: true, opacity: 0.4, depthWrite: false }),
    flame: new THREE.MeshBasicMaterial({
      color: '#FFB347', transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  }

  const add = (geo, material, parent, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0]) => {
    const m = new THREE.Mesh(geo, material)
    m.position.set(...p)
    m.scale.set(...s)
    m.rotation.set(...r)
    parent.add(m)
    geos.push(geo)
    return m
  }
  const group = (parent, p = [0, 0, 0]) => {
    const g = new THREE.Group()
    g.position.set(...p)
    parent.add(g)
    return g
  }

  // ---------- Sir ----------
  const head = group(root, [0, 1.5, 0])
  add(new THREE.SphereGeometry(0.9, 40, 32), M.cream, head, [0, 0, 0], [1, 0.92, 0.95])
  add(new THREE.SphereGeometry(0.74, 36, 28), M.navy, head, [0, -0.02, 0.5], [1.08, 0.9, 0.5])
  add(new THREE.SphereGeometry(0.7, 36, 28), M.screen, head, [0, -0.02, 0.545], [1, 0.82, 0.5])

  // Aankhein
  const eyes = []
  for (const side of [-1, 1]) {
    const g = group(head, [side * 0.28, 0.05, 0.88])
    g.rotation.y = side * 0.3
    const open = group(g)
    add(new THREE.CapsuleGeometry(0.05, 0.12, 4, 12), M.eye, open, [0, 0, 0], [1, 1, 0.3])
    add(new THREE.CapsuleGeometry(0.05, 0.12, 4, 12), M.halo, open, [0, 0, -0.005], [1.9, 1.5, 0.2])
    const happy = add(new THREE.TorusGeometry(0.085, 0.022, 8, 20, Math.PI), M.eye, g, [0, -0.035, 0])
    const closed = add(new THREE.TorusGeometry(0.085, 0.022, 8, 20, Math.PI), M.eye, g, [0, 0.035, 0], [1, 1, 1], [0, 0, Math.PI])
    eyes.push({ g, open, happy, closed })
  }
  const mouth = add(new THREE.TorusGeometry(0.065, 0.013, 8, 16, Math.PI), M.mouth, head, [0, -0.16, 0.885], [1, 1, 1], [0, 0, Math.PI])
  for (const side of [-1, 1]) {
    const b = add(new THREE.CircleGeometry(0.09, 20), M.blush, head, [side * 0.52, -0.1, 0.78], [1, 0.6, 1])
    b.rotation.y = side * 0.7
  }

  // Antenna
  const antenna = group(head, [0, 0.82, 0])
  add(new THREE.CylinderGeometry(0.025, 0.03, 0.35, 10), M.navy, antenna, [0, 0.17, 0])
  add(new THREE.SphereGeometry(0.095, 16, 14), M.gold, antenna, [0, 0.38, 0])

  // Headphones
  for (const side of [-1, 1]) {
    const cup = group(head, [side * 0.93, -0.02, -0.02])
    add(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 32), M.navy, cup, [0, 0, 0], [1, 1, 1], [0, 0, Math.PI / 2])
    add(new THREE.TorusGeometry(0.2, 0.032, 12, 32), M.gold, cup, [side * 0.105, 0, 0], [1, 1, 1], [0, Math.PI / 2, 0])
    add(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 24), M.screen, cup, [side * 0.1, 0, 0], [1, 1, 1], [0, 0, Math.PI / 2])
  }
  add(new THREE.TorusGeometry(0.97, 0.055, 12, 40, Math.PI), M.navy, head, [0, 0, -0.05], [1, 0.86, 1])

  // ---------- Jism ----------
  const body = group(root)
  add(new RoundedBoxGeometry(0.78, 0.72, 0.6, 4, 0.22), M.cream, body, [0, 0.18, 0])
  add(new RoundedBoxGeometry(0.7, 0.2, 0.5, 3, 0.08), M.navy, body, [0, -0.16, 0])
  add(new RoundedBoxGeometry(0.4, 0.34, 0.06, 3, 0.03), M.navy, body, [0, 0.22, 0.31])
  const emblem = new THREE.ExtrudeGeometry(starShape(0.1, 0.03, 4), { depth: 0.02, bevelEnabled: false })
  add(emblem, M.gold, body, [0, 0.22, 0.345])
  add(new THREE.TorusGeometry(0.33, 0.1, 12, 28), M.navy, body, [0, 0.62, 0], [1, 1, 1], [Math.PI / 2, 0, 0])
  const tail = group(body, [0.3, 0.58, 0.22])
  add(new RoundedBoxGeometry(0.17, 0.5, 0.05, 2, 0.02), M.navy, tail, [0, -0.25, 0])

  const makeArm = (side) => {
    const arm = group(body, [side * 0.48, 0.42, 0])
    add(new THREE.CapsuleGeometry(0.12, 0.2, 4, 12), M.cream, arm, [0, -0.2, 0])
    const elbow = group(arm, [0, -0.4, 0])
    add(new THREE.CapsuleGeometry(0.1, 0.12, 4, 12), M.cream, elbow, [0, -0.12, 0])
    add(new THREE.SphereGeometry(0.135, 16, 14), M.navy, elbow, [0, -0.3, 0])
    return { arm, elbow }
  }
  const L = makeArm(-1)
  const R = makeArm(1)

  const makeLeg = (side) => {
    const leg = group(body, [side * 0.2, -0.22, 0])
    add(new THREE.CapsuleGeometry(0.15, 0.14, 4, 12), M.cream, leg, [0, -0.18, 0])
    add(new THREE.TorusGeometry(0.155, 0.035, 8, 20), M.navy, leg, [0, -0.2, 0], [1, 1, 1], [Math.PI / 2, 0, 0])
    add(new THREE.SphereGeometry(0.22, 18, 14), M.navy, leg, [0, -0.42, 0.07], [1, 0.7, 1.35])
    return leg
  }
  const legL = makeLeg(-1)
  const legR = makeLeg(1)

  // Udte waqt aag ki lapat
  const flames = []
  for (const side of [-1, 1]) {
    const f = add(new THREE.ConeGeometry(0.11, 0.55, 16, 1, true), M.flame, root, [side * 0.2, -1.02, 0.05], [1, 1, 1], [Math.PI, 0, 0])
    f.visible = false
    flames.push(f)
  }

  // ---------- Props ----------
  const laptop = group(root, [0, 0.12, 0.66])
  add(new RoundedBoxGeometry(0.95, 0.045, 0.66, 2, 0.02), M.navy, laptop)
  const lid = group(laptop, [0, 0.02, 0.32])
  lid.rotation.x = 0.35
  add(new RoundedBoxGeometry(0.95, 0.66, 0.05, 2, 0.02), M.navy, lid, [0, 0.33, 0])
  const bar = new THREE.BoxGeometry(0.14, 0.03, 0.015)
  const slash = new THREE.BoxGeometry(0.03, 0.22, 0.015)
  add(bar, M.gold, lid, [-0.17, 0.375, 0.035], [1, 1, 1], [0, 0, 0.75])
  add(bar, M.gold, lid, [-0.17, 0.285, 0.035], [1, 1, 1], [0, 0, -0.75])
  add(bar, M.gold, lid, [0.17, 0.375, 0.035], [1, 1, 1], [0, 0, -0.75])
  add(bar, M.gold, lid, [0.17, 0.285, 0.035], [1, 1, 1], [0, 0, 0.75])
  add(slash, M.gold, lid, [0, 0.33, 0.035], [1, 1, 1], [0, 0, -0.3])

  const book = group(root, [0, 0.12, 0.64])
  book.rotation.x = -0.6
  book.scale.setScalar(1.15)
  add(new RoundedBoxGeometry(0.95, 0.05, 0.56, 2, 0.02), M.navy, book)
  add(new RoundedBoxGeometry(0.42, 0.05, 0.5, 2, 0.015), M.cream, book, [-0.21, 0.05, 0], [1, 1, 1], [0, 0, 0.1])
  add(new RoundedBoxGeometry(0.42, 0.05, 0.5, 2, 0.015), M.cream, book, [0.21, 0.05, 0], [1, 1, 1], [0, 0, -0.1])

  const starProp = group(root, [0, 0.3, 0.68])
  const bigStar = new THREE.ExtrudeGeometry(starShape(0.4, 0.2, 5), {
    depth: 0.1, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3,
  })
  bigStar.center()
  add(bigStar, M.star, starProp)

  const crate = group(root, [0, -0.3, 0.1])
  add(new RoundedBoxGeometry(1.9, 0.9, 1.1, 4, 0.12), M.navy, crate)
  add(new THREE.BoxGeometry(1.2, 0.05, 0.02), M.gold, crate, [0, 0.12, 0.56])
  const crateLid = group(crate, [0, 0.45, -0.5])
  crateLid.rotation.x = -1.15
  add(new RoundedBoxGeometry(1.9, 0.1, 1.1, 3, 0.04), M.navy, crateLid, [0, 0, -0.55])
  const peekHands = group(root)
  for (const side of [-1, 1]) add(new THREE.SphereGeometry(0.19, 16, 14), M.navy, peekHands, [side * 0.95, 0.22, 0.55])

  const bodyParts = [body]

  // ---------- Halat ----------
  const cur = { ...POSES.wave }
  const live = { lookX: 0, lookY: 0, tilt: 0, peek: 0, blinkAt: 2, blinkUntil: 0, face: '' }
  const lerp = (a, b, k) => a + (b - a) * k

  function setFace(mood) {
    const f = FACES[mood] ?? FACES.happy
    for (const e of eyes) {
      e.open.visible = f.eyes === 'open'
      e.happy.visible = f.eyes === 'happy'
      e.closed.visible = f.eyes === 'closed'
    }
    const [mx, my] = MOUTHS[f.mouth]
    mouth.scale.set(mx, my, 1)
    live.face = mood
  }
  setFace('happy')

  function update(t, dt, s) {
    const amp = s.reduced ? 0 : 1
    const k = 1 - Math.exp(-dt * 7)
    const poseName = s.flying ? 'fly' : POSES[s.pose] ? s.pose : 'wave'
    const peeking = poseName === 'peek'
    const dir = s.dir || 1
    if (live.face !== s.mood) setFace(s.mood)
    const face = FACES[s.mood] ?? FACES.happy

    // Jodon ko nayi pose ki taraf le jao
    const P = POSES[poseName]
    for (const key in P) cur[key] = lerp(cur[key], P[key], k)
    const wob = poseName === 'wave' ? Math.sin(t * 9) * 0.3 * amp : 0
    L.arm.rotation.set(cur.aLx, 0, cur.aLz)
    L.elbow.rotation.x = cur.eL
    R.arm.rotation.set(cur.aRx, 0, cur.aRz + wob)
    R.elbow.rotation.x = cur.eR
    legL.rotation.x = cur.leg + Math.sin(t * 3) * 0.04 * amp
    legR.rotation.x = cur.leg - Math.sin(t * 3) * 0.04 * amp

    // Props aur jism ki visibility
    bodyParts.forEach((b) => (b.visible = !peeking))
    laptop.visible = poseName === 'code'
    book.visible = poseName === 'read'
    starProp.visible = poseName === 'star'
    crate.visible = peeking
    peekHands.visible = peeking && live.peek > 0.55
    flames.forEach((f) => {
      f.visible = poseName === 'fly'
      f.scale.y = 0.8 + 0.35 * Math.sin(t * 32) * amp
    })
    starProp.rotation.z = Math.sin(t * 1.5) * 0.12 * amp
    starProp.position.y = 0.3 + Math.sin(t * 2.4) * 0.03 * amp

    // Sar: crate se ubharna, mouse ki taraf dekhna
    live.peek = peeking ? Math.min(1, live.peek + dt / 1.3) : 0
    const ease = 1 - Math.pow(1 - live.peek, 3)
    head.position.y = peeking ? -0.15 + ease * 0.7 : 1.5
    live.lookX = lerp(live.lookX, s.look?.x ?? 0, k)
    live.lookY = lerp(live.lookY, s.look?.y ?? 0, k)
    live.tilt = lerp(live.tilt, face.tilt, k)
    head.rotation.y = live.lookX * 0.5 * (s.reduced ? 0.3 : 1)
    head.rotation.x = live.lookY * 0.3 + (face.up ? -0.12 : 0)
    head.rotation.z = live.tilt
    antenna.rotation.z = 0.12 + Math.sin(t * 2.6) * 0.1 * amp
    tail.rotation.z = -0.1 + Math.sin(t * 2.2) * 0.08 * amp
    tail.rotation.x = lerp(tail.rotation.x, poseName === 'fly' ? 0.9 : 0, k)

    // Aankhein: palak jhapakna
    if (t > live.blinkAt) {
      live.blinkUntil = t + 0.13
      live.blinkAt = t + 2.5 + Math.random() * 3
    }
    const blinking = t < live.blinkUntil && face.eyes === 'open' && amp
    eyes.forEach((e, i) => {
      const big = face.leftBig && i === 0 ? 1.3 : 1
      e.open.scale.set(face.eyeScale * big, blinking ? 0.1 : face.eyeScale * big, 1)
      e.g.position.y = 0.05 + (face.up ? 0.06 : 0)
    })

    // Poora jism: tairna, jhukna, mur jana
    const flyDir = s.flying ? dir : 0
    root.position.y = Math.sin(t * 2.2) * 0.07 * amp * (s.flying ? 1.5 : 1) + (peeking ? 0.3 : 0)
    root.rotation.z = lerp(root.rotation.z, -flyDir * 0.3, k)
    root.rotation.x = lerp(root.rotation.x, s.flying ? 0.2 : 0, k)
    root.rotation.y = lerp(root.rotation.y, s.flying ? dir * 0.55 : live.lookX * 0.25, k)
  }

  function dispose() {
    geos.forEach((g) => g.dispose())
    Object.values(M).forEach((m) => m.dispose())
  }

  return { root, update, dispose }
}

export function createMiloScene({ canvas, context, width, height, pixelRatio = 1 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(pixelRatio)
  renderer.setSize(width, height, false)
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50)
  camera.position.set(0, 0.95, 7.6)
  camera.lookAt(0, 0.95, 0)

  scene.add(new THREE.HemisphereLight('#ffffff', '#3a3550', 1.1))
  const key = new THREE.DirectionalLight('#fff3e0', 2.6)
  key.position.set(2.5, 3.5, 4)
  const rim = new THREE.DirectionalLight(COLORS.gold, 1.8)
  rim.position.set(-3, 2, -3)
  const fill = new THREE.DirectionalLight('#b9c4ff', 0.6)
  fill.position.set(-3, 0, 3)
  scene.add(key, rim, fill)

  const milo = createMilo()
  scene.add(milo.root)

  return {
    frame(t, dt, state) {
      milo.update(t, dt, state)
      renderer.render(scene, camera)
    },
    resize(w, h, ratio) {
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    },
    dispose() {
      milo.dispose()
      renderer.dispose()
    },
  }
}