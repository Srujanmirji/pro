import { writeFile } from 'node:fs/promises'
import * as THREE from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'

// GLTFExporter uses FileReader to pack the final binary in browsers.
globalThis.FileReader ??= class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend?.()
  }
}

const scene = new THREE.Scene()
const material = (color, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness })
const skin = material('#a86b4d')
const earShade = material('#8d4e36')
const hair = material('#17171b', 0.69)
const strand = material('#222126', 0.73)
const dark = material('#281b19')
const shirt = material('#191821')
const collar = material('#22202c')
const lip = material('#955745')
const whites = material('#e2ccbb', 0.54)
const iris = material('#532e1e', 0.48)
const pupil = material('#171417', 0.37)
const glint = material('#f7e7d1', 0.34)

function mesh(name, geometry, finish, parent = scene) {
  const object = new THREE.Mesh(geometry, finish)
  object.name = name
  parent.add(object)
  return object
}

const sphere = new THREE.SphereGeometry(1, 28, 20)
function ball(name, finish, center, radii, parent = scene) {
  const object = mesh(name, sphere, finish, parent)
  object.position.set(...center)
  object.scale.set(...radii)
  return object
}

function grid(rows, columns, sample, reverse = false) {
  const positions = []
  const triangles = []
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      positions.push(...sample(i / rows, j / columns))
      if (i === rows || j === columns) continue
      const a = i * (columns + 1) + j
      const b = a + columns + 1
      if (reverse) triangles.push(a, b, a + 1, b, b + 1, a + 1)
      else triangles.push(a, a + 1, b, b, a + 1, b + 1)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(triangles)
  geometry.computeVertexNormals()
  return geometry
}

function profileAt(profile, y) {
  const index = profile.findIndex(([height]) => height >= y)
  if (index <= 0) return profile[index === 0 ? 0 : profile.length - 1].slice(1)
  const a = profile[index - 1]
  const b = profile[index]
  const t = (y - a[0]) / (b[0] - a[0])
  return a.slice(1).map((value, j) => {
    const prev = profile[Math.max(0, index - 2)]
    const next = profile[Math.min(profile.length - 1, index + 1)]
    const slopeA = (b[j + 1] - prev[j + 1]) / (b[0] - prev[0])
    const slopeB = (next[j + 1] - value) / (next[0] - a[0])
    return (2*t**3 - 3*t*t + 1)*value + (t**3 - 2*t*t + t)*slopeA*(b[0]-a[0])
        + (3*t*t - 2*t**3)*b[j+1] + (t**3 - t*t)*slopeB*(b[0]-a[0])
  })
}

// Each profile row sets height, half width, half depth and center depth.
const face = [
  [0.207, 0.003, 0.007, 0.074], [0.227, 0.069, 0.078, 0.066],
  [0.278, 0.134, 0.122, 0.017], [0.342, 0.174, 0.150, 0],
  [0.421, 0.191, 0.161, -0.009], [0.498, 0.192, 0.159, -0.013],
  [0.573, 0.176, 0.151, -0.012], [0.634, 0.129, 0.114, -0.013],
  [0.675, 0.004, 0.008, -0.015],
]
const bump = (x, y, cx, cy, sx, sy) => Math.exp(-(((x-cx)/sx)**2 + ((y-cy)/sy)**2))
function features(x, y, front) {
  const center = Math.abs(x)
  return front**4 * (
    0.060 * bump(center, y, 0, 0.392, 0.039, 0.032)
    + 0.037 * bump(center, y, 0, 0.445, 0.024, 0.072)
    + 0.032 * bump(center, y, 0.029, 0.382, 0.019, 0.018)
    + 0.021 * bump(center, y, 0.121, 0.393, 0.055, 0.056)
    + 0.016 * bump(center, y, 0, 0.328, 0.087, 0.041)
    - 0.015 * bump(center, y, 0.082, 0.463, 0.038, 0.026)
  )
}
function loft(name, profile, finish, faceDetail = false) {
  return mesh(name, grid(88, 112, (u, v) => {
    const y = THREE.MathUtils.lerp(profile[0][0], profile.at(-1)[0], u)
    const [width, depth, center] = profileAt(profile, y)
    const angle = (v + 0.5) * Math.PI * 2
    const x = width * Math.sin(angle)
    const front = Math.cos(angle)
    const z = center + depth * front + (faceDetail ? features(x, y, Math.max(0, front)) : 0)
    return [x, y, z]
  }), finish)
}

function frontDepth(x, y) {
  const [width, depth, center] = profileAt(face, y)
  const front = Math.sqrt(Math.max(0, 1 - (x / width)**2))
  return center + depth * front + features(x, y, front)
}

