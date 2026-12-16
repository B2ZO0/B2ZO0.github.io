# Un gestionnaire de mots de passe pour l'équipe : Vaultwarden
# Enzo MARECHAL · extrait de la procédure · noms et adresses d'exemple

#!/bin/bash
# /opt/vaultwarden/sauvegarde.sh, planifié avec cron
J=$(date +%F)
sqlite3 /opt/vaultwarden/vw-data/db.sqlite3 ".backup '/sauvegardes/db-$J.sqlite3'"
tar czf /sauvegardes/vw-fichiers-$J.tgz -C /opt/vaultwarden vw-data/attachments vw-data/rsa_key.pem
find /sauvegardes -mtime +30 -delete      # garder 30 jours
