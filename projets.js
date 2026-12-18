const projects = [
  {
    "id": "netcockpit",
    "cat": "Personnel",
    "title": "NetCockpit",
    "desc": "Pour repérer une panne, je voulais voir la carte du réseau et les alertes sur le même écran. J’ai développé un tableau de bord open source qui regroupe les équipements, leur état et les problèmes en cours. La démo utilise des noms et des adresses fictifs.",
    "tech": "Prometheus · Grafana · Loki · Zabbix",
    "image": "img/netcockpit.jpg",
    "pages": 0,
    "files": [],
    "links": [
      [
        "Essayer la démo",
        "https://enzomarechal.fr/netcockpit/"
      ],
      [
        "Code sur GitHub",
        "https://github.com/B2ZO0/netcockpit"
      ]
    ]
  },
  {
    "id": "mdt-wds",
    "cat": "Entreprise",
    "title": "Déploiement automatique de Windows",
    "desc": "Sur une installation existante, j’utilise le démarrage réseau pour installer Windows, les pilotes du modèle et les logiciels, puis joindre le poste au domaine. Ce dossier présente une solution historique, aujourd’hui hors support.",
    "tech": "Windows 11 · MDT · WDS",
    "image": "schemas/mdt.svg",
    "pages": 4,
    "files": [
      "scripts/mdt-wds/CustomSettings.ini"
    ],
    "links": []
  },
  {
    "id": "vaultwarden",
    "cat": "Entreprise",
    "title": "Un coffre pour l’équipe",
    "desc": "Je travaille sur un coffre de mots de passe interne. Le dossier décrit le déploiement avec Docker, les invitations, la double authentification et la vérification d’une copie de sauvegarde.",
    "tech": "Vaultwarden · Docker · Caddy · Bitwarden",
    "image": "schemas/vaultwarden.svg",
    "pages": 4,
    "files": [
      "scripts/vaultwarden/compose.yaml",
      "scripts/vaultwarden/Caddyfile",
      "scripts/vaultwarden/sauvegarde.sh"
    ],
    "links": []
  },
  {
    "id": "p2",
    "cat": "Entreprise",
    "title": "Chiffrement des postes avec Cryhod",
    "desc": "Mise en place du chiffrement des postes avec Cryhod et rédaction de la documentation, déploiement de postes avec MDT, configuration de switchs.",
    "tech": "Cryhod · MDT · switchs · VLAN",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p3",
    "cat": "Entreprise",
    "title": "Zabbix pour superviser le réseau",
    "desc": "Installation de Zabbix et ajout des équipements réseau. C'est là que j'ai découvert la supervision.",
    "tech": "Zabbix · Linux · réseau",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "active-directory",
    "cat": "Homelab",
    "title": "Active Directory et création de comptes",
    "desc": "Dans mon lab, DC01 gère l’annuaire et attribue les adresses aux postes. J’ai organisé le domaine par unités d’organisation et automatisé la création de comptes depuis un fichier CSV avec PowerShell.",
    "tech": "Windows Server · PowerShell · DNS · DHCP",
    "image": "schemas/ad.svg",
    "pages": 4,
    "files": [
      "scripts/active-directory/creer-comptes.ps1",
      "scripts/active-directory/utilisateurs.csv"
    ],
    "links": []
  },
  {
    "id": "glpi",
    "cat": "Homelab",
    "title": "Inventaire et tickets avec GLPI",
    "desc": "J’ai relié GLPI à l’annuaire et installé l’agent d’inventaire. Les postes remontent automatiquement et les utilisateurs peuvent ouvrir un ticket avec leur compte du domaine.",
    "tech": "GLPI · Debian · Apache · MariaDB · LDAP",
    "image": "schemas/glpi.svg",
    "pages": 4,
    "files": [
      "scripts/glpi/glpi.conf"
    ],
    "links": []
  },
  {
    "id": "pfsense",
    "cat": "Homelab",
    "title": "Séparer les postes et les serveurs",
    "desc": "J’ai réparti les postes et les serveurs entre deux VLAN derrière pfSense, avec des règles qui n’autorisent que les flux utiles. La fiche montre comment tester un accès autorisé et un accès bloqué.",
    "tech": "pfSense · VLAN · DHCP · Proxmox",
    "image": "schemas/pfsense.svg",
    "pages": 3,
    "files": [],
    "links": []
  },
  {
    "id": "zabbix-grafana",
    "cat": "BTS SIO",
    "title": "Supervision avec Zabbix et Grafana",
    "desc": "Projet réalisé pendant mon alternance, dans le cadre de ma formation BTS, et présenté à l’épreuve E6. Sur deux machines Debian, Zabbix collecte les mesures et déclenche les alertes. Dans Grafana, je peux suivre leur évolution et repérer les métriques manquantes.",
    "tech": "Debian 12 · Zabbix 7 · MariaDB · Grafana",
    "image": "img/grafana.jpg",
    "pages": 5,
    "files": [
      "scripts/zabbix-grafana/zabbix_agentd.conf"
    ],
    "links": []
  },
  {
    "id": "projet-2-pods",
    "cat": "BTS SIO",
    "title": "Deux sites reliés par IPsec",
    "desc": "À quatre, pendant un an, nous avons construit deux réseaux d’entreprise reliés par un tunnel IPsec. Chaque site possède ses services internes et un serveur Apache en DMZ. J’ai travaillé sur l’annuaire, GLPI, la supervision et le réseau.",
    "tech": "Proxmox · pfSense · IPsec · VLAN · MariaDB Galera",
    "image": "schemas/pods.svg",
    "pages": 3,
    "files": [],
    "links": []
  },
  {
    "id": "mariadb-galera",
    "cat": "BTS SIO",
    "title": "Une base MariaDB sur deux sites",
    "desc": "Nous avons réparti trois nœuds MariaDB entre les sites. HAProxy fournit aux deux serveurs web une adresse unique pour accéder aux données. Les tests portent sur la réplication et la bascule.",
    "tech": "Galera 4 · HAProxy · Debian 12 · IPsec",
    "image": "schemas/galera.svg",
    "pages": 4,
    "files": [
      "scripts/mariadb-galera/60-galera.cnf",
      "scripts/mariadb-galera/haproxy.cfg"
    ],
    "links": []
  },
  {
    "id": "ansible-proxmox",
    "cat": "BTS SIO",
    "title": "Ansible sur Proxmox",
    "desc": "Configurer trois serveurs à la main me prenait deux à trois heures. Pour mon épreuve E6, j’ai écrit un playbook qui crée trois conteneurs Debian, installe Java et configure un serveur Minecraft dans chacun. La fiche montre comment interpréter une relance.",
    "tech": "Ansible · Proxmox VE · LXC · Debian 12",
    "image": "img/ansible-recap.jpg",
    "pages": 5,
    "files": [],
    "links": [
      [
        "Code sur GitHub",
        "https://github.com/B2ZO0/Projet-ServeurMC-Ansible"
      ]
    ]
  },
  {
    "id": "p11",
    "cat": "BTS SIO",
    "title": "Relier deux sites avec un VPN IPsec",
    "desc": "Un pfSense sur chaque site, un tunnel IPsec, des règles sur le tunnel, et le DNS de l'agence redirigé vers le contrôleur de domaine du siège.",
    "tech": "pfSense · IPsec · routage · Active Directory",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p12",
    "cat": "BTS SIO",
    "title": "Journaux de sécurité avec Wazuh",
    "desc": "Wazuh sur Debian et des agents sur les serveurs Windows et Linux, pour rassembler les journaux de sécurité au même endroit.",
    "tech": "Wazuh · Debian · Windows Server",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "cisco-vlan",
    "cat": "Bac pro",
    "title": "VLAN et routage sur Cisco",
    "desc": "J’ai créé trois réseaux sur un switch et configuré la liaison trunk vers le routeur. Les tests de connectivité permettent de vérifier quels postes communiquent directement et lesquels passent par le routeur.",
    "tech": "Cisco IOS · Trunk · Routage inter-VLAN",
    "image": "schemas/cisco.svg",
    "pages": 4,
    "files": [
      "scripts/cisco-vlan/SW1.txt",
      "scripts/cisco-vlan/R1.txt"
    ],
    "links": []
  },
  {
    "id": "cablage-baie",
    "cat": "Bac pro",
    "title": "Câblage d’une baie de brassage",
    "desc": "J’ai relié les prises murales au panneau de brassage, contrôlé les liaisons et étiqueté chaque port. La fiche illustre une inversion de conducteurs et le résultat attendu après reprise.",
    "tech": "RJ45 · T568B · Recette",
    "image": "schemas/baie.svg",
    "pages": 3,
    "files": [],
    "links": []
  },
  {
    "id": "fibre-optique",
    "cat": "Bac pro",
    "title": "Raccordement de fibre optique",
    "desc": "En atelier, j’ai préparé les brins de fibre, réalisé les soudures et protégé chaque raccord. La fiche explique comment mesurer les pertes et localiser un défaut sur une liaison.",
    "tech": "Fibre · Photométrie · OTDR",
    "image": "schemas/fibre.svg",
    "pages": 3,
    "files": [],
    "links": []
  },
  {
    "id": "p16",
    "cat": "Bac pro",
    "title": "Chef-d'œuvre : le réseau d'une petite entreprise",
    "desc": "Choisir le matériel avec un budget, faire le plan d'adressage, câbler, configurer switch, routeur et borne Wi-Fi, installer un serveur de fichiers, puis présenter devant un jury.",
    "tech": "Cisco · câblage · Wi-Fi · Windows Server",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p17",
    "cat": "Bac pro",
    "title": "Wi-Fi personnel et Wi-Fi invités",
    "desc": "Deux réseaux Wi-Fi, chacun sur son VLAN, WPA2 pour le personnel, invités isolés, et des mesures de couverture dans les salles.",
    "tech": "borne Wi-Fi · WPA2 · VLAN · PoE",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p18",
    "cat": "Bac pro",
    "title": "Vidéosurveillance IP",
    "desc": "Trois caméras IP alimentées par le switch (PoE), un VLAN dédié, un enregistreur et un accès en lecture seule.",
    "tech": "caméras IP · PoE · NVR · VLAN",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p19",
    "cat": "Bac pro",
    "title": "Téléphonie sur IP",
    "desc": "Un standard téléphonique logiciel sur un serveur, un compte par poste, des téléphones IP et la messagerie vocale.",
    "tech": "IPBX · SIP · téléphones IP",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p20",
    "cat": "Bac pro",
    "title": "Premier serveur Windows",
    "desc": "Une salle de 12 postes : domaine Active Directory, comptes élèves, DHCP et dossiers partagés par classe.",
    "tech": "Windows Server · AD · DHCP · partages",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p21",
    "cat": "Bac pro",
    "title": "Atelier maintenance de PC",
    "desc": "Diagnostic des pannes, remplacement de composants, passage au SSD, réinstallation, et une fiche d'intervention pour chaque PC.",
    "tech": "matériel PC · SSD · Windows",
    "image": "",
    "pages": 0,
    "files": [],
    "links": []
  },
  {
    "id": "p22",
    "cat": "Personnel",
    "title": "sysadmin-toolbox",
    "desc": "Un module PowerShell avec mes commandes de tous les jours : disques, redémarrages en attente, services, ports, certificats.",
    "tech": "PowerShell",
    "image": "",
    "pages": 0,
    "files": [],
    "links": [
      [
        "Voir sur GitHub",
        "https://github.com/B2ZO0/sysadmin-toolbox"
      ]
    ]
  },
  {
    "id": "p23",
    "cat": "Personnel",
    "title": "ad-audit-report",
    "desc": "Un script PowerShell en lecture seule qui fait le bilan d'un Active Directory : comptes inactifs, mots de passe qui n'expirent jamais, groupes à privilèges.",
    "tech": "PowerShell · Active Directory",
    "image": "",
    "pages": 0,
    "files": [],
    "links": [
      [
        "Voir sur GitHub",
        "https://github.com/B2ZO0/ad-audit-report"
      ]
    ]
  },
  {
    "id": "p24",
    "cat": "Personnel",
    "title": "Challenges Root-Me",
    "desc": "M'entraîner à la sécurité de façon légale : réseau, web, systèmes, analyse de captures réseau.",
    "tech": "Root-Me · Wireshark · Linux",
    "image": "",
    "pages": 0,
    "files": [],
    "links": [
      [
        "Mon profil Root-Me",
        "https://www.root-me.org/B2ZO"
      ]
    ]
  }
];
