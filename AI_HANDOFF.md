# État de reprise

Mis à jour : 2026-12-27
Outils : Codex et Claude Code, chacun dans son propre worktree. Ne jamais travailler à deux dans le même arbre.
Branche principale : main, déployée automatiquement sur https://the42laws.fr par Vercel. Aucun lot en attente.

## État courant (2026-12-27)

- Les 42 fiches sont au statut « Synthèse provisoire » : bloc 4 (27 fiches) poussé en 426a6b2 et vérifié en ligne le 2026-11-16. 7 laboratoires, 5 parcours, 73 URL au sitemap.
- Registre des sources : prochain identifiant libre S672 (S663-S671 : laboratoire Trou noir, 2026-11-16). Réutiliser l’identifiant existant pour une référence identique (S327 = Chou 2010 ; S101 = S349 = Planck 2018 VI, S101 privilégié).
- Le registre est servi par atlas/dossiers/registre.js (généré, chargé à la demande par la page Sources) ; atlas/data.js n’en contient plus.
- Expériences interactives de dossier : content/explorers/<id>.json (une seule pour l’instant, la 39). Le build vérifie que chaque verdict cite une source du dossier ; le lecteur l’affiche sous la lecture (onglets L’essentiel et Dossier complet) et la page statique en tableau.
- Cartes « L’essentiel en 30 secondes » : content/essentiels.json (42 entrées : idée, 3 points, une question-réponse, renvois aux sources du dossier). checkEssential (scripts/build-atlas.mjs) bloque la construction si une limite de longueur, la typographie ou un renvoi hors dossier est en défaut.
- Aucune relecture scientifique humaine n’a eu lieu sur aucune fiche. C’est la prochaine étape utile, avant toute nouvelle extension.
- Prochaines actions possibles : relecture humaine par domaine ; ajout des nouvelles fiches aux parcours guidés (content/atlas.json) ; lecture dans un navigateur des pourcentages PhilPapers 2020 cités dans les fiches 37 à 40 et 42 (lus sur des copies Internet Archive, le site refusant la lecture automatisée) et du tableau non lu pour la fiche 14.
- Ce fichier garde l’historique sous « Travail réalisé ». L’état ci-dessus prime en cas de contradiction.

## Travail réalisé

### 2026-12-27 — Claude Code : corrections techniques SEO, sur main

Demande de Teo : « Lance la partie 1 » de l’audit SEO/GEO (liens, maillage, sitemap, images, données structurées, titres, IndexNow), avec push sur main une fois les tests passés.

- Détail des constats et des corrections : SEO-GEO.md, section du 2026-12-27. Règles à respecter ensuite : AI_CONTEXT.md, même date.
- Illustrations 25 et 26 réparées (la 26 était presque vide en ligne, la 25 portait un fragment étranger) ; cause dans le fichier Figma, non modifié, décrite dans BRANDING.md.
- Le bloc « Les mots de ce dossier » n’apparaît pas dans 16 dossiers, faute de termes au glossaire : piste d’enrichissement.

Validation locale : build, typecheck, 87 tests, build:public et check:public réussis. Navigateur, 1 211 px et 375 px : dossiers 26 et 33, ancre du glossaire, balises sociales et JSON-LD mis à jour à chaque navigation et au retour, aucun débordement.

Production : fd24e47 poussé sur main, GitHub Actions run 52026619197 et Vercel réussis. Lecture des 73 URL du sitemap : HTTP 200, contenu identique au build, 50 images de partage distinctes toutes servies, 42 `Article`, 73 `Organization`, 43 `lastmod`, clé IndexNow servie. IndexNow a répondu 202 pour 69 pages (reçu, clé en cours de vérification). Complément : 8 liens des laboratoires relativité, temps et photon passaient encore par d’anciennes adresses numériques ; corrigés, et check:public couvre maintenant les formes `../dossiers/<n>/`.

### 2026-11-16 — Claude Code : glossaire, parcours et carte des liens en style pixel, branche claude/pixel-pages

Demande de Teo : continuer le style pixel et l’apprentissage simple sur le glossaire, les parcours et la carte.

