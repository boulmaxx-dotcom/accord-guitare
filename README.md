# Accord Guitare

Une appli de guitare à accords qui défilent : elle écoute le joueur au micro, attend qu'il ait joué, et corrige. Même principe qu'[Accord](https://github.com/boulmaxx-dotcom/accord-piano), l'appli de piano.

![Des accords qui défilent au-dessus du manche](captures/accords.png)

**Y jouer : https://boulmaxx-dotcom.github.io/accord-guitare/** (rien à installer ; sur iPhone et iPad, « Partager » puis « Sur l'écran d'accueil »).

## Ce qu'elle fait

- **Accords** (affichage de départ) : les accords glissent vers la barre rouge, avec le sens de chaque coup de main droite. En bas, le manche montre où poser chaque doigt, et en anneaux l'accord suivant.
- **Notes** : une tablature qui défile, pour les mélodies, les arpèges et les gammes.
- **Trois modes** : *Attente* s'arrête jusqu'à ce que vous ayez joué, *Suivi* va à votre allure, *Tempo* défile et mesure l'avance et le retard.
- **Entrée** : le micro de l'appareil, ou une guitare électrique branchée par un boîtier audio USB. Sans guitare, on touche le manche à l'écran.
- **Accordeur**, boucle sur un passage, tempo de 30 à 150 %, manche pour gaucher, corde grave en haut ou en bas.

## Ajouter un morceau, sans programmer

**Pour soi**, dans l'appli : « Écrire une grille » (`Em | G | C | D`), ou « Importer » un MIDI, ou une page de paroles avec les accords au-dessus. Le morceau reste dans ce navigateur.

**Pour tout le monde**, dans ce dépôt :

1. Dans l'appli, « Écrire une grille », puis « Télécharger le fichier ».
2. Ici, ouvrir le dossier [`morceaux`](morceaux), « Add file », « Upload files », et déposer le fichier.
3. Ouvrir [`morceaux/catalogue.json`](morceaux/catalogue.json), le crayon pour modifier, et ajouter une ligne sur le modèle de la première. Attention à la virgule entre deux lignes.
4. Le site se met à jour en une ou deux minutes.

Modifier ce dépôt demande un compte GitHub invité par le propriétaire (*Settings*, *Collaborators*). Sans invitation, GitHub propose le changement au propriétaire, qui l'accepte ou non.

## Modifier l'appli

Tout le code est dans [`index.html`](index.html), sans rien à compiler. [AGENTS.md](AGENTS.md) explique comment il est organisé, pour une personne ou une IA ; [JOURNAL.md](JOURNAL.md) dit ce qui a été fait, pourquoi, et ce qui reste ouvert.

## Sons

Guitare acoustique : échantillons de [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments), licence [CC-BY 3.0](https://creativecommons.org/licenses/by/3.0/), raccourcis et convertis en mono.
