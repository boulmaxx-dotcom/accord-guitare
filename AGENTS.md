# Accord Guitare : guide pour reprendre le projet

Appli de guitare : accords ou tablature qui défilent, écoute au micro, correction. À lire avant toute modification, avec [JOURNAL.md](JOURNAL.md). **Après chaque changement, mettre à jour JOURNAL.md**, et ce guide si l'architecture ou un réglage bouge.

## Règles

- Tout le code est dans `index.html` : HTML, CSS, JavaScript, sans dépendance ni compilation. Interface et commentaires en français.
- Tout ce qui arrive sur `main` est publié sur https://boulmaxx-dotcom.github.io/accord-guitare/ (`.github/workflows/pages.yml`).
- **Les accords d'abord**, les notes ensuite : c'est la demande de départ.
- En jouant, seulement la guitare à l'écran (`html.focus`). Montrer les choses sur le manche plutôt que par du texte.
- Tester en téléphone (844 × 390) et en ordinateur (1440 × 780).
- Dépôt public : aucune donnée personnelle, aucun enregistrement de quelqu'un, pas de grille ni de tablature sous droits d'auteur.
- **Mémoire du navigateur : clés `guitare.*` seulement.** L'appli de piano est à la même adresse (github.io) et partage la même mémoire sous `accord.*`.

## Fichiers

| Chemin | Rôle |
|---|---|
| `index.html` | toute l'appli |
| `morceaux/catalogue.json` | liste des morceaux du dépôt : `id`, `t` (titre), `lv`, `type` (`accords` ou `notes`), `file` |
| `morceaux/*.json`, `*.mid` | les morceaux, chargés quand on les choisit |
| `sons/*.mp3` | guitare acoustique, une note toutes les trois cases, CC-BY 3.0 |
| `essais/` | scripts d'essai |

## Format d'un morceau

```json
{"t":"Titre","bpm":80,"meas":4,"strum":"B-BH-HBH","grid":"Em | G | C D | %"}
{"t":"Titre","bpm":80,"meas":4,"notes":[[1,3,0,1],[2,0,1,0.5]]}
```

- `grid` : une mesure entre deux barres, `%` répète. `strum` : une lettre par demi-temps, `B` bas, `H` haut, `-` rien ; sans lui, un coup par temps.
- `notes` : `[corde, case, début, durée]`, en temps. **Corde 1 = la plus aiguë, 6 = la plus grave.**
- En option : `m0` (levée, en temps), `tuning` (six hauteurs MIDI, corde 1 à 6), `capo`, `tip`, `lv`.
- `checkSong` valide tout fichier reçu : un nouveau champ doit y être ajouté, sinon il est ignoré.

## Carte du code (chercher ces noms)

- **Accords** : `SHAPES` (formes ouvertes, écrites de la corde grave à l'aiguë, avec les doigts), `BARRE` (formes déplaçables), `chordOf` (nom écrit, anglais ou français, vers accord jouable), `NEAR` (accords riches ramenés à plus simple), `parseGrid`.
- **Morceaux** : `LESSONS`, `build`. Tout devient une suite de groupes `G` : `{b, d, ns:[{s,f,m}], ch, up}`. `segs` = accords successifs, `null` pour un morceau de notes.
- **État** : `S` = réglages, `P` = partie en cours (`pos`, `res[k]` par groupe). Visible dans la console : `guitareDebug`.
- **Moteur** : `update` (chaque image), `hit` (groupe joué juste), `wrongChord`, `wrongNote`, `skipBefore`, `finish` (bilan). `touchChord` et `touchNote` : jouer à l'écran.
- **Déplacement** : `dragStart` (glisser), `onWheel` (pavé tactile, molette), `stepMeas` (flèches). Élan : `launch` (doigt ou souris lâchés en mouvement, portée selon la vitesse), `flingStep` (à chaque image), `wheelGain` (pavé tactile amplifié quand il va vite). `fling` est annulé par `seek`, `setPlaying` et `stopDemo`.
- **Dessin** : `draw`, `drawChords`, `drawTab`, `drawNeck`, `mini` ; `fretsOf` et `targetWin` choisissent les cases visibles ; `mir` retourne pour un gaucher, `S.flip` inverse les cordes.
- **Recevoir** : `midiSong`, `placeNotes` (hauteurs vers cordes et cases, chemin le moins coûteux), `checkSong`, `openGrid`, `loadCatalog`.
- **Accordeur** : `openTuner`, `tunerFrame` (YIN).
- **Téléphone** : `applyMode` déplace les réglages dans le menu ☰. Un nouveau réglage va dans `movable` et dans la liste de `applyMode`. La boucle A-B (`#loopSeg`, `loopUi`) reste dans la barre : elle se règle en regardant la partition.
- **Son**, **réveil de l'audio**, **mise à jour automatique** : repris d'Accord piano. `__BUILD__` est remplacé au déploiement.

## Écoute

`strikes` (repris du piano) repère chaque attaque. Ensuite :

- **Accords** (`startChord`, `hearChord`, `judge`) : entre 0,19 et 0,42 s après l'attaque, les sommets du spectre sont repliés sur les douze notes (`chroma`) et comparés aux 24 accords majeurs et mineurs. L'accord attendu passe s'il explique le son aussi bien que le meilleur, sur deux images de suite. Un choc pendant que l'accord d'avant résonne est écarté par `rise` : les sommets doivent être montés.
- **Notes** (`hearNotes`) : `explain` et `follower`, repris du piano et expliqués dans son [guide](https://github.com/boulmaxx-dotcom/accord-piano/blob/main/AGENTS.md).

| Réglage (`CHW`) | Valeur | Rôle |
|---|---|---|
| `from`, `to` | 0,19 et 0,42 s | quand regarder. Plus tôt, la fenêtre d'analyse contient encore l'accord d'avant |
| `tol` | 0,02 | écart admis avec le meilleur accord. Plus haut : accepte plus de voisins |
| `min` | 0,72 | ressemblance minimale |
| `wrong` | 0,1 | avance exigée pour nommer un faux accord |
| `LAG` | 0,08 s | retard retiré de la mesure en Tempo, réglé sur le faux micro : **à revoir sur un vrai appareil** |

Limites connues : le micro ne dit pas sur quelle corde une note est jouée ; une septième majeure se confond avec l'accord mineur voisin (Cmaj7 et Em) ; un accord riche est vérifié sur son accord de base.

`guitareDebug.hits` garde les 200 dernières attaques et la décision prise.

## Essais

Il faut Node et Playwright avec Chromium, et `python3 -m http.server 8000` à la racine.

```
node essais/accords.js                          # formes d'accords, grilles, placement ; sans navigateur
node essais/interface.js                        # tout ce qui se fait sans guitare, imports, accordeur
node essais/boucle.js                           # boucle A-B : téléphone couché, debout, ordinateur, quatre modes
node essais/elan.js                             # élan du défilement : doigt, souris, pavé tactile ; un seul format : couché, debout ou ordinateur
node essais/micro.js quatre attente 1           # faux micro : morceau, mode, 1 = faux accords, 2 = bruits
node essais/micro.js folk tempo 0 .012 24       # … écart entre cordes en secondes, nombre de coups
```

`SONS=dossier` fait jouer une autre guitare au faux micro (fichiers `A2.mp3`, `Cs3.mp3`…), par exemple les paquets npm `tonejs-instrument-guitar-nylon-mp3` et `-electric-mp3`. `LOG=1` affiche chaque décision. Dans `micro.js`, « avances à tort » doit rester à 0. Le faux micro ne remplace pas une vraie guitare dans une vraie pièce.
