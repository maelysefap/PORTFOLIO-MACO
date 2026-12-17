# Portfolio MACO – Maëlys VENANT (version 17)

## Utilisation dans VS Code
1. Copie tout le contenu de ce dossier dans ton dossier du site (MACO/V6) et accepte de remplacer les fichiers.
2. Ouvre le dossier dans VS Code, puis lance `index.html` avec l'extension **Live Server** (clic droit > Open with Live Server).

## Nouveau dans cette version
- `photo-maelys.png` : photo détourée (fond transparent), posée sur une arche rose (accueil, profil, contact)
- Rose #d99a9a ajouté en accent (texte toujours brun dessus)
- `img/logos/` : logos BEAM, la belle-iloise, SDEEG, Humblot, EFAP, Scouts et Guides de France
- `img/projets-logos/` : logos des 8 projets (carrés + page de chaque projet)
- Bouton « Voir le projet en PDF » sur toutes les pages projet
- `CV-Maelys-VENANT.pdf` + `img/cv-apercu.jpg` : bloc CV sur la page contact

## Tout est fourni
Logo, photos, CV et les 8 PDF des projets sont dans ce dossier (PDF allégés, mêmes pages).
L'ancienne photo `65-ubb_24-2.jpg` n'est plus utilisée.

## PDF des projets (à la racine, bouton « Voir le projet en PDF »)
`umaine.pdf` · `sein-d-esprit.pdf` · `studio-june.pdf` · `gourmette.pdf` · `bliss-x-bloom.pdf` · `switch-and-move.pdf` · `unfollow.pdf` · `vertige.pdf`

## Pages
- `index.html` : accueil (3 expériences, 3 projets)
- `experiences.html` : stages, emploi étudiant, 8 projets
- `stage-beam.html`, `stage-belleiloise.html`, `stage-sdeeg.html`
- `projet-*.html` : 8 projets (Umaine, Sein d'Esprit, Studio June, Gourmette, Bliss x Bloom, Switch & Move, Unfollow, Vertige)
- `formation.html`, `profil.html`, `contact.html`
- `projet-modele.html` : modèle à dupliquer pour un nouveau projet (les étapes sont dans le fichier)
- `img/projets/` et `img/stages/` : images reprises de ton brief, compressées

## Ajouter un projet
1. Duplique `projet-modele.html` en `projet-nom.html` et remplis les textes.
2. Dans `experiences.html`, copie une carte du bloc « Mes projets » et change le lien, l'image et le titre.

## À vérifier
- Mots-clés du stage BEAM : proposés à partir de tes missions.
- Titre du stage SDEEG : « Chargée de communication 360 » (brief) ou « Assistante chargée de communication » ? À changer dans `experiences.html` et `stage-sdeeg.html`.
- Les pourcentages des compétences (`profil.html`) sont des auto-évaluations ; ceux des nouvelles soft skills sont à ajuster.
- Ton numéro de téléphone est affiché publiquement (contact et pied de page).
- Les 7 projets du site précédent sans texte (RSE Lab Day, Séminaire entreprise, Disneyland, Respire, Faguo, Swipz, Red Bull) ne sont pas repris : à ajouter avec le modèle.
- Pas encore de mentions légales.

## Pop-up photos
`lightbox.js` : clic sur une photo (centres d’intérêt, galeries des stages) = pop-up carré avec flèches. Chargé dans profil, experiences et les 3 pages stage.
