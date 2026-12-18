# Portfolio · Donald Chogou

Étudiant en intelligence artificielle à l'IFRI (Université d'Abomey-Calavi, Bénin). Ce dépôt contient mon portfolio, publié avec GitHub Pages.

**Site en ligne :** [maximusdonald.github.io/my_portfolio](https://maximusdonald.github.io/my_portfolio/)

## Ce que montre le site

- **Réalisations** : 13 projets d'IA (Fongbe Studio : transcription et traduction vocale fongbé → français déployées sur AWS, RAG juridique, vision et robotique, ML sur données béninoises, IA de jeu). Chaque carte s'ouvre sur un panneau qui détaille le pipeline étape par étape, les résultats chiffrés, les technologies et les liens vers le code.
- **Réseau** : un graphe interactif qui relie chaque compétence aux projets où elle sert. Survoler ou choisir un nœud met en évidence ses liens, et on peut déplacer les nœuds. À côté, un classement indique la fréquence de chaque technologie dans les projets.
- **Carnet** : une démo interactive tirée du DataTour. On déplace un seuil de décision sur des données de fraude synthétiques et on voit pourquoi l'exactitude trompe, et ce que mesure la PR-AUC.
- **Parcours** : frise chronologique (stage, hackathon, Kaggle, club, formation) éclairée au fil du défilement, suivie des événements (BWAI 2026, NASA Space Apps) et de la vie associative.
- **CV** : visionneuse intégrée et téléchargement en français et en anglais.
- **Version recruteur** (`recruteur.html`) : tout le contenu sur une page, sans animation, imprimable, générée à partir des mêmes données.
- **Deux langues** (FR / EN) et **deux thèmes** indigo (sombre / clair), mémorisés dans le navigateur.

## Animations

| Élément | Comportement |
|---|---|
| Nom du héros | Les lettres montent une à une au chargement, la photo se dévoile derrière une ligne de scan |
| Chiffres clés | Comptage animé au premier affichage |
| Filtres de projets | Les cartes glissent vers leur nouvelle place (animation FLIP) |
| Cartes | Halo lumineux qui suit le curseur |
| Graphiques | Barres qui se remplissent lorsqu'elles entrent dans l'écran |
| Panneau de projet | Ouverture latérale, étapes du pipeline allumées en cascade, impulsion qui parcourt la ligne |
| Réseau | Simulation de forces en SVG, sans bibliothèque externe |
| Frise | Une lumière descend avec le défilement et allume chaque étape |

Toutes les animations se désactivent si le système demande de réduire les mouvements (`prefers-reduced-motion`).

## Structure

```
my_portfolio/
├── index.html              # Structure de la page et scripts de mise en page (thème, défilement, frise)
├── recruteur.html          # Version recruteur : une page, sans animation
├── assets/
│   ├── data.js             # Contenu : projets, compétences, parcours, communauté (FR et EN)
│   ├── app.js              # Langue, cartes, filtres, panneau de détail, graphe de compétences
│   ├── carnet.js           # Démo interactive du carnet (seuil de décision et PR-AUC)
│   └── app.css             # Styles des composants
├── css/
│   ├── tailwind-input.css  # Entrée Tailwind
│   └── tailwind.css        # CSS compilé
├── cv_new.html             # Source du CV en français
├── cv_en.html              # Source du CV en anglais
├── CV_Donald_Chogou.pdf    # CV en français
├── CV_Donald_Chogou_en.pdf # CV en anglais
├── profil.jpg              # Photo de profil
├── logo_cd.png / logo_cd_light.png
└── tailwind.config.js
```

## Modifier le contenu

Tout le texte des projets est dans `assets/data.js`. Pour ajouter un projet, copier un objet du tableau `PROJECTS` et remplir les champs :

- `domains` : filtres où il apparaît (`llm`, `nlp`, `vision`, `ml`, `games`)
- `skills` : clés de `SKILLS`, qui créent les liens dans le graphe
- `metrics` et `chart` (facultatifs) : chiffres animés et graphique en barres
- `pipeline`, `highlights`, `stack`, `links`

Les textes de l'interface (titres, boutons) sont dans l'objet `I18N` au début de `assets/app.js`.

## Mettre à jour le CV

Les PDF sont générés depuis `cv_new.html` et `cv_en.html`. Ouvrir le fichier dans Chrome, puis Imprimer → Enregistrer en PDF, format A4, marges « Aucune », graphiques d'arrière-plan activés.

## Développement local

```bash
npm install
npm run build:css            # à relancer après ajout de classes Tailwind dans index.html ou assets/*.js
# Après chaque modification de assets/, changer le numéro ?v= dans index.html pour forcer le rechargement
python3 -m http.server 8000  # puis ouvrir http://localhost:8000
```

## Déploiement

GitHub Pages publie la branche `main` à la racine (Settings → Pages). Le site est entièrement statique : HTML, CSS et JavaScript sans framework, avec Lenis pour le défilement doux.

## Contact

[donaldchogou@gmail.com](mailto:donaldchogou@gmail.com) · [LinkedIn](https://www.linkedin.com/in/donald-chogou-b44174354) · [GitHub](https://github.com/MaximusDonald)
