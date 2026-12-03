# English Academy 6 — version 3.2

Application statique d’apprentissage de l’anglais pour la 6e année primaire. 2 891 entrées dans soixante packs, 2 800 phrases uniques et 2 084 formes lexicales. Tous les mots du catalogue ont un sens français. Le lot visuel initial couvre 654 formes (574 illustrations distinctes), dont des pictogrammes OpenMoji et des dessins vectoriels originaux. Les 2 084 formes du dictionnaire disposent de définitions explicatives en français, arabe et anglais (100 % de couverture des entrées).

## Apprentissage

- Lecture par lots de 10, 15 ou 25 phrases ou mots, sans interrogation immédiate. Reprise du lot à la position sauvegardée. Audio automatique et bouton Réécouter ; la synthèse dépend des voix et autorisations du navigateur. Les tests et jeux sont ciblés sur le lot terminé. La lecture ne crée aucune note FSRS.
- Import en lecture seule du corpus original LexiArcade : 1206 correspondances exactes et exemples bilingues. Source épinglée : 6d9a61f0f40f1f91313fbb834cfc0d304274490d. Aucun profil ou historique importé. Les traductions existantes restent prioritaires.

- Phrases, QCM bilingues, jeux de mots, historique des erreurs, révisions FSRS 6.
- Survol/focus d’un mot : traduction française, illustration si disponible, niveau et aide dans la langue choisie. Clic/tap : fiche superposée fermable, définition, exemple et QCM hors lecture.
- Atlas visuel filtré par thème et sous-thème, quarante-cinq scènes interactives (dont ferme, animaux sauvages, paysages, météo, saisons, sport, loisirs, jeux, musique/cinéma, ville, transports, achats, vacances, corps humain, émotions, communication, technologie, métiers, calendrier, orientation, services communautaires, restaurant, consultation médicale, hôtel et aéroport), jeu d’identification d’objet et jeu image → mot avec distracteurs du même niveau.
- Les scènes représentent une sélection de mots concrets ; l’atlas présente tous les mots du filtre, y compris ceux sans illustration.
- Espace client local, profils étudiants indépendants, préférence de langue maternelle, difficulté, objectif et parcours sauvegardés. Migration additive de l’ancien format : même clé de stockage et mêmes identifiants de progression. Pas de compte en ligne, ni de synchronisation entre appareils.

## Développement

- `node build-catalog.cjs` reconstruit le catalogue de phrases.
- `node build-vocabulary.cjs` reconstruit le dictionnaire et vérifie sa couverture.
- `node build-definitions.cjs` reconstruit les définitions à partir des deux sources textuelles.
- `npm pack openmoji@17.0.0`, puis `node build-illustrations.cjs` reconstruit les illustrations ; les SVG nécessaires sont déjà inclus dans le dépôt.
- `node test.cjs`, `node vocab-test.cjs`, `node visual-test.cjs` : contrôles des données et des moteurs. Le test activity-definitions-test.cjs vérifie les champs français, anglais et arabe des nouveaux packs.
- `node preview.cjs` : serveur de prévisualisation local, port 18764 par défaut (variable PORT).
- Test du parcours par lots : `node batch-browser-test.cjs`. Tests navigateur : `browser-test.cjs`, `vocab-browser-test.cjs`, `visual-browser-test.cjs` avec Playwright Core et Edge (URL configurable via TEST_URL pour le test phrases et visuel).
- Les packs importés localement peuvent contenir des mots encore non définis.

## Licence des ressources

FSRS : ts-fsrs 6.0.1, MIT (voir vendor). Illustrations OpenMoji 17.0.0 : CC BY-SA 4.0 (voir visual/ATTRIBUTION.md et visual/LICENSE-OPENMOJI.txt). Dessins pédagogiques personnalisés et scènes : English Academy 6.

## Publication

GitHub Pages depuis main, racine. Ne jamais publier de sauvegarde personnelle d'élève. L'application met en cache les ressources visuelles pour le mode hors ligne. Les profils restent enregistrés dans le navigateur.

