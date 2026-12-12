// Revisione v5 (dicembre 2026): uscite 2026 (Avengers: Doomsday, VisionQuest, Punisher: One Last Kill),
// Daredevil: Born Again stagione 2, Doctor Doom e Joaquín Torres. Generato automaticamente.
export const REVISION_V5 = {
 "oldDdbaLabel": "Daredevil: Born Again (2025)",
 "ddba": {
  "id": "ddba",
  "label": "Daredevil: Born Again S1–S2 (2025–2026)",
  "type": "Serie TV",
  "branch": "p5",
  "poster": "",
  "notes": "Matt Murdock prosegue la sua doppia vita tra lo studio legale e la vigilanza notturna a Hell's Kitchen, mentre Wilson Fisk conquista la carica di sindaco di New York in un nuovo scontro politico e urbano.\n\nStagione 2 (2026): Matt Murdock guida la resistenza contro il sindaco Fisk e la sua task force anti-vigilanti; torna anche Jessica Jones. Il finale rende pubblica l'identità di Daredevil."
 },
 "newNodes": [
  {
   "id": "pun2",
   "label": "The Punisher: One Last Kill (2026)",
   "type": "Speciale",
   "branch": "p6",
   "poster": "",
   "notes": "Speciale Disney+ dedicato a Frank Castle che collega Daredevil: Born Again stagione 2 e Spider-Man: Brand New Day."
  },
  {
   "id": "vq",
   "label": "VisionQuest (2026)",
   "type": "Serie TV",
   "branch": "p6",
   "poster": "",
   "notes": "Serie Disney+ (ottobre 2026) che segue Visione Bianco, il corpo originale di Visione riattivato in WandaVision, alla ricerca della propria identità. Torna James Spader nei panni di Ultron."
  },
  {
   "id": "av5",
   "label": "Avengers: Doomsday (2026)",
   "type": "Film",
   "branch": "p6",
   "poster": "",
   "notes": "In uscita il 18 dicembre 2026. Penultimo capitolo della Saga del Multiverso (Fase 6), seguito da Avengers: Secret Wars (dicembre 2027). Robert Downey Jr. è Doctor Doom; nel cast confermato tornano Avengers, Thunderbolts, Fantastici Quattro, il Wakanda, Talokan e gli X-Men dei film Fox."
  }
 ],
 "match": {
  "av5": "doomsday",
  "vq": "visionquest",
  "pun2": "one last kill"
 },
 "newChars": [
  "c_doom",
  "c_joaquin"
 ],
 "addWorks": {
  "av5": [
   "c_doom",
   "c_joaquin",
   "c_thor",
   "c_cap_rogers",
   "c_sam",
   "c_bucky",
   "c_shuri",
   "c_antman",
   "c_john_walker",
   "c_namor",
   "c_ben_f4",
   "c_reed_f4",
   "c_sue_f4",
   "c_johnny_f4",
   "c_shangchi",
   "c_yelena",
   "c_beast_fox",
   "c_sentry_bob",
   "c_red_guardian",
   "c_mbaku",
   "c_ghost_tbolts",
   "c_loki",
   "c_xavier",
   "c_magneto",
   "c_nightcrawler_fox",
   "c_mystique",
   "c_cyclops",
   "c_gambit_dp3"
  ],
  "vq": [
   "c_white_vision",
   "c_ultron"
  ],
  "pun2": [
   "c_punisher"
  ],
  "ddba": [
   "c_jessica_jones"
  ]
 },
 "newEdges": [
  "e_f4_av5",
  "e_tbolts_av5",
  "e_cap4_av5",
  "e_av4_av5",
  "e_loki_av5",
  "e_bp2_av5",
  "e_xdp_av5",
  "e_dp3_av5",
  "e_wv_vq",
  "e_av2_vq",
  "e_ddba_pun2",
  "e_pun2_sm4"
 ]
};
