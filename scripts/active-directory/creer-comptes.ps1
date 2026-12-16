# Active Directory : un domaine, des OU et des comptes en masse
# Enzo MARECHAL · extrait de la procédure · noms et adresses d'exemple

New-ADOrganizationalUnit -Name "LAB" -Path "DC=ad,DC=enzomarechal,DC=fr"
"Utilisateurs","Ordinateurs","Groupes" | ForEach-Object { New-ADOrganizationalUnit -Name $_ -Path "OU=LAB,DC=ad,DC=enzomarechal,DC=fr" }
"Compta","RH","Atelier" | ForEach-Object { New-ADGroup -Name "GG-$_" -GroupScope Global -Path "OU=Groupes,OU=LAB,DC=ad,DC=enzomarechal,DC=fr" }

$mdp = Read-Host -AsSecureString "Mot de passe provisoire"
Import-Csv .\utilisateurs.csv -Delimiter ";" | ForEach-Object {
  $login = ($_.Prenom.Substring(0,1) + $_.Nom).ToLower()      # jmartin
  New-ADUser -Name "$($_.Prenom) $($_.Nom)" -GivenName $_.Prenom -Surname $_.Nom `
    -SamAccountName $login -UserPrincipalName "$login@ad.enzomarechal.fr" `
    -Path "OU=Utilisateurs,OU=LAB,DC=ad,DC=enzomarechal,DC=fr" -Department $_.Service `
    -AccountPassword $mdp -ChangePasswordAtLogon $true -Enabled $true
  Add-ADGroupMember -Identity "GG-$($_.Service)" -Members $login
}