Version 0.6 : compréhension orale des phrases et mots déjà étudiés, accessible directement depuis la fin du lot. Le texte anglais est masqué jusqu’à la réponse, audio rejouable, erreurs et notes FSRS conservées. Test : node listening-browser-test.cjs.

Version 0.7 : dictées audio de phrases et de mots, associations bilingues par petits groupes (niveau lexical homogène). La première tentative par paire compte pour FSRS ; les erreurs restent à réviser même après avoir trouvé la paire. Ponctuation finale et casse ignorées en dictée de phrases, orthographe et apostrophes conservées. Les groupes impossibles à associer sans ambiguïté retombent sur un QCM. LexiArcade inchangé au commit 6d9a61f : 19 pictogrammes ont été remplacés par ses illustrations pédagogiques originales. Couverture inchangée, 191 formes.

Version 0.8 : Daily Routine, 72 entrées dont 71 phrases uniques supplémentaires. 53 nouvelles formes lexicales avec traduction et définitions trilingues ; 32 nouvelles formes illustrées (8 depuis LexiArcade, 24 via pictogrammes et SVG pédagogiques). Deux scènes de 12 objets chacune. Les scènes restent schématiques et ne représentent pas encore tous les mots abstraits du thème.

Version 0.9 : Family et Friends, 50 phrases chacun. 75 nouvelles formes avec définitions trilingues ; 40 formes illustrées supplémentaires. Arbre familial schématique et scène de loisirs entre amis. Import LexiArcade : 42 correspondances supplémentaires. Les arbres sont des exemples de liens de parenté, non des modèles imposés de famille.

Version 1.0 : Food & Drinks et Home & Rooms, 100 phrases inédites, 109 nouvelles formes lexicales définies en français, arabe et anglais, 66 formes illustrées supplémentaires dont 17 issues de LexiArcade. Trois scènes schématiques supplémentaires de 12 objets chacune.

Version 1.1 : Clothes, Body Parts, Health & Feeling Sick, 120 phrases sources dont 119 nouvelles uniques ; 118 nouvelles formes avec définitions trilingues ; 80 formes illustrées supplémentaires. Quatre planches visuelles schématiques. Les phrases de santé servent à apprendre l’anglais et ne constituent pas des conseils médicaux.

Version 1.2 : passage automatique après chaque réponse (650 ms si correcte, 1 500 ms si incorrecte). Les erreurs rejoignent un tour de reprise dans le même lot, jusqu’à réussite. Le score du premier essai est conservé distinctement. QCM, écoute, dictée, reconstruction, associations et jeu image → mot. Le jeu de recherche d’objet dans les scènes utilise aussi des lots avec reprise automatique.

Version 1.3 : Animals & Pets, Nature & Environment, Weather & Seasons. 110 phrases uniques supplémentaires, 162 nouvelles formes avec définitions trilingues, 97 formes illustrées supplémentaires dont 11 issues de LexiArcade. Cinq nouvelles planches interactives schématiques.

Version 1.4 : Sports, Hobbies, Games & Video Games, Music & Movies. 107 phrases uniques supplémentaires dans quatre packs ; 125 nouvelles formes lexicales avec définitions françaises, anglaises et arabes ; 44 formes illustrées supplémentaires (35 nouveaux fichiers visuels distincts), dont 4 illustrations issues de LexiArcade. Quatre scènes interactives de 12 objets. Les jeux vidéo incluent un rappel de sécurité adapté aux élèves.

Version 1.5 : Places in Town, Transport & Travel, Shopping & Money, Holidays & Trips. 101 nouvelles phrases uniques, 115 nouvelles formes lexicales (définitions FR/EN/AR pour chacune), 27 nouvelles formes illustrées et quatre scènes schématiques de 12 objets chacune.

Version 1.6 : Human Body, Feelings & Emotions, Communication, Technology. 100 phrases supplémentaires, vocabulaire français couvert, 70 nouvelles formes lexicales, 48 illustrations vectorielles dédiées et quatre scènes interactives de 12 objets.

Version 1.7 : Jobs & Professions, Time & Dates, Directions & Places, Community & Services. 100 phrases, 94 définitions trilingues ajoutées au dictionnaire, 27 illustrations vectorielles originales et quatre scènes interactives de 12 objets.

