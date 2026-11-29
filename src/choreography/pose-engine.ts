/**
 * Moteur de poses déterministes inspiré de MoteurChoregraphie.lua.
 *
 * Le moteur ne modifie jamais la base de données. Il mémorise une pose de
 * départ, une pose cible et interpole chaque articulation sur le chemin
 * angulaire le plus court. Le déplacement de la racine reste séparé des
 * articulations, comme dans la version Roblox.
 */
import * as THREE from 'three'
import type { PoseAngles } from './pose-store'

export type PoseFrame = Record<string, [number, number, number]>

export type R15Rig = Map<string, THREE.Object3D>

const SOURCE_TO_GLTF: Record<string, string> = {
  LowerTorso: 'mixamorigHips',
  UpperTorso: 'mixamorigSpine',
  Head: 'mixamorigHead',
  LeftUpperLeg: 'mixamorigLeftUpLeg',
  LeftLowerLeg: 'mixamorigLeftLeg',
  LeftFoot: 'mixamorigLeftFoot',
  RightUpperLeg: 'mixamorigRightUpLeg',
  RightLowerLeg: 'mixamorigRightLeg',
  RightFoot: 'mixamorigRightFoot',
  LeftUpperArm: 'mixamorigLeftArm',
  LeftLowerArm: 'mixamorigLeftForeArm',
  LeftHand: 'mixamorigLeftHand',
  RightUpperArm: 'mixamorigRightArm',
  RightLowerArm: 'mixamorigRightForeArm',
  RightHand: 'mixamorigRightHand',
}

const DEG = Math.PI / 180

/** Convertit les axes Roblox vers les axes locaux observés sur le GLB Mixamo. */
function sourceToThree(name: string, angles: [number, number, number]): THREE.Euler {
  const [x, y, z] = angles
  if (name.endsWith('UpperLeg')) return new THREE.Euler(y * DEG, x * DEG, z * DEG, 'XYZ')
  if (name.endsWith('LowerLeg')) return new THREE.Euler(x * DEG, y * DEG, z * DEG, 'XYZ')
  if (name.endsWith('Foot')) return new THREE.Euler(y * DEG, z * DEG, x * DEG, 'XYZ')
  return new THREE.Euler(x * DEG, y * DEG, z * DEG, 'XYZ')
}

function shortestDelta(from: number, to: number): number {
  const full = Math.PI * 2
  let delta = (to - from) % full
  if (delta > Math.PI) delta -= full
  if (delta < -Math.PI) delta += full
  return delta
}

export class PoseEngine {
  private readonly rig: R15Rig
  private readonly rest = new Map<string, THREE.Euler>()
  private from: PoseFrame = {}
  private to: PoseFrame = {}
  private startedAt = 0
  private duration = 0.01

  constructor(root: THREE.Object3D) {
    this.rig = new Map()
    root.traverse(object => {
      const sourceName = Object.entries(SOURCE_TO_GLTF).find(([, gltfName]) => gltfName === object.name)?.[0]
      if (!sourceName) return
      this.rig.set(sourceName, object)
      this.rest.set(sourceName, object.rotation.clone())
    })
  }

  captureCurrent(): PoseFrame {
    const frame: PoseFrame = {}
    for (const [name, bone] of this.rig) frame[name] = [bone.rotation.x, bone.rotation.y, bone.rotation.z]
    return frame
  }

  transitionTo(angles: PoseAngles, now: number, duration: number): void {
    this.from = this.captureCurrent()
    this.to = {}
    for (const [name, raw] of Object.entries(angles)) {
      const rest = this.rest.get(name)
      if (!rest) continue
      const target = sourceToThree(name, raw)
      this.to[name] = [rest.x + target.x, rest.y + target.y, rest.z + target.z]
    }
    this.startedAt = now
    this.duration = Math.max(0.01, duration)
  }

  update(now: number): void {
    const progress = THREE.MathUtils.clamp((now - this.startedAt) / this.duration, 0, 1)
    for (const [name, bone] of this.rig) {
      const start = this.from[name] ?? [bone.rotation.x, bone.rotation.y, bone.rotation.z]
      const target = this.to[name] ?? start
      bone.rotation.set(
        start[0] + shortestDelta(start[0], target[0]) * progress,
        start[1] + shortestDelta(start[1], target[1]) * progress,
        start[2] + shortestDelta(start[2], target[2]) * progress,
      )
    }
  }
}
