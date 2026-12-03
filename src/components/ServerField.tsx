import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'

// Datacenter aisle: two rows of racks receding into fog, camera dollies forward in a seamless loop.
const RACKS_PER_ROW = 40, RACK_GAP = 0.7, UNITS = 20, AISLE_X = 1.7
const RACK_W = 0.6, RACK_H = 2.0, RACK_D = 1.0
const LOOP = RACK_GAP * 4 // camera resets by this distance; ceiling strips share the period

function themeColor() {
  return new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--inverse-surface').trim() || '#213145')
}

export default function ServerField({ paused = false }: { paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(paused)
  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = ref.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return // no WebGL: the hero keeps its solid background
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1

    const scene = new THREE.Scene()
    scene.background = themeColor()
    scene.fog = new THREE.Fog(scene.background, 5, 26)
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 60)

    // lights
    scene.add(new THREE.HemisphereLight(0x9fd3f5, 0x05101c, 0.5))
    const key = new THREE.DirectionalLight(0xcfe9ff, 1.2)
    key.position.set(-4, 8, 6)
    scene.add(key)
    for (let i = 0; i < 4; i++) {
      const p = new THREE.PointLight(0x9fd3f5, 6, 9, 2)
      p.position.set(0, 2.9, 2 - i * 6)
      scene.add(p)
    }

    // floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 80),
      new THREE.MeshStandardMaterial({ color: 0x0a1424, metalness: 0.85, roughness: 0.22 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.z = -25
    scene.add(floor)

    // ceiling light strips
    const stripGeo = new THREE.BoxGeometry(0.12, 0.03, 1.6)
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xdff4ff })
    for (let z = 4; z > -40; z -= LOOP) {
      const s = new THREE.Mesh(stripGeo, stripMat)
      s.position.set(0, 3.1, z)
      scene.add(s)
    }

    // rack bodies
    const rackGeo = new THREE.BoxGeometry(RACK_W, RACK_H, RACK_D)
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x151d29, metalness: 0.75, roughness: 0.32 })
    const frameGeo = new THREE.BoxGeometry(RACK_W + 0.02, RACK_H + 0.02, 0.04)
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x2b3747, metalness: 0.9, roughness: 0.25 })
    const unitGeo = new THREE.BoxGeometry(RACK_W - 0.08, (RACK_H - 0.12) / UNITS - 0.012, 0.03)
    const unitMat = new THREE.MeshStandardMaterial({ color: 0x27333f, metalness: 0.6, roughness: 0.45 })
    const ledGeo = new THREE.SphereGeometry(0.009, 6, 6)
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff })

    const nRacks = RACKS_PER_ROW * 2
    const units = new THREE.InstancedMesh(unitGeo, unitMat, nRacks * UNITS)
    const leds = new THREE.InstancedMesh(ledGeo, ledMat, nRacks * UNITS * 2)
    const ledBase: THREE.Color[] = []
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1)
    const green = new THREE.Color(0x4ade80), amber = new THREE.Color(0xfbbf24), blue = new THREE.Color(0x91cfee)
    let ui = 0, li = 0
    for (let side = -1; side <= 1; side += 2) {
      const yaw = side < 0 ? Math.PI / 2 : -Math.PI / 2 // front face toward the aisle
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
      for (let i = 0; i < RACKS_PER_ROW; i++) {
        const z = 4 - i * RACK_GAP, x = side * AISLE_X
        const body = new THREE.Mesh(rackGeo, rackMat)
        body.position.set(x + side * RACK_D / 2, RACK_H / 2, z)
        body.rotation.y = yaw
        scene.add(body)
        const frame = new THREE.Mesh(frameGeo, frameMat)
        frame.position.set(x - side * 0.02, RACK_H / 2, z)
        frame.rotation.y = yaw
        scene.add(frame)
        for (let u = 0; u < UNITS; u++) {
          const y = 0.08 + (u + 0.5) * ((RACK_H - 0.12) / UNITS)
          v.set(x - side * 0.02, y, z)
          units.setMatrixAt(ui++, m.compose(v, q, one))
          for (let k = 0; k < 2; k++) {
            const lx = side * 0.045 // just proud of the unit face
            v.set(x - lx, y, z + (side < 0 ? 1 : -1) * (0.2 - k * 0.05))
            leds.setMatrixAt(li, m.compose(v, q, one))
            const c = Math.random() < 0.12 ? amber : Math.random() < 0.5 ? green : blue
            ledBase.push(c)
            leds.setColorAt(li++, c)
          }
        }
      }
    }
    scene.add(units, leds)

    // bloom for LEDs and strips
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.4, 0.5, 0.75)
    composer.addPass(bloom)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement!
      renderer.setSize(w, h, false)
      composer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement!)
    resize()

    const themeObs = new MutationObserver(() => {
      scene.background = themeColor()
      ;(scene.fog as THREE.Fog).color = scene.background
    })
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const dim = new THREE.Color(0x0b1c30)
    const target = new THREE.Vector3(0, 1.1, -12)
    let raf = 0, t = 0, last = performance.now(), first = true
    const frame = () => {
      const now = performance.now()
      if (pausedRef.current && !first) {
        last = now
        raf = requestAnimationFrame(frame)
        return
      }
      t += (now - last) / 1000
      last = now
      camera.position.set(Math.sin(t * 0.25) * 0.25, 1.45 + Math.sin(t * 0.4) * 0.05, 7 - ((t * 0.45) % LOOP))
      camera.lookAt(target)
      for (let n = 0; n < 12; n++) {
        const i = (Math.random() * ledBase.length) | 0
        leds.setColorAt(i, Math.random() < 0.3 ? dim : ledBase[i])
      }
      leds.instanceColor!.needsUpdate = true
      composer.render()
      first = false
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      themeObs.disconnect()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          ;(o.material as THREE.Material).dispose()
        }
      })
      pmrem.dispose()
      composer.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />
}
