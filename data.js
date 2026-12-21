/* Inventaire exhaustif des 26 maquettes Cisco Packet Tracer uniques de Mateo Araujo
 * (30 fichiers trouvés sur le poste, 3 doublons exacts SHA-256 écartés)
 */
const MAQUETTES = [
  {
    id: "14-12-2026",
    title: "Architecture hybride 3 Switchs L3 + Routeur (5 VLANs)",
    file: "14 12 2026.pkt",
    proName: "E5_Situation2_Reseau_5VLAN_L3.pkt",
    ext: "pkt",
    date: "2026-12-14",
    displayDate: "14/12/2026 · 17:38",
    sizeBytes: 85585,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "14-12-2026.txt",
    tags: ["L3", "RIPv2", "DHCP", "VLAN"],
    vlans: [2, 3, 4, 5, 6],
    summary: "Interconnexion en chaîne de 3 commutateurs de niveau 3 (sw0 L3, sw1 L3, sw2 L3), 2 switchs L2 et un routeur R0 en Router-on-a-Stick. Relais DHCP centralisé vers 192.168.2.1 et routage dynamique RIPv2.",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 2 / VLAN 3", ip: "192.168.2.254 / .3.254 (/24)", note: "Relay → 192.168.2.1" },
      { device: "sw0 L3 ↔ sw1 L3", iface: "g0/2 ↔ g0/2", ip: "1.1.1.1 ↔ 1.1.1.2 (/24)", note: "Lien routé no switchport" },
      { device: "sw1 L3", iface: "VLAN 4", ip: "192.168.4.254/24", note: "Relay → 192.168.2.1" },
      { device: "sw1 L3 ↔ sw2 L3", iface: "g0/1 ↔ g0/1", ip: "1.1.2.1 ↔ 1.1.2.2 (/24)", note: "Lien routé no switchport" },
      { device: "sw2 L3", iface: "VLAN 5", ip: "192.168.5.254/24", note: "Relay → 192.168.2.1" },
      { device: "sw2 L3 ↔ R0", iface: "g0/2 ↔ g0/0", ip: "1.1.3.1 ↔ 1.1.3.2 (/24)", note: "Lien routé inter-site" },
      { device: "R0", iface: "g0/1.6 (dot1Q 6)", ip: "192.168.6.254/24", note: "Relay → 192.168.2.1" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 2", x: 60, y: 125 },
        { id: "srv", type: "server", label: "DHCP", sub: ".2.1", x: 60, y: 42 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: "V2/V3", x: 155, y: 125 },
        { id: "l31", type: "l3", label: "sw1 L3", sub: "V4", x: 265, y: 125 },
        { id: "l32", type: "l3", label: "sw2 L3", sub: "V5", x: 375, y: 125 },
        { id: "r0", type: "router", label: "R0", sub: ".6.254", x: 485, y: 125 },
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 6", x: 565, y: 125 }
      ],
      links: [
        { a: "srv", b: "sw0", kind: "access" },
        { a: "sw0", b: "l30", kind: "trunk", label: "trunk" },
        { a: "l30", b: "l31", kind: "routed", label: "1.1.1.0" },
        { a: "l31", b: "l32", kind: "routed", label: "1.1.2.0" },
        { a: "l32", b: "r0", kind: "routed", label: "1.1.3.0" },
        { a: "r0", b: "sw1", kind: "trunk", label: "dot1Q" }
      ]
    },
    cli: `! sw0 L3 (extrait principal)
ip routing
vlan 2
vlan 3
interface vlan 2
 ip address 192.168.2.254 255.255.255.0
 ip helper-address 192.168.2.1
interface vlan 3
 ip address 192.168.3.254 255.255.255.0
 ip helper-address 192.168.2.1
interface g0/2
 no switchport
 ip address 1.1.1.1 255.255.255.0
router rip
 version 2
 network 192.168.2.0
 network 192.168.3.0
 network 192.168.4.0
 network 192.168.5.0
 network 192.168.6.0
 network 1.1.1.0
 network 1.1.2.0
 network 1.1.3.0

! sw1 L3 / sw2 L3 : VLAN 4 (.4.254) et VLAN 5 (.5.254), liens 1.1.1.2, 1.1.2.1/2, 1.1.3.1

! R0
interface g0/0
 ip address 1.1.3.2 255.255.255.0
 no shutdown
interface g0/1.6
 encapsulation dot1Q 6
 ip address 192.168.6.254 255.255.255.0
 ip helper-address 192.168.2.1`
  },
  {
    id: "kkkkkkkk-21-12",
    title: "Maquette du 21/12/2026 (session 1)",
    file: "kkkkkkkk.pkt",
    proName: "TP_2026-12-21_Maquette_session1.pkt",
    ext: "pkt",
    date: "2026-12-21",
    displayDate: "21/12/2026 · 11:32",
    sizeBytes: 69248,
    origin: "Desktop",
    status: "raw",
    tags: ["À documenter"],
    summary: "Première sauvegarde enregistrée sur le Bureau le 21 décembre 2026 (nom provisoire). Fichier chiffré Packet Tracer 9.0.1 prêt à être ouvert ou renommé pour l'archivage E5.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "tp-30-11-2026",
    title: "TP 30/11 — 3 Routeurs, 3 Switchs & Trunk filtré",
    file: "TP 30 11 2026.pkt",
    proName: "TP_2026-11-30_3_Routeurs_Trunk_filtre.pkt",
    ext: "pkt",
    date: "2026-12-11",
    displayDate: "11/12/2026 · 14:27",
    sizeBytes: 79592,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "TP 30-11-2026.txt",
    tags: ["RIPv2", "DHCP", "VLAN"],
    vlans: [2, 3, 4],
    summary: "Topologie à 3 routeurs (R0, R1, R2) et 3 switchs gérant les VLANs 2, 3 et 4 avec ajout explicite du VLAN 3 sur les trunks (allowed vlan add 3), relais DHCP vers 192.168.3.1 et RIPv2.",
    addressing: [
      { device: "R0", iface: "g0/1.2 / g0/1.3", ip: "192.168.2.254 / .3.254 (/24)", note: "Relay → 192.168.3.1" },
      { device: "R0 ↔ R1", iface: "g0/0 ↔ g0/0", ip: "1.1.1.1 ↔ 1.1.1.2 (/24)", note: "RIPv2" },
      { device: "R1 ↔ R2", iface: "g0/1 ↔ g0/1", ip: "1.1.2.1 ↔ 1.1.2.2 (/24)", note: "RIPv2" },
      { device: "R2", iface: "g0/0.4 (dot1Q 4)", ip: "192.168.4.254/24", note: "Relay → 192.168.3.1" }
    ],
    topology: {
      nodes: [
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 3", x: 75, y: 45 },
        { id: "srv", type: "server", label: "DHCP", sub: ".3.1", x: 75, y: 128 },
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 2", x: 195, y: 88 },
        { id: "r0", type: "router", label: "R0", sub: "V2/V3", x: 300, y: 88 },
        { id: "r1", type: "router", label: "R1", sub: "transit", x: 405, y: 88 },
        { id: "r2", type: "router", label: "R2", sub: "V4", x: 505, y: 88 },
        { id: "sw2", type: "switch", label: "sw2", sub: "VLAN 4", x: 585, y: 88 }
      ],
      links: [
        { a: "sw1", b: "srv", kind: "access" },
        { a: "sw1", b: "sw0", kind: "trunk", label: "trunk V3" },
        { a: "sw0", b: "r0", kind: "trunk", label: "dot1Q" },
        { a: "r0", b: "r1", kind: "routed", label: "1.1.1.0" },
        { a: "r1", b: "r2", kind: "routed", label: "1.1.2.0" },
        { a: "r2", b: "sw2", kind: "trunk", label: "dot1Q 4" }
      ]
    },
    cli: `! sw0
vlan 2
vlan 3
int f0/1
 switchport mode access
 switchport access vlan 2
int range g0/1-2
 switchport trunk allowed vlan add 3

! R0
int g0/1.2
 encapsulation dot1Q 2
 ip address 192.168.2.254 255.255.255.0
 ip helper-address 192.168.3.1
int g0/1.3
 encapsulation dot1Q 3
 ip address 192.168.3.254 255.255.255.0
 ip helper-address 192.168.3.1
router rip
 version 2
 network 192.168.2.0
 network 192.168.3.0
 network 192.168.4.0
 network 1.1.1.0
 network 1.1.2.0`
  },
  {
    id: "7-12-2026-2",
    title: "Synthèse 07/12 (v2) — 2 Switchs L3, 3 L2 & Routeur R0",
    file: "7 12 2026 - 2.pkt",
    proName: "E6_InterVLAN_SwitchL3_Router-on-a-Stick.pkt",
    ext: "pkt",
    date: "2026-12-07",
    displayDate: "07/12/2026 · 14:53",
    sizeBytes: 92394,
    origin: "Downloads",
    status: "doc",
    sourceNote: "7-12-2026 2.txt",
    tags: ["L3", "RIPv2", "DHCP", "VLAN"],
    vlans: [7, 8, 9, 10, 20],
    summary: "Maquette retenue pour l'épreuve E6 : 2 switchs multicouches, un routeur en Router-on-a-Stick (VLANs 9 et 10), 3 switchs d'accès en trunk, un VLAN 20 avec borne Wi-Fi et sniffer, RIPv2 et un serveur DHCP unique (192.168.7.1) pour les 5 VLAN.",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 7", ip: "192.168.7.254/24", note: "Relay → 192.168.7.1" },
      { device: "sw0 L3 ↔ sw1 L3", iface: "g0/2 ↔ g0/2", ip: "1.1.1.1 ↔ 1.1.1.2 (/24)", note: "Lien routé" },
      { device: "sw1 L3", iface: "VLAN 8 / VLAN 20", ip: "192.168.8.254 / .20.254 (/24)", note: "Relay → 192.168.7.1" },
      { device: "sw1 L3 ↔ R0", iface: "g0/1 ↔ g0/1", ip: "1.1.2.1 ↔ 1.1.2.2 (/24)", note: "Lien routé" },
      { device: "R0", iface: "g0/0.9 / g0/0.10", ip: "192.168.9.254 / .10.254 (/24)", note: "Relay → 192.168.7.1" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 7", x: 65, y: 120 },
        { id: "srv", type: "server", label: "DHCP", sub: ".7.1", x: 65, y: 40 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: "V7", x: 170, y: 120 },
        { id: "l31", type: "l3", label: "sw1 L3", sub: "V8/V20", x: 295, y: 120 },
        { id: "r0", type: "router", label: "R0", sub: "V9/V10", x: 420, y: 120 },
        { id: "sw1", type: "switch", label: "sw1", sub: "V9/V10", x: 520, y: 78 },
        { id: "sw2", type: "switch", label: "sw2", sub: "V10", x: 585, y: 148 }
      ],
      links: [
        { a: "srv", b: "sw0", kind: "access" },
        { a: "sw0", b: "l30", kind: "trunk", label: "trunk" },
        { a: "l30", b: "l31", kind: "routed", label: "1.1.1.0" },
        { a: "l31", b: "r0", kind: "routed", label: "1.1.2.0" },
        { a: "r0", b: "sw1", kind: "trunk", label: "dot1Q" },
        { a: "sw1", b: "sw2", kind: "trunk", label: "trunk" }
      ]
    },
    cli: `! sw1 L3 (extrait)
ip routing
vlan 8
vlan 20
int g0/2
 no switchport
 ip address 1.1.1.2 255.255.255.0
int g0/1
 no switchport
 ip address 1.1.2.1 255.255.255.0
int vlan 8
 ip address 192.168.8.254 255.255.255.0
 ip helper-address 192.168.7.1
int vlan 20
 ip address 192.168.20.254 255.255.255.0
 ip helper-address 192.168.7.1

! R0
int g0/0.9
 encapsulation dot1Q 9
 ip address 192.168.9.254 255.255.255.0
 ip helper-address 192.168.7.1
int g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.254 255.255.255.0
 ip helper-address 192.168.7.1`
  },
  {
    id: "7-12-2026",
    title: "TP 07/12 (v1) — 2 Switchs L3 (VLANs 7 & 8)",
    file: "7 12 2026.pkt",
    proName: "TP_2026-12-07_Switchs_L3_VLAN7-8.pkt",
    ext: "pkt",
    date: "2026-12-07",
    displayDate: "07/12/2026 · 12:01",
    sizeBytes: 75463,
    origin: "Downloads",
    status: "doc",
    sourceNote: "7-12-2026.txt",
    tags: ["L3", "RIPv2", "DHCP", "VLAN"],
    vlans: [7, 8],
    summary: "Première étape du TP du 07/12 : deux switchs L3 (sw0 L3, sw1 L3) reliés en lien routé 1.1.1.0/24, avec VLAN 7 et serveur DHCP sur sw0 et VLAN 8 sur sw1 avec relais DHCP.",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 7", ip: "192.168.7.254/24", note: "Passerelle VLAN 7" },
      { device: "sw0 L3 ↔ sw1 L3", iface: "g0/2 ↔ g0/2", ip: "1.1.1.1 ↔ 1.1.1.2 (/24)", note: "Lien routé RIPv2" },
      { device: "sw1 L3", iface: "VLAN 8", ip: "192.168.8.254/24", note: "Relay → 192.168.7.1" }
    ],
    topology: {
      nodes: [
        { id: "srv", type: "server", label: "DHCP", sub: ".7.1", x: 90, y: 88 },
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 7", x: 210, y: 88 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: ".7.254", x: 345, y: 88 },
        { id: "l31", type: "l3", label: "sw1 L3", sub: ".8.254", x: 505, y: 88 }
      ],
      links: [
        { a: "srv", b: "sw0", kind: "access" },
        { a: "sw0", b: "l30", kind: "trunk", label: "trunk" },
        { a: "l30", b: "l31", kind: "routed", label: "1.1.1.0/24" }
      ]
    },
    cli: `! sw0 L3
ip routing
int vlan 7
 ip address 192.168.7.254 255.255.255.0
int g0/2
 no switchport
 ip address 1.1.1.1 255.255.255.0
router rip
 version 2
 network 192.168.7.0
 network 192.168.8.0
 network 1.1.1.0

! sw1 L3
ip routing
vlan 8
int vlan 8
 ip address 192.168.8.254 255.255.255.0
 ip helper-address 192.168.7.1`
  },
  {
    id: "netess-ch8-pka",
    title: "NetEss 1.0 — Chapitre 8 (PTMO2)",
    file: "i287364v1n2_NetEss_1.0_Ch8_PTMO2.pka_fr-FR_1f3d64ee-73b9-4a51-ac12-fae6f8904b78.pka",
    proName: "Cisco_NetEss_Chapitre8_PTMO2.pka",
    ext: "pka",
    date: "2026-11-27",
    displayDate: "27/11/2026 · 14:20",
    sizeBytes: 508726,
    origin: "Downloads",
    status: "pka",
    tags: ["PKA", "NetAcad"],
    summary: "Activité guidée Cisco Networking Academy (Networking Essentials 1.0, Chapitre 8 — PTMO2) en version française.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "16-11-2026",
    title: "E5 · Architecture DHCP multi-VLAN (3 Switchs L3)",
    file: "E5_INSTA_DHCP_Multi_VLAN_L3.pkt",
    proName: "E5_INSTA_DHCP_Multi_VLAN_L3.pkt",
    ext: "pkt",
    date: "2026-11-16",
    displayDate: "16/11/2026 · 14:58",
    sizeBytes: 74906,
    origin: "Desktop\\cours\\informatique\\packet tracer\\16-11-2026.pkt",
    status: "doc",
    sourceNote: "16 11 2026.txt",
    tags: ["E5", "L3", "RIPv2", "DHCP", "VLAN"],
    vlans: [10, 11, 12],
    summary: "Architecture de référence retenue pour l'épreuve E5 (BTS blanc) : 3 commutateurs multicouches interconnectés en /30 (172.16.0.252/30 et 172.16.10.252/30), RIPv2 et relais DHCP centralisé vers 192.168.10.10 (VLANs 10, 11, 12). Fichier renommé pour la présentation (source : 16-11-2026.pkt).",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 10 (f0/1–5)", ip: "192.168.10.254/24", note: "Serveur DHCP 192.168.10.10" },
      { device: "sw0 L3 ↔ sw1 L3", iface: "g0/1 ↔ g0/1", ip: "172.16.0.254 ↔ .253 (/30)", note: "Lien point-à-point RIPv2" },
      { device: "sw1 L3", iface: "VLAN 11 (f0/1)", ip: "192.168.11.254/24", note: "Relay → 192.168.10.10" },
      { device: "sw1 L3 ↔ sw2 L3", iface: "g0/2 ↔ g0/2", ip: "172.16.10.253 ↔ .254 (/30)", note: "Lien point-à-point RIPv2" },
      { device: "sw2 L3", iface: "VLAN 12 (f0/1)", ip: "192.168.12.254/24", note: "Relay → 192.168.10.10" }
    ],
    topology: {
      nodes: [
        { id: "srv", type: "server", label: "DHCP", sub: ".10.10", x: 75, y: 74 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: "V10 .254", x: 205, y: 74 },
        { id: "pc0", type: "pc", label: "VLAN 10", sub: ".10.0/24", x: 205, y: 146 },
        { id: "l31", type: "l3", label: "sw1 L3", sub: "V11 .254", x: 375, y: 74 },
        { id: "pc1", type: "pc", label: "VLAN 11", sub: ".11.0/24", x: 375, y: 146 },
        { id: "l32", type: "l3", label: "sw2 L3", sub: "V12 .254", x: 540, y: 74 },
        { id: "pc2", type: "pc", label: "VLAN 12", sub: ".12.0/24", x: 540, y: 146 }
      ],
      links: [
        { a: "srv", b: "l30", kind: "access", label: "Fa0/1-5" },
        { a: "l30", b: "pc0", kind: "access" },
        { a: "l30", b: "l31", kind: "routed", label: "172.16.0.252/30" },
        { a: "l31", b: "pc1", kind: "access" },
        { a: "l31", b: "l32", kind: "routed", label: "172.16.10.252/30" },
        { a: "l32", b: "pc2", kind: "access" }
      ]
    },
    cli: `! sw0 L3
ip routing
vlan 10
vlan 11
vlan 12
interface vlan 10
 ip address 192.168.10.254 255.255.255.0
int g0/1
 no switchport
 ip address 172.16.0.254 255.255.255.252
router rip
 version 2
 network 192.168.10.0
 network 192.168.11.0
 network 192.168.12.0
 network 172.16.0.0
 network 172.16.10.0

! sw1 L3 / sw2 L3 : VLAN 11 et 12 avec ip helper-address 192.168.10.10`
  },
  {
    id: "wifi-router-pka",
    title: "Configuration d'un routeur et d'un client sans fil",
    file: "Configuration d'un routeur et d'un client sans fil.pka",
    proName: "Cisco_Lab_Routeur_Client_sans_fil.pka",
    ext: "pka",
    date: "2026-11-16",
    displayDate: "16/11/2026 · 10:57",
    sizeBytes: 5671892,
    origin: "Downloads",
    status: "pka",
    tags: ["PKA", "NetAcad", "Wi-Fi"],
    summary: "Activité pratique Cisco NetAcad dédiée au déploiement d'un routeur sans fil (SSID, sécurité Wi-Fi) et à la connexion de clients.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "16-11-26-dl",
    title: "TP 16/11 — Fichier de départ (Downloads)",
    file: "16 11 26.pkt",
    proName: "TP_2026-11-16_Fichier_de_depart.pkt",
    ext: "pkt",
    date: "2026-11-16",
    displayDate: "16/11/2026 · 09:46",
    sizeBytes: 71182,
    origin: "Downloads",
    status: "raw",
    tags: ["À documenter"],
    summary: "Version initiale téléchargée en début de séance du 16/11/2026 (distincte de E5_INSTA_DHCP_Multi_VLAN_L3.pkt par son empreinte SHA-256). Binaire chiffré Packet Tracer 9.0.1.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "tp-9-11-2026",
    title: "TP 09/11 — Switch L2 + 2 Switchs L3 (VLANs 10–13)",
    file: "TP 9-11-2026.pkt",
    proName: "TP_2026-11-09_Switchs_L3_VLAN10-13.pkt",
    ext: "pkt",
    date: "2026-11-09",
    displayDate: "09/11/2026 · 17:54",
    sizeBytes: 71575,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "8-11-2026.txt",
    tags: ["L3", "RIPv2", "DHCP", "VLAN"],
    vlans: [10, 11, 12, 13],
    summary: "Architecture multi-VLAN avec sw0 (accès VLANs 10, 11, 13 en trunk vers sw0 L3) et sw1 L3 hébergeant le VLAN 12 et le serveur DHCP 192.168.12.1. Routage dynamique RIPv2.",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 10 / 11 / 13", ip: "192.168.10 / .11 / .13.254 (/24)", note: "Relay → 192.168.12.1" },
      { device: "sw0 L3 ↔ sw1 L3", iface: "g0/1 ↔ g0/1", ip: "1.1.1.1 ↔ 1.1.1.2 (/8)", note: "Lien routé RIPv2" },
      { device: "sw1 L3", iface: "VLAN 12", ip: "192.168.12.254/24", note: "Serveur DHCP .12.1" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "V10/11/13", x: 105, y: 88 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: "SVI x3", x: 265, y: 88 },
        { id: "l31", type: "l3", label: "sw1 L3", sub: "VLAN 12", x: 430, y: 88 },
        { id: "srv", type: "server", label: "DHCP", sub: ".12.1", x: 555, y: 88 }
      ],
      links: [
        { a: "sw0", b: "l30", kind: "trunk", label: "trunk" },
        { a: "l30", b: "l31", kind: "routed", label: "1.1.1.0/8" },
        { a: "l31", b: "srv", kind: "access" }
      ]
    },
    cli: `! sw0 L3
ip routing
vlan 10
vlan 11
vlan 12
vlan 13
int vlan 10
 ip address 192.168.10.254 255.255.255.0
 ip helper-address 192.168.12.1
int vlan 11
 ip address 192.168.11.254 255.255.255.0
 ip helper-address 192.168.12.1
int vlan 13
 ip address 192.168.13.254 255.255.255.0
 ip helper-address 192.168.12.1
int g0/1
 no switchport
 ip address 1.1.1.1 255.0.0.0
router rip
 version 2
 network 192.168.10.0
 network 192.168.11.0
 network 192.168.12.0
 network 192.168.13.0
 network 1.0.0.0`
  },
  {
    id: "mission-e5",
    title: "Prototype initial DHCP (v1 — LAN simple)",
    file: "Mission E5.pkt",
    proName: "E5_Prototype_DHCP_LAN.pkt",
    ext: "pkt",
    date: "2026-11-09",
    displayDate: "09/11/2026 · 14:05",
    sizeBytes: 61786,
    origin: "Desktop",
    status: "doc",
    sourceNote: "Prototype v1 (archivé)",
    tags: ["DHCP"],
    summary: "Première étape de validation unitaire du service DHCP avant le passage à l'architecture multi-VLAN E5 (E5_INSTA_DHCP_Multi_VLAN_L3.pkt) : 1 serveur DHCP (192.168.1.1/24), 1 switch 2960-24TT et 2 PC portables (ping 192.168.1.12 OK).",
    addressing: [
      { device: "Server0", iface: "FastEthernet0", ip: "192.168.1.1/24", note: "Service DHCP pool LAN" },
      { device: "Plage DHCP", iface: "Pool LAN", ip: "192.168.1.10 → .100", note: "Max 91 utilisateurs" },
      { device: "Laptop0 / Laptop1", iface: "FastEthernet0", ip: "Automatique (DHCP)", note: "Ping .1.12 : 0% perte" }
    ],
    topology: {
      nodes: [
        { id: "srv", type: "server", label: "Server0", sub: "DHCP .1.1", x: 145, y: 92 },
        { id: "sw0", type: "switch", label: "Switch0", sub: "2960-24TT", x: 325, y: 50 },
        { id: "l0", type: "pc", label: "Laptop0", sub: "DHCP", x: 285, y: 142 },
        { id: "l1", type: "pc", label: "Laptop1", sub: "DHCP .1.12", x: 445, y: 142 }
      ],
      links: [
        { a: "srv", b: "sw0", kind: "access", label: "Fa0/1" },
        { a: "l0", b: "sw0", kind: "access", label: "Fa0/3" },
        { a: "l1", b: "sw0", kind: "access", label: "Fa0/2" }
      ]
    },
    cli: `! Configuration réalisée via l'interface graphique Packet Tracer (Server0 > Services > DHCP)
Pool Name        : LAN
Start IP Address : 192.168.1.10
End IP Address   : 192.168.1.100
Subnet Mask      : 255.255.255.0
Max Users        : 91
(serverPool bloqué à 192.168.1.255)

! Test de validation depuis Laptop0
C:\\> ping 192.168.1.12
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)`
  },
  {
    id: "2-11-2026-tp2",
    title: "TP 02/11 (TP 2) — L3 + L2 + Routeur R0 (VLANs 2 à 6)",
    file: "2-11-2026 TP 2.pkt",
    proName: "TP_2026-11-02_TP2_L3_Routeur_VLAN2-6.pkt",
    ext: "pkt",
    date: "2026-11-02",
    displayDate: "02/11/2026 · 17:55",
    sizeBytes: 84888,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "2-11-2026.txt (TP 2)",
    tags: ["L3", "RIPv2", "DHCP", "VLAN"],
    vlans: [2, 3, 4, 5, 6],
    summary: "Architecture complète mêlant SVI sur sw0 L3 (VLANs 2, 4, 5, 6) et sous-interface dot1Q sur R0 (VLAN 3). Commutation trunk multi-switchs et relais DHCP centralisé vers 192.168.6.1.",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 2 / 4 / 5 / 6", ip: "192.168.2/.4/.5/.6.254", note: "Relay → 192.168.6.1" },
      { device: "sw0 L3 ↔ R0", iface: "g0/1 ↔ g0/1", ip: "1.1.1.1 ↔ 1.1.1.2 (/8)", note: "Lien routé RIPv2" },
      { device: "R0", iface: "g0/0.3 (dot1Q 3)", ip: "192.168.3.254/24", note: "Relay → 192.168.6.1" }
    ],
    topology: {
      nodes: [
        { id: "sw2", type: "l3", label: "sw2 L3", sub: "V4/V5", x: 75, y: 88 },
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 6", x: 195, y: 88 },
        { id: "srv", type: "server", label: "DHCP", sub: ".6.1", x: 195, y: 152 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: "V2/4/5/6", x: 325, y: 88 },
        { id: "r0", type: "router", label: "R0", sub: "VLAN 3", x: 465, y: 88 },
        { id: "sw1", type: "l3", label: "sw1 L3", sub: "VLAN 3", x: 575, y: 88 }
      ],
      links: [
        { a: "sw2", b: "sw0", kind: "trunk", label: "trunk" },
        { a: "sw0", b: "srv", kind: "access" },
        { a: "sw0", b: "l30", kind: "trunk", label: "trunk" },
        { a: "l30", b: "r0", kind: "routed", label: "1.1.1.0/8" },
        { a: "r0", b: "sw1", kind: "trunk", label: "dot1Q 3" }
      ]
    },
    cli: `! sw0 L3 (extrait)
ip routing
int vlan 2
 ip address 192.168.2.254 255.255.255.0
 ip helper-address 192.168.6.1
int vlan 4 / 5 / 6
 ip helper-address 192.168.6.1
int g0/1
 no switchport
 ip address 1.1.1.1 255.0.0.0
router rip
 version 2
 network 192.168.2.0 .. 192.168.6.0
 network 1.0.0.0

! R0
int g0/0.3
 encapsulation dot1Q 3
 ip address 192.168.3.254 255.255.255.0
 ip helper-address 192.168.6.1`
  },
  {
    id: "tp-2-11-2026-mid",
    title: "TP 02/11 — Version intermédiaire",
    file: "TP 2-11-2026.pkt",
    proName: "TP_2026-11-02_Version_intermediaire.pkt",
    ext: "pkt",
    date: "2026-11-02",
    displayDate: "02/11/2026 · 14:51",
    sizeBytes: 74028,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "raw",
    tags: ["À documenter"],
    summary: "Sauvegarde intermédiaire enregistrée entre le TP 1 (OSPF) et le TP 2 (RIPv2 multi-L3) du 02/11/2026. Binaire chiffré Packet Tracer 9.0.1.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "2-11-2026-tp1",
    title: "TP 02/11 (TP 1) — Switchs L3 & Routage OSPF",
    file: "2 11 2026 TP 1.pkt",
    proName: "TP_2026-11-02_TP1_Switchs_L3_OSPF.pkt",
    ext: "pkt",
    date: "2026-11-02",
    displayDate: "02/11/2026 · 14:38",
    sizeBytes: 72079,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "2-11-2026.txt (TP 1)",
    tags: ["L3", "OSPF", "DHCP", "VLAN"],
    vlans: [2, 3, 4],
    summary: "Seule maquette configurée en routage dynamique OSPF (processus 1, area 0) : deux commutateurs multicouches reliés par un lien /30 (172.16.0.252/30), SVI VLAN 2, 3, 4 et relais DHCP vers 192.168.4.10.",
    addressing: [
      { device: "sw0 L3", iface: "VLAN 4", ip: "192.168.4.254/24", note: "Serveur DHCP .4.10" },
      { device: "sw0 L3 ↔ sw1 L3", iface: "g0/1 ↔ g0/1", ip: "172.16.0.254 ↔ .253 (/30)", note: "OSPF area 0" },
      { device: "sw1 L3", iface: "VLAN 2 / VLAN 3", ip: "192.168.2.254 / .3.254 (/24)", note: "Relay → 192.168.4.10" }
    ],
    topology: {
      nodes: [
        { id: "srv", type: "server", label: "DHCP", sub: ".4.10", x: 105, y: 88 },
        { id: "l30", type: "l3", label: "sw0 L3", sub: "VLAN 4", x: 250, y: 88 },
        { id: "l31", type: "l3", label: "sw1 L3", sub: "V2 / V3", x: 430, y: 88 },
        { id: "pc", type: "pc", label: "Clients", sub: "V2/V3", x: 555, y: 88 }
      ],
      links: [
        { a: "srv", b: "l30", kind: "access" },
        { a: "l30", b: "l31", kind: "routed", label: "OSPF · 172.16.0.252/30" },
        { a: "l31", b: "pc", kind: "access" }
      ]
    },
    cli: `! sw0 L3
ip routing
vlan 2
vlan 3
vlan 4
int g0/1
 no switchport
 ip address 172.16.0.254 255.255.255.252
interface vlan 4
 ip address 192.168.4.254 255.255.255.0
router ospf 1
 network 172.16.0.0 0.0.255.255 area 0
 network 192.168.0.0 0.0.255.255 area 0

! sw1 L3 : VLAN 2 et 3 avec ip helper-address 192.168.4.10`
  },
  {
    id: "26-10-26-dl",
    title: "TP 26/10 — Variante / suite (Downloads)",
    file: "26 10 26 - 1 (suite-dl).pkt",
    proName: "TP_2026-10-26_InterVLAN_suite.pkt",
    ext: "pkt",
    date: "2026-10-26",
    displayDate: "26/10/2026 · 16:38",
    sizeBytes: 73798,
    origin: "Downloads (fichier original : 26 10 26 - 1.pkt)",
    status: "raw",
    tags: ["À documenter"],
    summary: "Copie distincte (hash SHA-256 différent) sauvegardée plus tard dans la journée du 26/10/2026 dans Téléchargements. Renommée localement pour éviter l'écrasement de la version du dossier packet tracer.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "26-10-26-1",
    title: "TP 26/10 — Inter-VLAN (VLANs 8 & 9) & Relais DHCP",
    file: "26 10 26 - 1.pkt",
    proName: "TP_2026-10-26_InterVLAN_Relais_DHCP.pkt",
    ext: "pkt",
    date: "2026-10-26",
    displayDate: "26/10/2026 · 12:23",
    sizeBytes: 73632,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "26 10 2026.txt",
    tags: ["RIPv2", "DHCP", "VLAN"],
    vlans: [8, 9],
    summary: "Deux sites reliés par les routeurs R0 et R1 (1.1.1.0/8) avec sous-interfaces 802.1Q pour les VLANs 8 et 9, relais DHCP vers 192.168.8.2 et RIPv2.",
    addressing: [
      { device: "R0", iface: "g0/0.8 (dot1Q 8)", ip: "192.168.8.254/24", note: "Relay → 192.168.8.2" },
      { device: "R0 ↔ R1", iface: "g0/1 ↔ g0/1", ip: "1.1.1.1 ↔ 1.1.1.2 (/8)", note: "Lien RIPv2" },
      { device: "R1", iface: "g0/0.9 (dot1Q 9)", ip: "192.168.9.254/24", note: "Relay → 192.168.8.2" }
    ],
    topology: {
      nodes: [
        { id: "srv", type: "server", label: "DHCP", sub: ".8.2", x: 75, y: 88 },
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 8", x: 185, y: 88 },
        { id: "r0", type: "router", label: "R0", sub: ".8.254", x: 300, y: 88 },
        { id: "r1", type: "router", label: "R1", sub: ".9.254", x: 430, y: 88 },
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 9", x: 545, y: 88 }
      ],
      links: [
        { a: "srv", b: "sw0", kind: "access" },
        { a: "sw0", b: "r0", kind: "trunk", label: "dot1Q 8" },
        { a: "r0", b: "r1", kind: "routed", label: "1.1.1.0/8" },
        { a: "r1", b: "sw1", kind: "trunk", label: "dot1Q 9" }
      ]
    },
    cli: `! R0
int g0/0.8
 encapsulation dot1Q 8
 ip address 192.168.8.254 255.255.255.0
 ip helper-address 192.168.8.2
int g0/1
 ip address 1.1.1.1 255.0.0.0
router rip
 version 2
 network 192.168.8.0
 network 192.168.9.0
 network 1.0.0.0`
  },
  {
    id: "19-10-26-2",
    title: "TP 19/10 (TP 2) — 3 Routeurs (VLANs 20, 21, 22)",
    file: "19 10 26 - 2.pkt",
    proName: "TP_2026-10-19_TP2_3_Routeurs.pkt",
    ext: "pkt",
    date: "2026-10-22",
    displayDate: "22/10/2026 · 13:48",
    sizeBytes: 78949,
    origin: "Desktop\\cours\\informatique\\packet tracer (+ doublon Downloads)",
    status: "doc",
    sourceNote: "TP 19-10-2026.txt (TP 2)",
    tags: ["RIPv2", "DHCP", "VLAN"],
    vlans: [20, 21, 22],
    summary: "Trois sites en ligne (R0, R1, R2) portant respectivement les VLANs 20, 21 et 22, interconnectés via 1.1.1.0/8 et 2.1.1.0/8. Relais DHCP unique vers 192.168.20.2.",
    addressing: [
      { device: "R0", iface: "g0/0.20 (dot1Q 20)", ip: "192.168.20.254/24", note: "Relay → 192.168.20.2" },
      { device: "R0 ↔ R1", iface: "g0/1 ↔ g0/1", ip: "1.1.1.1 ↔ 1.1.1.2 (/8)", note: "RIPv2" },
      { device: "R1", iface: "g0/0.21 (dot1Q 21)", ip: "192.168.21.254/24", note: "Relay → 192.168.20.2" },
      { device: "R1 ↔ R2", iface: "g0/2 ↔ g0/2", ip: "2.1.1.2 ↔ 2.1.1.1 (/8)", note: "RIPv2" },
      { device: "R2", iface: "g0/0.22 (dot1Q 22)", ip: "192.168.22.254/24", note: "Relay → 192.168.20.2" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 20", x: 100, y: 132 },
        { id: "r0", type: "router", label: "R0", sub: ".20.254", x: 175, y: 65 },
        { id: "r1", type: "router", label: "R1", sub: ".21.254", x: 320, y: 65 },
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 21", x: 320, y: 142 },
        { id: "r2", type: "router", label: "R2", sub: ".22.254", x: 465, y: 65 },
        { id: "sw2", type: "switch", label: "sw2", sub: "VLAN 22", x: 540, y: 132 }
      ],
      links: [
        { a: "sw0", b: "r0", kind: "trunk", label: "V20" },
        { a: "r0", b: "r1", kind: "routed", label: "1.1.1.0/8" },
        { a: "r1", b: "sw1", kind: "trunk", label: "V21" },
        { a: "r1", b: "r2", kind: "routed", label: "2.1.1.0/8" },
        { a: "r2", b: "sw2", kind: "trunk", label: "V22" }
      ]
    },
    cli: `! R1 (routeur central)
int g0/0.21
 encapsulation dot1Q 21
 ip address 192.168.21.254 255.255.255.0
 ip helper-address 192.168.20.2
int g0/1
 ip address 1.1.1.2 255.0.0.0
int g0/2
 ip address 2.1.1.2 255.0.0.0
router rip
 version 2
 network 192.168.20.0
 network 192.168.21.0
 network 192.168.22.0
 network 1.0.0.0
 network 2.0.0.0`
  },
  {
    id: "tp-3-19-10-2026",
    title: "TP 19/10 (TP 3) — Haute disponibilité HSRP",
    file: "TP 3 19-10-2026.pkt",
    proName: "TP_2026-10-19_TP3_HSRP.pkt",
    ext: "pkt",
    date: "2026-10-19",
    displayDate: "19/10/2026 · 14:37",
    sizeBytes: 67701,
    origin: "Desktop\\cours\\informatique\\packet tracer (+ doublon Packet Tracer saves)",
    status: "doc",
    sourceNote: "TP 19-10-2026.txt (TP 3)",
    tags: ["HSRP", "RIPv2"],
    summary: "Mise en place du protocole Cisco HSRP (Hot Standby Router Protocol) pour la redondance de passerelle par défaut entre deux routeurs R0 et R1 sur les réseaux 192.168.1.0/24 et 192.168.2.0/24.",
    addressing: [
      { device: "R1 (actif)", iface: "fa0/0 / fa0/1", ip: "192.168.1.254 / .2.254", note: "standby 1 / 2" },
      { device: "R0 (secours)", iface: "fa0/0 / fa0/1", ip: "192.168.1.253 / .2.253", note: "standby 1 / 2" },
      { device: "Passerelle virtuelle", iface: "HSRP Grp 1 / 2", ip: "192.168.1.1 / 192.168.2.1", note: "VIP partagée" }
    ],
    topology: {
      nodes: [
        { id: "lan1", type: "pc", label: "LAN 1", sub: ".1.0/24", x: 105, y: 92 },
        { id: "r1", type: "router", label: "R1", sub: ".254", x: 315, y: 46 },
        { id: "r0", type: "router", label: "R0", sub: ".253", x: 315, y: 140 },
        { id: "lan2", type: "pc", label: "LAN 2", sub: ".2.0/24", x: 525, y: 92 }
      ],
      links: [
        { a: "lan1", b: "r1", kind: "routed", label: "VIP .1.1" },
        { a: "lan1", b: "r0", kind: "trunk", label: "HSRP" },
        { a: "r1", b: "lan2", kind: "routed", label: "VIP .2.1" },
        { a: "r0", b: "lan2", kind: "trunk", label: "HSRP" }
      ]
    },
    cli: `! R1 (pair symétrique sur R0 avec .253)
interface fa0/0
 ip address 192.168.1.254 255.255.255.0
 standby 1 ip 192.168.1.1
 no shutdown
interface fa0/1
 ip address 192.168.2.254 255.255.255.0
 standby 2 ip 192.168.2.1
 no shutdown
router rip
 version 2
 network 192.168.1.0
 network 192.168.2.0`
  },
  {
    id: "cours-19-10-2026",
    title: "Cours 19/10 — VLANs 15, 16, 17 & Relais DHCP",
    file: "cours 19-10-2026.pkt",
    proName: "Cours_2026-10-19_Relais_DHCP.pkt",
    ext: "pkt",
    date: "2026-10-19",
    displayDate: "19/10/2026 · 10:47",
    sizeBytes: 74558,
    origin: "Desktop\\cours\\informatique\\packet tracer (+ doublon Packet Tracer saves)",
    status: "doc",
    sourceNote: "TP 19-10-2026.txt (TP 1)",
    tags: ["RIPv2", "DHCP", "VLAN"],
    vlans: [15, 16, 17],
    summary: "Premier cours sur le relais DHCP (ip helper-address) : les VLANs 15 et 16 derrière R0 récupèrent leurs baux IP depuis le serveur DHCP situé dans le VLAN 17 (192.168.17.2) derrière R1.",
    addressing: [
      { device: "R0", iface: "g0/0.15 / g0/0.16", ip: "192.168.15.254 / .16.254", note: "Relay → 192.168.17.2" },
      { device: "R0 ↔ R1", iface: "g0/1 ↔ g0/1", ip: "1.1.1.1 ↔ 1.1.1.2 (/8)", note: "RIPv2" },
      { device: "R1", iface: "g0/0.17 (dot1Q 17)", ip: "192.168.17.254/24", note: "Serveur DHCP .17.2" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "V15/V16", x: 90, y: 88 },
        { id: "r0", type: "router", label: "R0", sub: "relay", x: 220, y: 88 },
        { id: "r1", type: "router", label: "R1", sub: "VLAN 17", x: 365, y: 88 },
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 17", x: 475, y: 88 },
        { id: "srv", type: "server", label: "DHCP", sub: ".17.2", x: 565, y: 88 }
      ],
      links: [
        { a: "sw0", b: "r0", kind: "trunk", label: "dot1Q" },
        { a: "r0", b: "r1", kind: "routed", label: "1.1.1.0/8" },
        { a: "r1", b: "sw1", kind: "trunk", label: "V17" },
        { a: "sw1", b: "srv", kind: "access" }
      ]
    },
    cli: `! R0 (coquille "nztw" corrigée en "network" pour lisibilité)
int g0/0.15
 encapsulation dot1Q 15
 ip address 192.168.15.254 255.255.255.0
 ip helper-address 192.168.17.2
int g0/0.16
 encapsulation dot1Q 16
 ip address 192.168.16.254 255.255.255.0
 ip helper-address 192.168.17.2
router rip
 version 2
 network 192.168.15.0
 network 192.168.16.0
 network 192.168.17.0
 network 1.0.0.0`
  },
  {
    id: "19-10-26-1-dl",
    title: "TP 19/10 — Fichier de départ (Downloads)",
    file: "19 10 26 - 1.pkt",
    proName: "TP_2026-10-19_Fichier_de_depart.pkt",
    ext: "pkt",
    date: "2026-10-19",
    displayDate: "19/10/2026 · 10:41",
    sizeBytes: 74396,
    origin: "Downloads",
    status: "raw",
    tags: ["À documenter"],
    summary: "Version initiale sauvegardée 6 minutes avant Cours_2026-10-19_Relais_DHCP.pkt (hash SHA-256 distinct). Fichier binaire chiffré Packet Tracer 9.0.1.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "tp-12-10-2026",
    title: "TP 12/10 (TP 1) — 3 Switchs, 2 Routeurs (VLANs 2–4)",
    file: "TP 12-10-2026.pkt",
    proName: "TP_2026-10-12_TP1_Switchs_Routeurs.pkt",
    ext: "pkt",
    date: "2026-10-12",
    displayDate: "12/10/2026 · 16:57",
    sizeBytes: 62715,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "cours.txt (CORRECTION TP 1)",
    tags: ["RIPv2", "VLAN"],
    vlans: [2, 3, 4],
    summary: "Correction du TP 1 du 12/10 : trois switchs (sw0/sw1/sw2) portant les VLANs 2, 3 et 4 reliés à deux routeurs (R0, R1) interconnectés en /30 (172.16.0.252/30) avec routage RIPv2.",
    addressing: [
      { device: "R0", iface: "g0/0.2 / g0/1.3", ip: "192.168.2.254 / .3.254", note: "VLAN 2 & VLAN 3" },
      { device: "R0 ↔ R1", iface: "g0/1 ↔ g0/2", ip: "172.16.0.254 ↔ .253 (/30)", note: "Lien RIPv2" },
      { device: "R1", iface: "g0/1.4 (dot1Q 4)", ip: "192.168.4.254/24", note: "VLAN 4" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 2", x: 75, y: 88 },
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 3", x: 180, y: 140 },
        { id: "r0", type: "router", label: "R0", sub: "V2/V3", x: 265, y: 76 },
        { id: "r1", type: "router", label: "R1", sub: "V4", x: 430, y: 76 },
        { id: "sw2", type: "switch", label: "sw2", sub: "VLAN 4", x: 550, y: 76 }
      ],
      links: [
        { a: "sw0", b: "r0", kind: "trunk", label: "V2" },
        { a: "sw1", b: "r0", kind: "trunk", label: "V3" },
        { a: "r0", b: "r1", kind: "routed", label: "172.16.0.252/30" },
        { a: "r1", b: "sw2", kind: "trunk", label: "V4" }
      ]
    },
    cli: `! R0 (coquille "verson" corrigée en "version")
int g0/0.2
 encapsulation dot1Q 2
 ip address 192.168.2.254 255.255.255.0
int g0/1
 ip address 172.16.0.254 255.255.255.252
int g0/1.3
 encapsulation dot1Q 3
 ip address 192.168.3.254 255.255.255.0
router rip
 version 2
 network 172.16.0.0
 network 192.168.2.0
 network 192.168.3.0
 network 192.168.4.0`
  },
  {
    id: "tp-2-12-10-2026",
    title: "TP 12/10 (TP 2) — 3 Routeurs en chaîne (VLANs 5 & 6)",
    file: "TP 2 12-10-2026.pkt",
    proName: "TP_2026-10-12_TP2_Routeurs_en_chaine.pkt",
    ext: "pkt",
    date: "2026-10-12",
    displayDate: "12/10/2026 · 16:57",
    sizeBytes: 60671,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "cours.txt (CORRECTION TP 2)",
    tags: ["RIPv2", "VLAN"],
    vlans: [5, 6],
    summary: "Correction du TP 2 du 12/10 : 3 routeurs (R0 — R1 — R2) reliés par deux liens /30 (172.16.0.0/30 et 172.16.1.0/30), desservant les VLANs 5 et 6 avec RIPv2.",
    addressing: [
      { device: "R0", iface: "g0/0.5 (dot1Q 5)", ip: "192.168.5.254/24", note: "VLAN 5" },
      { device: "R0 ↔ R1", iface: "g0/1 ↔ g0/1", ip: "172.16.0.254 ↔ .253 (/30)", note: "RIPv2" },
      { device: "R1 ↔ R2", iface: "g0/0 ↔ g0/0", ip: "172.16.1.254 ↔ .253 (/30)", note: "RIPv2" },
      { device: "R2", iface: "g0/1.6 (dot1Q 6)", ip: "192.168.6.254/24", note: "VLAN 6" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "VLAN 5", x: 75, y: 88 },
        { id: "r0", type: "router", label: "R0", sub: ".5.254", x: 185, y: 88 },
        { id: "r1", type: "router", label: "R1", sub: "transit", x: 320, y: 88 },
        { id: "r2", type: "router", label: "R2", sub: ".6.254", x: 455, y: 88 },
        { id: "sw1", type: "switch", label: "sw1", sub: "VLAN 6", x: 560, y: 88 }
      ],
      links: [
        { a: "sw0", b: "r0", kind: "trunk", label: "V5" },
        { a: "r0", b: "r1", kind: "routed", label: ".0.252/30" },
        { a: "r1", b: "r2", kind: "routed", label: ".1.252/30" },
        { a: "r2", b: "sw1", kind: "trunk", label: "V6" }
      ]
    },
    cli: `! R1 (routeur central)
int g0/1
 ip address 172.16.0.253 255.255.255.252
 no shutdown
int g0/0
 ip address 172.16.1.254 255.255.255.252
 no shutdown
router rip
 version 2
 network 172.16.0.0
 network 172.16.1.0
 network 192.168.5.0
 network 192.168.6.0`
  },
  {
    id: "12-10-26-2-0",
    title: "TP 12/10 — Sauvegarde 2.0 (Downloads)",
    file: "12 10 26 - 2 0.pkt",
    proName: "TP_2026-10-12_Sauvegarde.pkt",
    ext: "pkt",
    date: "2026-10-12",
    displayDate: "12/10/2026 · 15:52",
    sizeBytes: 60446,
    origin: "Downloads",
    status: "raw",
    tags: ["À documenter"],
    summary: "Sauvegarde de l'après-midi du 12/10/2026 précédant les corrections finales TP_2026-10-12_TP1_Switchs_Routeurs.pkt et TP_2026-10-12_TP2_Routeurs_en_chaine.pkt. Binaire chiffré Packet Tracer 9.0.1.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "cours-12-10",
    title: "Cours 12/10 — Premier routage inter-VLAN & RIPv2",
    file: "cours.pkt",
    proName: "Cours_2026-10-12_InterVLAN_RIPv2.pkt",
    ext: "pkt",
    date: "2026-10-12",
    displayDate: "12/10/2026 · 11:54",
    sizeBytes: 58115,
    origin: "Desktop\\cours\\informatique\\packet tracer",
    status: "doc",
    sourceNote: "cours + TP 1 et 2 du 12-6-2026.txt",
    tags: ["RIPv2", "VLAN"],
    vlans: [10, 11, 12],
    summary: "Base de cours d'octobre 2026 : Router-on-a-Stick sur R0 (VLANs 10 et 11, variante VLAN 2 dans cours.txt), interconnexion vers R1 (172.16.0.0/30) et sous-réseau 192.168.12.0/24 via RIPv2.",
    addressing: [
      { device: "R0", iface: "g0/0.10 / g0/0.11", ip: "192.168.10.254 / .11.254", note: "Router-on-a-Stick" },
      { device: "R0 ↔ R1", iface: "g0/1 ↔ g0/1", ip: "172.16.0.253/30", note: "Lien RIPv2" },
      { device: "R1", iface: "g0/0", ip: "192.168.12.254/24", note: "LAN distant" }
    ],
    topology: {
      nodes: [
        { id: "sw0", type: "switch", label: "sw0", sub: "V10/V11", x: 115, y: 88 },
        { id: "r0", type: "router", label: "R0", sub: "dot1Q", x: 265, y: 88 },
        { id: "r1", type: "router", label: "R1", sub: ".12.254", x: 435, y: 88 },
        { id: "pc", type: "pc", label: "LAN", sub: ".12.0/24", x: 555, y: 88 }
      ],
      links: [
        { a: "sw0", b: "r0", kind: "trunk", label: "trunk" },
        { a: "r0", b: "r1", kind: "routed", label: "172.16.0.252/30" },
        { a: "r1", b: "pc", kind: "access" }
      ]
    },
    cli: `! R0
int g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.254 255.255.255.0
int g0/0.11
 encapsulation dot1Q 11
 ip address 192.168.11.254 255.255.255.0
router rip
 version 2
 network 172.16.0.0
 network 192.168.10.0
 network 192.168.11.0
 network 192.168.12.0`
  },
  {
    id: "12-01-26-1",
    title: "Cours 12/10 — Brouillon initial (Downloads)",
    file: "12 01 26 - 1.pkt",
    proName: "Cours_2026-10-12_Brouillon.pkt",
    ext: "pkt",
    date: "2026-10-12",
    displayDate: "12/10/2026 · 11:52",
    sizeBytes: 57178,
    origin: "Downloads",
    status: "raw",
    tags: ["À documenter"],
    summary: "Enregistré 2 minutes avant Cours_2026-10-12_InterVLAN_RIPv2.pkt (le nom « 12 01 26 » correspond à la séance du 12/10/2026 avec inversion jour/mois). Binaire chiffré Packet Tracer 9.0.1.",
    addressing: [],
    topology: null,
    cli: null
  },
  {
    id: "reseau-test",
    title: "Réseau test — Première maquette enregistrée",
    file: "Réseau test.pkt",
    proName: "TP_2026-10-09_Premiere_maquette.pkt",
    ext: "pkt",
    date: "2026-10-09",
    displayDate: "09/10/2026 · 15:27",
    sizeBytes: 104600,
    origin: "Desktop",
    status: "raw",
    tags: ["À documenter"],
    summary: "Plus ancienne maquette présente sur le poste (09/10/2026, 104 Ko — la plus lourde en .pkt). Enregistrée le lendemain de la note « code routeur et switch.txt » (VLANs 2 & 3, Router-on-a-Stick), mais non reliée explicitement.",
    addressing: [],
    topology: null,
    cli: null
  }
];

const DUPLICATES_COUNT = 4;
const TOTAL_FOUND_FILES = MAQUETTES.length + DUPLICATES_COUNT;