- Glossaire : fiches papier (#f3f2ed, ombre bleue, lime au survol) ; « Mode révision » qui cache les définitions, à révéler une par une ; miniatures cliquables des questions où le mot sert. Version statique : mêmes fiches sans le mode révision.
- Parcours : cartes avec une frise de 6 cases (illustrations des étapes, labo ou question) ; page d’un parcours en chemin pixel : barre de progression en blocs (étapes lues ou labos ouverts), étapes numérotées sur une ligne pointillée, illustration, et « À retenir » (idée de la carte essentielle) pour chaque question.
- Carte des liens : nœuds carrés, traits nets, illustration de la question choisie au centre ; panneau avec l’illustration, l’idée à retenir et les questions voisines illustrées. Version statique : paires de questions illustrées.
- Données : chaque question porte maintenant `idea` (idée de content/essentiels.json) dans atlas/data.js, pour les parcours et la carte.

Validation : build, 81 tests, typecheck, build:public et check:public réussis. Vérifié en local à 1 440 px et 375 px : mode révision, frises de parcours, chemin pixel, carte et panneau, aucun débordement. Poussé sur main en 78e1e77 ; GitHub Actions run 43891434372 et Vercel réussis. En production : /parcours/matiere/ en chemin pixel, /glossaire/ (41 fiches illustrées, mode révision testé), /liens/ (48 paires illustrées).

### 2026-11-16 — Claude Code : style pixel sur tout le site et cartes 80/20, branche claude/pixel-learning

Demande de Teo : continuer le style des affiches pixel sur le site (« les icônes, tout ») et donner dans les pages le 80/20 des informations, pour apprendre de façon très simple.

- Illustrations : les 42 calques « Illustration pixel » de la page « Affiches — sans texte » (Figma W1sdl5Fm0wpSAYWMAKHFQ1) exportés à 50 % : atlas/art/qNN.png (800 × 1000) et qNN-s.png (240 × 240, carré centré automatiquement sur le dessin). Affichées dans les lignes de la liste des questions, les cartes de l’accueil, « Pour poursuivre » et la nouvelle carte essentielle. Le fichier Figma n’a pas été modifié.
- Icônes : les 9 pictogrammes de la navigation redessinés en pixels (12 × 12, deux tons, lime au survol et sur la page active).
- Carte « L’essentiel en 30 secondes » en tête de chaque dossier (lecteur et page statique) : illustration, idée à retenir, 3 points numérotés avec pastilles de sources, « Testez-vous » (question, réponse dépliable). Contenu rédigé par 4 sous-agents à partir de chaque dossier, relu ici ; deux formulations retouchées (29, 23). Aucune nouvelle source, aucun chiffre hors dossier.
- Points de vigilance signalés par les rédacteurs, à relire en priorité : 7 (le découpage 9 % de la masse du proton), 18 (condition de dimension de Gleason omise), 21 (débat 2025-2026 omis), 23 (verdicts adoucis comme dans 23-essentiel), 29, 34 (exemple chiffré inventé par le dossier, signalé comme tel), 41.

Validation : build, 80 tests, typecheck, build:public et check:public (363 fichiers, 6 958 liens internes) réussis. Vérifié en local à 1 440 px et 375 px : carte essentielle (3 points, 7 renvois, réponse dépliable), 42 miniatures dans la liste, 42 cartes illustrées à l’accueil, aucun débordement. Poussé sur main en 7884c42 ; GitHub Actions run 43889995982 et Vercel réussis. En production : carte essentielle présente sur le dossier 39 (3 points, « Testez-vous »), 9 icônes pixel, images atlas/art en 200.

### 2026-11-16 — Claude Code : illustrations Figma sur les cartes des laboratoires, branche claude/lab-art

Demande de Teo : mettre sur le site les créatives faites sur Figma, à la place des visuels des cartes de laboratoire.

- Source : fichier Figma « The42laws — Affiches pixel » (W1sdl5Fm0wpSAYWMAKHFQ1), page « Affiches — sans texte », calque « Illustration pixel » de chaque affiche (sans logos ni texte). Neutrino, Antimatière, Navier-Stokes, Relativité : affiches Lab 01, 02, 05, 06 ; Photon : affiche 19 « Un impact à la fois » ; Temps et entropie : affiche 10 « Une direction plus probable » ; Trou noir : « Disque de profil ».
- Fichiers : atlas/lab-art/<laboratoire>.png, 1600 × 1280 (export à 50 %, recadrage 5:4 autour du sujet, agrandissement ×2 au plus proche voisin), 2 à 5 Ko chacun. Publiés par build-public (dossier ajouté à la liste).
- Cartes : accueil, /laboratoires/ et cartes « Expériences » des dossiers. Fond papier #f3f2ed, format 5:4 (4:3 sur mobile), numéro et symbole sur une pastille papier. Les six anciens brand-lab-*.svg supprimés ; brand-lab-trou-noir.svg reste l’image fixe sous la scène 3D et le repli sans WebGL. BRANDING.md à jour.

Validation : build, 79 tests, typecheck, build:public et check:public (279 fichiers, 6 330 liens internes) réussis. Vérifié en local à 1 440 px et 375 px : 7 cartes, images chargées, pas de débordement, numéros lisibles même sur les nuages. Poussé sur main en 236daa4 ; GitHub Actions run 43886639387 et Vercel réussis. En production : /laboratoires/ affiche les 7 cartes sur fond papier avec les nouvelles images ; les 7 fichiers atlas/lab-art/*.png répondent en 200.

### 2026-11-16 — Claude Code : expérience « Qui serait conscient ? » (question 39), branche claude/explorer-39

Demande de Teo : « pareil pour cette page » (question 39). Le texte collé était l’ancienne version : les améliorations du lecteur s’appliquaient déjà à la 39 en production.

- Nouveau module : quatre systèmes (grand modèle de langage, futur système réunissant les indicateurs, cerveau simulé, être humain) × trois cadres (calculs suffisants, information intégrée, cerveau ou vivant). Chaque verdict a une échelle de non à oui, un texte et ses pastilles de sources ; une ligne « Comportement observé » montre que le test de Turing ne change aucun verdict ; synthèse « s’accordent / divergent » ; pied avec les chiffres PhilPapers 2020 et lien vers le carnet.
- Contenu repris uniquement du dossier 39 et de ses sources (S324, S499, S630-S633, S635-S638). Seule valeur dérivée : 27 % = complément des 73 % dans le test à trois participants (S632). Aucune nouvelle source.
- Code : content/explorers/39.json ; checkExplorer dans scripts/build-atlas.mjs (champ explorer du fichier de dossier, absent des autres dossiers) ; DossierView.explorer, explorerBoard et explorerTable dans atlas/dossier.js ; clic dans atlas/app.js ; styles .explorer dans atlas/brand.css ; test dédié.

Validation : sync:seo, build, 79 tests, typecheck, build:public et check:public (278 fichiers, 6 330 liens internes) réussis. Vérifié en local à 1 280 px et 375 px : pas de débordement, changement de système, aperçu de source S633, lien carnet qui place le curseur dans la note. Poussé sur main en 977ff01 ; GitHub Actions run 43884461325 et Vercel réussis. En production : version statique (tableau) servie, module interactif chargé (app.js?v=e2790b015c4c), 4 systèmes, changement de verdicts au clic.

### 2026-11-16 — Claude Code : lecteur de dossier (les 42 pages), même branche

Demande de Teo : « améliore l’expérience à 1000 % » de la page dossier (exemple : question 10).

- Renvois aux sources : à la construction, chaque [S300] devient une pastille liée à la ligne du tableau (id="src-S300") avec l’adresse complète du dossier (les pages déclarent <base href="/">). Dans le lecteur, un clic ouvre un aperçu de la référence et de son niveau de lecture, avec « Toutes les sources » (onglet Sources, ligne centrée et surlignée). Sans JavaScript, le lien mène à la ligne. Un test vérifie que chaque renvoi des 42 dossiers a sa ligne ; check:public valide désormais 6 313 liens internes.
- Lecture : barre de progression, sommaire qui suit la lecture (puces horizontales sur petit écran), onglets avec durée ou nombre de sources, bloc de fin adapté (essentiel → dossier complet ; complet → sources et « marquer comme lu » ; sources → fichier Markdown), grand numéro de question en filigrane, couleur du domaine, date en toutes lettres.
- Navigation : laboratoires en cartes illustrées, précédent/suivant avec le titre des questions voisines, section « Prolongements » quand aucun laboratoire n’est lié ; laboratoires reliés à 6, 13, 16, 20 et 24 dans content/atlas.json.
- Le lien « Fichier de recherche » quitte l’en-tête pour la fin de l’onglet Sources.

Validation : sync:seo, build, 78 tests, typecheck, build:public et check:public (278 fichiers, 6 313 liens internes) réussis. Poussé sur main en b38f34d ; GitHub Actions run 43882296082 et Vercel réussis. En production : /trou-noir/ affiche l’observatoire à 270 px du haut, animé, sans erreur de rendu, 6 échelles et 4 relevés de descente, guide inséré après les échelles ; dossier 19 en lecture complète : 19 renvois cliquables, aperçu de S301, barre de progression, numéro en filigrane, 2 laboratoires en cartes, navigation avec titres.

### 2026-11-16 — Claude Code : refonte du laboratoire Trou noir, branche claude/trou-noir-v2

Demande de Teo : « améliore l’expérience à 1000 % » de /trou-noir/. Diagnostic : l’image n’apparaissait qu’à 1 250 px (après le guide), l’animation était en pause, la masse se réglait 1 200 px plus bas, un seul nombre calculé, anneaux parasites (moiré) dans le disque.

- Mise en page : l’observatoire suit immédiatement le titre (72 vh) ; le guide s’insère après les échelles grâce à un emplacement #guide-slot (guides.js n’en change rien pour les autres laboratoires) ; animation lancée d’office sauf « réduire les animations ».
- Image (shaders.ts, aussi utilisée en page d’accueil) : rotation de caméra (azimut) ; facteur g d’une orbite circulaire (Doppler + décalage gravitationnel, simplifié) ; profil de température de disque mince à bord interne sans couple ; couleur de corps noir ; turbulence par bruit fractal au lieu des sinus à haute fréquence ; ciel plus riche pour voir la lentille sans disque ; tone mapping sur la luminance ; budget 1100 × 720. Les trajectoires de lumière n’ont pas changé (équation u″ + u = 3/2 rₛ u²).
- Interaction : glisser (souris : azimut et inclinaison ; tactile : azimut, le défilement vertical est conservé), flèches et +/− au clavier, bouton « Repères » (bord de l’ombre à b = 3√3/2 rₛ pour la caméra à 18 rₛ, et horizon sans déviation), vue « L’ombre seule ». Le cercle du bord de l’ombre coïncide visuellement avec l’ombre calculée.
- Physique (model.ts, testée) : rayon, ombre, période à 3 rₛ, densité naïve, marée à l’horizon, température de Hawking, évaporation (puissance de Page 1976), et descente d’une sonde immobile (rapport des horloges, vitesse de libération, marée, poussée, régime d’orbite). Préréglages sourcés : Terre, Soleil, 10 M☉, GW150914, Sgr A* (GRAVITY 2022), M87* (EHT 2019) ; bouton « × 2 » pour le guide.
- Textes : anatomie en quatre repères (horizon, ombre et sphère des photons avec les mesures EHT, disque et effet Doppler, lentille) ; notes « calculé / illustré / non simulé » avec formules et sources ; liens vers les adresses canoniques des dossiers ; titre et description SEO mis à jour (slug inchangé) ; sources S663-S671 au registre.
- Tests : 8 nouveaux cas (échelles physiques, descente, repères, formats français) ; attente de résolution du laboratoire mise à jour.

### 2026-11-16 — Claude Code : bloc 4 (les 27 fiches restantes), branche claude/bloc-4

Demande de Teo : « remplis les fiches vides et push sur le main ». Base 424faad, worktree séparé.

- Rédaction : fiches 02 à 09, 11 à 14, 16 à 18, 20 à 22, 24, 27, 28, 31, 37 à 40 et 42, au format des fiches 19, 25, 26 et 30 (En deux minutes, Prérequis, Dossier approfondi, Expérience ou exemple, Objections et limites, Questions encore ouvertes, Sources vérifiées). Environ 37 800 mots, 258 références nouvelles (S405-S662) et 48 réutilisées. Chaque fiche a son essentiel (content/N-essentiel.md), ses repères (learning.json), sa description SEO et une réponse courte avec limites (answers.json). Slugs et titres SEO inchangés.
- Méthode : huit sous-agents en parallèle, un par lot thématique, avec un cahier des charges commun (scratchpad de la session, non versionné). Chaque référence est passée par un outil interrogeant INSPIRE-HEP, Crossref, arXiv, OpenAlex ou PubMed, ou par la lecture directe d’une page (SEP, Wikisource, NASA, CERN, BIPM) ; le niveau de lecture est indiqué ligne par ligne (bib., résumé, texte et passages lus). Les contenus connus seulement par une référence bibliographique sont « rapportés d’après » une source lue.
- Contrôle par le coordinateur : relecture intégrale des 27 fiches ; script vérifiant structure, correspondance citations/tableau, liens internes, absence de LaTeX, puis revérification de chaque DOI, identifiant arXiv et URL nouveaux (0 erreur réelle ; deux faux positifs sur le titre long de Wigner 1960 et sur S009, identifiant ancien en liste). Calculs originaux refaits à la main ou par script (fiches 04, 05, 08, 11 à 14, 16 à 18, 20 à 22, 24, 27, 28, 31, 40). Doublons entre lots fusionnés sous un identifiant unique (12 références, dont SEP « Fine-Tuning », Tegmark 2008, PhilPapers 2020, Hume) et numérotation rendue continue.
- Réserves connues : aucune relecture humaine ; beaucoup d’articles lus par leur seul résumé ; pourcentages PhilPapers 2020 lus par deux lots sur des copies Internet Archive (le site refuse la lecture automatisée), non lus pour la fiche 14 ; fiche 07, la glose des termes de la décomposition de la masse du proton (Yang et al. 2018) est à faire relire par un physicien ; les états de l’art sont datés et ne valent pas inventaire de fin 2026.
- Site : textes qui supposaient des fiches vides reformulés (accueil, atlas, domaines) ; l’option de filtre « À explorer » n’apparaît que s’il reste une fiche vide ; renvois des fiches 01, 29 et 36 mis à jour ; learning.revised aligné sur la date réelle de chaque fiche (12 dates en retard depuis le bloc 3).
- Performance : avec 42 synthèses et un registre de 660 lignes, data.js serait passé de 165 à 397 Ko. Le registre est sorti dans atlas/dossiers/registre.js (184 Ko, préchargé par la page Sources, chargé à la demande ailleurs) et les doublons learning/answers au niveau racine sont retirés du fichier client : data.js pèse 142 Ko (39 Ko compressé). check:public vérifie l’empreinte et le préchargement du registre.
- Tests : 73 réussis ; attentes mises à jour pour 42 synthèses, cas « fiche vide » conservés avec des données modifiées en mémoire (noindex, libellé À EXPLORER, filtre brouillon).

Validation locale : sync:seo, build, 73 tests, typecheck, build:public (73 routes statiques) et check:public (278 fichiers) réussis. Navigateur sur le build public servi localement : fiche 39 en 375 px (réponse, tableaux, 14 sources, aucun débordement), fiche 27 en vue essentiel, page Sources en accès direct (préchargement) et par navigation interne (chargement à la demande), filtre de l’atlas sans option « À explorer », aucune erreur console.

Validation distante : poussé sur main en 426a6b2 ; GitHub Actions run 43860211234 et Vercel réussis. En production : les 42 pages de dossier portent index,follow, leur canonique, le JSON-LD, la lecture statique complète et préchargent un fichier atlas/dossiers/<id>.js dont l’empreinte est celle du build local ; sitemap de 73 URL ; page Sources préchargeant registre.js (cache immutable) avec la section Bloc 4 dans le HTML ; data.js servi en 39 Ko compressés ; anciennes adresses numériques des nouvelles fiches redirigées en 308 vers leur canonique.

### 2026-10-08 — Claude Code : crédit dans le pied de page

Demande de Teo : mention « Réalisé par Teo Comyn – EXPERAISE » avec liens suivis (sans nofollow) vers https://teocomyn.com/ et https://experaise.com/. Ajoutée dans la barre basse du composant components/ui/footer-section.tsx, donc sur l’accueil, les pages de l’atlas, les dossiers statiques, la note et les laboratoires (74 pages publiques ; les pages de redirection et la 404 n’ont pas de pied de page). Graphie EXPERAISE reprise du site experaise.com. Vérifié en 1280 px et 375 px : pas de débordement.

### 2026-10-08 — Claude Code : bloc 3 (sources primaires), branche claude/bloc-3

Demande de Teo : « continue et push sur le main ». Base c800712, worktree séparé.

- 54 références primaires nouvelles (S351-S404) et 8 réutilisées (S065, S091, S092, S093, S101, S102, S104, S327) dans les synthèses 01, 10, 15, 19, 25, 26, 30 et 35. Métadonnées de chaque référence vérifiées via INSPIRE-HEP, Crossref, PubMed ou arXiv ; le niveau de lecture (bib., résumé, texte) est indiqué ligne par ligne. Seul texte intégral lu : Leibniz 1714, §7-8 (Wikisource). Aucune relecture scientifique indépendante revendiquée.
- Apports principaux : horloges (Hafele-Keating, Chou, Bothwell), fluctuations d’entropie mesurées, violation T de BaBar (10) ; trois familles au LEP, SLAC 1969, masse des hadrons sur réseau, Brout-Englert-Higgs, Super-K et SNO (15) ; Tonomura, C₆₀, molécules de 25 kDa, Born, Zurek, nouvelle section sur Bell et les tests de 2015, Everett, Bohm, GRW (19) ; Hubble, Penzias-Wilson, Fixsen, Planck, nucléosynthèse et problème du lithium, Guth, borne BICEP/Keck r < 0,036 (25) ; théorèmes de singularité et leurs hypothèses, portée exacte de Borde-Guth-Vilenkin, rebond de 2006, Hartle-Hawking, Vilenkin (26) ; supernovæ 1998-1999, lecture exacte de DESI DR2 (w₀ > −1 : pas d’indice de Big Rip), très long terme, métastabilité du vide (30) ; Leibniz, van Inwagen via la SEP, objection au « rien » physique (01) ; ALH84001, phosphine, K2-18 b, Perseverance, bornes SETI (35).
- Registre : section « Bloc 3 » générée à partir des tableaux des fiches (texte identique), ligne S327 complétée (la notice NIST indiquait *Nature* au lieu de *Science*). Titres, descriptions et slugs SEO inchangés : ils restent exacts.

Validation locale : sync:seo, build, 73 tests, typecheck, build:public et check:public (250 fichiers) réussis. Pages 30 et 35 du build public vérifiées en 375 px : sections présentes, aucun débordement horizontal, tableaux défilants. Indices écrits en Unicode (w₀, wₐ, nₛ) ; un « w_a » brut corrigé après contrôle visuel.

Validation distante : poussé sur main en 2b906fc ; GitHub Actions run 37697136382 et Vercel réussis. En production, les huit pages de dossier préchargent un fichier atlas/dossiers/<id>.js dont l’empreinte est identique au build local, servi en HTTP 200 avec cache immutable, et contenant le nouveau texte (sections Bell, stabilité du vide, quatre annonces, Leibniz, etc.). Lecture statique de la page 30 et page /sources/ (section Bloc 3) publiées ; ancienne adresse sans barre finale redirigée en 308 vers la canonique ; CSP présente.


### 2026-10-07 — Claude Code : bloc 2 (performance), branche claude/bloc-2

Demande de Teo : « continuer » après le bloc 1, puis « push sur le main ». Base d1e9740, worktree supprimé après fusion. Poussé en de8f7e1.

- atlas/data.js : 550 → 136 Ko (112 → 33 Ko compressé). Le texte des 15 synthèses est dans atlas/dossiers/<id>.js (9 à 102 Ko), avec contentVersion dans data.js ; chaque page de dossier précharge le sien, la navigation interne charge l’autre à la demande (message « Chargement du dossier… », reprise du rendu si l’utilisateur n’a pas changé de page, message d’erreur sinon). Seul question() dans atlas/app.js lisait ce texte côté navigateur ; fullDocument reste côté construction. Tests : helper tests/atlas-data.cjs (reconstitue les données comme le navigateur) et nouveau test sur le découpage. check:public vérifie l’absence des champs lourds dans data.js, l’empreinte de chaque fichier et le préchargement. CI : git diff vérifie aussi atlas/dossiers.
- Îles React : une passe esbuild avec découpage, morceau commun dans atlas/chunks/ (généré, ignoré par Git, copié par build-public, en-tête immutable dans vercel.json). 694 Ko / 218 Ko compressés → 244 Ko / 78 Ko pour les trois îles ; après l’accueil, les parcours ne téléchargent plus que 4 Ko. check:public vérifie que chaque import relatif d’un module publié existe.
- Navier-Stokes : qualité « Fluide » d’office sur petit écran ou processeur à 4 cœurs ou moins, baisse automatique d’un cran au-delà de 32 ms par image pendant 60 images, note visible ; la reprise des réglages par le guide (événement simulé) n’est pas prise pour un choix manuel. Divergence affichée : P.spectralDivergence (2 à 5·10⁻⁷ au lieu de ≈ 1,5).
- Image de partage : non recompressée (31 Ko : bandes dans le halo ; 247 Ko : couleur du disque altérée). Impact visiteur nul.

Validation locale : sync:seo, build, 73 tests, typecheck, build:public et check:public (251 fichiers) réussis. Navigateur sur le build public servi localement : accueil sans aucun fichier de dossier chargé ; page 41 avec son seul contenu préchargé, onglets essentiel/complet ; navigation vers 23 avec chargement à la demande ; parcours avec 4 Ko de plus seulement ; trou noir avec ses modules en 200 (un premier chargement a subi des coupures du serveur Python local, rechargement sans erreur) ; Navier en mobile 375 px sans débordement. Limites : panneau masqué, donc animations non rejouées ; ajustement automatique de la qualité non déclenché en conditions réelles de lenteur.

Validation distante : GitHub Actions run 37692672549 et Vercel réussis. En production : data.js 137 Ko servi en cache immutable ; la page 41 précharge seulement /atlas/dossiers/41.js (immutable) ; l’accueil n’en précharge aucun ; hero-scene.js importe deux morceaux de atlas/chunks/ servis en immutable (noms différents du build local, l’empreinte esbuild dépend de l’environnement) ; trou-noir/scene.js 8 Ko et gateway-flow.js 4 Ko ; navigation 41 → 23 avec chargement à la demande ; page trou noir : modules en 200, canvas présent, aucune erreur console ; libellé de divergence et note de qualité publiés ; CSP et X-Frame-Options présents ; sitemap de 46 URL.


### 2026-10-07 — Claude Code : bloc 1 (corrections), branche claude/bloc-1

Demande de Teo : « lance le bloc 1 », puis « pousse sur main ». Base dedcbea, worktree séparé supprimé après fusion. Poussé sur main en 9f01f51.

- Navier-Stokes : la scène Obstacle divergeait (énergie × 193 en t = 30) à cause d’une force uniforme sur le tore et d’un masque appliqué après la projection. Remplacé par une zone éponge (rappel vers u = 1,1) et une pénalisation suivie d’une projection. Énergie bornée entre 24 et 34 jusqu’à t = 100, divergence spectrale ~5·10⁻⁷, vitesse résiduelle dans le disque 0,06. Paramètres des six scènes centralisés dans P.SCENES / P.loadScene. Ajouts : spongeRelax, spectralDivergence, fadeDyeBand. Trois tests ajoutés (énergie bornée des six scènes, obstacle, divergence spectrale) ; l’ancien réglage fait échouer le premier (énergie × 38 en 600 pas).
- Cache : build-public versionne par empreinte les scripts, feuilles de style et images référencés par le HTML publié (28 sur l’accueil, consent.js exclu) ; vercel.json ajoute Cache-Control « public, max-age=31536000, immutable » pour les requêtes portant ?v= de 12 caractères hexadécimaux. check:public vérifie chaque empreinte et refuse tout script ou feuille de style local non versionné.
- Note Navier-Stokes publiée en HTML sous /notes/navier-stokes-2026/ (registre SEO, JSON-LD, canonique, fil d’Ariane, sitemap). L’ancienne adresse .md est redirigée par un alias du registre (sync-seo gère désormais `aliases`). Équations LaTeX, jamais rendues sur le site, remplacées par des écritures Unicode. Liens du laboratoire mis à jour ; resolveLink renvoie les liens Markdown vers les notes sur leur page HTML.
- Paquet publié : 5,9 → 4,5 Mo (maître du logo, favicon 512 et sources SVG non publiés).
- Photon, temps, relativité : « réduire les animations » respecté (ajout d’un lot sans défilement, saut direct à l’état final).
- Corrections : Tao 2016 est S072 et non S064 dans la note et la fiche 23 ; réponse courte de la fiche 41 reformulée (« l’une des rares questions »).
- Tests SEO : 274 redirections et 74 pages (au lieu de 271 et 73), alias et règle de cache vérifiés.

Validation locale : sync:seo, build, 72 tests, typecheck, build:public (46 routes) et check:public (234 fichiers, 4 669 liens et ressources) réussis ; atlas/data.js régénéré et commité. Navigateur sur le build public servi localement : page de note (titre, H1 unique, canonique, consentement, aucune ressource en erreur), scène Obstacle (énergie 31 à t = 24, sillage propre), aucune erreur console. Limite : le panneau de navigation était masqué, requestAnimationFrame ne s’y déclenche pas ; le chemin animé normal de photon et relativité (non modifié) n’a donc pas été rejoué, et la branche « réduire les animations » des trois laboratoires n’a pas été exercée avec le réglage système activé. Validation distante : GitHub Actions « Vérifier le site » (run 37684654549) et Vercel réussis. En production : /notes/navier-stokes-2026/ en HTTP 200 (titre du registre, canonique, index,follow, un H1, deux blocs d’équations, aucun LaTeX) ; l’ancienne adresse .md, la variante sans barre finale et /index.html répondent en 308 direct vers la page ; atlas/data.js?v=… est servi avec « public, max-age=31536000, immutable » tandis que le HTML et consent.js restent en « max-age=0, must-revalidate » ; 28 ressources versionnées sur l’accueil ; CSP, nosniff et X-Frame-Options présents ; sitemap de 46 URL avec la note ; logo-42.png et favicon-42-512.png en 404, brand-share.png conservé en 200 ; fiches 41 et 23 corrigées en ligne. Navigateur en production : scène Obstacle à t = 30, énergie 31,3 et vitesse maximale 1,98. Captures non versionnées dans le dossier temporaire de la session.

### 2026-10-05 — Claude Code : en-têtes de sécurité (commité dedcbea, en production)

`vercel.json` ajoute une `Content-Security-Policy` stricte (scripts limités à `'self'` et `*.googletagmanager.com`, aucun inline, `frame-ancestors 'self'`), ainsi que `Permissions-Policy` et `Cross-Origin-Opener-Policy`. Vérifié : `build:public` puis `check:public` OK, 69 tests OK. 11 pages, dont les 7 laboratoires, servies avec les en-têtes sans aucune violation CSP ; chargement GA autorisé. Le fichier `_headers` généré par `build-public.mjs` (portabilité hors Vercel) n'a pas été modifié. Poussé ensuite dans dedcbea ; en-têtes constatés en production le 2026-10-07.

### 2026-09-11 — Codex : laboratoire neutrino

Structure initiale de recherche conservée. À la demande de Teo, création d’un laboratoire interactif en français sur le neutrino dans neutrino/ : page autonome HTML/CSS/JS, portrait Canvas animé, oscillations à trois saveurs, réglages d’énergie et distance, quatre sources sélectionnables, explications et références CERN/Fermilab.

Calcul PMNS dans le vide : angles arrondis 33,4°, 8,6°, 49° ; écarts de masses au carré 7,5e-5 et 2,5e-3 eV² ; ordre normal et phase CP nulle. Les hypothèses sont visibles dans l’interface. L’animation principale est artistique. Les sources naturelles ne changent pas les réglages du laboratoire, qui n’est pas une simulation solaire.

README, contexte, registre des sources et lien pédagogique dans questions/15.md mis à jour.

### 2026-09-12 — Codex : laboratoire antimatière (section reconstruite)

Cette section a été reconstruite par Claude Code à partir de antimatiere/README.md, antimatiere/NOTES_SCIENTIFIQUES.md et sources/README.md, parce que les deux outils ont écrit dans AI_HANDOFF.md à quelques minutes d’intervalle (00:03 et 00:09) et que la version rédigée par Codex a pu être écrasée. Codex doit la relire et la corriger.

Deuxième exploration interactive dans antimatiere/ : comparateur particule/antiparticule, animation d’annihilation e⁻e⁺ → 2γ avec énergie cinétique réglable (0–2 MeV par particule, constantes CODATA 2022), et comptage de 24 paires avec excès signé. Notes scientifiques listant les corrections apportées à la transcription fournie par Teo (bilan énergétique, CP 1964 vs LHCb 2025, ALPHA 2023, Majorana, CMB). Sources S009 à S016 dans le registre. Liens ajoutés dans questions/15.md, 25.md et 31.md. README mis à jour.

### 2026-09-12 — Claude Code : première synthèse, question 41

À la demande de Teo (« la question à laquelle tu peux réussir à répondre », puis « va le plus deep possible avec les sources primaires »), la question 41 (limites fondamentales de la connaissance) a été choisie comme première fiche complète, parce qu’elle est la seule dont la réponse repose sur des théorèmes. L’ordre initial (commencer par 01) est donc modifié.

- questions/41.md réécrite : réponse courte, définitions, six familles de limites (auto-référence, algorithmique, indécidabilité en physique, bornes physiques, prédictibilité et horizons, intériorité) plus limites quantiques, six positions comparées, huit questions ouvertes, position de travail avec contributions propres signalées (hiérarchie à trois degrés, « théorème des conséquences », corollaires Chaitin × Lloyd et Bekenstein pour un cerveau, conjecture de conservation de l’ignorance, comparaison des sept énigmes de 1872 avec les 42 questions), liens vers 14 autres fiches, tableau de 57 sources.
- QUESTIONS.md : statut de 41 passé à « Synthèse provisoire ».
- sources/README.md : section « Question 41 » ajoutée (S017 à S073 ; renumérotée après constat que Codex avait attribué S009 à S016 à l’antimatière au même moment).
- AI_CONTEXT.md et README.md : jalon et déroulement mis à jour.

### 2026-09-12 — Claude Code : deuxième synthèse, question 23

Sur demande de Teo (« go sur la fiche 23 »). questions/23.md réécrite : réponse en quatre sens (unification / déduction des constantes / dérivation de tout / finalité) avec un verdict par sens ; sections sur ce que nous avons, où cela casse, les candidats (cordes/M, boucles, sécurité asymptotique, CDT, ensembles causaux) et leur statut empirique, les limites de principe, la méthode ; sept positions comparées ; huit questions ouvertes ; contributions propres signalées (quadripartition, argument « la finalité n’est pas une propriété empirique », carte quantitative de l’ignorance, test des cordes par interdiction via DESI, leçon du sixième problème de Hilbert résolu en 2025, conjecture d’indépendance des quatre sens) ; 66 sources (S074-S139). QUESTIONS.md et sources/README.md mis à jour ; questions/41.md corrigée pour créditer Barrow 2006 d’une formulation antérieure du « théorème des conséquences ».

### 2026-09-12 — Claude Code : note Navier-Stokes et annonce d’OpenAI

Sur demande de Teo (« l’équation dite de Navier-Stokes avec la résolution d’OpenAI »). Création de notes/navier-stokes-2026.md : l’équation (formes vectorielle et Fefferman, sens des termes, Navier 1822 cité), l’énoncé officiel du prix Clay avec les quatre alternatives (A)-(D) tirées du PDF de Fefferman, l’état de l’art avant 2026, le Théorème 1.1 du PDF d’OpenAI cité mot pour mot avec le mécanisme physique, le dépôt Lean, ce que cela règle (alternative (C) avec force lisse) et ne règle pas (cas sans force, prix, validation humaine), la chronologie de la controverse Buckmaster-Alpöge, les liens avec les fiches 23 et 41. 26 références (S140-S165). README, sources/README.md et questions/23.md mis à jour. L’événement date du 8 septembre 2026, postérieur à la date de connaissance de l’assistant : tout repose sur des sources consultées le 12 septembre.

### 2026-09-12 — Claude Code : laboratoire Navier-Stokes

Sur demande de Teo (« peux-tu me coder ça »), interprétée comme un laboratoire dans le format des précédents. Dossier navier-stokes/ : index.html, style.css, app.js, physics.js, icon.svg, README.md, NOTES_SCIENTIFIQUES.md ; test tests/navier-stokes.test.cjs (9 tests). Contenu : l’équation terme par terme ; un solveur 2D incompressible sur le tore (advection semi-lagrangienne RK2 + diffusion et projection exactes par FFT maison, grilles 64/128/256, viscosité 10⁻⁴ à 0,3, force au pointeur, vues vorticité/vitesse/colorant, états initiaux Taylor-Green et jets opposés, mesures en direct dont l’énergie théorique de Taylor-Green) ; un schéma de l’explosion (famille auto-similaire avec les échelles de longueur du Théorème 1.1 d’OpenAI, exposant de vitesse choisi pour une énergie constante, clairement signalé comme modèle jouet) ; les quatre énoncés (A)-(D) de Fefferman avec statut daté ; références. Navigation atlas-bridge comme les autres laboratoires. **Non relié à content/atlas.json** (fichier de Codex) : entrée suggérée ci-dessous.

Entrée proposée pour content/atlas.json (à adapter au schéma exact) : id « navier-stokes », title « Navier-Stokes », url « navier-stokes/index.html », description « L’équation des fluides, un tore 2D à manipuler et le schéma de l’explosion revendiquée en 2026 », questions liées 23 et 41, parcours « connaissance ».

## Coordination entre outils (Claude Code, 2026-09-12, 00:55)

Constat : Codex a initialisé le dépôt Git (commits 53642f3 et 671f910), construit l’atlas V1 et continué à écrire (questions/10.md, 15.md, content/*-essentiel.md, photon/, temps/) pendant que Claude Code rédigeait les fiches 41 et 23 et la note Navier-Stokes. Les deux jeux de modifications sont mêlés dans l’arbre de travail, non commités. Claude Code n’a rien commité (aucune demande de Teo) et n’a touché à aucun fichier de l’atlas, des laboratoires ou de content/. Le script de construction lit le statut des fiches dans questions/*.md ; la fiche 23 apparaîtra comme « Synthèse provisoire » à la prochaine construction. npm test relancé par Claude Code après ses écritures : voir « Validation croisée ». Recommandation : que Teo ou Codex commite l’état courant en deux commits (contenu de recherche Claude / atlas et laboratoires Codex), puis un seul outil à la fois sur l’arbre, ou des branches.

## Validation

Neutrino (Codex, 2026-09-11) et antimatière (Codex, 2026-09-12 ; tests relancés par Claude Code, voir ci-dessous) :
- node --test tests/physics.test.cjs : 5 tests réussis.
- node --check neutrino/app.js : réussi.
- node --test tests/antimatter.test.cjs et node --check antimatiere/app.js : voir le résultat consigné dans la section « Validation croisée » ci-dessous.
- Navigateur Chromium via agent-browser : réglages, saveurs, réinitialisation, sources, accordéons, pause/reprise, ancres ; aucune erreur JavaScript. Largeurs 320 à 1440 px sans débordement. Reduced-motion respecté.

Fiches 41, 23 et note Navier-Stokes (Claude Code, 2026-09-12) :
- Sources : 57 références. Texte intégral consulté pour Laplace, Du Bois-Reymond (OCR), Turing 1936, Breuer 1995, Lloyd 2000, Hawking 2002 et cinq entrées de la Stanford Encyclopedia ; résumés consultés pour 30 articles (arXiv, mathnet, Tellus, IOP) ; données bibliographiques seules, vérifiées via INSPIRE, Wikipedia ou moteur de recherche, pour le reste (marqué « Bib. » dans le tableau). Accès refusés : Springer, APS, ACM, Wiley, ScienceDirect, Nature, Scholarpedia, Semantic Scholar (page), PhilPapers.
- Calculs des corollaires (Bekenstein pour R = 0,1 m et m = 1,4 kg ; Margolus-Levitin ; Landauer à 310 K) refaits en Python avec les constantes CODATA ; chiffres reportés dans la fiche avec leurs hypothèses.
- Vérification structurelle : liens internes de la fiche vers des fiches existantes ; sommaire et fiche mis à jour ensemble.
- Fiche 23 : 23 références vérifiées via l’API INSPIRE (DOI → titre, auteurs, revue, volume, page) ; texte intégral pour Laughlin-Pines 2000 et la SEP ; résumés arXiv/ADS pour 45 articles ; le reste en bibliographie seule. L’API arXiv n’a pas répondu pour GWTC-3 ; l’article de Nature 2025 (Aziz et al.) n’est connu que par Phys.org.
- Laboratoire Navier-Stokes : node --test tests/navier-stokes.test.cjs → 9/9 (FFT aller-retour < 10⁻¹², projection exacte, taux de diffusion e^{−2νΔt} à 10⁻⁶, Taylor-Green suivi à −12 % en 64² et −6 % en 128² sur t = 1, monotonie de l’énergie, absence de NaN, famille auto-similaire, entrées invalides) ; npm test complet → 35/35 ; node --check app.js ; page ouverte dans le navigateur intégré : rendu, animation (5,5 ms par pas en 128²), écart Taylor-Green −0,6 % à t = 0,14, schéma d’explosion, aucune erreur console.
- Note Navier-Stokes : PDF d’OpenAI et PDF de Fefferman extraits par pdftotext et lus (résumé, théorème, sections 1-2 pour OpenAI ; énoncé complet pour Fefferman) ; preuve de 166 pages non examinée ; dépôts Lean non compilés ; billet d’OpenAI lu via miroir (accès direct refusé) ; Nature et Axios inaccessibles.
- Aucune évaluation par un tiers ; les contributions propres sont marquées comme synthèse, dérivation ou conjecture.

## Validation croisée (Claude Code, 2026-09-12)

Relancés depuis la racine le 2026-09-12 après la réconciliation des fichiers : node --test tests/antimatter.test.cjs → 6 tests, 6 réussis, 0 échec ; node --check antimatiere/app.js → réussi. Les tests neutrino de Codex n’ont pas été relancés. Aucun fichier des laboratoires n’a été modifié par Claude Code.

## Lancement des laboratoires

Depuis la racine : python3 -m http.server 4242 --bind 127.0.0.1
Adresses : http://127.0.0.1:4242/neutrino/ et http://127.0.0.1:4242/antimatiere/
Une session de serveur HTTP a pu rester active après le travail de Codex ; vérifier lors d’une reprise. Les pages fonctionnent aussi par ouverture directe de neutrino/index.html et antimatiere/index.html.

## Travail local

État historique avant la V1 : tous les fichiers étaient locaux et sans commit. Le dépôt Git et l’atlas ont ensuite été créés ; voir le jalon V1 ci-dessous. Aucun déploiement, aucune publication, aucune écriture externe. Fichiers temporaires de recherche (textes extraits des PDF Turing, Breuer, Lloyd, OCR Du Bois-Reymond) dans le scratchpad de session, hors du dossier.

## Limites

Antimatière : acceptation visuelle par Teo non recueillie ; section de reprise reconstruite, à confirmer par Codex.

Neutrino : modèle pédagogique, pas de données de détecteur ; pas d’effets de matière, de CP non nul ni de distributions d’énergie ; acceptation visuelle par Teo non recueillie.

Laboratoire Navier-Stokes : simulation 2D (aucune singularité possible, dit explicitement) ; le schéma d’explosion n’utilise que les deux échelles de longueur citées du texte d’OpenAI ; dissipation numérique de l’advection documentée.

Note Navier-Stokes : événement en cours, à réviser à chaque nouvelle source ; ne pas citer comme « résolu » sans les réserves de la section 4.

Fiche 23 : Hawking 1980, Weinberg 1992, Dawid 2013 non lus ; décompte des paramètres du Modèle standard non tiré d’une source primaire ; DESI et le témoin d’intrication sont des sujets actifs à re-vérifier avant toute citation ultérieure.

Fiche 41 : Chaitin 1974 et Popper 1950 non lus (accès fermé) ; deux prépublications citées (S042, S045) ; le débat Lucas-Penrose n’est pas traité ; l’ordre de grandeur du contenu informationnel d’un cerveau n’est pas sourcé ; les « nouvelles réponses » sont des synthèses et une conjecture, pas des résultats démontrés.

## Prochaine action historique (avant l’atlas V1)

Éviter désormais les écritures concurrentes dans le même dossier (un outil à la fois, ou branches/worktrees dès qu’un dépôt Git existe). Recueillir la lecture de Teo sur questions/41.md, questions/23.md et le laboratoire antimatière. Puis, au choix : (a) fiche 10 (flèche du temps) ou 19 (décohérence et mesure), identifiées comme partiellement answerable ; (b) comparaison des 42 questions d’Allen et Lidström 2017 (S139) avec les nôtres ; (c) lectures directes manquantes (Chaitin 1974, Popper 1950, Hawking 1980) ; (d) retour à l’ordre du sommaire (fiche 01).


## 2026-09-12 — Codex : atlas V1

À la suite de l’autorisation « GO DÉVELOPPE ÇA PLEASE », construction du socle proposé : accueil, atlas des 42 questions, lecteur appliqué à la question 41 et intégration des deux laboratoires. Trois parcours guidés et carnet local ajoutés pour relier les contenus.

### Architecture et périmètre

- Racine `index.html`, `atlas/style.css`, `atlas/app.js`, `atlas/core.js` ; navigation par fragments pour fonctionner sur un serveur statique ou directement depuis le fichier.
- Les 42 Markdown et le dossier original 41 restent inchangés. `content/atlas.json` contient les domaines, liens et parcours ; `content/41-essentiel.md` apporte une courte lecture éditoriale avec réserves de portée.
- `npm run build` produit `atlas/data.js` via Marked 18.0.12 (dépendance de construction seulement). Le navigateur n’utilise aucune ressource distante. `npm run dev` reconstruit les sources modifiées et sert en local ; rafraîchir la page après édition.
- Atlas : recherche par mots, filtres domaine/statut, état vide et liens individuels. Lecteur : essentiel / dossier complet / 57 références, sommaire, précédent/suivant, notes.
- Carnet dans `localStorage` sous `the42laws:v1` : favoris, lectures manuelles, notes, dernière question, laboratoires ouverts. Export JSON ; pas d’import ni de synchronisation. Statut scientifique et lecture personnelle distincts. Une erreur de stockage est affichée et la note courante reste exportable.
- Navigation de retour à l’atlas ajoutée aux deux laboratoires, sans changement de leurs moteurs physiques.
- Premier instantané Git de l’existant : 53642f3. Aucun déploiement ni écriture externe.

### Validation V1

- `npm run build` : 42 questions, une synthèse provisoire, deux laboratoires.
- `npm test` : 17 tests réussis (11 physiques existants, 6 atlas/rendu/états/liens).
- Chromium : les 42 lecteurs, les trois modes de la question 41, les 57 lignes de sources, recherche sans accents, combinaison de filtres, état vide, réinitialisation, trois parcours, méthode, registre, carnet et route inconnue vérifiés. Aucune erreur JavaScript remontée.
- Note et favori conservés après rechargement. Note avec balisage traitée comme texte. Export JSON téléchargé par interaction et contenu relu avec assertions. Refus de stockage simulé : message visible, application utilisable.
- Dix vues contrôlées à 320, 390, 768 et 1440 px : aucun débordement horizontal de page. Tableaux scientifiques défilables dans leur conteneur. Menu mobile : clavier, boucle de focus, Échap, navigation masquée rendue inerte.
- Liens de retour des deux laboratoires, calcul du neutrino à l’ouverture et absence de débordement à 320 px vérifiés. Ouverture directe de l’atlas en `file://` vérifiée.
- Serveur de développement essayé sur le port 4243 : accueil et données HTTP 200, `.git` et `node_modules` refusés (403). Le serveur initial sur 4242 reste l’adresse de prévisualisation.
- Captures locales non versionnées : `artifacts/atlas-home.png`, `artifacts/atlas-mobile.png`, `artifacts/atlas-reader.png`. Scripts de contrôle navigateur et export de test dans `artifacts/` (ignoré par Git).

### Réserves et suite

La fiche 41 demeure provisoire. Sa lecture courte précise les hypothèses des limites démontrées et ne reprend pas les extrapolations comme des théorèmes universels. Vérification ciblée de portée avec Stanford Encyclopedia of Philosophy, « Gödel’s Incompleteness Theorems » ; aucun réexamen exhaustif des 57 sources. Le tri historique « seule question answerable » ne constitue pas une conclusion scientifique. Les propositions propres du dossier original sont conservées pour discussion.

Les 41 autres dossiers sont explicitement à explorer ; aucun nouveau contenu de réponse n’a été fabriqué. Les parcours temps et connaissance incluent donc des étapes sans synthèse. L’export constitue une copie du carnet, pas un système de restauration intégré.

Prochaine étape suggérée après retour de Teo : rédiger un nouveau dossier sourcé ou développer le prochain laboratoire (photon / double fente), en utilisant l’architecture commune. Les pistes antérieures ne sont pas des autorisations de travail supplémentaires.


## 2026-09-12 — Codex : atlas V2, livraison des six volets

Autorisation : Teo a demandé de mettre en place toute la feuille de route, puis a précisé « Pas encore : préparer la version publiable » pour l’hébergement. Aucun déploiement ni domaine créé.

### Livré

- Fiche 23 intégrée avec résumé de portée prudent. Dossier original et ses 66 références conservés, sans revue exhaustive ni validation nouvelle de toutes ses affirmations.
- Fiches 15 et 10 rédigées comme premières synthèses pédagogiques (4 sources chacune) ; résumés courts et statuts synchronisés. Fiche 41 originale préservée. Quatre synthèses dans l’atlas, 38 questions à explorer.
- Tableau interactif de 17 entrées de particules : filtres, sélection, propriétés, sources et liens. Détails accessibles dans une fenêtre sur mobile.
- Photon : diffraction d’une ou deux fentes, information de chemin, longueur d’onde, séparation, impacts unitaires/par lots/animés, histogramme et modèle théorique. Probabilités conditionnées à un écran fini ; pas de trajectoires assignées. 10 000 impacts maximum.
- Temps : modèle d’urnes avec transition paresseuse, comptage binomial, entropie du macroétat, fluctuations, distribution d’équilibre et historique rejouable. Pas de prétention à simuler l’Univers ou inverser son temps. 1 000 transitions maximum.
- Trois parcours enrichis, 15 définitions dans le glossaire et au clic dans les dossiers, 37 liens éditoriaux sur une carte navigable au clavier ou par sélection.
- Carnet : import JSON validé, aperçu, conflits explicités, conservation des notes existantes par défaut ou remplacement choisi. Fusion des favoris/lectures. Échec de stockage : carnet courant préservé. Export maintenu.
- Présentation du projet et copie des liens de dossiers sans notes personnelles. Mention explicite quand l’adresse est locale.
- Construction publique par liste de fichiers autorisés, 42 pages statiques de questions sans JavaScript, image de partage originale, sitemap/URL canoniques configurables via SITE_URL, archive ZIP et PUBLICATION.md. Aucun fichier de travail IA, secret ou carnet dans le paquet.

### Préservation des travaux parallèles

Un travail distinct sur Navier-Stokes a continué dans le dossier principal. La finalisation a été déplacée dans `/Users/teocomyn/.codex/worktrees/the42laws-atlas-v2` (branche codex/atlas-v2) ; les fichiers du dossier principal ont été comparés avant réintégration. Les textes et le laboratoire Navier-Stokes n’ont pas été modifiés par cette V2. Le laboratoire autonome est conservé dans le paquet, sans ajout aux quatre cartes de l’atlas.

Les références propres à la V2 ont été déplacées de S140-S151 à **S200-S211**, pour préserver S140-S165 attribués par l’autre travail. Les Markdown des fiches 10/15 et le registre ont été synchronisés. Sauvegardes des modifications initiales et des fichiers avant intégration dans `artifacts/` (ignoré par Git).

### Validation

- 35 tests réussis : 26 pour l’atlas, l’import, les laboratoires neutrino/antimatière/photon/temps ; 9 tests du module Navier-Stokes existant relancés sans modification.
- Tests indépendants : zéros et symétrie de diffraction, normalisation, disparition du terme d’interférence, énergie du photon ; comptage des urnes par énumération et équilibre détaillé ; entrées invalides et fusion des notes.
- Navigateur : 17 particules, filtres, détails, 66 sources de la fiche 23, glossaire au clic, recherche, 42 nœuds de la carte, liens éditoriaux, partage, import invalide puis valide, conservation/remplacement des conflits, export réellement téléchargé et relu.
- Laboratoires : incréments, réglages, remise à zéro, play/pause, historique, relecture exacte et conditions initiales contrôlés.
- Onze vues de l’atlas à 320/390/768/1440 px sans débordement. Les deux nouveaux laboratoires contrôlés aux quatre largeurs. Menu et fenêtres : clavier/Échap. Aucun démarrage automatique ; contrôle reduced-motion et page statique avec JavaScript désactivé.
- agent-browser utilisé ; deux sessions se sont bloquées lors du test du sélecteur de fichiers. Les essais finaux ont été réalisés avec Playwright fourni par le runtime, notamment un vrai setInputFiles, sans changer le produit pour contourner un défaut.
- Paquet public : **132 fichiers, 596 liens/ressources locaux vérifiés**, 42 pages de dossiers statiques. Test des chemins canoniques, du sitemap et de l’image avec une adresse de test réservée, puis reconstruction sans domaine. Vérification sans fichiers de travail.
- Captures et scripts de QA dans artifacts/. Archive livrable : artifacts/the42laws-v2-public.zip.

### Limites et reprise

Le carnet n’est pas synchronisé ; l’import/export permet son transfert d’une origine à une autre. Les liens de partage locaux ne sont pas des liens publics. La publication est préparée mais volontairement non effectuée, conformément au choix de Teo.

Les dossiers demeurent provisoires. Les liens entre questions sont éditoriaux, pas des implications démontrées. La relecture scientifique de 23 est ciblée sur la portée, pas une revue des 66 références. Les assertions de la note Navier-Stokes appartiennent au travail distinct et n’ont pas été réévaluées dans ce lot.

Prochaine action : recueillir le retour de Teo sur la V2 ; lorsqu’un hébergement sera choisi, configurer SITE_URL, reconstruire et vérifier les véritables URL publiques. Préférer un worktree par outil lors de recherches parallèles.


## 2026-09-12 — Codex : préparation de l’envoi GitHub

Teo a explicitement demandé de pousser le projet sur https://github.com/teocomyn/the42laws. Dépôt public existant, sans référence distante au contrôle initial. La branche main regroupe la V2 et les recherches/laboratoires déjà présents, dont Navier-Stokes. Les fichiers de construction, artefacts locaux, dépendances et fichiers .env restent ignorés.

Avant envoi : construction réussie (42 questions, 4 dossiers, 4 laboratoires intégrés), 35 tests réussis, git diff --check sans erreur. Aucun motif de clé privée ou jeton courant détecté dans les fichiers à versionner ni l’historique. Ce jalon concerne le code source ; aucun déploiement du site ni domaine configuré. Vérifier la concordance entre HEAD local et origin/main après le push.


## 2026-09-12 — Codex : correction du build Vercel

Autorisation : Teo demande de faire fonctionner son déploiement Vercel après STATIC_BUILD_NO_OUT_DIR sur 8e76010. Projet existant the42laws, équipe t4c2s-projects. vercel.json impose Other, npm ci, build:public puis check:public, sortie build/public et barre finale des URL de répertoires. Node fixé à 22.x dans package.json et lockfile.

Validation avant push : installation propre, construction publique et contrôle des 132 fichiers/596 liens/42 pages réussis ; 35 tests réussis. Configuration documentée dans PUBLICATION.md. Correctif préparé dans le worktree codex/vercel-build-fix pour préserver la modification locale préexistante de navier-stokes/physics.js, exclue de ce lot. Le statut distant et les URL doivent être vérifiés après le push.


## 2026-09-12 — Codex : domaine the42laws.fr

Teo a acheté the42laws.fr chez Hostinger et a demandé sa connexion. Domaine principal associé à la production Vercel ; www.the42laws.fr ajouté avec redirection permanente 308 vers the42laws.fr. Valeurs DNS fournies par le tableau de bord du projet : A @ 216.198.79.1 et CNAME www 302a4e082b86e61f.vercel-dns-017.com. Zone initiale : A @ 2.57.91.91 (TTL 50), CNAME www the42laws.fr. (TTL 300), aucun autre enregistrement. Sauvegarde locale ignorée par Git dans artifacts/dns-the42laws-before.json. Validation et mise à jour Hostinger acceptées par API, TTL 300 pour les deux enregistrements. Aucune modification de serveurs de noms.

La construction Vercel fournit SITE_URL=https://the42laws.fr. Construction locale avec le domaine validée : 133 fichiers, 595 liens locaux, 42 pages statiques et sitemap. Worktree codex/domain-fr ; modification Navier-Stokes du dossier principal préservée et exclue. Vérifier les DNS publics, HTTPS, redirection www et les métadonnées après propagation et nouveau déploiement.


## 2026-09-12 — Lots 1 et 2 : consolidation et approfondissement

Demande explicite de Teo sur les lots 1 et 2 de la feuille de route jointe. Branche codex/lots-1-2 dans /Users/teocomyn/.codex/worktrees/the42laws-lots-1-2. Base 66f8781. Instantané des quatre modifications Navier préexistantes repris intégralement, comparé au dossier principal et sauvegardé dans artifacts/lots-1-2-navier-original. Correctifs ciblés : démarrage du fluide en pause, référence Taylor-Green désactivée après modification de viscosité, colorant fini pour dipôle d’amplitude nulle. Le reste des nouveautés Navier provient du travail préexistant.

Livraison : quatre nouvelles synthèses sourcées 19/25/26/30 avec niveaux de preuve et de consultation ; repères communs sur les huit dossiers ; pages /dossiers/{id}/ statiques et interactives unifiées, reprise des anciens fragments ; parcours sans fiche vide obligatoire ; cinq expériences guidées et export des observations ; textes de publication actualisés ; CI GitHub. Sources S300-S308 ajoutées. Relecture scientifique indépendante de 23/41 non effectuée ; les réserves restent visibles.

Validation locale : 40 tests réussis, 136 fichiers et 1101 liens/ressources locaux contrôlés, unicité des titres et identifiants sur les 42 pages. Tests navigateur des cinq guides : Photon 500 impacts par configuration, Neutrino même L/E mêmes probabilités, antimatière 1,022 → 2,022 MeV, urnes 50 transitions dans chaque préparation, Navier t=1 avec énergie 8,749 et référence 9,111 (écart numérique −4 % affiché). Vrai export JSON téléchargé et relu avec deux relevés et la prédiction. Note locale de test conservée après rechargement et migration d’un ancien lien ; partage canonique sans note ; navigation aller/retour de parcours. Les quatre nouveaux dossiers et les cinq laboratoires testés à 320 px sans débordement ni erreur console ; captures supplémentaires à 390 px.

La prévisualisation du travail était sur 4246 (source) et 4247 (paquet public). Ne pas confondre build local, push GitHub et déploiement Vercel : contrôler ces deux derniers jalons après envoi. Le chantier Axeptio demeure séparé, non intégré à ce lot.

Validation distante : 3056d00 poussé sur origin/main, workflow GitHub Actions 34687984862 réussi, déploiement Vercel dpl_BFnnpZ5T5NHzvXNZWhabV8gUZHye READY en production. Les quatre nouvelles pages et les assets du guide répondent 200 sur the42laws.fr ; canoniques vérifiées, texte complet dans les réponses HTML, fiche 1 noindex. Lecteur réel du dossier 19 et onglet complet testés sans erreur console. Le serveur Python 4242 a été remplacé par npm run dev dans le dossier principal pour servir les nouvelles routes. Le stash « Preserved pre-lots Navier work, integrated in 3056d00 » conserve l’instantané original : ne pas le réappliquer automatiquement, son contenu est déjà intégré. La branche consentement n’a pas été fusionnée.

## 2026-09-12 — Lot 3 : relativité et nouvelles portes d’entrée

Teo demande de continuer et de mettre Axeptio de côté. Périmètre retenu : lot 3 de la feuille de route (relativité, existence, vie, conscience). Travail dans codex/lot-3, worktree /Users/teocomyn/.codex/worktrees/the42laws-lot-3, base dac6410. La branche de consentement n’est pas fusionnée et ne doit pas être reprise sans nouvelle demande.

Livraison : synthèses provisoires 1/32/36, résumés, repères, exercices, sources S320–S325 avec niveau de lecture indiqué. Relativité : deux trajectoires entre départ et retrouvailles, temps propres, vitesse 0–0,99 c, durée terrestre 1–40 ans, diagramme, pause/pas/curseur, guide A/B, export et lien de réglages. Modèle de relativité restreinte à deux segments constants, demi-tour instantané idéal ; aucune gravitation ni calcul de signaux reçus. Sources S326–S327. Nouveau parcours « Exister, vivre, ressentir », relativité ajoutée au parcours temps, six laboratoires reconnus par le carnet sans changer sa version. Onze synthèses et 31 fiches à explorer.

Validation locale : 44 tests réussis, dont exemples 3-4-5, invariance des intervalles sur les deux segments, continuité du temps propre, limites des entrées et import du nouveau laboratoire. Paquet public : 140 fichiers, 1130 liens/ressources et 42 pages de dossiers contrôlés. Navigateur : relevés 8 ans à 0,60 c et 6 ans à 0,80 c pour 10 ans terrestres ; repos et extrêmes, demi-tour, pas, pause, partage réellement copié et restauré. Export JSON réellement téléchargé et relu. Trois nouveaux lecteurs à 320 px, sources et navigation aller/retour des parcours validés. Laboratoire à 320/390/768/1440 px sans débordement ni erreur console. Pas de relecture scientifique humaine indépendante.

Prévisualisation temporaire : PORT=4248 npm run dev. Publication distante et actualisation du serveur principal 4242 à contrôler après intégration. Aucun changement DNS, Analytics ou Axeptio dans ce lot.

Validation distante du lot 3 : commit 6a87e7c poussé sur origin/main, GitHub Actions 34690927248 réussi, déploiement Vercel dpl_63HKJR4xgBXnLtrToacCHF97VUqE READY en production. Les trois nouvelles pages et /relativite/ sont accessibles en HTTPS, indexables, avec canoniques correctes et présents au sitemap. Le HTML contient les textes et sources des dossiers. publication.json confirme 11 synthèses et 6 laboratoires. Test navigateur en production : 10 ans terrestres / 6 ans voyageur à 0,80 c, aucune erreur console. Serveur local principal redémarré sur 4242 avec cette version. Le lot 3 est livré ; prochains chantiers possibles : lot 4, carnet enrichi et quiz pédagogiques, seulement à la prochaine demande.

## 2026-09-12 — Favicon 42 irisé

Demande : créer un logo 42 pour le favicon, inspiré de la référence de verre dépoli fournie par Teo. Direction retenue : chiffres blancs épais, verre bleu/menthe/lilas, fond charbon assorti au site. Visuel original créé avec l’outil intégré image_gen ; seconde passe pour remplacer le damier généré par un fond uni (aucune transparence revendiquée). Source de référence personnelle non copiée dans le dépôt. Master public atlas/logo-42.png, déclinaisons PNG 16/32/48/180/512 px et favicon.ico contenant 16/32/48. Six études SVG de structure et leur comparaison sont conservées localement dans artifacts/logo-42, hors publication.

Intégration : accueil, six laboratoires, 42 dossiers générés, index des dossiers et page 404 utilisent le favicon commun ; apple-touch-icon 180 px pour les raccourcis mobiles. Nouvelles adresses PNG pour renouveler le cache. Anciennes icônes SVG conservées mais non référencées. Les logos dans le contenu de l’interface restent inchangés. Le build copie favicon.ico et le serveur local sert correctement PNG/ICO.

Contrôles locaux : icône ICO multi-tailles valide, PNG aux dimensions déclarées, aperçu en 16 et 32 px ; construction publique et 1284 liens/ressources contrôlés dans 147 fichiers. Vérifier après publication les réponses HTTPS et les nouvelles balises sur le domaine.

## Reprise — Branding cobalt / verre, 2026-09-12

Travail isolé sur codex/branding depuis bd56fca. Accueil recomposé, logo 42 dans la navigation, cartes illustrées des six laboratoires, palette et typographie communes, continuité dans le lecteur, les guides et la page 404. Nouvel aperçu social brand-share.png. Voir BRANDING.md pour les fichiers et règles d’usage.

Validation locale de livraison : 44 tests réussis, construction publique réussie, 158 fichiers et 1431 liens/ressources internes contrôlés, 42 dossiers statiques. Vérifications visuelles 320/390/768/1440 px ; six laboratoires à 320 px sans débordement horizontal ; passage accueil → atlas, recherche « conscience », lecture complète du dossier 10, menu mobile et Échap. Console sans erreur observée. Tests effectués sur une origine locale distincte (4249), sans toucher aux notes du navigateur sur 4242. Le dépôt principal était propre avant intégration. La publication repose sur le push de main et le déploiement automatique Vercel ; vérifier leur état pour connaître la version publique actuelle.

Axeptio reste suspendu à la demande de Teo. Ne pas reprendre la branche de consentement dans ce chantier de branding.

## 2026-09-12 — Laboratoire Trou noir / composant React

Demande de Teo : intégrer black-hole.tsx avec React, TypeScript, Tailwind et conventions shadcn. L’extrait ne fournissait pas black-hole-utils/renderer : moteur original implémenté, avec un rendu illustratif déclaré. Branche codex/black-hole depuis 51089de, worktree isolé the42laws-black-hole. Aucun remplacement du site statique.

Livraison : /trou-noir/, composant réutilisable et démo source dans components/ui ; 7e entrée de l’atlas ; calcul rₛ, palettes ambre/cobalt, angle, zoom, luminosité, disque visible/masqué, pause initiale et plein écran. Repli illustré sans WebGL, pause hors écran/page cachée, nettoyage GPU/observateurs au démontage. Réduction du mouvement prise en compte. Données de contrôle locales à la page ; carnet existant préservé. Documentation d’installation et limites dans REACT_COMPONENTS.md. Les sources TSX et les outils de travail ne sont pas copiés dans le paquet public.

Vérifications locales : TypeScript strict ; 49 tests (44 précédents + rayon/entrées/import et deux tests de cycle de vie) ; build public 163 fichiers, 1451 liens/ressources, 20 routes au sitemap et 42 dossiers statiques. Navigateur : rendu WebGL et changement de palette/angle, lecture/pause, plein écran, bornes clavier, réinitialisation, passage 10 → 20 masses solaires (29,53 → 59,07 km), 4 millions (11 813 358 km). Pages testées à 320/390/768 pixels et format ordinateur, sans débordement observé. Repli WebGL réellement exercé dans un fixture local ignoré, avec calculateur restant fonctionnel. Console sans erreur observée. Lien depuis les sept cartes de laboratoires validé.

Serveur de test sur 4251. Après fusion, lancer npm ci dans le dossier principal et redémarrer le serveur 4242 pour activer le nouveau pipeline. La livraison distante doit être distinguée des contrôles locaux : vérifier GitHub Actions, Vercel et les assets publics du commit après push. Ne pas reprendre Axeptio.

## 2026-09-12 — Intégration Gateway Flow

Demande : intégrer le composant joint au bon endroit. Travail sur codex/gateway-flow, worktree the42laws-gateway-flow depuis e61d084. Emplacement retenu : ouverture des Parcours guidés, accessible par le bouton « Par où commencer ? » de l’accueil. Effet Bézier/particules adapté en canvas React direct ; source et démo dans components/ui. Pas d’authentification ajoutée ni de dépendances externes au chargement. Documentation dans REACT_COMPONENTS.md.

Contrôles navigateur : rendu ordinateur et mobile 320/390 px, sans débordement à 320 px ; pause/reprise, parcours matière (six étapes), retour vers les quatre itinéraires. Canvas démonté à la navigation puis monté une seule fois au retour. Préférence de mouvement réduit gérée dans le composant et le montage. Serveur temporaire 4253 ; publication via main à vérifier avec CI, Vercel et lecture des assets distants. Axeptio reste suspendu.

Validation locale Gateway : TypeScript strict, 49 tests réussis, paquet public de 164 fichiers / 1451 liens et ressources / 42 dossiers. Navigation depuis l’accueil testée ; aucune erreur console observée.

## 2026-09-12 — Footer éditorial The42laws

Demande : intégrer le footer joint avec un design soigné et adapté à The42laws. Branche codex/footer-design depuis 079b49d, worktree the42laws-footer. Composition avec invitation, trois groupes de liens, grande signature typographique et retour en haut. Huit entrées HTML partagent le rendu React statique ; le build des dossiers reprend ce shell. Motion remplacé par CSS/IntersectionObserver pour ne pas charger React dans toutes les pages ; préférences de mouvement réduit respectées. Aucune dépendance ajoutée. Source et fonctionnement dans REACT_COMPONENTS.md.

Validation : TypeScript et 49 tests réussis ; première construction publique vérifiée (165 fichiers / 2271 liens et ressources / 42 dossiers). Correction d’une règle mobile « nav a:first-child » qui masquait les liens dans Neutrino. Les sept laboratoires contrôlés à 320 px : un seul footer, douze liens de navigation visibles, aucun débordement horizontal. Rendus ordinateur 1280, tablette 768, mobile 390 vérifiés. Navigation réelle du footer d’un laboratoire vers Notre méthode ; retour en haut conserve la route. Prévisualisation temporaire port 4254 ; publication via main à vérifier avec GitHub Actions et Vercel. Axeptio suspendu.

## 2026-09-12 — Hero trou noir optimisée

Demande : meilleure hero dans le style du composant optimized-black-hole fourni. Branche codex/black-hole-hero depuis ed0e74d, worktree the42laws-hero. Moteur de l’extrait absent : adaptation du moteur du laboratoire avec budget dédié, sans changer les réglages du laboratoire. Composition sombre, titre sérif, deux CTA existants et lien vers le laboratoire. Sur mobile, scène sous les boutons. Poster fixe et boutons utilisables si WebGL ne peut pas démarrer ; contrôle d’animation masqué dans ce cas. Aucun changement de dépendance, Analytics, Axeptio ou carnet.

Validation locale : TypeScript strict, 50 tests réussis (dont budget de rendu accueil et conservation de celui du laboratoire), paquet public 166 fichiers / 2271 liens et ressources / 42 dossiers. Navigation accueil → parcours : canvas du trou noir démonté. Pause réelle testée. Repli WebGL exercé via fixture locale ignorée : canvas transparent, poster chargé, aucun contrôle trompeur. Réduction du mouvement simulée dans une seconde fixture : rendu fixe et aucun bouton d’animation. Serveur temporaire 4255 ; vérifier CI/Vercel et les assets distants après publication.

Compléments de validation : formats 320/390/768 et ordinateur contrôlés sans débordement ; liens vers l’atlas et les parcours testés, retour avec un seul canvas. Dans la fixture de mouvement réduit, le compteur de dessins reste à 3 entre les deux lectures espacées : aucun dessin animé supplémentaire. Console sans erreur observée. Les fixtures restent dans artifacts/, ignorées et absentes du paquet public.

## 2026-09-12 — Enrichissement IA et mathématiques

Demande : reprendre les informations et idées pertinentes de la transcription fournie. Branche codex/ia-mathematiques, worktree the42laws-ia-mathematiques, base 013fcbf. Synthèse originale, sans reproduction de la transcription ni reprise des chiffres incertains. Dix idées dans 41 ; prolongements 23/36 ; huit définitions, quatre connexions, six références documentées ; méthode enrichie. Les opinions et annonces sont distinguées des démonstrations. Aucune modification Analytics, Axeptio ou carnet.

Validation locale : TypeScript, 50 tests réussis ; contrôle de recherche étendu à l’alias Lean ; 166 fichiers publics et 2281 liens/ressources. Navigation réelle recherche Lean → dossier 41 → définition interactive → dossier complet ; dix titres et six nouvelles lignes de références visibles. Glossaire à 390 px sans débordement ; console sans erreur. Prévisualisation du paquet sur 4256. Publication distante à vérifier après push de main.


## 2026-09-12 — Enrichissement origine de la vie

Demande : extraire les informations pertinentes de la transcription sur le vivant. Branche codex/origines-vie depuis f5c5c86, worktree the42laws-origines-vie. Trois nouvelles synthèses 33/34/35 et approfondissement de 32, quatre résumés actualisés, nouveau parcours en quatre étapes, 14 définitions, cinq connexions et neuf références. Texte original reformulé ; les chiffres non vérifiés et l’affirmation d’une origine inévitable ne sont pas repris. Aucune relecture scientifique indépendante revendiquée.

Validation locale : 50 tests réussis et TypeScript strict. Navigation parcours → dossier 33 → définition Protocellule → texte complet et sept références ; dossiers 34/35 et tableaux à 320 px sans débordement, références à 390 px. Recherche « abiogenese » sans accents renvoie 32/33/34. Console sans erreur observée. Correction de deux alias abusifs : Miller/Bennu ne doivent pas afficher la définition de molécule organique. Prévisualisation temporaire sur 4257. Publication par main à vérifier avec CI, Vercel et lecture des pages publiques après push. Aucun changement Analytics, Axeptio ou carnet.


## 2026-09-12 — Famille de pictogrammes de navigation

Demande : améliorer les neuf icônes de la capture pour mieux incarner la marque. Branche codex/nav-icons depuis 56a9909 ; SVG bicolores originaux sur grille commune, verre cobalt, états actif/survol/focus, zones de 48 px. Changements limités à atlas/app.js et atlas/brand.css, plus documentation. Aucun changement du contenu ni du carnet.

Validation locale : 50 tests réussis, syntaxe JavaScript, build public et contrôle de 166 fichiers / 2300 liens et ressources. Rendu ordinateur 1440 et menu mobile 390 px observés ; neuf liens et SVG présents, navigation Laboratoires puis Glossaire, état actif correct. À 320 px, fermeture Échap rend le focus au bouton de menu ; aucun débordement horizontal ni erreur console observés. Prévisualisation temporaire 4258. Vérifier CI, Vercel et lecture distante après push pour établir la publication.

## 2026-09-13 — Nouvelle image Open Graph

Demande : refaire les aperçus sociaux avec le trou noir comme élément principal. Branche `codex/og-black-hole` depuis 662b864. Nouvelle source vectorielle et nouveau PNG 1200 × 630, avec fond spatial sombre, disque cobalt/menthe, titre de la hero et monogramme 42. Le build référence `brand-share-black-hole.png` dans Open Graph et Twitter avec dimensions, type, URL HTTPS et texte alternatif ; le nom versionné renouvelle les caches. Le contrôle public valide désormais le PNG et les marqueurs sociaux. Aucun changement de contenu, d’Analytics, d’Axeptio ou de carnet.

## 2026-09-30 — Métadonnées, consentement et expériences dans le carnet

Demande : corriger la transition dossier vide 29 → synthèse 33, clarifier Analytics et ajouter confidentialité/mentions sans Axeptio, conserver les expériences dans le carnet et créer le guide trou noir. Branche locale `codex/navigation-carnet`, base 874013d ; arbre initial propre. Aucun push ou déploiement effectué.

Métadonnées centralisées dans atlas/metadata.js, partagées entre HTML public et routeur (description, robots, titres sociaux, canonique). Bannière native avec blocage préalable de GA4, refus/acceptation, retrait depuis les huit footers, expiration à 180 jours, contrôle du choix lors d’un retour du cache navigateur. Aucun signal publicitaire accordé. Événements explicites expurgés ; carnet exclu. Pages légales générées et présentes sans JavaScript ; content/legal.json attend les informations publiques de Teo. Ne pas déduire l’identité légale et les contacts publics des coordonnées privées figurant dans l’historique. Dans GA4 distant, désactiver la mesure améliorée (historique/recherche/formulaires) pour éviter des événements concurrents ; renseigner et vérifier la conservation de la propriété. Ces paramètres et DebugView n’ont pas été vérifiés à distance.

Les sept guides enregistrent prédiction, explication, paramètres et relevés A/B dans the42laws:v1, export version 2. Les anciens carnets version 1 et exports autonomes des guides restent importables. Fusion par défaut préserve les notes/expériences actuelles ; une politique explicite autorise leur remplacement. Les écritures des laboratoires relisent le carnet frais. La reprise garde réponses et observations, restaure les paramètres, mais ne rejoue pas les tirages ou l’état exact du fluide. Guide trou noir 10/20 masses solaires : 29,53/59,07 km.

Validation : 60 tests, TypeScript, construction publique et contrôles de 174 fichiers / 2694 liens et ressources / 42 dossiers. Description et robots statiques comparés au routeur sur chaque dossier. Dans le navigateur, avant verrouillage du Mac : 29 → atlas → 33, retour à 29, avance/rechargement ; robots et description corrects, aucun script Google après refus. Trou noir : deux relevés, explication, carnet, reprise à 20 soleils et fichier réellement téléchargé puis réimporté/fusionné. Capture artifacts/validation-navigation-carnet/carnet.jpg et journaux de tests ignorés du paquet public. Les autres guides chargent et reprennent leur prédiction sans erreur de console observée ; les derniers clics de contrôle sont devenus inopérants. Une fixture minimale a reproduit le défaut et l’outil natif a confirmé que le Mac était verrouillé. Déverrouillage demandé à Teo : reprendre les clics réels du consentement et le contrôle mobile ensuite. La logique refus/acceptation/retrait/expiration/cache est couverte par les tests, mais aucun succès Analytics distant ni validation juridique intégrale n’est revendiqué.

## 2026-09-30 — Publication continue sur main et socle SEO/GEO

Teo autorise explicitement les pushes de chaque lot validé sur `main` vers github.com/teocomyn/the42laws et demande une priorité SEO/GEO. Le lot métadonnées/consentement/carnet a été poussé en 2acf7d6 ; GitHub Actions 36753339068 a réussi. Axeptio reste suspendu.

Le lot suivant prérend l’accueil, les sept domaines, les cinq parcours, le glossaire complet, les particules, la carte des liens, la présentation, la méthode et les sources. Le HTML public et les liens utilisent de vraies adresses ; les anciens favoris hash sont repris. Accueil, parcours et catalogue partagent leur rendu avec le routeur dans atlas/public-views.js. Métadonnées et JSON-LD factuel (WebSite/WebPage/CollectionPage/BreadcrumbList) sont mis à jour au changement de page. Sitemap : 44 URL, toujours 14 synthèses et 28 fiches noindex ; pas de date lastmod de construction. Fil d’Ariane visible, en-têtes Vercel, contrôles automatiques du contenu HTML/canoniques/JSON-LD/sitemap. SEO-GEO.md et le panel CSV décrivent la mesure suivante sans résultats fictifs.

Le navigateur est de nouveau utilisable : domaine Vie → dossier 33 → retour/rechargement ; hero et recherche abiogenèse (3 résultats, noindex), parcours origines-vie à 390 px sans débordement. Consentement réel : refus = aucun script Google, acceptation = un script, retrait/rechargement = aucun script. Console sans erreur observée. Capture ignorée artifacts/seo-validation/vie-mobile.png. Les réglages GA4 distants, DebugView et les informations légales publiques restent à compléter ; aucun gain SEO ou citation IA n’est encore mesuré.

Validation distante du lot SEO/GEO : commit a5b6fdf poussé sur main, GitHub Actions 36755461617 réussi, statut Vercel réussi. Les 44 pages du sitemap sont en HTTP 200, HTML identique au build, canonique exacte et un seul graphe JSON-LD. Les quatre scripts core/metadata/public-views/consent correspondent octet pour octet aux fichiers construits. Dossier 29 et mentions incomplètes noindex ; adresse inconnue HTTP 404/noindex. En-têtes nosniff, Referrer-Policy et X-Frame-Options confirmés. Preuve locale ignorée artifacts/seo-validation/production.json, capture publiée vie-production.png.

Complément de contrôle réel après déverrouillage : les six autres guides ont enregistré des relevés A/B et repris leurs données après rechargement. Pour Navier-Stokes, suivi du protocole initial puis cinq clics +10 pas : énergie A 9,870 / B 8,749 à t=1,00, référence 9,111, écart -4,0 %, conservés après rechargement. Les sept guides ont désormais une vérification de persistance réelle. Les anciens liens relatifs ../index.html#/… des laboratoires sont aussi normalisés vers les adresses publiques.


## 2026-09-30 — Enrichissement éditorial SEO/GEO et dossier 29

Suite autorisée par Teo, pushes sur main maintenus. Nouveau dossier 29 et essentiel : matière noire/énergie noire, comparaison, indices gravitationnels, modèle ΛCDM, budget arrondi, limites et repère DESI de mars 2025 explicitement daté. Sources S345–S350 et reprise de S307 ; consultation ciblée NASA/ESA/communiqués, résumés seulement pour Clowe et Planck. Aucune revue exhaustive de l’actualité 2026 ni validation scientifique indépendante. Quatre nouvelles définitions et deux liens éditoriaux.

Réponses et réserves mises en évidence pour 10/29/33/41, références visibles et descriptions SEO spécifiques dans content/answers.json ; validation du build exige des références présentes dans le dossier. Tous les dossiers proposent jusqu’à quatre lectures liées, avec raisons et statuts de disponibilité. Rendu partagé dans atlas/dossier.js pour HTML sans JavaScript et routeur. Correctif du glossaire : Ia (supernova) ne devient plus un lien IA. Sitemap : 45 URL / 15 synthèses / 27 fiches vides noindex. Panel GEO augmenté d’une question sur le dossier 29 ; aucun résultat fictif.

Validation locale : 67 tests, TypeScript, syntaxe et build public ; 195 fichiers, 4420 références locales, 42 pages statiques. Navigateur réel : 29 essentiel/complet, transition 28 noindex → 29 index avec description remise à jour, retour et rechargement. À 320 px aucun débordement, tableaux à défilement interne ; console sans erreur/avertissement observé. Source Ia non annotée abusivement après correctif.

Search Console : l’URL de la propriété exacte redirige vers la page de présentation ; accès authentifié non disponible. Question envoyée à Teo, travail indépendant poursuivi. Indexation, requêtes, impressions, canonique choisie par Google et réglages GA4 distants restent non confirmés. Axeptio reste suspendu. Publication et validation distante à consigner après push.

Validation distante : lot poussé en dc44743 sur main, GitHub Actions 36759493423 réussi et Vercel réussi. Les 45 pages du sitemap et les pages noindex 28/mentions légales correspondent exactement au HTML construit ; six ressources atlas (core, metadata, dossier, features, data, brand.css) identiques octet pour octet. Contrôle navigateur de https://the42laws.fr/dossiers/29/ : réponse, réserves, références et liens publiés, description spécifique et index,follow confirmés. Preuves ignorées : artifacts/seo-validation/editorial-production.json et matiere-noire-production.png. Ce résultat prouve la publication, pas l’indexation par Google ni une citation IA.

## 2026-09-30 — URL descriptives et métadonnées par intention

Registre éditorial dans `content/seo.json` : 42 slugs stables de dossiers, 73 pages HTTP publiques avec titres et descriptions spécifiques, plus le carnet privé. Exemple : `/dossiers/matiere-noire-energie-noire/`. Les identifiants numériques restent les clés des notes et des expériences. Ne pas modifier un slug publié simplement pour changer un titre.

Le routeur, le HTML statique, les liens internes, le partage, les balises sociales, les canoniques, les fils d’Ariane et le sitemap utilisent le registre commun. Les 42 anciennes adresses numériques et leurs variantes sans barre finale ou index.html ont 126 règles permanentes Vercel (308), complétées par 145 règles pour les variantes des pages canoniques. La normalisation automatique trailingSlash est omise afin d’éviter les chaînes. Des aliases avec lien et reprise JavaScript sont fournis pour les aperçus statiques ; `_redirects` fournit les règles 301 pour les hébergeurs compatibles.

`npm run sync:seo` synchronise les règles et les huit en-têtes HTML source. Le build exige toutes les intentions, des champs non vides, uniques, et une description adaptée lorsque le dossier devient rédigé. Les budgets de longueur sont des choix éditoriaux, pas des limites techniques imposées par Google. `check:public` compare les métadonnées des 73 pages au registre et rejette les liens internes numériques. AGENTS.md conserve l’exigence SEO/GEO à chaque lot.

Validation locale : 69 tests, TypeScript et contrôle public réussis (239 fichiers, 4630 références). Navigateur : fiche vide 28 → dossier 29, retour/rechargement, ancienne adresse 33 avec mode et ancre conservés ; descriptions, robots et canoniques corrects. Publication et redirections HTTP distantes à confirmer après push. Axeptio reste suspendu ; indexation GSC et citations IA non mesurées.

Validation distante du lot URL/métadonnées : commits 55cf549 puis d367f4e poussés sur main ; GitHub Actions 36771687618 et 36772083350 réussis, Vercel réussi. Lecture des 73 pages canoniques : HTTP 200 et HTML identique au build. Les 271 règles ont été testées sans suivi automatique : chaque variante reçoit directement HTTP 308 vers la canonique exacte, paramètres conservés, aucune chaîne. Neuf ressources et sitemap identiques au build ; adresse de dossier inconnue HTTP 404/noindex. Navigateur en production : ancienne adresse 29 sans barre finale, lecture complète et ancre conservées, métadonnées et lien Markdown corrects après rechargement. Preuve ignorée artifacts/seo-validation/url-migration-production.json. Les gains SEO, l’indexation effective et les citations IA restent non mesurés.