function ribbon(name, finish, sample, radius, depthScale = 0.7) {
  const geometry = grid(36, 10, (u, v) => {
    const point = sample(u)
    const tangent = sample(Math.min(1, u + 0.001)).sub(sample(Math.max(0, u - 0.001))).normalize()
    const side = new THREE.Vector3(tangent.y, -tangent.x, 0).normalize()
    const normal = new THREE.Vector3().crossVectors(side, tangent).normalize()
    const angle = v * Math.PI * 2
    const width = radius(u)
    return point.addScaledVector(side, width * Math.cos(angle))
      .addScaledVector(normal, width * Math.sin(angle) * depthScale).toArray()
  }, true)
  return mesh(name, geometry, finish)
}
const faceLine = (name, finish, path, width, lift = 0.005) =>
  ribbon(name, finish, t => {
    const [x, y] = path(t)
    return new THREE.Vector3(x, y, frontDepth(x, y) + lift)
  }, t => width * Math.max(0.04, Math.sin(Math.PI * t)**0.47))

loft('Face', face, skin, true)
loft('Neck', [[-0.04,0.115,0.112,-0.035],[0.125,0.093,0.099,-0.041],
  [0.252,0.107,0.105,-0.027],[0.314,0.088,0.088,-0.027]], skin)
loft('Black shirt', [[-0.48,0.317,0.152,-0.037],[-0.29,0.354,0.164,-0.052],
  [-0.13,0.364,0.158,-0.047],[-0.047,0.300,0.137,-0.046],
  [0.028,0.153,0.108,-0.041],[0.048,0.104,0.108,-0.043]], shirt)

for (const side of [-1, 1]) {
  const outer = ball('Ear', skin, [side*0.185,0.395,-0.009], [0.038,0.067,0.025])
  outer.rotation.z = -side * 0.22
  ball('Ear inset', earShade, [side*0.205,0.398,0.013], [0.015,0.038,0.007])
  ball('Ear rim', skin, [side*0.195,0.408,0.019], [0.012,0.030,0.010])

  const cx = side * 0.083
  const cy = 0.454 + side * 0.002
  mesh('Almond sclera', grid(18, 26, (u, v) => {
    const x = cx + (u - 0.5) * 0.093
    const envelope = Math.sin(Math.PI * u)
    const y = cy + side * (x-cx)*0.05 + (v - 0.47) * 0.041 * envelope
    return [x, y, frontDepth(x,y) + 0.005 + 0.015 * envelope * Math.sin(Math.PI*v)]
  }), whites).material.side = THREE.DoubleSide

  const eye = new THREE.Group()
  eye.name = side < 0 ? 'eyeLeft' : 'eyeRight'
  eye.position.set(cx, cy, frontDepth(cx,cy) - 0.025)
  scene.add(eye)
  ball('Brown iris', iris, [0,0,0.047], [0.0152,0.0165,0.004], eye)
  ball('Pupil', pupil, [0,0,0.0505], [0.0079,0.0094,0.002], eye)
  ball('Catchlight', glint, [-0.004,0.005,0.0522], [0.003,0.003,0.001], eye)

  for (const edge of [-1, 1]) {
    faceLine('Lid', edge === 1 ? dark : earShade, t => {
      const x = cx + (t - 0.5) * 0.093
      return [x, cy + side * (x-cx)*0.05 + edge * 0.020 * Math.sin(Math.PI*t)]
    }, edge === 1 ? 0.004 : 0.0033)
  }
  faceLine('Tapered brow', hair, t => {
    const x = side * (0.035 + t * 0.100)
    return [x, cy + 0.044 + Math.sin(Math.PI * t) * 0.009 - t * 0.005]
  }, 0.008)
  faceLine('Nostril', earShade, t => [
    side*(0.012 + t * 0.032), 0.374 + 0.006 * Math.sin(Math.PI*t),
  ], 0.0042)
  for (let row = 0; row < 3; row++) {
    faceLine('Mustache', row === 0 ? dark : hair, t => [
      side*(0.006+t*0.061), 0.350 + 0.009*Math.sin(Math.PI*t) + row*0.0036 - t*0.004,
    ], 0.0027, 0.004)
  }

  const points = [[0.012,0.005,0.122],[0.085,0.075,0.082],[0.161,0.009,0.059],
    [0.123,-0.089,0.114],[0.078,-0.047,0.125]]
  const positions = points.flatMap(([x,y,z]) => [side*x,y,z])
  const flap = new THREE.BufferGeometry()
  flap.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  flap.setIndex(side === 1 ? [0,1,4,1,2,4,2,3,4] : [0,4,1,1,4,2,2,4,3])
  flap.computeVertexNormals()
  mesh('Open collar', flap, collar).material.side = THREE.DoubleSide
}

