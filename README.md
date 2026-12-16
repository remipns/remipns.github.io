# Votre portfolio sur GitHub Pages

Une page sobre pour montrer vos projets et votre CV, hébergée gratuitement par GitHub, sans aucun outil à installer : du HTML, du CSS, et c'est tout. Les recruteurs la lisent en trente secondes ; le dépôt de chaque projet est à un clic.

## Mettre en ligne en cinq minutes

1. En haut de cette page, cliquez **Use this template** → **Create a new repository**.
2. Nommez le dépôt exactement `VOTRE-COMPTE.github.io` (par exemple `marie-dupont.github.io`), laissez-le **public**, créez-le.
3. Dans votre nouveau dépôt : **Settings** → **Pages** → Source : *Deploy from a branch* → Branch : `main`, dossier `/ (root)` → **Save**.
4. Attendez une minute. Votre page est à l'adresse `https://VOTRE-COMPTE.github.io`.
5. Ouvrez `index.html` dans GitHub (crayon « Edit ») ou en local, remplacez *Prénom Nom*, les liens, les projets, et validez (« Commit changes »). La page se met à jour seule.

Si vous préférez une adresse secondaire (`https://VOTRE-COMPTE.github.io/portfolio`), nommez le dépôt `portfolio` au lieu de `VOTRE-COMPTE.github.io` : tout le reste est identique.

## Ce qu'il y a dedans

| Fichier | Rôle |
|---|---|
| `index.html` | la page d'accueil : qui vous êtes, vos projets, votre parcours, vos compétences, votre contact |
| `style.css` | la mise en page, façon CV LaTeX (moderncv) : fond blanc, une couleur d'accent bleu marine, dates et intitulés dans une colonne de gauche, une seule colonne sur téléphone, version imprimable sur une feuille ; vous n'avez pas besoin d'y toucher |
| `fonts/` | la police Computer Modern Unicode Sans (CMU Sans Serif), licence SIL Open Font License (`fonts/OFL-CMU.txt`) ; à garder avec le site |
| `projets/score-defaut.html` | une fiche de projet sur le gabarit du cours ; copiez-la pour chaque projet |
| `cv/cv.pdf` | un CV d'exemple « CV à venir », à remplacer par le vôtre sous le même nom (voir `cv/README.md`) |

## Ce qui fait la différence pour un recruteur

- Un projet décrit par sa **décision** et son **chiffre**, pas par la liste des bibliothèques.
- Le lien vers un dépôt qui **tourne** : README clair, `make reproduce` ou équivalent, tests verts.
- Une date de mise à jour récente en pied de page.
- Pas de photo de stock, pas d'icônes décoratives, pas de « passionné par l'IA ».

## Aller plus loin, sans obligation

- Un nom de domaine à vous (`prenom-nom.fr`) : **Settings** → **Pages** → *Custom domain*, puis un enregistrement CNAME chez votre registrar.
- Une version anglaise : copiez `index.html` en `en/index.html` et ajoutez un lien « English » dans la navigation.
- Le HTML et le CSS de ce gabarit sont libres (licence MIT) ; la police garde sa propre licence (SIL OFL). Votre contenu (textes, CV, photo) reste à vous : gardez la sobriété, changez le reste.
- Pour changer la couleur d'accent, modifiez la seule ligne `--accent` en haut de `style.css`.
