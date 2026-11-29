import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { Renderer } from './engine/renderer'
import { PoseEngine } from './choreography/pose-engine'
import { POSE_STORE } from './choreography/pose-store'

export type DemoMarker = {
  id: string
  label: string
  at: number
}

export const DEMO_DURATION = 8
export const DEMO_MARKERS: DemoMarker[] = [
  { id: 'start', label: 'Position de départ', at: 0 },
    { id: 'bent-knee', label: 'Jambe pliée droite', at: 3 },
  { id: 'ballet', label: 'Ballet leg', at: 5 },
  { id: 'hold', label: 'Maintien', at: 6.2 },
]

const MODEL_CANDIDATES = [
  '/manus-storage/game/sha256/39d5f95d4620626edf5d74df1e4c05b96b2d279ad58e43a1b547f2ed0a36cfdd.glb',
  'assets/models/synchronat_nageuse_r15_animated.glb',
  '/manus-storage/game/sha256/bc20fe97862b0c1d5f976a0016372f7653082b96dd3b75235277f8173ccf3f2b.glb',
  'assets/models/synchronat_nageuse_r15_rigged.glb',
  '/manus-storage/game/sha256/097f3b503b6d2a94924721455391f47606dc01eb35805bda5362c0e1e3508a8c.glb',
  'assets/models/synchronat_nageuse_base_r15.glb',
]

export class DemoScene {
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera
  private readonly renderer: Renderer
  private readonly controls: OrbitControls
  private readonly water: THREE.Mesh
  private readonly guideGroup = new THREE.Group()
  private readonly avatar: THREE.Group
  private readonly proceduralAvatar: THREE.Group
  private mixerForModel?: THREE.AnimationMixer
  private poseEngine?: PoseEngine
  private posePhase = ''
  private modelLoaded = false
  private elapsed = 0
  private playing = false
  private speed = 1
  private guides = true
  private completed = false
  private lastUpdate = performance.now()

