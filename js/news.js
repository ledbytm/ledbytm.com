/*
  NOTIZIE (home)
  Freestyle su Instagram, annunci, trailer: cose che non stanno nella scheda dell'artista.
  La home mostra le 7 più recenti (1 grande + 6), dalla più nuova. Per aggiungerne una copia un blocco { ... }:
  - date: AAAA-MM-GG (giorno del post)
  - artist: lo slug dell'artista in js/artists.js
  - tag: Freestyle, Trailer, Album, Singolo, Live, Annuncio...
  - title / text: titolo e due righe da magazine
  - url: link al post Instagram (o YouTube)
  - youtube (facoltativo): ID YouTube, se il video è uscito anche lì si guarda direttamente in pagina
  - image: immagine in assets/news/
*/
window.NEWS = [
  {
    date: "2026-12-07",
    artist: "khodi",
    tag: "EP",
    title: "BLANK, il primo EP di Khodi",
    text: "«Il mio primo ep è pronto»: Khodi lo annuncia con un video, il progetto si chiama BLANK.",
    url: "https://www.instagram.com/p/DgpfHnABhWg/",
    image: "assets/news/DgpfHnABhWg.jpg"
  },
  {
    date: "2026-11-24",
    artist: "idra-rxx",
    tag: "Live",
    title: "Idra RXX porta il suo primo concerto a Roma",
    text: "Il trailer del live arriva insieme all'annuncio: i biglietti del primo concerto di Idra RXX escono il 25 novembre alle 14.",
    url: "https://www.instagram.com/p/DgIB17FuxxE/",
    image: "assets/news/DgIB17FuxxE.jpg"
  },
  {
    date: "2026-11-18",
    artist: "idra-rxx",
    tag: "Album",
    title: "La Locandiera, il primo disco di Idra RXX",
    text: "Un trailer animato per presentare l'album d'esordio, fuori venerdì 20 novembre.",
    url: "https://www.instagram.com/p/Df4j5ocOc7k/",
    youtube: "tv_TvrqPmy4",
    image: "assets/news/Df4j5ocOc7k.jpg"
  },
  {
    date: "2026-10-28",
    artist: "dagood",
    tag: "Trailer",
    title: "Dagood, DEMONIO: in attesa della grazia",
    text: "Il trailer del nuovo progetto, a due giorni dall'uscita di venerdì 30 ottobre.",
    url: "https://www.instagram.com/p/DfCe_J0ofj8/",
    image: "assets/news/DfCe_J0ofj8.jpg"
  },
  {
    date: "2026-10-07",
    artist: "dagood",
    tag: "Singolo",
    title: "NENA, Dagood con twentyone",
    text: "Il primo capitolo di DEMONIO - In attesa della grazia: il singolo esce venerdì 9 ottobre a mezzanotte.",
    url: "https://www.instagram.com/p/DeMVrWGIeGO/",
    image: "assets/news/DeMVrWGIeGO.jpg"
  },
  {
    date: "2026-09-18",
    artist: "astro",
    tag: "Freestyle",
    title: "Astro, freestyle a New York",
    text: "Girato a New York nei giorni della sfilata di Domenico Formichetti, aspettando il tour: «ci vediamo in tour, manca poco».",
    url: "https://www.instagram.com/p/Ddb4nkwC4oN/",
    image: "assets/news/Ddb4nkwC4oN.jpg"
  },
  {
    date: "2026-06-10",
    artist: "astro",
    tag: "Album",
    title: "WAR, il nuovo album di Astro",
    text: "Il video che lo annuncia, due giorni prima dell'uscita: WAR è fuori venerdì 12 giugno all'1:00.",
    url: "https://www.instagram.com/p/DZZ5liZiPmG/",
    image: "assets/news/DZZ5liZiPmG.jpg"
  }
];
