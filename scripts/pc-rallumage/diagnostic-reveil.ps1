# Trouver pourquoi un PC se rallume tout seul
# Enzo MARECHAL · extrait de la procédure · noms et adresses d'exemple

$pc = "PC-ATELIER-12"
Invoke-Command -ComputerName $pc -ScriptBlock {
  powercfg /lastwake                      # la dernière source de réveil
  powercfg /waketimers                    # les minuteurs qui peuvent réveiller le PC
  powercfg /devicequery wake_armed        # les périphériques autorisés à le réveiller
}

Invoke-Command -ComputerName $pc -ScriptBlock {
  # 1074 : qui a demandé l'arrêt   41 : arrêt brutal
  Get-WinEvent -FilterHashtable @{ LogName="System"; Id=1074,41; StartTime=(Get-Date).AddDays(-7) } |
    Select-Object TimeCreated, Id, Message
  # 1 : sortie de veille, avec la source du réveil
  Get-WinEvent -FilterHashtable @{ LogName="System"; ProviderName="Microsoft-Windows-Power-Troubleshooter"; StartTime=(Get-Date).AddDays(-7) } |
    Select-Object TimeCreated, Message
}

Invoke-Command -ComputerName $pc -ScriptBlock {
  # démarrage rapide (1 = activé)
  (Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power").HiberbootEnabled
  # redémarrage automatique après un plantage
  (Get-CimInstance Win32_OSRecoverySettings).AutoReboot
  # réveil pour la maintenance automatique (1 = autorisé)
  (Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Schedule\Maintenance" -ErrorAction SilentlyContinue).WakeUp
}

Invoke-Command -ComputerName $pc -ScriptBlock {
  # interdire les minuteurs de réveil (secteur), puis réappliquer le mode
  powercfg /setacvalueindex SCHEME_CURRENT SUB_SLEEP RTCWAKE 0
  powercfg /setactive SCHEME_CURRENT
  # interdire le réveil par un périphérique précis (ex. une souris)
  powercfg /devicedisablewake "Souris HID"
  # pas de réveil pour la maintenance automatique
  Set-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Schedule\Maintenance" -Name WakeUp -Value 0 -Type DWord
}
