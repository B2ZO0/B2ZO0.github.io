# Installer un logiciel en silencieux sur tout le parc
# Enzo MARECHAL · extrait de la procédure · noms et adresses d'exemple

$postes = (Get-ADComputer -Filter * -SearchBase "OU=Postes,DC=entreprise,DC=local").Name
$rapport = foreach ($pc in $postes) {
  try {
    $s = New-PSSession -ComputerName $pc -ErrorAction Stop
    Copy-Item "\\SRV-FICHIERS\deploy$\logiciel.msi" -Destination "C:\Windows\Temp\" -ToSession $s
    $code = Invoke-Command -Session $s -ScriptBlock {
      (Start-Process msiexec -ArgumentList '/i C:\Windows\Temp\logiciel.msi /qn /norestart' -Wait -PassThru).ExitCode
    }
    Remove-PSSession $s
    [pscustomobject]@{ Poste = $pc; Code = $code }
  } catch { [pscustomobject]@{ Poste = $pc; Code = "injoignable" } }
}
$rapport | Export-Csv C:\Temp\deploiement.csv -NoTypeInformation -Delimiter ";"

Invoke-Command -ComputerName $postes -ScriptBlock {
  $action  = New-ScheduledTaskAction -Execute "msiexec.exe" -Argument '/i "\\SRV-FICHIERS\deploy$\logiciel.msi" /qn /norestart'
  $quand   = New-ScheduledTaskTrigger -Once -At "22:00"
  Register-ScheduledTask -TaskName "Installation logiciel" -Action $action -Trigger $quand -User "SYSTEM" -RunLevel Highest
}
