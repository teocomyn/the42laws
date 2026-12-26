# The42laws — Identité visuelle

## Direction

Cobalt, papier ivoire et verre optique. Une identité éditoriale pour un atlas de recherche : la matière est représentée par des couches translucides, les liens par des points, les questions par des numéros. Le logo 42 irisé reste le signe de reconnaissance commun.

Les références fournies par Teo servent à définir les matières, le contraste et le rythme. Les marques, portraits et vidéos de référence ne sont pas intégrés dans le site. Les illustrations SVG sont des compositions originales ; elles sont décoratives et ne représentent pas des résultats scientifiques.

## Palette et typographie

| Usage | Valeur |
| --- | --- |
| Cobalt de marque | `#1e3d9a` |
| Papier de couverture | `#f3f2ed` |
| Encre sur papier | `#1a202c` |
| Fond sombre | `#101115` |
| Panneaux | `#181b23` |
| Texte principal | `#f3f2ed` |
| Texte secondaire | `#adb5c4` |
| Accent clair | `#bfd2ff` |

Les couleurs propres aux sept domaines sont conservées comme repères sémantiques. Georgia pour les titres éditoriaux, polices système pour les contrôles et la lecture, monospace pour les légendes. Aucune police distante supplémentaire.

## Fichiers

- `atlas/brand.css` : couche commune chargée après les styles de l’atlas et des six laboratoires.
- `atlas/brand-orb.svg` : sept couches, en référence aux sept domaines.
- `atlas/brand-field.svg` : texture de points, utilisée seulement sur les surfaces décoratives.
- `atlas/lab-art/<laboratoire>.png` : illustrations pixel des cartes de laboratoire (1600 × 1280, papier #f3f2ed, bleu #1e3d9a). Elles viennent du fichier Figma « The42laws — Affiches pixel », page « Affiches — sans texte » : calque « Illustration pixel » exporté à 50 %, recadré en 5:4 autour du sujet puis agrandi ×2 au plus proche voisin. Photon reprend l’affiche 19, Temps et entropie l’affiche 10, Trou noir l’affiche « Disque de profil ».
- `atlas/art/qNN.png` (800 × 1000) et `qNN-s.png` (240 × 240, recadrée sur le dessin) : illustration pixel de chaque question, calque « Illustration pixel » des affiches 01 à 42 de la page « Affiches — sans texte » du même fichier Figma. Chemin donné par `AtlasCore.questionArt(id, small)`. Utilisées dans la carte « L’essentiel en 30 secondes », les listes de questions, les cartes de l’accueil et « Pour poursuivre ».
- Pictogrammes de navigation : bitmaps 12 × 12 dans `atlas/app.js` (`navigationArtwork`), deux tons (`.px-main`, `.px-accent`), rendu `crispEdges`.
- `atlas/brand-lab-trou-noir.svg` : image fixe sous la scène 3D du trou noir (accueil et laboratoire) et repli sans WebGL.
- `atlas/brand-share-black-hole.svg` : source de la carte sociale actuelle, exportée en `brand-share-black-hole.png` (1200 × 630). Le trou noir reprend la direction visuelle de la hero ; le nom de fichier versionné force le renouvellement des caches sociaux. L’ancien `brand-share.png` reste disponible pour les aperçus déjà mis en cache.
- `atlas/favicon-42-*.png` et `favicon.ico` : identité 42 déjà installée, réutilisée sans modification.

## Intégration

Accueil restructuré : couverture, chiffres, laboratoires, carte des domaines, synthèses, parcours et carnet. Les liens, la recherche, les routes des dossiers et le carnet `the42laws:v1` restent fonctionnels. Les pages de lecture privilégient le contraste et l’espace ; aucun motif derrière le texte scientifique ou les graphiques de données.

Les micro-interactions de marque se limitent au survol. Elles sont neutralisées avec `prefers-reduced-motion`. Les illustrations ont des dimensions explicites ; les couvertures sous la ligne de flottaison sont chargées à la demande. Aucun lecteur vidéo, WebGL ou nouvelle dépendance de production.

## Validation de cette livraison

Vérification visuelle aux formats 320, 390, 768 et 1440 pixels. Les six laboratoires ont été ouverts à 320 pixels sans débordement horizontal. Lecture complète d’un dossier, recherche « conscience », menu mobile et fermeture Échap vérifiés. Les tests scientifiques et fonctionnels existants restent la référence pour les calculs ; cette livraison ne modifie pas les modèles.

## Footer — signature éditoriale

Footer commun à l’atlas, aux dossiers et aux sept laboratoires : lueur cobalt au bord supérieur, invitation « Le monde reste à explorer. », trois colonnes Explorer / Comprendre / Poursuivre et grande signature The42laws en sérif. Mobile : deux colonnes puis Poursuivre sur la largeur. Les continuations de laboratoire et la note scientifique Navier sont préservées. Source unique React compilée en HTML : components/ui/footer-section.tsx ; styles atlas/brand.css ; détails dans REACT_COMPONENTS.md.

## Hero Horizon

L’accueil s’ouvre sur un trou noir illustratif en bleu glacé, avec grande accroche sérif « Le réel dépasse notre imagination. », boutons de navigation et lien vers le laboratoire. Fond noir bleuté, masques de contraste, scène sous les boutons sur mobile. Animation facultative et repli fixe. Le reste de la palette cobalt/verre et le footer éditorial sont conservés. Composant React réutilisable : optimized-black-hole.tsx ; documentation technique dans REACT_COMPONENTS.md.

## Carte sociale — Horizon noir

L’aperçu Open Graph et Twitter place le trou noir au centre de l’identité : fond noir bleuté, disque d’accrétion cobalt et menthe, titre de la hero, monogramme 42 et adresse du site. La composition reste lisible dans la zone sûre des recadrages sociaux. Le build publie l’URL HTTPS, le format PNG, les dimensions 1200 × 630 et un texte alternatif.


## Pictogrammes de navigation

Neuf SVG originaux dans atlas/app.js, grille 24 × 24 et contour de 1,5 unité : accueil, couches de l’atlas, fiole, orbites, réseau, itinéraire, carnet, livre et boussole. Même plaque de verre 32 px, trait bleu glacé et seconde teinte menthe. L’état actif ajoute un relief cobalt et un repère latéral ; survol et focus partagent le traitement. Les libellés restent visibles et portent les noms accessibles, les SVG sont décoratifs. Zones de navigation de 48 px minimum, aucune police d’icônes ni dépendance supplémentaire. Styles dans atlas/brand.css ; mouvement réduit et couleurs forcées pris en compte.

## Cartes de partage par page

`atlas/share/qNN.png` et `atlas/share/<labo>.png`, 1200 × 630, produites par `scripts/share-cards.py` : panneau cobalt #1e3d9a à gauche (numéro en Menlo, titre en Georgia ivoire, « The42laws » en bas), filet lime #c4f58b, illustration pixel à droite sans flou ni redimensionnement non entier. L’accueil et les autres pages gardent la carte « Horizon noir ».

Illustrations 25 et 26 réexportées le 2026-12-27 depuis la page Figma « Affiches » (nœuds 8:52 et 7:52). Sur la page « Affiches — sans texte », le calque « Aplats et trames » de l’affiche 26 (15:542) se trouve par erreur dans l’affiche 25 : ne pas réexporter ces deux affiches depuis cette page tant qu’il n’a pas été remis en place à (80, 280) dans 15:540.