faceLine('Lower lip', lip, t => [
  (t-0.5)*0.121, 0.320 - 0.008*Math.sin(Math.PI*t) + t*0.005,
], 0.009)
faceLine('Closed smile', dark, t => [
  (t-0.5)*0.133, 0.324 - 0.007*Math.sin(Math.PI*t) + t*0.006,
], 0.0034, 0.012)
for (const y of [-0.12,-0.23,-0.34]) {
  ball('Shirt button', collar, [0.006,y,0.112], [0.009,0.009,0.004])
}

// Short sides and a deliberately asymmetric front hairline.
mesh('Swept hair', grid(60, 104, (u, v) => {
  const angle = (1 - v) * Math.PI * 2
  const front = Math.max(0, Math.cos(angle))
  const limit = 2.10 - 1.1 * front**2 + 0.21 * Math.sin(angle) * front
  const phi = Math.max(0.001, u * limit)
  const grooves = 1 + 0.007 * Math.cos(angle * 61 + phi * 4)
  const spread = Math.sin(phi) * grooves
  const x = 0.195 * spread * Math.sin(angle) - 0.016 * (1-u)
  const y = 0.51 + 0.201*Math.cos(phi) + 0.012*front*Math.sin(angle)*spread
  const z = -0.017 + 0.159*spread*Math.cos(angle) + 0.014*front
  return [x,y,z]
}), hair).material.side = THREE.DoubleSide

for (let i = 0; i < 7; i++) {
  const t = i / 6
  const shape = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0.133 - t*0.037, 0.608 + t*0.060, 0.068-t*0.035),
    new THREE.Vector3(0.053 - t*0.040, 0.705 + t*0.026, 0.116-t*0.020),
    new THREE.Vector3(-0.078-t*0.077, 0.643+t*0.054, 0.199-t*0.089),
    new THREE.Vector3(-0.040-t*0.132, 0.518+t*0.075, 0.150-t*0.049),
  )
  ribbon('Swept lock', i % 3 === 0 ? strand : hair, u => shape.getPoint(u),
    u => 0.039 * Math.max(0.015, Math.sin(Math.PI*u)**0.58), 0.54)
}

const camera = new THREE.PerspectiveCamera(20, 16/9, 0.1, 100)
camera.name = 'Camera'
scene.add(camera)
const stops = [
  { angle: 0, distance: 3.15, height: .43, look: [0,.25,.03], anchor: [0,.45,.16] },
  { angle: -0.42, distance: 2.46, height: .50, look: [.21,.38,.01], anchor: [-.11,.45,.14] },
  { angle: -0.67, distance: 2.39, height: .36, look: [.21,.33,-.02], anchor: [-.15,.36,.10] },
  { angle: 0.40, distance: 2.65, height: .55, look: [.23,.38,.02], anchor: [.12,.46,.14] },
  { angle: 0.61, distance: 2.52, height: .35, look: [.22,.32,.01], anchor: [.14,.35,.11] },
  { angle: 0.14, distance: 2.80, height: .44, look: [.20,.38,.02], anchor: [0,.45,.17] },
  { angle: -0.81, distance: 3.24, height: .53, look: [.20,.37,0], anchor: [-.10,.43,.13] },
]
const positions = []
const rotations = []
stops.forEach(({angle,distance,height,look,anchor}, index) => {
  const point = new THREE.Object3D()
  point.name = index === stops.length - 1 ? 'focus-works' : `focus-${index}`
  point.position.set(...anchor)
  point.userData = { dofBokeh: index === 0 ? 1.2 : 2, dofFocusRange: 0.46 }
  scene.add(point)
  camera.position.set(Math.sin(angle)*distance,height,Math.cos(angle)*distance)
  camera.lookAt(...look)
  positions.push(...camera.position.toArray())
  rotations.push(...camera.quaternion.toArray())
})
camera.position.fromArray(positions)
camera.quaternion.fromArray(rotations)
const seconds = [0,50,100,150,200,250,350].map(frame => frame/24)
const animation = new THREE.AnimationClip('CameraAction', -1, [
  new THREE.VectorKeyframeTrack('Camera.position', seconds, positions),
  new THREE.QuaternionKeyframeTrack('Camera.quaternion', seconds, rotations),
])
const buffer = await new GLTFExporter().parseAsync(scene, { binary: true, animations: [animation] })
await writeFile(new URL('../public/models/srujan.glb', import.meta.url), Buffer.from(buffer))