Version 1.8 : At the Restaurant, At the Doctor’s, At the Hotel et At the Airport. 100 phrases de situations pratiques, lexique de dialogue enrichi avec définitions en français, anglais et arabe, 48 dessins vectoriels originaux et quatre scènes interactives de 12 objets.

Version 1.9 : nouveau mode Conversations. Huit dialogues originaux à deux personnages, 64 répliques et 32 questions contextuelles. Lecture intégrale avant le jeu, audio et dictionnaire cliquable, reprise différée des erreurs, progression locale par profil. Les dialogues constituent un parcours distinct du catalogue de phrases.

Version 2.0 : 12 conversations (96 répliques et 48 questions), 4 textes originaux de compréhension (28 phrases et 20 questions), lecture anglaise avec traduction facultative et audio, questions contextualisées, preuve issue du texte, reprise des erreurs et progression indépendante par profil. Les textes et dialogues sont des activités distinctes du catalogue principal ; leurs mots supplémentaires sont intégrés au dictionnaire.

Version 2.1 : grammaire progressive (10 leçons, 30 exemples bilingues, 50 questions) et 30 verbes irréguliers en trois lots de dix (60 questions contextualisées, tableau des trois formes et 90 exemples bilingues avec audio). Lecture avant exercices, score initial distinct des reprises, progression indépendante par profil et cache hors ligne. Les exemples grammaticaux sont indépendants du catalogue lexical.

Version 2.2 : 50 verbes irréguliers en cinq lots de dix, 150 exercices de grammaire/conjugaison et 180 exemples bilingues. Nouveau mode Rédaction guidée : quatre ateliers, 20 modèles, 20 reconstructions et 20 rédactions à réponses définies. Variantes prévues acceptées ; ce correcteur ne juge pas les rédactions libres. Progression et reprises des erreurs par profil.

Version 2.3 : huit nouvelles leçons (adjectifs, comparatifs, superlatifs, prépositions de lieu et de temps, pronoms personnels, possessifs et démonstratifs) et vingt verbes irréguliers supplémentaires. Total : 18 leçons, 70 verbes en sept lots, 264 exemples bilingues et 230 exercices de grammaire/conjugaison. Les identifiants des leçons et lots antérieurs sont conservés.

Version 2.4 : atelier oral avec 4 dialogues originaux (24 répliques, 12 questions), 3 lots de dictées progressives (30 phrases) et 10 modèles de prononciation. Audio normal/lent, transcription ou sens français facultatif comptabilisé, reprises et score par profil. Synthèse vocale selon navigateur ; microphone facultatif avec enregistrement temporaire local et comparaison manuelle, sans score phonétique ni transmission par l’application. Cache hors ligne des contenus ; disponibilité des voix et du microphone dépend de l’appareil.

Version 2.5 : Mon parcours, trois niveaux proposés, 23 jalons d’activités et trois objectifs cumulatifs de phrases (50/150/300). Trois évaluations de 10 questions avec résultat initial, meilleur résultat et reprise séparée. Objectif quotidien de 5/10/15/25/50 éléments distincts, suivi sur sept jours par profil local. Pas de reconstruction fictive de l’historique ; les acquis antérieurs restent visibles. Niveaux internes non officiels.

Version 2.6 : quatre nouveaux packs (salutations et présentations, couleurs/formes/tailles, nombres et quantités, livres et lecture), 100 entrées, 94 phrases uniques supplémentaires. 16 conversations (128 répliques, 64 questions), huit textes de compréhension (56 phrases, 40 questions), 60 questions réparties en deux séries indépendantes par niveau. La validation de niveau reste fondée sur la série A ; la série B conserve sa propre note et sa reprise des erreurs. Une nouvelle scène de formes et couleurs, sept dessins originaux et un asset LexiArcade importé. Les identifiants historiques et les anciennes notes sont conservés.

