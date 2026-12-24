# Journal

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
