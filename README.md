# Portfolio d’Enzo Marechal

Cette exportation pour GitHub Pages contient le site statique, le CV, les 26 projets, les 12 dossiers illustrés et les fichiers techniques. Elle ne contient aucune donnée d’accès au dépôt.

## Prévisualisation

Extraire l’archive. Ouvrir index.html dans un navigateur moderne ou, pour une prévisualisation HTTP, exécuter `python -m http.server 8080 --bind 127.0.0.1` dans le dossier décompressé, puis consulter [le site local](http://127.0.0.1:8080/).

## Intégration dans B2ZO0.github.io

Créer une branche de travail. Placer le contenu de cette archive à la racine du dépôt. Le CNAME fourni conserve le domaine enzomarechal.fr. Pour un autre domaine, adapter le fichier avant de publier. Les anciennes pages projets.html, lab.html, parcours.html et veille.html redirigent vers les sections correspondantes. Le CV contient les coordonnées déjà présentes dans le PDF du portfolio.

Aucune compilation requise. L’export utilise des chemins relatifs et n’appelle aucun service externe au chargement. Les liens externes et la messagerie ne s’ouvrent qu’à la demande. Les rubriques de veille renvoient directement aux sources. La démo NetCockpit dépend du site en ligne.

## Modifier le contenu

- index.html contient l’accueil, les projets en vedette, le parcours et les coordonnées.
- projets.js regroupe les fiches du catalogue et les liens vers les ressources.
- app.js contient la recherche, la maquette interactive du lab et le terminal de navigation. Ctrl + K ouvre le terminal. La commande guides sélectionne les dossiers illustrés.
- procedures contient les PDF individuels et guides contient les fiches de contrôle ainsi que le recueil intégral.
- scripts contient les exemples techniques. Le script Vaultwarden a été revu pour créer une copie locale distincte et ne comporte plus de purge automatique. Il reste à tester sur une instance isolée avant utilisation.

Les écrans reconstitués sont des illustrations pédagogiques. Les captures Ansible et Grafana proviennent du portfolio d’origine. Les installations ne sont pas certifiées et les scripts sont à adapter au lab. Les adresses de démonstration et les noms de domaine internes sont des exemples.

## Crédits

Contenus, schémas, photo et captures du portfolio d’Enzo Marechal. Polices Geist et JetBrains Mono sous licence OFL, fournie dans fonts. Logos techniques issus de Simple Icons, marques de leurs propriétaires respectifs.