  constructor(renderer: Renderer) {
    this.renderer = renderer
    this.scene.background = new THREE.Color('#dfeceb')
    this.scene.fog = new THREE.Fog('#dfeceb', 9, 26)

    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    // Vue juge : l’axe longitudinal de la nageuse est X. La caméra se place
    // au bord du bassin, au niveau de l’eau, pour voir la nageuse de profil
    // des pieds à la tête et lire la ligne transversale devant elle.
    this.camera.position.set(0, 2.1, 7.4)

    this.controls = new OrbitControls(this.camera, renderer.canvas)
    this.controls.target.set(0, 1.45, 0)
    this.controls.enableDamping = true
    this.controls.enableRotate = false
    this.controls.enableZoom = false
    this.controls.enablePan = false
    this.controls.dampingFactor = 0.08
    this.controls.minDistance = 3.4
    this.controls.maxDistance = 9
    this.controls.maxPolarAngle = Math.PI * 0.48
    this.controls.update()

    this.scene.add(new THREE.HemisphereLight('#f7ffff', '#78949a', 2.8))
    const key = new THREE.DirectionalLight('#ffffff', 3.2)
    key.position.set(4, 8, 5)
    key.castShadow = true
    this.scene.add(key)
    const fill = new THREE.DirectionalLight('#b6d9df', 1.2)
    fill.position.set(-5, 2, -2)
    this.scene.add(fill)

    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.2, 10),
      new THREE.MeshStandardMaterial({ color: '#e9efed', roughness: 0.92 }),
    )
    deck.position.y = 0.35
    deck.receiveShadow = true
    this.scene.add(deck)

    const waterMaterial = new THREE.MeshPhysicalMaterial({
      color: '#74bdc5',
      transparent: true,
      opacity: 0.58,
      roughness: 0.2,
      metalness: 0,
      transmission: 0.05,
    })
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), waterMaterial)
    this.water.rotation.x = -Math.PI / 2
    this.water.position.y = 1.45
    this.scene.add(this.water)

    const lane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 6.8),
      new THREE.MeshBasicMaterial({ color: '#d6f0ef', transparent: true, opacity: 0.48 }),
    )
    lane.rotation.x = -Math.PI / 2
    lane.position.set(0, 1.465, 0)
    this.scene.add(lane)

    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(12, 2.1, 0.16),
      new THREE.MeshStandardMaterial({ color: '#cddedd', roughness: 0.85 }),
    )
    wall.position.set(0, 1.3, -4)
    this.scene.add(wall)

    this.addGuides()
    this.proceduralAvatar = this.createProceduralR15()
    this.avatar = this.proceduralAvatar
    this.scene.add(this.avatar)
    void this.tryLoadModel()
  }

  get isPlaying(): boolean {
    return this.playing
  }

  get progress(): number {
    return Math.min(1, this.elapsed / DEMO_DURATION)
  }

  get currentMarker(): DemoMarker {
    const active = [...DEMO_MARKERS].reverse().find(marker => this.elapsed >= marker.at)
    return active ?? DEMO_MARKERS[0]
  }

  get isModelLoaded(): boolean {
    return this.modelLoaded
  }

  play(): void {
    if (this.progress >= 1) this.reset()
    this.playing = true
  }

  pause(): void {
    this.playing = false
  }

  reset(): void {
    this.elapsed = 0
    this.playing = false
    this.completed = false
    this.lastUpdate = performance.now()
    this.applyProceduralPose(0)
    this.mixerForModel?.setTime(0)
    this.applyModelPose(0)
  }

  seek(seconds: number): void {
    this.elapsed = THREE.MathUtils.clamp(seconds, 0, DEMO_DURATION)
    this.playing = false
    this.completed = this.elapsed >= DEMO_DURATION
    this.lastUpdate = performance.now()
    this.mixerForModel?.setTime(this.elapsed)
    if (!this.modelLoaded) this.applyProceduralPose(this.elapsed)
    else this.applyModelPose(this.elapsed)
  }

  setSpeed(speed: number): void {
    this.speed = speed
    if (this.mixerForModel) this.mixerForModel.timeScale = speed
  }

  toggleGuides(): boolean {
    this.guides = !this.guides
    this.guideGroup.visible = this.guides
    return this.guides
  }

  update(): { completed: boolean; marker: DemoMarker } {
    const now = performance.now()
    const dt = Math.min(0.05, Math.max(0, (now - this.lastUpdate) / 1000))
    this.lastUpdate = now
    if (this.playing) {
      this.elapsed = Math.min(DEMO_DURATION, this.elapsed + dt * this.speed)
      if (this.mixerForModel) this.mixerForModel.update(dt * this.speed)
      if (!this.modelLoaded) this.applyProceduralPose(this.elapsed)
      else this.applyModelPose(this.elapsed)
      if (this.elapsed >= DEMO_DURATION) {
        this.playing = false
        this.completed = true
      }
    }
    this.controls.update()
    return { completed: this.completed, marker: this.currentMarker }
  }

  render(): void {
    this.renderer.render(this.scene, this.camera)
  }

  dispose(): void {
    this.controls.dispose()
    this.scene.traverse(object => {
      const mesh = object as THREE.Mesh
      if (mesh.geometry) mesh.geometry.dispose()
      const material = mesh.material
      for (const item of Array.isArray(material) ? material : material ? [material] : []) item.dispose()
    })
  }

  private addGuides(): void {
    const surface = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 1.48, -2.8),
        new THREE.Vector3(0, 1.48, 2.8),
      ]),
      new THREE.LineBasicMaterial({ color: '#c36942' }),
    )
    const vertical = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.48, 0),
        new THREE.Vector3(0, 3.25, 0),
      ]),
      new THREE.LineDashedMaterial({ color: '#466c75', dashSize: 0.1, gapSize: 0.07 }),
    )
    vertical.computeLineDistances()
    const horizontal = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-2.2, 1.5, 0),
        new THREE.Vector3(2.2, 1.5, 0),
      ]),
      new THREE.LineDashedMaterial({ color: '#466c75', dashSize: 0.1, gapSize: 0.07 }),
    )
    horizontal.computeLineDistances()
    this.guideGroup.add(surface, vertical, horizontal)
    this.scene.add(this.guideGroup)
  }

  private createProceduralR15(): THREE.Group {
    const group = new THREE.Group()
    group.name = 'R15_Procedural_Demo'
    group.position.set(0, 1.52, 0.2)

    const bodyMaterial = new THREE.MeshStandardMaterial({ color: '#d5a18e', roughness: 0.75 })
    const suitMaterial = new THREE.MeshStandardMaterial({ color: '#172a31', roughness: 0.6 })
    const capMaterial = new THREE.MeshStandardMaterial({ color: '#f8fbfa', roughness: 0.42 })

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.34, 1.24), suitMaterial)
    torso.name = 'UpperTorso'
    torso.castShadow = true
    torso.position.z = 0
    group.add(torso)

    const lowerTorso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.5), suitMaterial)
    lowerTorso.name = 'LowerTorso'
    lowerTorso.position.z = -0.65
    lowerTorso.castShadow = true
    group.add(lowerTorso)

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), bodyMaterial)
    head.name = 'Head'
    head.position.z = 0.78
    head.castShadow = true
    group.add(head)
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.235, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), capMaterial)
    cap.position.set(0, 0.04, 0.79)
    cap.castShadow = true
    group.add(cap)

    const makePart = (name: string, geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, position: THREE.Vector3): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, material)
      mesh.name = name
      mesh.position.copy(position)
      mesh.castShadow = true
      parent.add(mesh)
      return mesh
    }

    makePart('LeftUpperArm', new THREE.CapsuleGeometry(0.09, 0.34, 6, 10), bodyMaterial, group, new THREE.Vector3(-0.38, 0, 0.28)).rotation.z = Math.PI / 2
    makePart('LeftLowerArm', new THREE.CapsuleGeometry(0.075, 0.32, 6, 10), bodyMaterial, group, new THREE.Vector3(-0.77, 0, 0.28)).rotation.z = Math.PI / 2
    makePart('LeftHand', new THREE.BoxGeometry(0.12, 0.12, 0.22), bodyMaterial, group, new THREE.Vector3(-1.03, 0, 0.28)).rotation.z = Math.PI / 2
    makePart('RightUpperArm', new THREE.CapsuleGeometry(0.09, 0.34, 6, 10), bodyMaterial, group, new THREE.Vector3(0.38, 0, 0.28)).rotation.z = Math.PI / 2
    makePart('RightLowerArm', new THREE.CapsuleGeometry(0.075, 0.32, 6, 10), bodyMaterial, group, new THREE.Vector3(0.77, 0, 0.28)).rotation.z = Math.PI / 2
    makePart('RightHand', new THREE.BoxGeometry(0.12, 0.12, 0.22), bodyMaterial, group, new THREE.Vector3(1.03, 0, 0.28)).rotation.z = Math.PI / 2

    const leftUpperLeg = new THREE.Group()
    leftUpperLeg.name = 'LeftUpperLeg'
    leftUpperLeg.position.set(-0.16, 0, -0.78)
    group.add(leftUpperLeg)
    makePart('LeftUpperLegSegment', new THREE.CapsuleGeometry(0.105, 0.5, 6, 10), bodyMaterial, leftUpperLeg, new THREE.Vector3(0, 0, -0.3)).rotation.x = Math.PI / 2
    const leftLowerLeg = new THREE.Group()
    leftLowerLeg.name = 'LeftLowerLeg'
    leftLowerLeg.position.set(0, 0, -0.62)
    leftUpperLeg.add(leftLowerLeg)
    makePart('LeftLowerLegSegment', new THREE.CapsuleGeometry(0.085, 0.46, 6, 10), bodyMaterial, leftLowerLeg, new THREE.Vector3(0, 0, -0.28)).rotation.x = Math.PI / 2
    makePart('LeftFoot', new THREE.BoxGeometry(0.14, 0.14, 0.34), bodyMaterial, leftLowerLeg, new THREE.Vector3(0, 0, -0.58))

    const rightUpperLeg = new THREE.Group()
    rightUpperLeg.name = 'RightUpperLeg'
    rightUpperLeg.position.set(0.16, 0, -0.78)
    group.add(rightUpperLeg)
    makePart('RightUpperLegSegment', new THREE.CapsuleGeometry(0.105, 0.5, 6, 10), bodyMaterial, rightUpperLeg, new THREE.Vector3(0, 0, -0.3)).rotation.x = Math.PI / 2
    const rightLowerLeg = new THREE.Group()
    rightLowerLeg.name = 'RightLowerLeg'
    rightLowerLeg.position.set(0, 0, -0.62)
    rightUpperLeg.add(rightLowerLeg)
    makePart('RightLowerLegSegment', new THREE.CapsuleGeometry(0.085, 0.46, 6, 10), bodyMaterial, rightLowerLeg, new THREE.Vector3(0, 0, -0.28)).rotation.x = Math.PI / 2
    makePart('RightFoot', new THREE.BoxGeometry(0.14, 0.14, 0.34), bodyMaterial, rightLowerLeg, new THREE.Vector3(0, 0, -0.58))

    // Keep the R15 nomenclature visible for the future GLB adapter.
    group.userData.r15Parts = [
      'Head', 'UpperTorso', 'LowerTorso', 'LeftUpperArm', 'LeftLowerArm', 'LeftHand',
      'RightUpperArm', 'RightLowerArm', 'RightHand', 'LeftUpperLeg', 'LeftLowerLeg',
      'LeftFoot', 'RightUpperLeg', 'RightLowerLeg', 'RightFoot',
    ]
    return group
  }

  private applyProceduralPose(time: number): void {
    const leg = this.proceduralAvatar.getObjectByName('RightUpperLeg')
    if (!leg) return
    const progress = Math.min(1, time / DEMO_DURATION)
    let lift = 0
    if (progress < 0.38) lift = THREE.MathUtils.smoothstep(progress / 0.38, 0, 1) * 0.14
    else if (progress < 0.66) lift = 0.14 + THREE.MathUtils.smoothstep((progress - 0.38) / 0.28, 0, 1) * 1.28
    else lift = 1.42
    leg.rotation.x = lift
  }

  private applyModelPose(time: number): void {
    if (!this.poseEngine) return
    const phase = time < 3 ? 'back-layout' : time < 5 ? 'bent-knee-back-layout-right' : 'ballet-leg-right'
    if (phase !== this.posePhase) {
      const pose = phase === 'back-layout'
        ? POSE_STORE.BP1_BackLayout.angles
        : phase === 'bent-knee-back-layout-right'
          ? POSE_STORE.BP14b_BentKneeBackLayout.right
          : POSE_STORE.BP3_BalletLeg.right
      if (pose) this.poseEngine.transitionTo(pose, performance.now(), phase === 'back-layout' ? 0.2 : 1.5)
      this.posePhase = phase
    }
    this.poseEngine.update(performance.now())

    // Le déplacement longitudinal reproduit l’approche du jury : les pieds,
    // puis les genoux passent la ligne rouge avant que les fesses s’y arrêtent.
    const model = this.scene.getObjectByName('R15_Model')
    if (model) model.position.x = 0.2 + THREE.MathUtils.smoothstep(Math.min(time / 3, 1), 0, 1) * 0.73

    // Les membres sont désormais pilotés exclusivement par la pose Roblox.
    // Aucune correction d’axe ou animation procédurale ne doit l’écraser :
    // la godille sera réintroduite plus tard comme une vraie séquence de poses.
  }

  private async tryLoadModel(): Promise<void> {
    const loader = new GLTFLoader()
    for (const url of MODEL_CANDIDATES) {
      try {
        const gltf = await loader.loadAsync(url)
        const model = gltf.scene
        model.name = 'R15_Model'
        model.scale.setScalar(2.25)
        // Le GLB est exporté avec son axe pieds-tête localement Z. Une rotation
        // autour de Y le couche sur l’axe longitudinal X ; la scène est ensuite
        // lue depuis Z, ce qui donne une vue latérale juge.
        // Le GLB arrive sur le côté ; cette rotation le couche sur l’axe de
        // nage sans le sortir du niveau de la surface de l’eau.
        model.rotation.set(0, Math.PI / 2, 0)
        // Le pivot d’export est sous le mannequin : ce décalage place le dos
        // au niveau de la surface de l’eau plutôt que trop haut dans la scène.
        model.position.set(0, 0.72, 0)
        model.traverse(object => {
          const mesh = object as THREE.Mesh
          if (mesh.isMesh) {
            mesh.castShadow = true
            mesh.receiveShadow = true
          }
        })
        this.scene.remove(this.proceduralAvatar)
        this.scene.add(model)
        this.poseEngine = new PoseEngine(model)
        this.mixerForModel = gltf.animations.length > 0 ? new THREE.AnimationMixer(model) : undefined
        if (this.mixerForModel && gltf.animations[0]) {
          const action = this.mixerForModel.clipAction(gltf.animations[0])
          // L’animation fournie est une relaxation debout ; elle ne doit pas
          // imposer une pose latérale à la démonstration aquatique.
          action.stop()
        }
        this.modelLoaded = true
        this.applyModelPose(0)
        return
      } catch {
        // The procedural R15 remains visible until the generated asset is registered.
      }
    }
  }
}
