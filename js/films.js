// CubanMDb catalogue — sourced from the Vimeo showcase https://vimeo.com/showcase/12519450
// To add a film: copy an entry, set vimeoId + hash (the "h=" value from the Vimeo embed URL) and thumb.
// Edit blurbs, directors and years freely — fields left as null are hidden on the site.
const THUMB = (id) => `https://i.vimeocdn.com/video/${id}-d_`; // append size e.g. "1280x720"

window.FILMS = [
  {
    vimeoId: "18810677", hash: "d596c39016",
    title: "La muerte de un burócrata", titleEn: "Death of a Bureaucrat",
    year: 1966, director: "Tomás Gutiérrez Alea", genre: "Feature", tags: ["Comedy", "Satire"],
    duration: "1:23:41",
    thumb: THUMB("118632981-7496b6292db52a139dc76d0c3d63f01b0e17ead9033c57b7df785bc5480090fb"),
    blurb: "Titón's black comedy about a man who must dig up his uncle to recover the work card buried with him: a furious send-up of red tape, and one of the best-loved satires in Cuban cinema."
  },
  {
    vimeoId: "19057071", hash: "9e7ea46902",
    title: "Aventuras de Juan Quin Quín", titleEn: "The Adventures of Juan Quin Quín",
    year: 1967, director: "Julio García Espinosa", genre: "Feature", tags: ["Comedy", "Adventure"],
    duration: "1:47:02",
    thumb: THUMB("120450565-532452f0ed708b7a8dd89b8e390cd5c18ebbeacc61aa7b25fe654cb871a7c016"),
    blurb: "A picaresque romp through the countryside following a peasant jack-of-all-trades: bullfighter, acrobat and eventually guerrilla. In its day it was one of the most widely seen Cuban films ever made."
  },
  {
    vimeoId: "18527796", hash: "4dd84f0912",
    title: "Alicia en el pueblo de Maravillas", titleEn: "Alice in Wondertown",
    year: 1991, director: "Daniel Díaz Torres", genre: "Feature", tags: ["Comedy", "Satire"],
    duration: "1:29:15",
    thumb: THUMB("116626151-839b74580e396c2f841ab05854cb90b38dab33bd83e8f3c2574fb3e95bed9a38"),
    blurb: "A young drama instructor is sent to the strange town of Maravillas, a sanatorium for officials who have fallen from grace. Its satire was sharp enough to get it pulled from cinemas within days."
  },
  {
    vimeoId: "19084601", hash: "8c0a19f01b",
    title: "Lista de espera", titleEn: "The Waiting List",
    year: 2000, director: "Juan Carlos Tabío", genre: "Feature", tags: ["Comedy", "Drama"],
    duration: "1:41:44",
    thumb: THUMB("120652154-bee6e5aa071435e3a36b848947f8af9db88d46f2b226b3b4050360a716d90cd4"),
    blurb: "Stranded at a provincial bus station with no bus in sight, a group of travellers decide to fix the place up and end up building a small utopia while they wait."
  },
  {
    vimeoId: "18312538", hash: "5690fb16c9",
    title: "Por primera vez", titleEn: "For the First Time",
    year: 1967, director: "Octavio Cortázar", genre: "Documentary", tags: ["Short"],
    duration: "9:11",
    thumb: THUMB("115022076-a4b682e088b3f735d62b7c27b0fbd2771832bf0294e4a783cc8682624bab9605"),
    blurb: "A mobile cinema unit reaches a remote mountain village in Oriente, and the villagers watch a film for the first time in their lives: Chaplin's Modern Times. A landmark short documentary."
  },
  {
    vimeoId: "18288172", hash: "965b96ef58",
    title: "Una isla virtual", titleEn: "A Virtual Island",
    year: null, director: null, genre: "Documentary", tags: [],
    duration: "29:31",
    thumb: THUMB("114843886-358f01d15e18e986cfc2b7bf5b8a793d370a5c42a500027591e82e213f47a615"),
    blurb: null
  },
  {
    vimeoId: "18311927", hash: "1b13cca749",
    title: "Calle G", titleEn: "G Street",
    year: null, director: null, genre: "Documentary", tags: ["Short", "Havana"],
    duration: "3:44",
    thumb: THUMB("115017435-d37999851c916dc393daa63a704e028f06a68a01bd7f60e2b130ca26944e5a8c"),
    blurb: null
  },
  {
    vimeoId: "19312708", hash: "b3a8e23d7d",
    title: "Rotilla Festival 2010", titleEn: null,
    year: 2010, director: null, genre: "Music & Festivals", tags: ["Electronic", "Live"],
    duration: "23:26",
    thumb: THUMB("122298417-25cdbc4b83e6f63f02c014db10c893dc435c4deab6c6557ea1540a6d6540d5e9"),
    blurb: "The independent beach festival on the coast near Jibacoa: electronic music, rock and hip-hop under the sun."
  },
  {
    vimeoId: "18312209", hash: "84fe09a152",
    title: "Matraka Rotilla 2008", titleEn: null,
    year: 2008, director: null, genre: "Music & Festivals", tags: ["Electronic", "Live"],
    duration: "17:43",
    thumb: THUMB("115019803-7e3bf38efabf8fe5e4c01cd0896ffbc5510cffc0f1b0b2e33b3b4da0bbe1fd0f"),
    blurb: "The 2008 edition of Rotilla, put on by the Matraka collective."
  },
  {
    vimeoId: "18311983", hash: "f10edb240c",
    title: "Matraka Fiesta Jibacoa 2006", titleEn: null,
    year: 2006, director: null, genre: "Music & Festivals", tags: ["Electronic", "Live"],
    duration: "4:46",
    thumb: THUMB("115017606-ed694e4ff9a7fd30f44040bb9a6065bbdce2bf0128c2ea150af649439703ac35"),
    blurb: "The early days: a Matraka beach party at Jibacoa in 2006."
  }
];