Version 2.7 : quatre packs supplémentaires (description des personnes, anniversaires et fêtes, projets et invitations, urgences et sécurité), 100 entrées et 97 phrases uniques supplémentaires. Total : 20 conversations (160 répliques et 80 questions), 12 textes (84 phrases et 60 questions), huit ateliers de rédaction (40 modèles, 40 reconstructions et 40 rédactions guidées). Six nouveaux dessins vectoriels, deux scènes (42 au total) et correction d’un doublon d’identifiant de scène. Les progrès lexicaux restent associés aux identifiants de mots, inchangés. Les exercices de sécurité sont des activités linguistiques et non une formation de premiers secours.
Protection du démarrage : les commandes restent désactivées pendant le chargement et la restauration des profils, afin d’éviter une navigation prématurée.

Version 2.8 : quatre packs (demandes et permission, opinions et préférences, règles et responsabilités, problèmes et solutions), 100 entrées et 98 phrases uniques. Nouveau jeu Mémo des paires : cartes cachées anglais–français, lots de 10/15/25 mots étudiés, plateaux de cinq paires au maximum, sélection des sens distincts, compteur de paires et tentatives, QCM du même lot avec FSRS et reprise des erreurs. Les erreurs de position dans le mémo ne sont pas assimilées à des erreurs de connaissance.
Jeu Lettres mélangées : reconstitution du mot anglais à partir du sens français et des lettres disponibles, annulation et remise à zéro, correction avec répétition FSRS. Les mots comportant des signes ou de moins de trois lettres sont exclus de ce jeu.

Version 2.9 : quatre packs (routines du matin et du soir, téléphone et messages, raconter une histoire, donner des consignes), 100 entrées et 95 phrases uniques. Nouveau Rappel actif : réponse mentale ou saisie facultative, révélation du modèle, auto-évaluation, FSRS et reprise automatique. La réponse saisie est uniquement une aide personnelle non sauvegardée ; aucune correction automatique du français ni note objective n’est revendiquée.

Version 3.0 : quatre packs supplémentaires (parc et terrain de jeux, repas, objets de la maison, description d’images), 100 entrées et 96 phrases uniques. Total : 56 packs, 24 conversations (192 répliques, 96 questions), 16 textes (112 phrases, 80 questions), 45 scènes interactives. Sept illustrations originales et quatre illustrations LexiArcade supplémentaires. Les anciennes données de progression restent compatibles.

Version 3.1 : quatre nouveaux packs (renseignements personnels, capacités, réactions en conversation, explication et justification), 100 entrées et 98 phrases uniques. 195 nouvelles définitions trilingues, dont 180 pour des mots courants déjà présents et 15 pour les nouvelles formes. 1 675 formes sur 2 084 possèdent une définition explicative dans les trois langues ; 409 restent à compléter. Les entrées antérieures et leurs identifiants sont préservés.

Version 3.2 : couverture trilingue complète des 2 084 formes du dictionnaire. 409 définitions originales ajoutées, avec contrôle de présence et de langue arabe. Corrections ciblées de seat, crossing et watch. Le catalogue, les traductions françaises courtes, les illustrations, les identifiants et les activités restent inchangés. La couverture décrit les entrées du dictionnaire et non l’exhaustivité de tous les sens possibles ni de tous les mots de modules indépendants. Le test des ressources exige désormais une définition dans les trois langues pour chaque entrée.


Version 3.3 : mode concentration unifié des sessions, sur mobile et ordinateur. Les menus, statistiques, réglages globaux et sauvegardes sont masqués pendant les exercices ; une commande de sortie reste visible en haut. Les résultats et sélections rétablissent l’interface normale. Le défilement natif, les fiches de mots, le clavier et la progression locale restent disponibles. Le jeu image → mot conserve son sélecteur de niveau propre à l’activité. Aucun plein écran navigateur forcé.

Version 3.4 : dictées de phrases, de mots et ateliers oraux — correction caractère par caractère (casse, ponctuation, lettres et espaces internes), maintien de la correction jusqu’à « Question suivante » en cas d’erreur. Les bonnes réponses avancent automatiquement. Apostrophes droites et typographiques équivalentes, espaces périphériques ignorés. Les reprises et le suivi FSRS restent inchangés.

Version 3.5 : correction de dictée mieux positionnée sur mobile, focus clavier sur le titre de la correction, nombre de caractères à corriger et légende des symboles. L’atelier oral évite d’afficher deux fois la réponse avant la correction détaillée. Les règles de notation et le FSRS sont inchangés.

