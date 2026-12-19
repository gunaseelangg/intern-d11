import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import TeddyFallback from './TeddyFallback'

type Props = { playing: boolean; waveSignal: number }

export default function TeddyBear({ playing, waveSignal }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const playingRef = useRef(playing)
  const waveUntil = useRef(0)
  const dirty = useRef(true)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    playingRef.current = playing
    dirty.current = true
  }, [playing])

  useEffect(() => {
    waveUntil.current = performance.now() + 3000
    dirty.current = true
  }, [waveSignal])

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas: element, alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      setFallback(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, .1, 50)
    camera.position.set(0, .2, 7.2)
    camera.lookAt(0, -.08, 0)
    scene.add(new THREE.HemisphereLight(0xffedcf, 0x8a7652, 1.65))
    const key = new THREE.DirectionalLight(0xffe0ac, 3)
    key.position.set(-3, 5, 5)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0xc8ff5c, 2.4)
    rim.position.set(3, 2, -3)
    scene.add(rim)
    const fill = new THREE.DirectionalLight(0xe2edff, 1)
    fill.position.set(3, 0, 4)
    scene.add(fill)

    let seed = 147
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    const noiseSize = 128
    const noise = new Uint8Array(noiseSize * noiseSize * 4)
    for (let i = 0; i < noise.length; i += 4) {
      const value = Math.floor(75 + random() * 170)
      noise[i] = noise[i + 1] = noise[i + 2] = value
      noise[i + 3] = 255
    }
    const texture = new THREE.DataTexture(noise, noiseSize, noiseSize)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(4, 3)
    texture.needsUpdate = true
    const ball = new THREE.SphereGeometry(1, 32, 24)
    const tuft = new THREE.SphereGeometry(1, 5, 3)
    const furTuft = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })
    const furMaterials = new Map<number, THREE.MeshStandardMaterial>()
    const furMaterial = (color: number) => {
      if (!furMaterials.has(color)) furMaterials.set(color, new THREE.MeshPhysicalMaterial({
        color, roughness: .96, bumpMap: texture, bumpScale: .012,
        sheen: .8, sheenRoughness: .85, sheenColor: 0xf1c794,
      }))
      return furMaterials.get(color)!
    }
    const material = (color: number, roughness = .8) => new THREE.MeshStandardMaterial({ color, roughness })
    const sphere = (parent: THREE.Object3D, at: [number, number, number], scale: [number, number, number], mat: THREE.Material) => {
      const mesh = new THREE.Mesh(ball, mat)
      mesh.position.set(...at)
      mesh.scale.set(...scale)
      parent.add(mesh)
      return mesh
    }
    const plush = (parent: THREE.Object3D, at: [number, number, number], scale: [number, number, number], color: number, count: number) => {
      const part = new THREE.Group()
      part.position.set(...at)
      parent.add(part)
      sphere(part, [0, 0, 0], scale, furMaterial(color))
      const tuftCount = Math.round(count * 1.6)
      const hairs = new THREE.InstancedMesh(tuft, furTuft, tuftCount)
      const dummy = new THREE.Object3D()
      const normal = new THREE.Vector3()
      const up = new THREE.Vector3(0, 1, 0)
      const base = new THREE.Color(color)
      const shade = new THREE.Color()
      for (let i = 0; i < tuftCount; i++) {
        const y = random() * 2 - 1
        const angle = random() * Math.PI * 2
        const r = Math.sqrt(1 - y * y)
        const x = r * Math.cos(angle), z = r * Math.sin(angle)
        normal.set(x / scale[0], y / scale[1], z / scale[2]).normalize()
        const length = .007 + random() * .008
        dummy.position.set(x * scale[0], y * scale[1], z * scale[2]).addScaledVector(normal, length * .28)
        dummy.quaternion.setFromUnitVectors(up, normal)
        dummy.scale.set(.0035 + random() * .0025, length, .0035 + random() * .0025)
        dummy.updateMatrix()
        hairs.setMatrixAt(i, dummy.matrix)
        shade.copy(base).multiplyScalar(.92 + random() * .15)
        hairs.setColorAt(i, shade)
      }
      hairs.instanceMatrix.needsUpdate = true
      if (hairs.instanceColor) hairs.instanceColor.needsUpdate = true
      part.add(hairs)
      return part
    }
    const bear = new THREE.Group()
    scene.add(bear)
    const honey = 0xb9793e, headColor = 0xc88a4e, lightFur = 0xe4ae72
    const pad = material(0xb67a53)
    const noseMat = material(0x382017, .34)
    const eyeMat = material(0x221810, .14)
    const glint = new THREE.MeshBasicMaterial({ color: 0xffedce })
    const stitch = material(0x704023)
    const lime = material(0xb4e83f, .67)

    plush(bear, [0, -.55, 0], [.72, .89, .58], honey, 2200)
    plush(bear, [0, -.57, .45], [.44, .63, .22], lightFur, 650)
    for (const side of [-1, 1]) {
      const foot = new THREE.Group()
      foot.position.set(side * .53, -1.43, .22)
      foot.rotation.z = side * -.22
      bear.add(foot)
      plush(foot, [0, 0, 0], [.39, .42, .46], honey, 550)
      sphere(foot, [0, -.02, .39], [.25, .26, .075], pad)
      for (let j = -1; j <= 1; j++) sphere(foot, [j * .115, .21 - Math.abs(j) * .035, .39], [.065, .083, .055], pad)
    }
    const arms: THREE.Group[] = []
    for (const side of [-1, 1]) {
      const arm = new THREE.Group()
      arm.position.set(side * .65, -.25, 0)
      bear.add(arm)
      arms.push(arm)
      plush(arm, [0, -.38, 0], [.25, .48, .25], honey, 520)
      plush(arm, [0, -.76, .02], [.27, .28, .26], headColor, 360)
      sphere(arm, [0, -.77, .235], [.16, .17, .055], pad)
      for (let j = -1; j <= 1; j++) sphere(arm, [j * .08, -.62 + Math.abs(j) * .02, .23], [.045, .055, .035], pad)
    }
    const head = new THREE.Group()
    head.position.set(0, .63, .04)
    bear.add(head)
    for (const side of [-1, 1]) {
      plush(head, [side * .73, .59, -.08], [.32, .34, .23], headColor, 400)
      sphere(head, [side * .73, .59, .105], [.19, .21, .075], pad)
    }
    plush(head, [0, 0, 0], [.91, .78, .67], headColor, 3000)
    sphere(head, [0, -.23, .56], [.42, .31, .25], furMaterial(lightFur))
    sphere(head, [0, -.11, .77], [.17, .11, .105], noseMat)
    sphere(head, [-.055, -.075, .848], [.046, .023, .018], material(0x775143, .3))
    const eyes: THREE.Group[] = []
    for (const side of [-1, 1]) {
      const eye = new THREE.Group()
      eye.position.set(side * .34, .11, .59)
      head.add(eye)
      eyes.push(eye)
      sphere(eye, [0, 0, 0], [.105, .145, .09], eyeMat)
      sphere(eye, [-.028, .045, .072], [.026, .03, .018], glint)
    }
    const line = (points: THREE.Vector3[], radius: number) => {
      const curve = new THREE.CatmullRomCurve3(points)
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, radius, 8, false), stitch)
      head.add(mesh)
    }
    line([new THREE.Vector3(0, -.19, .802), new THREE.Vector3(0, -.27, .802), new THREE.Vector3(-.13, -.32, .763)], .014)
    line([new THREE.Vector3(0, -.27, .802), new THREE.Vector3(.07, -.32, .789), new THREE.Vector3(.15, -.29, .755)], .014)
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(.48, .13, 16, 48), lime)
    scarf.rotation.x = Math.PI / 2
    scarf.scale.set(1.2, .95, 1)
    scarf.position.set(0, .02, .04)
    bear.add(scarf)
    sphere(bear, [.17, .005, .53], [.16, .14, .13], lime)
    const scarfEnd = sphere(bear, [.24, -.23, .56], [.105, .27, .065], lime)
    scarfEnd.rotation.z = .24

    let rotationX = 0, rotationY = -.18, pointerX = 0, pointerY = 0
    let dragging = false, pointerId = -1, visible = true, frame = 0
    let wave = .85, last = 0
    arms[0].rotation.z = -.35
    arms[1].rotation.z = 2.3
    const start = performance.now()
    const resize = () => {
      const width = element.clientWidth, height = element.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.position.z = 7.2 * Math.max(1, .88 / camera.aspect)
      camera.updateProjectionMatrix()
      dirty.current = true
    }
    const pointerDown = (e: PointerEvent) => {
      dragging = true
      pointerId = e.pointerId
      pointerX = e.clientX
      pointerY = e.clientY
      element.setPointerCapture(e.pointerId)
      element.classList.add('dragging')
    }
    const pointerMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return
      rotationY += (e.clientX - pointerX) * .012
      rotationX = THREE.MathUtils.clamp(rotationX + (e.clientY - pointerY) * .008, -.5, .5)
      pointerX = e.clientX
      pointerY = e.clientY
      dirty.current = true
    }
    const pointerUp = () => {
      dragging = false
      pointerId = -1
      element.classList.remove('dragging')
    }
    const keyboard = (e: KeyboardEvent) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(e.key)) return
      e.preventDefault()
      if (e.key === 'ArrowLeft') rotationY -= .2
      if (e.key === 'ArrowRight') rotationY += .2
      if (e.key === 'ArrowUp') rotationX = Math.max(-.5, rotationX - .1)
      if (e.key === 'ArrowDown') rotationX = Math.min(.5, rotationX + .1)
      if (e.key === 'Home') { rotationX = 0; rotationY = -.18 }
      dirty.current = true
    }
    element.addEventListener('pointerdown', pointerDown)
    element.addEventListener('pointermove', pointerMove)
    element.addEventListener('pointerup', pointerUp)
    element.addEventListener('pointercancel', pointerUp)
    element.addEventListener('lostpointercapture', pointerUp)
    element.addEventListener('keydown', keyboard)
    const sizes = new ResizeObserver(resize)
    sizes.observe(element)
    const visibility = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true
      if (visible) dirty.current = true
    })
    visibility.observe(element)
    resize()
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const dt = last ? Math.min((now - last) / 1000, .05) : 0
      last = now
      if (!visible || (!playingRef.current && !dirty.current)) return
      const t = (now - start) / 1000
      if (playingRef.current) {
        const target = now < waveUntil.current || t % 6 < 3.5 ? 1 : .08
        wave += (target - wave) * (1 - Math.exp(-dt * 6))
        bear.position.y = Math.sin(t * 2.3) * .035
        head.rotation.z = Math.sin(t * 2) * .035 + wave * .035
        head.rotation.y = Math.sin(t * 1.3) * .05
        arms[0].rotation.z = -.35 + Math.sin(t * 2) * .025
        arms[1].rotation.z = .35 + wave * (2.0 + Math.sin(t * 9) * .22)
        const blink = t % 4.3
        const eyeHeight = blink > 4.12 ? Math.max(.08, Math.abs(blink - 4.21) / .09) : 1
        eyes.forEach(eye => { eye.scale.y = eyeHeight })
      }
      bear.rotation.set(rotationX, rotationY, 0)
      renderer.render(scene, camera)
      dirty.current = false
    }
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      visibility.disconnect()
      element.removeEventListener('pointerdown', pointerDown)
      element.removeEventListener('pointermove', pointerMove)
      element.removeEventListener('pointerup', pointerUp)
      element.removeEventListener('pointercancel', pointerUp)
      element.removeEventListener('lostpointercapture', pointerUp)
      element.removeEventListener('keydown', keyboard)
      const geometries = new Set<THREE.BufferGeometry>()
      const materials = new Set<THREE.Material>()
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          geometries.add(object.geometry)
          const list = Array.isArray(object.material) ? object.material : [object.material]
          list.forEach((m: THREE.Material) => materials.add(m))
        }
      })
      geometries.forEach(g => g.dispose())
      materials.forEach(m => m.dispose())
      texture.dispose()
      renderer.dispose()
    }
  }, [])

  if (fallback) return <TeddyFallback/>
  return <canvas ref={canvas} className="teddy-canvas" tabIndex={0} role="img" aria-label="Animated 3D teddy bear. Drag or use arrow keys to rotate."/>
}
