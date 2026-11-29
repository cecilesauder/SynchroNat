# SynchroNat 3D

Prototype web en français pour préparer et observer les épreuves du SynchroNat. Le prototype actuel présente une prise de **ballet leg** à partir d’un mannequin Three.js procédural dont la hiérarchie reprend directement la nomenclature R15 Roblox.

## Fonctionnalités actuelles

- Scène aquatique Three.js avec ligne rouge représentant le milieu du jury.
- Vue juge fixe, placée sur le côté pour voir la nageuse des pieds à la tête.
- Déplacement longitudinal de la nageuse : les pieds, puis les genoux, puis les fesses franchissent la ligne avant l’arrêt des fesses sur la ligne rouge.
- Base de poses R15 adaptée depuis la base Roblox fournie par l’utilisatrice.
- Moteur d’enchaînement TypeScript avec interpolation quaternion locale, sans permutation arbitraire des axes.
- Transitions entre poses absolues, indépendantes du déplacement de la racine.
- Démonstration du ballet leg droit avec extension verticale et pieds en pointe.
- Progression conservée localement, modes Nageur·euse et Juge.

## Architecture chorégraphique

| Fichier | Rôle |
| --- | --- |
| `src/choreography/pose-store.ts` | Base TypeScript des figures et angles R15 extraite de `animstore.txt`. Les figures symétriques utilisent `angles`, les figures asymétriques `left` et `right`. |
| `src/choreography/pose-engine.ts` | Adaptateur du `Motor6D.Transform` Roblox vers les groupes R15 procéduraux. Il conserve la pose de repos, applique une correction locale par quaternion et interpole entre deux poses. |
| `src/demo.ts` | Construction Three.js du rig R15 procédural, timeline, caméra juge et placement du mannequin sur la surface de l’eau. |
| `src/main.ts` | Interface française et fiche pédagogique. |
| `public/assets/models/` | Modèles GLB versionnés directement dans le dépôt. |

Le moteur est volontairement séparé en deux niveaux, comme dans `MoteurChoregraphie.lua` :

1. les articulations reçoivent des cibles de pose absolues et interpolées ;
2. la racine du mannequin est déplacée séparément sur l’axe de nage, sans contaminer les angles des membres.

Les angles de `pose-store.ts` restent en degrés et dans la nomenclature Roblox (`RightUpperLeg`, `LeftFoot`, etc.). Le moteur les traite comme des corrections locales équivalentes à `Motor6D.Transform`, et non comme des rotations absolues de l’os. Il n’y a volontairement pas de permutation globale des axes selon le type de membre : le calibrage du rig doit rester séparé de la base de figures.

La démonstration actuelle enchaîne `BP1_BackLayout`, `BP14b_BentKneeBackLayout` côté droit, puis `BP3_BalletLeg` côté droit. Les mouvements procéduraux de bras et de jambes ont été retirés pendant cette phase de calibration afin de ne pas écraser les poses issues de la base Roblox.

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
- Les anciens fichiers GLB présents dans `public/assets/models/` sont conservés comme ressources historiques, mais ne servent plus à calibrer les figures : leurs repères Mixamo ne correspondent pas aux repères Roblox. La démonstration utilise le rig procédural R15 de `src/demo.ts`.
- La godille procédurale est désactivée pendant cette calibration afin de ne pas modifier les positions provenant de la base Roblox. Elle sera réintroduite sous forme d’une séquence validée de poses.
- Le prototype ne remplace pas un encadrement ni une évaluation officielle.