Version 3.6 : navigation clavier dans le mode concentration. Le titre de la nouvelle activité/question ou du résultat reçoit le focus sans ouvrir le clavier virtuel. La sortie remet le focus sur le mode sélectionné. Les règles de notation et les progrès restent inchangés.

Version 3.7 : les révisions FSRS et les reprises d’erreurs des phrases et du vocabulaire affichent le nombre restant dans la sélection et proposent de réviser directement le lot suivant. Les échéances sont recalculées au démarrage, les filtres sont conservés et le calcul FSRS reste inchangé.

Version 3.8 : accès direct aux quatre files de révision (phrases/mots, échéances/erreurs) depuis Accueil et Mon parcours. Les compteurs respectent la sélection et le profil actif. Les files vides sont désactivées, et les erreurs peuvent également être échues.

Version 3.9 : les compteurs signalent les éléments à réviser hors sélection. Un bouton explicite permet de passer à tous les thèmes, sous-thèmes et niveaux du profil actif ; aucune révision ni préférence n’est modifiée avant ce choix. Les erreurs et échéances peuvent se recouper.

Version 3.10 : reprise directe du dernier lot de phrases et du dernier lot de mots depuis Accueil et Mon parcours, même après un changement de thème. Le bouton restaure explicitement les filtres du lot et le curseur enregistré, sans modifier les résultats FSRS. Les lots invalides ne sont pas proposés.

Version 3.11 : plusieurs lots interrompus sont conservés par profil et par sélection (thème, sous-thème, niveau pour les mots). La reprise choisit le lot exact ; terminer un lot ne supprime pas les autres. Les anciens lots uniques restent compatibles.

Version 3.12 : retrait individuel et confirmé des lots interrompus depuis Accueil ou Mon parcours. Seul le curseur du lot est supprimé ; les acquis, les échéances FSRS, les filtres et les autres lots sont conservés.

Version 3.13 : validation des sauvegardes importées avant remplacement, résumé des profils, lots et packs dans la confirmation, refus sans écraser les données si le stockage local échoue. Le format JSON existant est conservé.

Version 3.14 : protection des onglets obsolètes. Lorsqu’un autre onglet modifie les données, la sauvegarde de l’ancienne copie est suspendue ; elle peut être exportée séparément avant rechargement. La comparaison avant écriture complète la notification storage ; ce mécanisme ne fusionne pas les copies et ne constitue pas un verrou transactionnel multi-onglets.

Version 3.15 : écritures sérialisées par Web Locks sur les navigateurs compatibles, comparaison de la version persistée sous verrou et export des copies obsolètes. Une fermeture pendant une écriture en attente déclenche la protection native du navigateur. En l’absence de Web Locks, la protection par comparaison de 3.14 reste active. Aucun rapprochement automatique des copies.

Version 3.16 : état visible des sauvegardes en attente ou en échec, nouvelle tentative et export des données non enregistrées pendant les activités. Les échecs restent signalés jusqu’à une écriture réussie. La protection native avant fermeture dépend du navigateur.

Version 3.17 : le QCM, le mémo et les associations de vocabulaire utilisent la même règle prudente de détection des sens français communs, en ignorant les précisions entre parenthèses et les accents pour filtrer les distracteurs. Aucune traduction ni donnée de progression n’est modifiée. Les cas incompatibles sont présentés dans un groupe suivant ou individuellement.

Version 3.18 : le mot manquant choisit un exemple contenant une seule occurrence du mot si possible, sinon indique explicitement que le même mot complète tous les espaces. Les exemples sans occurrence ne sont pas utilisés. Les choix et les résultats FSRS restent inchangés ; aucune phrase du catalogue n’est modifiée.

Version 3.19 : reconstruction avec ordre exact des tuiles, majuscules et ponctuation comprises. Les tuiles identiques restent interchangeables ; le mélange ne présente pas directement la réponse lorsque plusieurs tuiles sont différentes. Les zones de construction et de choix sont nommées. Aucun changement du catalogue ni du calcul FSRS.

