# SynchroNat 3D

Prototype web en français pour préparer et observer les épreuves du SynchroNat. Le prototype actuel est structuré autour du **SynchroNat Découverte**, avec le **Parcours à sec** comme écran d’entrée, puis la Propulsion technique et les Figures imposées. Le mannequin Three.js procédural reprend directement la nomenclature R15 Roblox.

## Fonctionnalités actuelles

- Scène Three.js avec un décor aquatique pour les épreuves dans l’eau et un sol pour le Parcours à sec.
- Caméra libre autour de la nageuse, avec rotation tactile/souris et zoom.
- Ligne rouge représentant le milieu du jury dans les épreuves aquatiques.
- Déplacement longitudinal de la nageuse : les pieds, puis les genoux, puis les fesses franchissent la ligne avant l’arrêt des fesses sur la ligne rouge.
- Base de poses R15 adaptée depuis la base Roblox fournie par l’utilisatrice.
- Moteur d’enchaînement TypeScript avec interpolation quaternion locale, sans permutation arbitraire des axes.
- Transitions entre poses absolues, indépendantes du déplacement de la racine.
- Démonstration aquatique BP1 → BP14b → BP3, avec deux secondes de transition entre chaque pose.
- Liste interactive des 22 tâches du Parcours à sec, dont les cinq fondamentales (1, 4, 8, 13 et 16), avec repères de sécurité.
- Onglets Propulsion technique (deux parcours de 25 m) et Figures imposées (quatre figures obligatoires).
- Lecture/Pause, vitesses, remise au début, timeline navigable et sélection directe d’une tâche.
- Progression conservée localement, modes Nageur·euse et Juge.

## Architecture chorégraphique

| Fichier | Rôle |
| --- | --- |
| `src/choreography/pose-store.ts` | Base TypeScript des figures et angles R15 extraite de `animstore.txt`. Les figures symétriques utilisent `angles`, les figures asymétriques `left` et `right`. |
| `src/choreography/pose-engine.ts` | Adaptateur du `Motor6D.Transform` Roblox vers les groupes R15 procéduraux. Il conserve la pose de repos, applique une correction locale par quaternion et interpole entre deux poses. |
| `src/demo.ts` | Construction Three.js du rig R15 procédural, timeline, caméra libre, décors et poses des trois épreuves. |
| `src/main.ts` | Interface française et fiche pédagogique. |
| `public/assets/models/` | Modèles GLB versionnés directement dans le dépôt. |

Le moteur est volontairement séparé en deux niveaux, comme dans `MoteurChoregraphie.lua` :

1. les articulations reçoivent des cibles de pose absolues et interpolées ;
2. la racine du mannequin est déplacée séparément sur l’axe de nage, sans contaminer les angles des membres.

Les angles de `pose-store.ts` restent en degrés et dans la nomenclature Roblox (`RightUpperLeg`, `LeftFoot`, etc.). Le moteur les traite comme des corrections locales équivalentes à `Motor6D.Transform`, et non comme des rotations absolues de l’os. Il n’y a volontairement pas de permutation globale des axes selon le type de membre : le calibrage du rig doit rester séparé de la base de figures.

La démonstration aquatique enchaîne `BP1_BackLayout`, `BP14b_BentKneeBackLayout` côté droit, puis `BP3_BalletLeg` côté droit. Le Parcours à sec utilise pour l’instant des poses procédurales de présentation : les 22 repères et la navigation sont en place, mais chaque geste devra être calibré avec des positions validées.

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

- Les poses du Parcours à sec sont encore des approximations procédurales et doivent être remplacées progressivement par des poses validées.
- Les anciens fichiers GLB présents dans `public/assets/models/` sont conservés comme ressources historiques, mais ne servent plus à calibrer les figures : leurs repères Mixamo ne correspondent pas aux repères Roblox. La démonstration utilise le rig procédural R15 de `src/demo.ts`.
- La godille et les autres déplacements de propulsion sont encore représentés par une structure de parcours ; leurs séquences de poses détaillées seront ajoutées lors de la prochaine phase.
- Le prototype ne remplace pas un encadrement ni une évaluation officielle.
