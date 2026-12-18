/*
  TEAM TM (pagina team.html)
  In ordine di importanza. Per ogni persona:
  - name: nome come compare nei crediti dei video (serve a trovare i video a cui ha lavorato)
  - match (facoltativo): altri nomi con cui compare nei crediti
  - roles: i ruoli, dal principale
  - code: sigla del reparto (per ora non mostrata)
  - dept: reparti (direzione, camera, produzione, post, suono, foto, comunicazione)
  - photo (facoltativo): foto tessera in assets/team/, verticale 3:4
  - ig (facoltativo): nome utente Instagram, senza @
  - desc (facoltativo): breve descrizione
  - internal: true per il Team interno (non lavora sui video: niente elenco video)
*/
window.TEAM = [
  { name: "Marco Trentin", roles: ["Founder", "Director", "Art Director"], code: "DIR", dept: ["direzione"] },
  { name: "Francesco Sassaro", roles: ["DP", "Director", "1AD"], code: "DP", dept: ["direzione", "camera"] },
  { name: "Giorgio Zambrano", roles: ["DP"], code: "DP", dept: ["camera"] },
  { name: "Luca Monaro", roles: ["Producer", "1AD"], code: "PRD", dept: ["produzione"] },
  { name: "Tekvision", match: ["Prod Tekvision"], sub: "Luca e Donato", roles: ["VFX", "AI artists"], code: "VFX", dept: ["post"] },
  /* Team interno: non lavora sui video */
  { name: "Alessandro Facca", internal: true, roles: ["Producer", "Amministrazione", "Development"], code: "PRD", dept: ["produzione"] },
  { name: "Nicolò Marcato", internal: true, match: ["Nicolo Marcato"], roles: ["Producer", "Development", "Comunicazione"], code: "PRD", dept: ["comunicazione"] },
  { name: "Wyredd", internal: true, roles: ["Fonico", "Producer"], code: "SND", dept: ["suono"] },
  { name: "Andrea Trentin", internal: true, roles: ["Social media manager"], code: "SMM", dept: ["comunicazione"] }
];
