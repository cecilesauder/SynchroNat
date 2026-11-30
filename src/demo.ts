import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { Renderer } from './engine/renderer'
import { PoseEngine } from './choreography/pose-engine'
import { POSE_STORE } from './choreography/pose-store'
import { DRYLAND_TASKS } from './choreography/synchro-discovery'

export type DemoMarker = {
  id: string
  label: string
  at: number
}

export const DEMO_DURATION = 8
export const DRYLAND_DEMO_DURATION = DRYLAND_TASKS.length * 2
export const DEMO_MARKERS: DemoMarker[] = [
  { id: 'start', label: 'Position de départ', at: 0 },
    { id: 'bent-knee', label: 'Jambe pliée droite', at: 3 },
  { id: 'ballet', label: 'Ballet leg', at: 5 },
  { id: 'hold', label: 'Maintien', at: 6.2 },
]

export const DRYLAND_MARKERS: DemoMarker[] = DRYLAND_TASKS.map(task => ({
  id: `dryland-${task.number}`,
  label: `${task.number}. ${task.name}`,
  at: (task.number - 1) * 2,
}))

export type DemoEvent = 'dryland' | 'propulsion' | 'figures'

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
  private activeEvent: DemoEvent = 'dryland'
  private lastUpdate = performance.now()

  constructor(renderer: Renderer) {
    this.renderer = renderer
    this.scene.background = new THREE.Color('#dfeceb')
    this.scene.fog = new THREE.Fog('#dfeceb', 9, 26)

    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    // Vue juge : le rig R15 est debout sur Y et BP1 le couche sur Z. La
    // caméra se place donc au bord du bassin, sur X, pour voir tout le corps.
    // Recul supplémentaire pour que le corps entier reste visible sur tablette.
    this.camera.position.set(8.8, 2.7, 0.15)

    this.controls = new OrbitControls(this.camera, renderer.canvas)
    // Le point visé se place au milieu de la trajectoire : le départ reculé
    // et la position d’arrêt restent ainsi tous deux dans la zone 3D.
    this.controls.target.set(0, 1.45, 0)
    this.controls.enableDamping = true
    this.controls.enableRotate = true
    this.controls.enableZoom = true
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
    this.poseEngine = new PoseEngine(this.avatar)
    this.modelLoaded = true
    this.setEvent('dryland')
  }

  get isPlaying(): boolean {
    return this.playing
  }

  get progress(): number {
    return Math.min(1, this.elapsed / this.duration)
  }

  get event(): DemoEvent { return this.activeEvent }
  get duration(): number { return this.activeEvent === 'dryland' ? DRYLAND_DEMO_DURATION : DEMO_DURATION }
  get markers(): DemoMarker[] { return this.activeEvent === 'dryland' ? DRYLAND_MARKERS : DEMO_MARKERS }

  get currentMarker(): DemoMarker {
    const active = [...this.markers].reverse().find(marker => this.elapsed >= marker.at)
    return active ?? this.markers[0]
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
    this.mixerForModel?.setTime(0)
    this.applyModelPose(0)
  }

  seek(seconds: number): void {
    this.elapsed = THREE.MathUtils.clamp(seconds, 0, this.duration)
    this.playing = false
    this.completed = this.elapsed >= this.duration
    this.lastUpdate = performance.now()
    this.mixerForModel?.setTime(this.elapsed)
    this.applyModelPose(this.elapsed)
    this.poseEngine?.snapToTarget()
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

  setEvent(event: DemoEvent): void {
    this.activeEvent = event
    this.elapsed = 0
    this.playing = false
    this.completed = false
    this.posePhase = ''
    const dryland = event === 'dryland'
    this.water.visible = !dryland
    this.guideGroup.visible = this.guides && !dryland
    this.avatar.position.set(0, 0.1, dryland ? 0 : 0.2)
    this.avatar.rotation.set(0, 0, 0)
    this.avatar.traverse(object => {
      const mesh = object as THREE.Mesh
      if (!mesh.isMesh || !mesh.material) return
      if (mesh.name === 'SwimCap') mesh.visible = !dryland
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      for (const material of materials) {
        const standard = material as THREE.MeshStandardMaterial
        if (mesh.name.includes('TorsoSuit') || mesh.name === 'SwimsuitBottom') standard.color.set(dryland ? '#f7f7f2' : '#172a31')
        if (mesh.name.includes('UpperLegMesh') || mesh.name.includes('LowerLegMesh') || mesh.name.includes('FootMesh')) standard.color.set(dryland ? '#111820' : '#d5a18e')
      }
    })
    this.applyModelPose(0)
  }

  update(): { completed: boolean; marker: DemoMarker } {
    const now = performance.now()
    const dt = Math.min(0.05, Math.max(0, (now - this.lastUpdate) / 1000))
    this.lastUpdate = now
    if (this.playing) {
      this.elapsed = Math.min(this.duration, this.elapsed + dt * this.speed)
      if (this.mixerForModel) this.mixerForModel.update(dt * this.speed)
      this.applyModelPose(this.elapsed)
      if (this.elapsed >= this.duration) {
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
    // La ligne du jury est perpendiculaire à l’axe tête-pieds (Z) : depuis
    // le bord du bassin elle se lit donc verticalement à l’écran, au niveau
    // du bassin de la nageuse.
    const surface = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.48, 0),
        new THREE.Vector3(0, 3.25, 0),
      ]),
      new THREE.LineBasicMaterial({ color: '#c36942' }),
    )
    const vertical = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 1.5, -2.8),
        new THREE.Vector3(0, 1.5, 2.8),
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
    group.name = 'R15_Model'
    // Le rig reste debout dans son repère local : c’est BP1, comme dans
    // Roblox, qui le couche par la rotation locale de LowerTorso.
    // Le bassin est déjà à y≈1.35 dans le repère local du rig. Le groupe ne
    // doit donc pas ajouter une seconde hauteur complète : il est placé juste
    // sous la surface mondiale de l’eau (y=1.45).
    group.position.set(0, 0.1, 0.2)

    const bodyMaterial = new THREE.MeshStandardMaterial({ color: '#d5a18e', roughness: 0.75 })
    const suitMaterial = new THREE.MeshStandardMaterial({ color: '#172a31', roughness: 0.6 })
    const capMaterial = new THREE.MeshStandardMaterial({ color: '#f8fbfa', roughness: 0.42 })

    const makeMesh = (name: string, geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, position = new THREE.Vector3()): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, material)
      mesh.name = name
      mesh.position.copy(position)
      mesh.castShadow = true
      mesh.receiveShadow = true
      parent.add(mesh)
      return mesh
    }

    const lowerTorso = new THREE.Group(); lowerTorso.name = 'LowerTorso'; lowerTorso.position.y = 1.35; group.add(lowerTorso)
    makeMesh('LowerTorsoSuit', new THREE.CapsuleGeometry(0.24, 0.34, 8, 12), suitMaterial, lowerTorso)
    // Pièce séparée : elle enveloppe le bassin et évite toute peau visible à l’arrière.
    makeMesh('SwimsuitBottom', new THREE.CapsuleGeometry(0.27, 0.38, 8, 12), suitMaterial, lowerTorso, new THREE.Vector3(0, -0.08, -0.01))

    const upperTorso = new THREE.Group(); upperTorso.name = 'UpperTorso'; upperTorso.position.y = 0.42; lowerTorso.add(upperTorso)
    makeMesh('UpperTorsoSuit', new THREE.CapsuleGeometry(0.29, 0.5, 8, 12), suitMaterial, upperTorso)
    const head = new THREE.Group(); head.name = 'Head'; head.position.y = 0.7; upperTorso.add(head)
    makeMesh('HeadMesh', new THREE.SphereGeometry(0.26, 20, 14), bodyMaterial, head)
    makeMesh('SwimCap', new THREE.SphereGeometry(0.27, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), capMaterial, head, new THREE.Vector3(0, 0.04, 0))

    const arm = (side: number, label: string): void => {
      const upper = new THREE.Group(); upper.name = `${label}UpperArm`; upper.position.set(side * 0.38, 0.18, 0); upperTorso.add(upper)
      makeMesh(`${label}UpperArmMesh`, new THREE.CapsuleGeometry(0.09, 0.35, 6, 10), bodyMaterial, upper, new THREE.Vector3(0, -0.23, 0))
      const lower = new THREE.Group(); lower.name = `${label}LowerArm`; lower.position.y = -0.48; upper.add(lower)
      makeMesh(`${label}LowerArmMesh`, new THREE.CapsuleGeometry(0.075, 0.32, 6, 10), bodyMaterial, lower, new THREE.Vector3(0, -0.22, 0))
      const hand = new THREE.Group(); hand.name = `${label}Hand`; hand.position.y = -0.47; lower.add(hand)
      // Une paume plate est plus lisible qu’une sphère pour la position sous
      // les fesses, paumes vers le bas. Les doigts restent volontairement
      // simplifiés, comme dans un R15 sans articulation des doigts.
      makeMesh(`${label}HandMesh`, new THREE.BoxGeometry(0.16, 0.1, 0.22), bodyMaterial, hand)
    }
    arm(-1, 'Left'); arm(1, 'Right')

    const leg = (side: number, label: string): void => {
      const upper = new THREE.Group(); upper.name = `${label}UpperLeg`; upper.position.set(side * 0.16, -0.32, 0); lowerTorso.add(upper)
      makeMesh(`${label}UpperLegMesh`, new THREE.CapsuleGeometry(0.11, 0.5, 6, 10), bodyMaterial, upper, new THREE.Vector3(0, -0.3, 0))
      const lower = new THREE.Group(); lower.name = `${label}LowerLeg`; lower.position.y = -0.62; upper.add(lower)
      makeMesh(`${label}LowerLegMesh`, new THREE.CapsuleGeometry(0.085, 0.48, 6, 10), bodyMaterial, lower, new THREE.Vector3(0, -0.28, 0))
      const foot = new THREE.Group(); foot.name = `${label}Foot`; foot.position.y = -0.58; lower.add(foot)
      // Le cône pointe dans le prolongement de la jambe au lieu de présenter
      // un pied cubique qui donne une cassure visuelle en pointe.
      // Le sommet du cône est côté cheville (+Y local) et la base côté
      // orteils (-Y local). La compensation de 55° neutralise la correction
      // de cheville de la base Roblox pour que la pointe reste dans l’axe de
      // la jambe, y compris lorsque la jambe droite est verticale.
      const footMesh = makeMesh(`${label}FootMesh`, new THREE.ConeGeometry(0.09, 0.38, 8), bodyMaterial, foot, new THREE.Vector3(0, -0.18, 0))
      footMesh.rotation.x = Math.PI + (55 * Math.PI / 180)
    }
    leg(-1, 'Left'); leg(1, 'Right')

    group.userData.r15Parts = ['LowerTorso', 'UpperTorso', 'Head', 'LeftUpperArm', 'LeftLowerArm', 'LeftHand', 'RightUpperArm', 'RightLowerArm', 'RightHand', 'LeftUpperLeg', 'LeftLowerLeg', 'LeftFoot', 'RightUpperLeg', 'RightLowerLeg', 'RightFoot']
    return group
  }

  private applyModelPose(time: number): void {
    if (!this.poseEngine) return
    if (this.activeEvent === 'dryland') {
      this.applyDrylandPose(time)
      return
    }
    const phase = time < 3 ? 'back-layout' : time < 5 ? 'bent-knee-back-layout-right' : 'ballet-leg-right'
    if (phase !== this.posePhase) {
      const pose = phase === 'back-layout'
        ? POSE_STORE.BP1_BackLayout.angles
        : phase === 'bent-knee-back-layout-right'
          ? POSE_STORE.BP14b_BentKneeBackLayout.right
          : POSE_STORE.BP3_BalletLeg.right
      // Les deux passages techniques doivent rester lisibles : deux secondes
      // de transition de BP1 vers BP14b, puis deux secondes vers BP3.
      if (pose) this.poseEngine.transitionTo(pose, performance.now(), phase === 'back-layout' ? 0.2 : 2)
      this.posePhase = phase
    }
    this.poseEngine.update(performance.now())

    // Approche du jury : le mannequin commence avant la ligne, avance
    // uniquement durant BP1, puis s’arrête lorsque les fesses (et non le
    // centre du bassin) sont sur la ligne. BP14b et BP3 réutilisent cette
    // position sans avancer ni reculer.
    const model = this.scene.getObjectByName('R15_Model')
    if (model) {
      const startZ = 2
      const lineZ = 0.32
      const progress = THREE.MathUtils.clamp(time / 3, 0, 1)
      model.position.z = THREE.MathUtils.lerp(startZ, lineZ, THREE.MathUtils.smoothstep(progress, 0, 1))
    }

    // Les membres sont désormais pilotés exclusivement par la pose Roblox.
    // Aucune correction d’axe ou animation procédurale ne doit l’écraser :
    // La godille sera réintroduite plus tard comme une vraie séquence de poses.
  }

  /** Démonstration sèche légère : les 22 repères sont déjà navigables avant
   * le remplacement progressif de chaque geste par une animation validée. */
  private applyDrylandPose(time: number): void {
    const names = ['LowerTorso', 'UpperTorso', 'Head', 'LeftUpperArm', 'LeftLowerArm', 'LeftHand', 'RightUpperArm', 'RightLowerArm', 'RightHand', 'LeftUpperLeg', 'LeftLowerLeg', 'LeftFoot', 'RightUpperLeg', 'RightLowerLeg', 'RightFoot']
    for (const name of names) this.avatar.getObjectByName(name)?.quaternion.identity()
    const task = Math.min(DRYLAND_TASKS.length - 1, Math.floor(time / 2))
    const rotate = (name: string, x = 0, y = 0, z = 0): void => {
      const object = this.avatar.getObjectByName(name)
      if (object) object.rotation.set(x, y, z)
    }
    if (task === 0 || task === 1) {
      rotate('LeftUpperArm', 0, 0, -0.9); rotate('RightUpperArm', 0, 0, 0.9)
      rotate('UpperTorso', 0, 0, task === 0 ? 0 : Math.PI)
    } else if (task === 2 || task === 4 || task === 5) {
      rotate('UpperTorso', 0.55); rotate('LeftUpperArm', 0, 0, -0.5); rotate('RightUpperArm', 0, 0, 0.5)
      rotate('LeftUpperLeg', 0.15); rotate('RightUpperLeg', 0.15)
    } else if (task === 6 || task === 7 || task === 8 || task === 9) {
      rotate('LeftUpperArm', 0, 0, -0.75); rotate('RightUpperArm', 0, 0, 0.75)
      rotate('RightUpperLeg', 0, 0, task === 7 ? -0.55 : 0); rotate('LeftUpperLeg', 0, 0, task === 7 ? 0.1 : 0)
    } else if (task === 10 || task === 11 || task === 12 || task === 13) {
      const floorPosition = task === 12 || task === 13
      rotate('UpperTorso', 0, 0, floorPosition ? Math.PI / 2 : 0)
      rotate('RightUpperLeg', floorPosition ? -Math.PI / 2 : 0.4); rotate('LeftUpperLeg', floorPosition ? 0 : 0.4)
    } else if (task >= 14 && task <= 17) {
      const balance = task === 16
      rotate('UpperTorso', 0, 0, balance ? Math.PI / 2 : 0); rotate('LeftUpperArm', 0, 0, -0.7); rotate('RightUpperArm', 0, 0, 0.7)
      rotate('LeftUpperLeg', 0, 0, balance ? 0.8 : 0); rotate('RightUpperLeg', 0, 0, balance ? -0.8 : 0)
    } else if (task >= 18 && task <= 20) {
      rotate('UpperTorso', 0, 0, task === 18 ? -0.7 : task === 19 ? 0.7 : 0)
      rotate('LeftUpperLeg', 0, 0, task === 18 ? -0.8 : 0.8); rotate('RightUpperLeg', 0, 0, task === 18 ? 0.8 : -0.8)
      rotate('LeftUpperArm', 0, 0, -0.8); rotate('RightUpperArm', 0, 0, 0.8)
    } else {
      rotate('LeftUpperArm', 0, 0, -0.6); rotate('RightUpperArm', 0, 0, 0.6)
    }
  }

}
