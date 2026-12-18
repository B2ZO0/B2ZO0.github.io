#!/bin/bash
# Exemple local pour SQLite. Vérifier la restauration sur une instance isolée.
set -euo pipefail
umask 077
cd /opt/vaultwarden
test -f vw-data/db.sqlite3
test -f vw-data/rsa_key.pem
install -d -m 700 /sauvegardes/vaultwarden
dossier=$(mktemp -d "/sauvegardes/vaultwarden/$(date +%F-%H%M%S)-XXXXXX")
sqlite3 -readonly vw-data/db.sqlite3 ".backup '$dossier/db.sqlite3'"
[[ "$(sqlite3 -readonly "$dossier/db.sqlite3" 'PRAGMA integrity_check;')" == "ok" ]]
elements=(vw-data/rsa_key.pem)
for chemin in vw-data/attachments vw-data/sends vw-data/config.json; do
  if [[ -e "$chemin" ]]; then elements+=("$chemin"); fi
done
tar czf "$dossier/vw-fichiers.tgz" "${elements[@]}"
tar tzf "$dossier/vw-fichiers.tgz" >/dev/null
# Pas de purge automatique. Protéger la sauvegarde et définir une rétention dédiée.
printf 'Copie locale créée dans %s\n' "$dossier"
