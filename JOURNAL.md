# Journal

## 1er janvier 2027 : élan du défilement

- **Demande** : en faisant défiler les notes à la main, un grand coup doit continuer tout seul, selon sa force, au lieu de recommencer vingt fois pour traverser le morceau. Demandé sans préciser l'appli : fait au piano, à la guitare et à la trompette le même jour.
- **Cause** : le défilement s'arrêtait net quand le doigt se levait. Au pavé tactile, l'élan du Mac était suivi, mais trop court pour un long morceau.
- **Fait** : lâché en mouvement, le défilement continue et ralentit. Geste doux, petit élan ; grand coup (3,5 px/ms), tout le morceau. Poser le doigt arrête tout. Immobiliser le doigt avant de le lever : pas d'élan. Si ça jouait, ça reprend à la fin de l'élan. Au pavé tactile et à la molette, les gestes rapides sont amplifiés ; les lents restent exacts.
- **Corrigé au passage** : arriver au bout du morceau en défilant pendant le jeu relançait tout depuis le début avec le pavé tactile ; maintenant ça s'arrête au bout.
- **Vérifié** : `essais/elan.js`, nouveau, sur un morceau de 600 temps : téléphone couché et debout (toucher), ordinateur (souris et pavé tactile simulés). **Pas vérifié** : un vrai iPhone, un vrai pavé tactile. Si c'est trop ou pas assez sensible : `launch` (doigt, souris) et `wheelGain` (pavé tactile).

## 27 décembre 2026 : boucle A-B sur téléphone

**Demande** : pouvoir poser les points A et B sur le téléphone, comme dans Accord piano le même jour.

- **Cause** : sur téléphone, A, B et Boucle étaient dans le menu ☰, qui recouvre la partition, et la ligne de texte qui confirme les points est masquée dans ce format.
- **Fait** : A, B et ⟲ sont dans la barre du téléphone, à côté du tempo. Un point posé s'allume, et la barre du haut affiche les mesures de la boucle (« boucle 3 à 4 »). Téléphone debout, la barre passe sur deux lignes au lieu de déborder. En jouant, rien de plus à l'écran : on met en pause pour poser un point.
- **Changé sur tous les écrans** : la mesure de fin annoncée était parfois la suivante, c'est corrigé ; poser A quand la boucle est coupée commence une nouvelle boucle au lieu de garder l'ancien B.
- **Vérifié** avec `essais/boucle.js`, nouveau : retours de B vers A en Écouter, Attente, Suivi et Tempo, téléphone couché et debout, ordinateur ; `interface.js` passe aussi. **Pas vérifié** : un vrai téléphone, ni la boucle avec le micro.

## 26 décembre 2026 : « Father and Son » et « Drive (For Daddy Gene) »

**Demande** : ajouter ces deux chansons pour les apprendre. Accords et rythme seulement, pas de paroles (dépôt public, chansons protégées).

- **Father and Son** (Yusuf / Cat Stevens), Sol, 69 à la noire, deux accords par mesure. Sources : laurenbateman.com, heartwoodguitar.com, chordie, relevé automatique de chordu.com. Total 62 mesures, soit 3 min 36 pour un disque de 3 min 40.
- Le disque a quelques mesures de 5 ou 3 temps en fin de phrase. Le format n'a qu'une mesure par morceau : elles sont écrites à 4 temps, donc **on se décale de quelques temps si on joue avec le disque**.
- Le deuxième couplet (« G D ») est écrit « G Bm7 » par certaines sources ; retenu Ré, comme le relevé fait sur le son. Une version sans barré remplace aussi les quatre Bm par Ré.
- **Drive** (Alan Jackson), formes de Sol, 125 à la noire, un accord par mesure. Le disque est en Si : capodastre case 4. Le fichier est sans capodastre, sinon l'écoute attendrait des notes plus hautes. Sources : e-chords, guitartabsexplorer, chordie, chordu. Total 121 mesures, 3 min 52 pour 4 min 02 : introduction et fin raccourcies.
- Refrain, « Em A C D » : deux transcriptions écrivent « Em C Am D » ; retenu La majeur, entendu par les deux relevés faits sur le son.
- Rythmes de main droite : versions simples tirées de laurenbateman.com et e-chords, pas le jeu exact du disque.

**Essais au faux micro** : Attente, 39 coups sur 40 et 24 sur 24, aucune avance à tort, 8 faux accords sur 8 nommés. Tempo, 24 sur 24 (Father and Son) et 22 sur 24 (Drive, à 125). Pas vérifié à l'oreille contre les disques.

## 24 décembre 2026 : première version

**Demande** : le principe d'Accord (piano) pour la guitare, dans un dépôt séparé. Les accords d'abord, les notes aussi.

**Choix**

- Les accords glissent de droite à gauche vers une barre rouge, le manche est en bas. Sur un piano une note est à un seul endroit ; à la guitare, la même note existe à plusieurs, donc tout est stocké en corde et case.
- Une couleur par accord dans l'affichage Accords, une couleur par corde dans l'affichage Notes. Rouge et vert restent réservés au jugement.
- Pas de « deux mains » ni de piano USB : une guitare ordinaire n'envoie pas de MIDI. Un boîtier audio USB est vu par le navigateur comme un micro ; un menu permet de le choisir s'il y a plusieurs entrées.
- Repris d'Accord : attaques, suivi des notes, son, boucle, téléphone, mise à jour automatique.

**Reconnaître un accord : ce qui a échoué, ce qui marche**

- Premier essai, la méthode du piano (expliquer ce que l'attaque ajoute au spectre) : 11 coups sur 16. À la guitare l'accord d'avant résonne et partage des notes avec le nouveau, donc la différence efface justement ces notes.
- Retenu : attendre 0,19 s et regarder le son tenu, replié sur les douze notes. Mesuré sur 192 accords grattés par le faux micro avec trois guitares échantillonnées (acier, nylon, électrique), le bon accord majeur ou mineur ressort 104 fois sur 104 à 0,3 s, contre 29 sur 104 à 0,17 s.
- Un choc sur la caisse pendant qu'un accord résonne validait le coup suivant. Corrigé par `rise` : les sommets doivent être montés d'au moins 3,5 dB, ou l'attaque être nettement faite de cordes. En Tempo la règle est plus souple, un coup répété vite monte peu.
- Avancer de deux coups quand un coup semble avoir été manqué (Suivi) : essayé, retiré, il avançait à tort quand on joue irrégulièrement.

**Derniers essais au faux micro** : Attente et Suivi, 100 coups d'accord sur 100 sur six morceaux, 15 faux accords sur 15 nommés, aucune avance à tort sur 24 coups entrecoupés de chocs. Tempo, 31 coups sur 32 à 80 à la noire. Réponse environ 0,3 s après le coup pour un accord, 0,25 s pour une note.

**Points ouverts**

- **Jamais essayé sur une vraie guitare**, ni sur un vrai iPhone. Un enregistrement réel serait le meilleur outil de réglage.
- `LAG` (retard en Tempo) est réglé sur le faux micro.
- Un MIDI importé garde une seule piste, et ses accords s'affichent en tablature, sans leur nom.
- Fichiers Guitar Pro : pas lus.
- Pas d'appli iPhone séparée : le site suffit, le micro marche dans Safari.