Version 3.20 : reconstruction de phrases avec compteur, remise à zéro de la construction, focus clavier conservé lors des déplacements et correction par position qui reste visible jusqu’à Question suivante en cas d’erreur. La réussite avance automatiquement et les reprises FSRS restent inchangées.

Version 3.21 : lettres mélangées avec navigation clavier après ajout, retrait et remise à zéro ; correction détaillée persistante en cas d’erreur, passage manuel à la question suivante et avance automatique en cas de réussite. Les règles de progression FSRS restent identiques.

Version 3.22 : correction détaillée persistante pour Écrire le mot, avec passage manuel après erreur. La réponse reste comparée sans tenir compte de la casse ; les apostrophes typographiques équivalentes sont acceptées et la correction affiche la forme normalisée. La dictée conserve sa validation stricte. Entrée pendant une composition de texte ne valide pas prématurément.

Version 3.23 : option individuelle dans Mon espace pour conserver la correction des erreurs de QCM, écoute, mots manquants et révisions jusqu’à Question suivante. Par défaut, l’avance automatique existante est conservée. Les bonnes réponses avancent automatiquement et la reprise FSRS reste inchangée.

Version 3.24 : comparaison explicite de la réponse saisie avant révélation avec le modèle dans le rappel actif. Focus sur la comparaison, consignes adaptées à chaque direction, réponse mentale toujours possible. Aucun enregistrement du texte libre et aucune notation automatique avant auto-évaluation.

Version 3.25 : choix entre QCM et rappel actif pour les mots en erreur et les révisions FSRS échues. Le rappel respecte le thème, le sous-thème, le niveau, la taille du lot et l’ordre des échéances. La reprise du lot suivant conserve la méthode choisie ; seule l’auto-évaluation enregistre une révision.

Version 3.26 : rappel actif également disponible dans les révisions de phrases et les erreurs de phrases. Comparaison avec le modèle et les variantes du catalogue, auto-évaluation manuelle, texte libre non enregistré, méthode conservée entre lots. Le QCM reste disponible.

Version 3.27 : dictée proposée dans les révisions FSRS et les erreurs de phrases ou de mots. Même sélection, même ordre des échéances et reprise de la méthode au lot suivant. La dictée conserve sa correction stricte et détaillée, avec passage manuel après erreur et automatique après réussite. La direction de traduction reste sans effet pour cette modalité audio anglaise.

Version 3.28 : choix de révision unifié pour phrases et mots, avec descriptions des trois méthodes, nombre d’éléments du prochain lot et rappel de la méthode lors de la continuation. Les boutons et les filtres existants restent disponibles ; aucune modification de la progression ni des échéances.
Les modifications de thème, sous-thème, taille de lot et direction conservent le mode de révision de vocabulaire (erreurs ou échéances).

Version 3.29 : reprise des lots de révision interrompus (phrases/mots, erreurs/échéances), dans la même sélection et direction. Le curseur, le score, la méthode et les reprises sont enregistrés avec les progrès FSRS dans la même écriture. Aucun texte de réponse sauvegardé. Un lot dont les progrès associés ont changé ailleurs n’est pas proposé à la reprise ; un nouveau lot remplace le précédent de même type.

Version 3.30 : plusieurs lots de révision interrompus coexistent par profil, type, sélection, direction et méthode. Les anciennes sauvegardes 3.29 restent lisibles sans migration destructive. Terminer un lot ne supprime que ce lot ; les lots qui partagent des éléments modifiés ailleurs ne sont pas proposés à la reprise. Un nouveau lot identique en sélection et méthode remplace l’ancien.
Le récapitulatif d’importation indique également le nombre de lots de révision enregistrés (y compris ceux devenus obsolètes).

Version 3.31 : accès direct aux révisions interrompues depuis Accueil et Mon parcours, avec type, méthode, sélection, direction, nombre de questions restantes et score. La reprise restaure les filtres et le curseur ; seuls les lots valides du profil courant sont affichés. Aucun changement du moteur FSRS.
Les lots de révision valides peuvent aussi être retirés individuellement depuis Accueil ou Mon parcours, après confirmation, sans supprimer les acquis FSRS.

