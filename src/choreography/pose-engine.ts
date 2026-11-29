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

export type PoseFrame = Record<string, THREE.Quaternion>

export type R15Rig = Map<string, THREE.Object3D>

/** Le rig procédural reprend volontairement les noms et la hiérarchie R15. */
const SOURCE_TO_R15: Record<string, string> = {
  LowerTorso: 'LowerTorso',
  UpperTorso: 'UpperTorso',
  Head: 'Head',
  LeftUpperLeg: 'LeftUpperLeg',
  LeftLowerLeg: 'LeftLowerLeg',
  LeftFoot: 'LeftFoot',
  RightUpperLeg: 'RightUpperLeg',
  RightLowerLeg: 'RightLowerLeg',
  RightFoot: 'RightFoot',
  LeftUpperArm: 'LeftUpperArm',
  LeftLowerArm: 'LeftLowerArm',
  LeftHand: 'LeftHand',
  RightUpperArm: 'RightUpperArm',
  RightLowerArm: 'RightLowerArm',
  RightHand: 'RightHand',
}

const DEG = Math.PI / 180

/**
 * Convertit uniquement les unités et l’ordre de rotation de Roblox.
 *
 * Les valeurs de la base ne sont pas des rotations absolues du squelette :
 * Roblox les applique comme `Motor6D.Transform`, donc comme une correction
 * locale postérieure à l’orientation native du joint. Il ne faut pas permuter
 * les axes selon le type de membre : cela détruirait la correspondance testée
 * dans Studio. La conversion de repère éventuelle appartient au calibrage du
 * rig, pas à la base de figures.
 */
function sourceToThree(angles: [number, number, number]): THREE.Quaternion {
  const [x, y, z] = angles
  return new THREE.Quaternion().setFromEuler(new THREE.Euler(x * DEG, y * DEG, z * DEG, 'XYZ'))
}

export class PoseEngine {
  private readonly rig: R15Rig
  private readonly rest = new Map<string, THREE.Quaternion>()
  private from: PoseFrame = {}
  private to: PoseFrame = {}
  private startedAt = 0
  private duration = 0.01

  constructor(root: THREE.Object3D) {
    this.rig = new Map()
    root.traverse(object => {
      const sourceName = Object.entries(SOURCE_TO_R15).find(([, r15Name]) => r15Name === object.name)?.[0]
      if (!sourceName) return
      this.rig.set(sourceName, object)
      this.rest.set(sourceName, object.quaternion.clone())
    })
  }

  captureCurrent(): PoseFrame {
    const frame: PoseFrame = {}
    for (const [name, bone] of this.rig) frame[name] = bone.quaternion.clone()
    return frame
  }

  transitionTo(angles: PoseAngles, now: number, duration: number): void {
    this.from = this.captureCurrent()
    this.to = {}
    for (const [name, raw] of Object.entries(angles)) {
      const rest = this.rest.get(name)
      if (!rest) continue
      // Equivalent Three.js operation to Motor6D.Transform: rest * localDelta.
      this.to[name] = rest.clone().multiply(sourceToThree(raw)).normalize()
    }
    this.startedAt = now
    this.duration = Math.max(0.01, duration)
  }

  update(now: number): void {
    const progress = THREE.MathUtils.clamp((now - this.startedAt) / this.duration, 0, 1)
    for (const [name, bone] of this.rig) {
      const start = this.from[name] ?? bone.quaternion
      const target = this.to[name] ?? start
      bone.quaternion.copy(start).slerp(target, progress)
    }
  }

  /** Termine immédiatement une transition lorsqu’une pose est consultée sur la timeline. */
  snapToTarget(): void {
    this.update(this.startedAt + this.duration)
  }
}
