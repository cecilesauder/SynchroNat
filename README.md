# SynchroNat 3D

Prototype web en français pour préparer et observer les épreuves du SynchroNat. Le prototype actuel présente une prise de **ballet leg** à partir d’un mannequin GLB compatible avec une nomenclature R15 Roblox.

## Fonctionnalités actuelles

- Scène aquatique Three.js avec ligne rouge représentant le milieu du jury.
- Vue juge fixe, placée dans l’axe pieds-tête de la nageuse.
- Déplacement longitudinal de la nageuse : les pieds, puis les genoux, puis les fesses franchissent la ligne avant l’arrêt des fesses sur la ligne rouge.
- Base de poses R15 adaptée depuis la base Roblox fournie par l’utilisatrice.
- Moteur d’enchaînement TypeScript avec interpolation angulaire par le chemin le plus court.
- Transitions entre poses absolues, indépendantes du déplacement de la racine.
- Démonstration du ballet leg droit avec extension verticale et pieds en pointe.
- Progression conservée localement, modes Nageur·euse et Juge.

## Architecture chorégraphique

| Fichier | Rôle |
| --- | --- |
| `src/choreography/pose-store.ts` | Base TypeScript des figures et angles R15 extraite de `animstore.txt`. Les figures symétriques utilisent `angles`, les figures asymétriques `left` et `right`. |
| `src/choreography/pose-engine.ts` | Moteur d’interpolation des articulations. Il capture la pose courante, calcule une cible absolue et interpole chaque axe par le chemin angulaire le plus court. |
| `src/demo.ts` | Adaptateur Three.js du rig GLB, timeline, caméra juge, déplacement de la racine et superposition des mouvements spécifiques à la godille. |
| `src/main.ts` | Interface française et fiche pédagogique. |
| `public/assets/models/` | Modèles GLB versionnés directement dans le dépôt. |

Le moteur est volontairement séparé en deux niveaux, comme dans `MoteurChoregraphie.lua` :

1. les articulations reçoivent des cibles de pose absolues et interpolées ;
2. la racine du mannequin est déplacée séparément sur l’axe de nage, sans contaminer les angles des membres.

Les angles de `pose-store.ts` restent en degrés et dans la nomenclature Roblox (`RightUpperLeg`, `LeftFoot`, etc.). `pose-engine.ts` assure la conversion vers les axes locaux observés dans le GLB Mixamo/R15. Cette conversion est centralisée dans `SOURCE_TO_GLTF` et `sourceToThree`, afin de pouvoir être calibrée sans réécrire la base de données.

## Installer et lancer

```bash
pnpm install
pnpm dev       # serveur local
pnpm build     # typage, build Vite et contrôle de taille
pnpm test      # tests unitaires
pnpm smoke     # test navigateur et captures dans shots/
```

## Déploiement

Le dépôt GitHub `cecilesauder/SynchroNat` utilise GitHub Actions. Le workflow `.github/workflows/deploy-pages.yml` installe les dépendances, compile directement les assets présents dans `public/`, publie `dist/` et déploie automatiquement GitHub Pages.

Site public : <https://cecilesauder.github.io/SynchroNat/>

## Sources de la base de poses

La base `pose-store.ts` est une adaptation technique du fichier Lua `AnimationStore` fourni pour ce projet. Les commentaires et remarques de la source, notamment les figures hypothétiques ou à vérifier visuellement dans Roblox Studio, doivent rester considérés comme des réserves : une pose présente dans la base n’est pas automatiquement une validation FFN.

Le moteur Roblox fourni utilisait un métronome et des beats. Le prototype web reprend le principe temporel et l’interpolation, mais n’intègre ni musique ni son FFN : les contrôles de lecture et la timeline remplacent le métronome.

## Limites connues du prototype

- La caméra juge est volontairement fixe afin de calibrer l’observation. Une caméra libre pourra être réintroduite dans un mode d’étude distinct.
- Les rotations Roblox et les rotations locales du GLB ne sont pas mathématiquement identiques ; leur conversion est centralisée et devra être calibrée figure par figure avec les guides officiels.
- La godille est représentée par une animation procédurale de petites oscillations rapides des bras sous les fesses. Pour une reproduction biomécanique fidèle, il faudra compléter la base par des poses de mains et de coudes validées.
- Le prototype ne remplace pas un encadrement ni une évaluation officielle.
