/**
 * Base de poses adaptée de `animstore.txt` fourni par Cécile.
 *
 * Les valeurs restent exprimées en degrés et reprennent la nomenclature
 * Roblox R15 afin de garder une correspondance claire avec la base d’origine.
 * Le moteur Three.js applique ensuite ces valeurs au rig GLB via son adaptateur.
 */

export type PoseAngles = Record<string, [number, number, number]>

export type PoseDefinition = {
  asymmetric: boolean
  heightOffset: number
  angles?: PoseAngles
  left?: PoseAngles
  right?: PoseAngles
}

export const POSE_STORE: Record<string, PoseDefinition> = {
  "BP1_BackLayout": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -50.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -50.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP2_FrontLayout": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        -90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        135.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        135.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP5_DoubleBalletLeg": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -50.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -50.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP6_Vertical": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    }
  },
  "BP10_Pike": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    }
  },
  "BP11_BackPike": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        160.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        -120.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        80.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        10.0,
        -45.0,
        0.0
      ],
      "LeftHand": [
        -40.0,
        -30.0,
        0.0
      ],
      "RightUpperArm": [
        80.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        10.0,
        45.0,
        0.0
      ],
      "RightHand": [
        -40.0,
        30.0,
        0.0
      ]
    }
  },
  "BP13_SurfaceArch": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        -20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        -20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP15_Tub": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        160.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        -120.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -90.0,
        0.0,
        0.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -90.0,
        0.0,
        0.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        30.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -45.0,
        0.0
      ],
      "LeftHand": [
        -40.0,
        -30.0,
        0.0
      ],
      "RightUpperArm": [
        30.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        45.0,
        0.0
      ],
      "RightHand": [
        -40.0,
        30.0,
        0.0
      ]
    }
  },
  "BP20_Table": {
    "asymmetric": false,
    "heightOffset": 0.0,
    "angles": {
      "LowerTorso": [
        -120.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        -60.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -140.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -140.0,
        0.0,
        -10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    }
  },
  "BP3_BalletLeg": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -50.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -50.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -50.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -50.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP4_Flamingo": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        160.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        -120.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        0.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        40.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -110.0,
        0.0,
        0.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        30.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -45.0,
        0.0
      ],
      "LeftHand": [
        -40.0,
        -30.0,
        0.0
      ],
      "RightUpperArm": [
        30.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        45.0,
        0.0
      ],
      "RightHand": [
        -40.0,
        30.0,
        0.0
      ]
    },
    "right": {
      "LowerTorso": [
        160.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        -120.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        40.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -110.0,
        0.0,
        0.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        0.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        30.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -45.0,
        0.0
      ],
      "LeftHand": [
        -40.0,
        -30.0,
        0.0
      ],
      "RightUpperArm": [
        30.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        45.0,
        0.0
      ],
      "RightHand": [
        -40.0,
        30.0,
        0.0
      ]
    }
  },
  "BP8_Fishtail": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    },
    "right": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    }
  },
  "BP14a_BentKneeFrontLayout": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        -90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -120.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        135.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        135.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        -90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -120.0,
        0.0,
        -10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        135.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        135.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP14b_BentKneeBackLayout": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -120.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -50.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -50.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        90.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -120.0,
        0.0,
        -10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -50.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        20.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -50.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        20.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP14c_BentKneeFishtail": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -120.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    },
    "right": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -120.0,
        0.0,
        -10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    }
  },
  "BP14d_BentKneeSurfaceArch": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        -110.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -120.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        -20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        -20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        -110.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -120.0,
        0.0,
        -10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP16_Split": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        160.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        -20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        -20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        160.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP17_Knight": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        70.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        -20.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        -20.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        70.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP18_KnightVariant": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        70.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        25.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        -90.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    },
    "right": {
      "LowerTorso": [
        110.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        70.0,
        0.0,
        0.0
      ],
      "Head": [
        20.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        25.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        -90.0,
        0.0,
        10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        70.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "LeftLowerArm": [
        0.0,
        -90.0,
        0.0
      ],
      "LeftHand": [
        0.0,
        0.0,
        -20.0
      ],
      "RightUpperArm": [
        -160.0,
        0.0,
        0.0
      ],
      "RightLowerArm": [
        0.0,
        90.0,
        0.0
      ],
      "RightHand": [
        0.0,
        0.0,
        20.0
      ]
    }
  },
  "BP19_SideFishtail": {
    "asymmetric": true,
    "heightOffset": 0.0,
    "left": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        90.0,
        0.0,
        -90.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    },
    "right": {
      "LowerTorso": [
        -180.0,
        0.0,
        0.0
      ],
      "UpperTorso": [
        0.0,
        0.0,
        0.0
      ],
      "Head": [
        0.0,
        0.0,
        0.0
      ],
      "LeftUpperLeg": [
        0.0,
        0.0,
        10.0
      ],
      "LeftLowerLeg": [
        0.0,
        0.0,
        -10.0
      ],
      "LeftFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "RightUpperLeg": [
        90.0,
        0.0,
        90.0
      ],
      "RightLowerLeg": [
        0.0,
        0.0,
        10.0
      ],
      "RightFoot": [
        -55.0,
        0.0,
        0.0
      ],
      "LeftUpperArm": [
        -10.0,
        0.0,
        10.0
      ],
      "LeftLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "LeftHand": [
        35.0,
        90.0,
        0.0
      ],
      "RightUpperArm": [
        -10.0,
        0.0,
        -10.0
      ],
      "RightLowerArm": [
        65.0,
        0.0,
        0.0
      ],
      "RightHand": [
        35.0,
        -90.0,
        0.0
      ]
    }
  },
  "BP9_Tuck": {
    "asymmetric": false,
    "heightOffset": 0,
    "angles": {}
  }
}

/** Toutes les figures réellement renseignées dans la base fournie. */
export const POSE_NAMES = Object.keys(POSE_STORE)
