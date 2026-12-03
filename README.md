# Portfolio — Mehdi ABED

Portfolio statique bilingue (français / anglais), sans build ni dépendance, hébergé sur GitHub Pages.

Trois versions du même contenu :

- `index.html` : **résumé sur 1 page A4** (bouton « Imprimer / PDF » pour l'exporter).
- `cv.html` : **CV complet sur 3 pages A4** (bouton « Imprimer / PDF », numérotation des pages).
- `detail.html` : **parcours détaillé** avec **filtres par technologie** (Java, .NET / C#, Angular, Spring, PostgreSQL, Docker…) et les **projets personnels** (Chessalizer).
- Bouton **FR / EN** en haut à droite ; le choix est mémorisé.

## Modifier le contenu

Tout le contenu (FR + EN) est dans **`assets/js/data.js`** : profil, compétences, expériences, projets personnels, formation.
Les trois versions se mettent à jour en même temps.
Les libellés d'interface (boutons, titres) sont dans `assets/js/i18n.js`.

- Chaque bloc d'expérience porte des `tags` (technologies). Ce sont eux qui alimentent les filtres.
- Pour ajouter une technologie : l'ajouter au catalogue `tech` dans `data.js` (avec les filtres `chips` auxquels elle appartient).
- **Infobulles** (page détaillée) : une courte définition par mot-clé technique, dans le champ `tip` du catalogue `tech` (bloc `tips`) ou directement sur un libellé libre des `skills`. Elles s'affichent au survol, au focus clavier ou au toucher, et jamais dans les PDF.
- **Source de référence** : ce portfolio est la référence du CV. Le carnet de révision personnel doit s'y aligner (dates, intitulés, périmètre), pas l'inverse.
- Pour ajouter LinkedIn / GitHub : renseigner `links` dans `profile`, par exemple
  `{ label: "GitHub", url: "https://github.com/<compte>" }`.

- Pour enrichir Chessalizer (architecture hexagonale, documentation…) : compléter l'entrée `personalProjects` dans `data.js`.

## Exporter les PDF (1 page et 3 pages)

Ouvrir `index.html` ou `cv.html`, choisir la langue, puis **Imprimer / PDF** (Chrome ou Edge) :
destination « Enregistrer au format PDF », format A4, **marges : par défaut**, désactiver « En-têtes et pieds de page »
et activer « Graphiques d'arrière-plan ».

## Téléphone et adresse (jamais publiés)

Le site public n'affiche que l'e-mail et « Île-de-France ». Pour les PDF envoyés aux recruteurs, copier
`assets/js/private.local.example.js` en `assets/js/private.local.js` et renseigner téléphone / adresse :
ils apparaissent alors sur le résumé 1 page et le CV 3 pages, jamais sur la page détaillée.
`private.local.js` est dans `.gitignore` : il n'est pas poussé sur GitHub (attention si tu envoies les fichiers
par l'interface web de GitHub plutôt que par `git` : ne pas y glisser ce fichier).

## Liens utiles

- Vue filtrée partageable : `detail.html?tech=java` ou `detail.html?tech=dotnet,angular`
- Langue forcée : `index.html?lang=en`

## Aperçu en local

Ouvrir `index.html` dans un navigateur (aucun serveur nécessaire), ou :

```bash
python -m http.server 8000   # puis http://localhost:8000
```

## Déploiement sur GitHub Pages

1. Créer un dépôt GitHub (par exemple `portfolio`, ou `<compte>.github.io` pour une URL à la racine).
2. Pousser ce dossier sur la branche `main` :
   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio initial"
   git remote add origin https://github.com/<compte>/<depot>.git
   git push -u origin main
   ```
3. Dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
4. Le workflow `.github/workflows/pages.yml` publie le site à chaque `push` sur `main`.
   L'adresse est affichée dans l'onglet **Actions** (et dans Settings → Pages).

## Confidentialité

Le numéro de téléphone et l'adresse postale ne sont volontairement **pas** publiés (voir plus haut). L'e-mail est assemblé par
JavaScript pour limiter la collecte automatique. Les CV en PDF ne sont pas inclus dans le dépôt.
