# Configurer les postes avec des GPO
# Enzo MARECHAL · extrait de la procédure · noms et adresses d'exemple

New-GPO -Name "U-Lecteurs-Services" -Comment "Lecteurs réseau par service"
New-GPLink -Name "U-Lecteurs-Services" -Target "OU=Utilisateurs,DC=entreprise,DC=local"

Backup-GPO -All -Path "D:\Sauvegardes\GPO"
# restaurer une GPO précise
Restore-GPO -Name "U-Lecteurs-Services" -Path "D:\Sauvegardes\GPO"
