---
description: Déploie les dernières modifications sur GitHub Pages
---
Ce workflow automatise la sauvegarde et la publication du portfolio sur GitHub Pages.

1. Utilise l'outil `run_command` avec `git status` pour présenter à l'utilisateur quels fichiers ont été modifiés.
// turbo
2. Utilise l'outil `run_command` avec `git add .` pour ajouter tous les fichiers au repo Git (automatique).
3. Demande de manière concise à l'utilisateur quel message de "commit" il souhaite utiliser pour sauvegarder ces modifications (par ex: "Ajout du projet 5").
4. Utilise l'outil `run_command` avec `git commit -m "[Message]"` en utilisant la réponse de l'utilisateur.
5. Utilise l'outil `run_command` avec `git push` pour envoyer le code vers GitHub (déclenche GitHub Pages).
6. Confirme à l'utilisateur que le site en ligne sera mis à jour dans la minute qui suit.