Version 3.32 : les lots non reprenables identifiables sont signalés dans une section repliable sur Accueil et Mon parcours. Ils ne peuvent pas être repris et peuvent être retirés individuellement après confirmation, sans modifier les progrès, préférences ou autres lots. Aucun nettoyage automatique.

Version 3.33 : modifier la taille ou la direction après un résultat réaffiche la sélection de l’activité au lieu de conserver un écran de résultat périmé. Les changements de sélection interrompent la session courante sans modifier les réponses déjà enregistrées. La fermeture du vocabulaire invalide la session ; les réponses de QCM et de rappel ne peuvent pas être déclenchées depuis un écran détaché. La direction est fixée pour chaque session.

Version 3.34 : association de phrases et mots avec compteur des paires, groupes accessibles, traductions désactivées avant sélection, annulation par second clic et retour clavier vers la prochaine paire. Une erreur reste visible jusqu’au prochain choix ; la première tentative par élément reste la seule notée dans chaque tour, avec reprise FSRS des erreurs inchangée.

Version 3.35 : mémo des paires avec compteur global actualisé, cartes verrouillées pendant la correction, affichage persistant des deux cartes non associées et bouton Cacher les deux cartes. Navigation clavier vers la prochaine carte disponible ; aucune notation FSRS avant le QCM de vérification, comme auparavant.

Version 3.36 : les changements de filtres et la sortie du mode concentration préservent l’activité de vocabulaire choisie (tous les modes, y compris les jeux). Le focus clavier revient au bouton de cette activité. Retour à l’apprentissage par un clic explicite ; aucune reprise automatique des jeux non sauvegardés.

Version 3.37 : rappel actif des phrases étudiées accessible depuis le QCM et immédiatement après un lot d’apprentissage. Le bouton Rappel actif de ce lot utilise exactement les phrases apprises dans ce lot, indépendamment de la taille du prochain lot. Auto-évaluation, reprises, score et progression FSRS partagés avec les autres exercices. Aucune réponse écrite conservée ; le mode QCM reste inchangé.

Version 3.38 : les exercices après apprentissage sont présentés avec leur objectif et le nombre d’éléments compatibles. Les jeux incompatibles sont désactivés ; le mémo exclut les sens identiques et conserve tous les éléments compatibles du lot exact, indépendamment de la taille de lot. Le QCM, le rappel actif et les autres activités gardent leurs scores et leurs règles habituelles.

Version 3.39 : après un exercice lancé depuis un lot d’apprentissage, le bouton Autre exercice de ce lot revient au lot original complet, y compris après une reprise des erreurs ou un jeu sur une partie compatible du lot. Le mémo et son QCM de vérification conservent cette origine. Le retour ne modifie pas la progression FSRS. Ce contexte est conservé pendant la session de navigation, pas après rechargement ni sortie du mode concentration.

Version 3.40 : sauvegarde du dernier lot terminé de phrases et du dernier lot terminé de mots par profil. Depuis Accueil et Mon parcours, accès à leurs exercices après rechargement, même hors ligne. La sélection d’origine est restaurée ; la direction et la taille de lot actuelles restent des préférences libres. Un nouveau lot terminé du même type remplace le précédent. Les lots interrompus restent distincts. Les données sont incluses dans les sauvegardes JSON existantes ; les références invalides ou non étudiées ne sont pas proposées.

Version 3.41 : dernier lot terminé conservé pour chaque combinaison de thème, sous-thème et (vocabulaire) niveau. Les champs singleton 3.40 sont compatibles, les autres sélections sont archivées. Un lot terminé de même sélection remplace seulement son précédent. Deux entrées visibles, autres lots dans une section repliable. Les sauvegardes incluent les archives ; aucun changement des acquis ni du FSRS.

Version 3.42 : retrait individuel d’un lot appris depuis Accueil ou Mon parcours, après confirmation. Ce retrait ne supprime que le raccourci sauvegardé. Le lot précédent du même type devient visible si le dernier est retiré. Les acquis, scores, révisions FSRS, préférences et lots interrompus restent intacts.

