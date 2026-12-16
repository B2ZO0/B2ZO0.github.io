# Installer un logiciel en silencieux sur tout le parc
# Enzo MARECHAL · extrait de la procédure · noms et adresses d'exemple

$deja = Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" |
  Where-Object DisplayName -like "Logiciel*"
if (-not $deja) {
  Start-Process msiexec -ArgumentList '/i "\\SRV-FICHIERS\deploy$\logiciel.msi" /qn /norestart' -Wait
}
