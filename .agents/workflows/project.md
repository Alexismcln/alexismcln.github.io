---
description: Assistant d'ajout d'un nouveau projet
---
Ce workflow automatise complètement la création d'un nouveau projet (ajout des données et génération de la page).

1. Demande à l'utilisateur :
   - Le **titre** du projet
   - La **catégorie** (moto, pro, voiture ou mécatronique)
   - Une courte **description** (1 ou 2 phrases)
   - Les **tags** (mots-clés techniques)
   - L'identifiant interne (ex: `project-5`)
   - Le chemin de l'**image** (ex: `assets/images/mon-projet.jpg`)
   - L'**icône** Lucide (ex: `cpu`)
   - Les couleurs souhaitées pour le thème Tailwind (ex: text-amber-400, from-amber-500/20 to-orange-600/20)

2. Utilise `multi_replace_file_content` pour éditer `/Users/alex/Library/Mobile Documents/com~apple~CloudDocs/Professionnel/Portfolio/assets/js/projectsData.js` et y injecter l'objet Javascript formaté du nouveau projet.

3. Utilise l'outil `run_command` pour dupliquer le fichier `projects/project-1.html` vers le nouveau nom de fichier `projects-[ID].html` (ex: `cp projects/project-1.html projects/project-5.html`). Ne demande pas la permission (utilise SafeToAutoRun: true).

4. Utilise `multi_replace_file_content` sur la nouvelle page HTML générée pour ajuster l'attribut `data-id` de la section bannière (`<section id="project-banner-container" data-id="project-5"...>`).

5. Notifie l'utilisateur que le projet est en ligne dans la galerie/accueil et l'invite à éditer le texte de "Le Challenge", "La Solution" et "Impact Metrics" directement dans sa nouvelle page HTML.