Version 3.43 : filtres locaux des lots appris par type, thème, niveau et recherche sans distinction d’accent sur les thèmes et sous-thèmes. Le filtrage déplie les résultats correspondants sans modifier les préférences d’apprentissage ni les données sauvegardées. Les filtres reviennent à zéro lors d’un changement de page ou de profil.

Version 3.44 : direction réversible dans les associations, alternance mixte pour tous les niveaux de vocabulaire, maintien du mode visuel lors des réglages, direction du mot à identifier dans les scènes, indication du prochain lot et option de remplacement explicite d’un lot d’apprentissage interrompu si sa taille diffère. Les activités à format pédagogique fixe (dictée, compréhension orale, grammaire, etc.) et les lots exacts conservent leur format ; les réglages restent modifiables pour les prochains lots compatibles.

Version 3.45 : depuis un lot appris ou le résultat de son exercice, changer la direction ou la taille conserve le menu du lot. Un changement de taille explicite limite les exercices compatibles sans modifier le lot original. Le choix du lot entier reste possible, et les exercices suivants conservent la taille choisie. Le bouton Réglages du lot permet de revenir à ces réglages depuis un exercice en cours, après confirmation, sans annuler les réponses évaluées. Un changement de thème, sous-thème ou profil quitte ce contexte. Les lots repris depuis les archives utilisent initialement le lot entier. La direction règle aussi l’ordre des deux langues sur les cartes d’apprentissage ; le mode mixte alterne les langues pour les cartes, les QCM et le rappel actif. Les reprises FSRS affichent la taille initiale et le réglage des nouveaux lots.

Écoute : les commandes de lecture existantes gardent leur vitesse pédagogique ; deux choix explicites Normal (1×) et Lent (0,65×) sont disponibles pour les phrases, mots, fiches, dialogues, lectures, grammaire, rédaction et ateliers oraux. Aucun effet sur les scores ni sur les sauvegardes.

Version 3.46 : pratique de prononciation facultative pour les mots et phrases étudiés, les modèles de grammaire/rédaction, les dialogues et textes (lecture complète ou passage), les rappels après révélation et les résultats des lots. Modèle normal/lent, microphone facultatif, comparaison avec sa propre voix, enregistrement temporaire local (30 s, 60 s pour texte/dialogue). Pas de note phonétique automatique ni de modification FSRS. Aucun modèle de réponse cachée avant validation ; les révisions reprises à un tour de correction proposent seulement les éléments encore connus de la session. Le microphone dépend du navigateur et de son autorisation.

Version 3.47 : lots autonomes de prononciation des acquis depuis Atelier oral (thème, sous-thème, niveau des mots et taille 10/15/25 respectés). Compteur de modèles déclarés répétés, annulation et navigation vers un modèle restant ; le suivi reste limité à la fenêtre de pratique, sans notation phonétique ni FSRS. Changer de modèle interrompt la synthèse et efface l’enregistrement temporaire précédent.

Version 3.48 : les lots autonomes de prononciation de l’atelier oral reprennent après fermeture ou rechargement. Un lot de mots et un lot de phrases par profil : identifiants, sélection, curseur et modèles déclarés répétés uniquement. La reprise conserve le lot d’origine même si les filtres changent ; commencer un nouveau lot du même type exige confirmation, terminer retire le raccourci, et le retrait manuel est confirmé. Les autres fenêtres de prononciation restent temporaires. Aucune voix ni note FSRS enregistrée par cette fonctionnalité.

Version 3.49 : reprise et retrait des lots oraux depuis Accueil, Mon parcours et Atelier oral. La fenêtre revient à sa page d’origine, actualise les raccourcis et ne change pas les filtres. Les sauvegardes affichent le nombre de lots oraux enregistrés dans leur résumé. Les enregistrements audio restent temporaires, sans notation FSRS.

Version 3.50 : pratique de prononciation directement dans les corrections persistantes de dictée, orthographe, QCM manuel et reconstruction de phrase, dans le catalogue de phrases et sur chaque erreur des résultats. Atlas : mots de la scène en exploration et lot exact après les jeux, sans révéler les réponses avant validation. Les corrections automatiques conservent leur avance habituelle ; la pratique complète reste proposée au résultat. Aucun effet sur la note ni le FSRS.
