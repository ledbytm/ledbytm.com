/*
  TEAM TM (pagina team.html)
  In ordine di importanza. Per ogni persona:
  - name: nome come compare nei crediti dei video (serve a trovare i video a cui ha lavorato)
  - match (facoltativo): altri nomi con cui compare nei crediti
  - roles: i ruoli, dal principale
  - code: sigla del reparto, quella grande sulla tessera
  - dept: reparti per il filtro (direzione, camera, produzione, post, suono, foto, comunicazione)
  - photo (facoltativo): foto tessera in assets/team/, verticale 3:4
  - ig (facoltativo): nome utente Instagram, senza @
  - desc (facoltativo): breve descrizione
*/
window.TEAM = [
  { name: "Marco Trentin", roles: ["Founder", "Director", "Art Director"], code: "DIR", dept: ["direzione"], founder: true },
  { name: "Francesco Sassaro", roles: ["DP", "Director", "1AD"], code: "DP", dept: ["direzione", "camera"] },
  { name: "Giorgio Zambrano", roles: ["DP"], code: "DP", dept: ["camera"] },
  { name: "Luca Monaro", roles: ["Producer", "1AD"], code: "PRD", dept: ["produzione"] },
  { name: "Alessandro Facca", roles: ["Producer", "Amministrazione", "Development"], code: "PRD", dept: ["produzione"] },
  { name: "Drew Arts", roles: ["Dronista", "Director", "1AC"], code: "DRN", dept: ["camera"] },
  { name: "Tekvision", match: ["Prod Tekvision"], sub: "Luca e Donato", roles: ["VFX", "AI artists"], code: "VFX", dept: ["post"] },
  { name: "Wyred", roles: ["Fonico", "Producer"], code: "SND", dept: ["suono"] },
  { name: "Gregorio Alessandrini", roles: ["Fotografo"], code: "PHO", dept: ["foto"] },
  { name: "Nicolò Marcato", match: ["Nicolo Marcato"], roles: ["Development", "Comunicazione"], code: "DEV", dept: ["comunicazione"] },
  { name: "Andrea Trentin", roles: ["Social media manager"], code: "SMM", dept: ["comunicazione"] }
];
