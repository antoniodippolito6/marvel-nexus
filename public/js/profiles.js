// Schede estese dei personaggi principali (revisione dicembre 2026).
// Campi aggiuntivi: realName, status, actor, affiliations, summary, powers, equipment, story, relations, roles.
export const PROFILES = {
 "c_ironman": {
  "realName": "Anthony Edward Stark",
  "status": "Deceduto (Avengers: Endgame)",
  "actor": "Robert Downey Jr.",
  "affiliations": [
   "Avengers",
   "Stark Industries"
  ],
  "summary": "Genio, miliardario e inventore. Dopo il rapimento in Afghanistan smette di costruire armi, crea l'armatura di Iron Man e diventa il punto di riferimento degli Avengers, fino al sacrificio contro Thanos.",
  "powers": [
   "Intelletto geniale",
   "Ingegneria avanzata",
   "Volo (armatura)",
   "Raggi repulsori",
   "Nanotecnologia",
   "Stratega"
  ],
  "equipment": [
   {
    "name": "Mark I",
    "note": "Costruita in una grotta"
   },
   {
    "name": "Mark III",
    "note": "La classica rosso-oro"
   },
   {
    "name": "Hulkbuster (Mark 44)",
    "note": "Age of Ultron"
   },
   {
    "name": "Mark 50 (nanotech)",
    "note": "Infinity War"
   },
   {
    "name": "Guanto delle Gemme di Stark",
    "note": "Endgame"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Io sono Iron Man",
    "text": "Rapito dai Dieci Anelli costruisce la Mark I; tornato a casa chiude la produzione di armi e rivela la sua identità."
   },
   {
    "phase": "Fase 1",
    "title": "La battaglia di New York",
    "text": "Entra negli Avengers e porta una testata nucleare attraverso il portale dei Chitauri."
   },
   {
    "phase": "Fase 2",
    "title": "Ansia e Ultron",
    "text": "Segnato dagli attacchi di panico, crea Ultron per proteggere la Terra e scatena la crisi di Sokovia."
   },
   {
    "phase": "Fase 3",
    "title": "Civil War e il mentore",
    "text": "Firma gli Accordi di Sokovia, si scontra con Steve Rogers e prende Peter Parker sotto la sua ala."
   },
   {
    "phase": "Fase 3",
    "title": "Lo schiocco",
    "text": "Risolve il viaggio nel tempo e usa il Guanto per eliminare Thanos, sacrificando la propria vita."
   }
  ],
  "relations": [
   {
    "id": "c_pepper_potts",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_warmachine",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_peter_mcu",
    "role": "Protetto",
    "kind": "ally"
   },
   {
    "id": "c_happy_hogan",
    "role": "Amico e autista",
    "kind": "ally"
   },
   {
    "id": "c_howard_stark",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_cap_rogers",
    "role": "Alleato e rivale",
    "kind": "rival"
   },
   {
    "id": "c_thanos",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_obadiah",
    "role": "Ex socio, nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "im1": "Protagonista",
   "im2": "Protagonista",
   "av1": "Protagonista",
   "im3": "Protagonista",
   "av2": "Protagonista",
   "cap3": "Protagonista",
   "av3": "Protagonista",
   "av4": "Protagonista",
   "hulk": "Cameo",
   "whatif": "Variante",
   "sm1": "Comprimario"
  }
 },
 "c_cap_rogers": {
  "realName": "Steven Grant Rogers",
  "status": "Vivo, anziano e ritirato",
  "actor": "Chris Evans",
  "affiliations": [
   "Avengers",
   "Commando Urlanti",
   "S.H.I.E.L.D. (ex)"
  ],
  "summary": "Ragazzo di Brooklyn trasformato in supersoldato durante la Seconda guerra mondiale. Risvegliato ai giorni nostri guida gli Avengers; dopo Endgame torna nel passato per vivere con Peggy e cede lo scudo a Sam Wilson.",
  "powers": [
   "Forza e resistenza sovrumane",
   "Riflessi potenziati",
   "Guarigione accelerata",
   "Tattica e comando",
   "Combattimento corpo a corpo"
  ],
  "equipment": [
   {
    "name": "Scudo in vibranio",
    "note": "Dono di Howard Stark"
   },
   {
    "name": "Mjolnir",
    "note": "Degno di impugnarlo in Endgame"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il primo Vendicatore",
    "text": "Riceve il siero del supersoldato, sconfigge Teschio Rosso e finisce ibernato nel ghiaccio."
   },
   {
    "phase": "Fase 2",
    "title": "La caduta dello S.H.I.E.L.D.",
    "text": "Scopre l'HYDRA dentro lo S.H.I.E.L.D. e ritrova Bucky, il Soldato d'Inverno."
   },
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Rifiuta gli Accordi di Sokovia per proteggere Bucky e diventa un fuggitivo (Nomad)."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "Impugna Mjolnir contro Thanos, riporta le Gemme e resta nel passato con Peggy."
   }
  ],
  "relations": [
   {
    "id": "c_bucky",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_peggy_ac",
    "role": "Grande amore",
    "kind": "love"
   },
   {
    "id": "c_sam",
    "role": "Successore",
    "kind": "ally"
   },
   {
    "id": "c_widow",
    "role": "Compagna di squadra",
    "kind": "ally"
   },
   {
    "id": "c_ironman",
    "role": "Alleato e rivale",
    "kind": "rival"
   },
   {
    "id": "c_red_skull",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_zemo",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap1": "Protagonista",
   "av1": "Protagonista",
   "cap2": "Protagonista",
   "av2": "Protagonista",
   "cap3": "Protagonista",
   "av3": "Protagonista",
   "av4": "Protagonista",
   "thor2": "Cameo",
   "am1": "Cameo",
   "sm1": "Cameo",
   "cm1": "Cameo",
   "whatif": "Variante",
   "av5": "Comprimario"
  }
 },
 "c_thor": {
  "realName": "Thor Odinson",
  "status": "Vivo",
  "actor": "Chris Hemsworth",
  "affiliations": [
   "Avengers",
   "Asgard",
   "Guardiani della Galassia (ex)"
  ],
  "summary": "Principe e poi re di Asgard, dio del tuono. Esiliato sulla Terra impara l'umiltà, perde famiglia e pianeta nella guerra contro Hela e Thanos e trova un nuovo scopo come protettore e padre adottivo di Love.",
  "powers": [
   "Controllo dei fulmini",
   "Forza divina",
   "Longevità",
   "Volo (con l'arma)",
   "Resistenza estrema"
  ],
  "equipment": [
   {
    "name": "Mjolnir",
    "note": "Distrutto da Hela"
   },
   {
    "name": "Stormbreaker",
    "note": "Forgiata a Nidavellir"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "L'esilio",
    "text": "Odino lo priva dei poteri e lo manda sulla Terra, dove conosce Jane Foster."
   },
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Perde Mjolnir e Odino, si scopre dio del tuono anche senza martello e salva il suo popolo."
   },
   {
    "phase": "Fase 3",
    "title": "Infinity War",
    "text": "Forgia Stormbreaker ma non colpisce la testa di Thanos; in Endgame lo decapita."
   },
   {
    "phase": "Fase 4",
    "title": "Love and Thunder",
    "text": "Ritrova Jane come Mighty Thor, sconfigge Gorr e adotta sua figlia Love."
   }
  ],
  "relations": [
   {
    "id": "c_loki",
    "role": "Fratello adottivo",
    "kind": "family"
   },
   {
    "id": "c_odin",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_jane_foster",
    "role": "Grande amore",
    "kind": "love"
   },
   {
    "id": "c_hela",
    "role": "Sorella, nemica",
    "kind": "enemy"
   },
   {
    "id": "c_hulk",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_valkyrie",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_thanos",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor1": "Protagonista",
   "av1": "Protagonista",
   "thor2": "Protagonista",
   "av2": "Protagonista",
   "thor3": "Protagonista",
   "av3": "Protagonista",
   "av4": "Protagonista",
   "thor4": "Protagonista",
   "ds1": "Cameo",
   "whatif": "Variante",
   "av5": "Comprimario"
  }
 },
 "c_hulk": {
  "realName": "Robert Bruce Banner",
  "status": "Vivo",
  "actor": "Mark Ruffalo (Edward Norton nel 2008)",
  "affiliations": [
   "Avengers"
  ],
  "summary": "Scienziato esposto ai raggi gamma che si trasforma in Hulk. Dopo anni di conflitto tra le due identità le fonde nello 'Smart Hulk' ed è lui a schioccare le dita per riportare indietro gli scomparsi.",
  "powers": [
   "Forza illimitata",
   "Rigenerazione",
   "Resistenza estrema",
   "Salto a grandi distanze",
   "Genio scientifico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "In fuga",
    "text": "Braccato dal generale Ross, cerca una cura e affronta l'Abominio."
   },
   {
    "phase": "Fase 3",
    "title": "Sakaar",
    "text": "Resta due anni come Hulk gladiatore su Sakaar prima di ritrovare Thor."
   },
   {
    "phase": "Fase 3",
    "title": "Smart Hulk",
    "text": "Unisce mente e forza; con il Guanto riporta indietro metà dell'universo."
   },
   {
    "phase": "Fase 4",
    "title": "Cugino mentore",
    "text": "Insegna a Jennifer Walters a controllare la sua trasformazione."
   }
  ],
  "relations": [
   {
    "id": "c_widow",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_shehulk",
    "role": "Cugina",
    "kind": "family"
   },
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_ironman",
    "role": "Collega scienziato",
    "kind": "ally"
   },
   {
    "id": "c_red_hulk",
    "role": "Persecutore",
    "kind": "enemy"
   },
   {
    "id": "c_abomination_mcu",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "hulk": "Protagonista",
   "av1": "Protagonista",
   "av2": "Protagonista",
   "thor3": "Protagonista",
   "av3": "Protagonista",
   "av4": "Protagonista",
   "im3": "Cameo",
   "cm1": "Cameo",
   "shangchi": "Cameo",
   "whatif": "Variante",
   "shehulk": "Comprimario",
   "sm4": "Comprimario"
  }
 },
 "c_widow": {
  "realName": "Natalia Alianovna Romanova",
  "status": "Deceduta (Vormir, Endgame)",
  "actor": "Scarlett Johansson",
  "affiliations": [
   "Avengers",
   "S.H.I.E.L.D.",
   "Stanza Rossa (ex)"
  ],
  "summary": "Ex spia della Stanza Rossa passata allo S.H.I.E.L.D. Diventa il collante degli Avengers e si sacrifica su Vormir per la Gemma dell'Anima.",
  "powers": [
   "Spionaggio e infiltrazione",
   "Combattimento corpo a corpo",
   "Armi da fuoco",
   "Acrobazie"
  ],
  "equipment": [
   {
    "name": "Morsi della Vedova",
    "note": "Bracciali elettrici"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Agente dello S.H.I.E.L.D.",
    "text": "Si infiltra alla Stark Industries e combatte a New York."
   },
   {
    "phase": "Fase 4",
    "title": "Black Widow",
    "text": "Dopo Civil War torna in Russia, ritrova Yelena e distrugge la Stanza Rossa."
   },
   {
    "phase": "Fase 3",
    "title": "Il sacrificio",
    "text": "Tiene uniti gli Avengers dopo lo schiocco e muore su Vormir per salvare l'universo."
   }
  ],
  "relations": [
   {
    "id": "c_yelena",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_hawkeye",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_hulk",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_melina",
    "role": "Figura materna",
    "kind": "family"
   },
   {
    "id": "c_red_guardian",
    "role": "Figura paterna",
    "kind": "family"
   },
   {
    "id": "c_dreykov",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av1": "Protagonista",
   "cap2": "Protagonista",
   "av2": "Protagonista",
   "cap3": "Protagonista",
   "bw": "Protagonista",
   "av3": "Protagonista",
   "av4": "Protagonista",
   "cm1": "Cameo",
   "whatif": "Variante",
   "im2": "Comprimario"
  }
 },
 "c_hawkeye": {
  "realName": "Clinton Francis Barton",
  "status": "Vivo, ritirato",
  "actor": "Jeremy Renner",
  "affiliations": [
   "Avengers",
   "S.H.I.E.L.D. (ex)"
  ],
  "summary": "Arciere infallibile dello S.H.I.E.L.D. Dopo aver perso la famiglia nello schiocco diventa il violento Ronin; tornato in pace passa il testimone a Kate Bishop.",
  "powers": [
   "Mira infallibile",
   "Combattimento corpo a corpo",
   "Acrobazie"
  ],
  "equipment": [
   {
    "name": "Arco e frecce speciali",
    "note": "Esplosive, elettriche, gigantifiche"
   },
   {
    "name": "Spada di Ronin",
    "note": "Endgame"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Al servizio di Loki",
    "text": "Controllato dallo scettro, poi riscattato nella battaglia di New York."
   },
   {
    "phase": "Fase 3",
    "title": "Ronin",
    "text": "Dopo lo schiocco dà la caccia ai criminali di tutto il mondo."
   },
   {
    "phase": "Fase 4",
    "title": "Natale a New York",
    "text": "Insegna a Kate Bishop a essere un eroe e chiude i conti con Ronin."
   }
  ],
  "relations": [
   {
    "id": "c_widow",
    "role": "Migliore amica",
    "kind": "ally"
   },
   {
    "id": "c_kate_bishop",
    "role": "Allieva",
    "kind": "ally"
   },
   {
    "id": "c_echo_maya",
    "role": "Nemica, poi riconciliata",
    "kind": "rival"
   },
   {
    "id": "c_kingpin",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av1": "Protagonista",
   "av2": "Protagonista",
   "av4": "Protagonista",
   "hawkeye": "Protagonista",
   "thor1": "Cameo",
   "whatif": "Variante",
   "cap3": "Comprimario"
  }
 },
 "c_loki": {
  "realName": "Loki Laufeyson",
  "status": "Vivo (variante) — custode del Multiverso alla fine del tempo",
  "actor": "Tom Hiddleston",
  "affiliations": [
   "Asgard",
   "TVA"
  ],
  "summary": "Figlio di Laufey adottato da Odino, dio dell'inganno. Il Loki originale muore per mano di Thanos; una sua variante del 2012, catturata dalla TVA, finisce per sacrificarsi diventando il custode dell'albero del Multiverso.",
  "powers": [
   "Illusioni e duplicati",
   "Mutaforma",
   "Magia",
   "Longevità",
   "Astuzia"
  ],
  "equipment": [
   {
    "name": "Scettro (Gemma della Mente)",
    "note": "The Avengers"
   },
   {
    "name": "Tesseract",
    "note": "Fugge con esso nel 2012"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il figlio di Laufey",
    "text": "Scopre di essere un Gigante di Ghiaccio e tenta di conquistare la Terra con i Chitauri."
   },
   {
    "phase": "Fase 3",
    "title": "Redenzione",
    "text": "Combatte al fianco di Thor e muore difendendolo da Thanos."
   },
   {
    "phase": "Fase 4",
    "title": "La variante",
    "text": "La TVA lo arresta; con Sylvie raggiunge Colui Che Rimane."
   },
   {
    "phase": "Fase 5",
    "title": "Dio delle storie",
    "text": "Siede alla fine del tempo per tenere in vita tutte le linee temporali."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Fratello adottivo",
    "kind": "family"
   },
   {
    "id": "c_odin",
    "role": "Padre adottivo",
    "kind": "family"
   },
   {
    "id": "c_frigga",
    "role": "Madre adottiva",
    "kind": "family"
   },
   {
    "id": "c_sylvie",
    "role": "Variante, legame speciale",
    "kind": "love"
   },
   {
    "id": "c_mobius",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_thanos",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor1": "Protagonista",
   "av1": "Protagonista",
   "thor2": "Protagonista",
   "thor3": "Protagonista",
   "loki": "Protagonista",
   "av3": "Cameo",
   "av4": "Cameo",
   "whatif": "Variante",
   "av5": "Comprimario"
  }
 },
 "c_fury": {
  "realName": "Nicholas Joseph Fury",
  "status": "Vivo",
  "actor": "Samuel L. Jackson",
  "affiliations": [
   "S.H.I.E.L.D. (ex direttore)",
   "S.A.B.E.R."
  ],
  "summary": "Ex direttore dello S.H.I.E.L.D. e ideatore dell'Iniziativa Avengers. Dopo il Blip lavora nello spazio con gli Skrull, finché l'invasione segreta lo costringe a tornare sulla Terra.",
  "powers": [
   "Spionaggio",
   "Strategia",
   "Combattimento",
   "Armi da fuoco"
  ],
  "equipment": [
   {
    "name": "Cercapersone",
    "note": "Per chiamare Captain Marvel"
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Incontro con Carol",
    "text": "Nel 1995 conosce Captain Marvel e perde un occhio per colpa di Goose."
   },
   {
    "phase": "Fase 1",
    "title": "Iniziativa Avengers",
    "text": "Recluta Iron Man, Thor, Cap e gli altri."
   },
   {
    "phase": "Fase 5",
    "title": "Secret Invasion",
    "text": "Affronta Gravik e gli Skrull ribelli che lui stesso aveva portato sulla Terra."
   }
  ],
  "relations": [
   {
    "id": "c_carol",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_talos",
    "role": "Alleato e amico",
    "kind": "ally"
   },
   {
    "id": "c_maria_hill",
    "role": "Braccio destro",
    "kind": "ally"
   },
   {
    "id": "c_coulson",
    "role": "Fedele agente",
    "kind": "ally"
   },
   {
    "id": "c_alexander_pierce",
    "role": "Traditore",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av1": "Protagonista",
   "cap2": "Protagonista",
   "cm1": "Protagonista",
   "si": "Protagonista",
   "im1": "Cameo",
   "thor1": "Cameo",
   "cap1": "Cameo",
   "aos": "Cameo",
   "av3": "Cameo",
   "whatif": "Variante",
   "sm2": "Comprimario",
   "av2": "Comprimario",
   "av4": "Comprimario",
   "im2": "Comprimario",
   "marvels": "Comprimario"
  }
 },
 "c_bucky": {
  "realName": "James Buchanan Barnes",
  "status": "Vivo",
  "actor": "Sebastian Stan",
  "affiliations": [
   "Thunderbolts / New Avengers",
   "Commando Urlanti",
   "HYDRA (controllato)"
  ],
  "summary": "Migliore amico di Steve Rogers, creduto morto in guerra e trasformato dall'HYDRA nel Soldato d'Inverno. Liberato dal condizionamento, ripara ai suoi errori e diventa deputato e membro dei Thunderbolts.",
  "powers": [
   "Forza potenziata",
   "Braccio bionico",
   "Combattimento",
   "Cecchino"
  ],
  "equipment": [
   {
    "name": "Braccio in vibranio",
    "note": "Donato dal Wakanda"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il sergente Barnes",
    "text": "Cade dal treno sulle Alpi ed è catturato dall'HYDRA."
   },
   {
    "phase": "Fase 2",
    "title": "Il Soldato d'Inverno",
    "text": "Assassino senza memoria, riconosce Steve sull'Helicarrier."
   },
   {
    "phase": "Fase 4",
    "title": "Redenzione",
    "text": "Con Sam affronta i Flag Smashers e fa i conti con il suo passato."
   },
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Si unisce a Yelena e agli altri reietti contro Valentina e Void."
   }
  ],
  "relations": [
   {
    "id": "c_cap_rogers",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_sam",
    "role": "Amico e partner",
    "kind": "ally"
   },
   {
    "id": "c_yelena",
    "role": "Compagna di squadra",
    "kind": "ally"
   },
   {
    "id": "c_zemo",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_val_fontaine",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap2": "Protagonista",
   "cap3": "Protagonista",
   "tfatws": "Protagonista",
   "tbolts": "Protagonista",
   "am1": "Cameo",
   "bp1": "Cameo",
   "cap4": "Cameo",
   "whatif": "Variante",
   "cap1": "Comprimario",
   "av4": "Comprimario",
   "av5": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_sam": {
  "realName": "Samuel Thomas Wilson",
  "status": "Vivo",
  "actor": "Anthony Mackie",
  "affiliations": [
   "Avengers"
  ],
  "summary": "Ex paracadutista dell'aeronautica, diventa Falcon al fianco di Steve Rogers. Dopo Endgame accetta lo scudo e diventa il nuovo Captain America.",
  "powers": [
   "Volo con tuta alare",
   "Combattimento aereo",
   "Leadership"
  ],
  "equipment": [
   {
    "name": "Tuta alare",
    "note": "Ali in vibranio dal Wakanda"
   },
   {
    "name": "Scudo di Captain America",
    "note": "Ereditato da Steve"
   },
   {
    "name": "Redwing",
    "note": "Drone di supporto"
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Falcon",
    "text": "Aiuta Steve e Natasha contro l'HYDRA."
   },
   {
    "phase": "Fase 4",
    "title": "Il peso dello scudo",
    "text": "Rifiuta e poi accetta l'eredità di Captain America."
   },
   {
    "phase": "Fase 5",
    "title": "Brave New World",
    "text": "Da Captain America ufficiale affronta il complotto del Leader e Red Hulk."
   }
  ],
  "relations": [
   {
    "id": "c_cap_rogers",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_bucky",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_isaiah",
    "role": "Ispirazione",
    "kind": "ally"
   },
   {
    "id": "c_john_walker",
    "role": "Rivale",
    "kind": "rival"
   },
   {
    "id": "c_red_hulk",
    "role": "Avversario",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tfatws": "Protagonista",
   "cap4": "Protagonista",
   "am1": "Cameo",
   "whatif": "Variante",
   "av2": "Comprimario",
   "cap2": "Comprimario",
   "av4": "Comprimario",
   "cap3": "Comprimario",
   "av5": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_wanda": {
  "realName": "Wanda Maximoff",
  "status": "Presumibilmente deceduta (Doctor Strange 2)",
  "actor": "Elizabeth Olsen",
  "affiliations": [
   "Avengers (ex)",
   "HYDRA (ex)"
  ],
  "summary": "Sokoviana potenziata dalla Gemma della Mente, si rivela la Scarlet Witch. Il dolore per Visione la porta a creare l'illusione di Westview e poi a dare la caccia ad America Chavez nel Multiverso.",
  "powers": [
   "Magia del caos",
   "Telecinesi",
   "Telepatia",
   "Manipolazione della realtà"
  ],
  "equipment": [
   {
    "name": "Darkhold",
    "note": "Il libro dei dannati"
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Gemelli Maximoff",
    "text": "Si unisce a Ultron per vendetta, poi passa con gli Avengers."
   },
   {
    "phase": "Fase 4",
    "title": "WandaVision",
    "text": "Crea una realtà da sitcom a Westview e si scopre Scarlet Witch."
   },
   {
    "phase": "Fase 4",
    "title": "Multiverso della follia",
    "text": "Corrotta dal Darkhold vuole i figli di un altro universo; poi distrugge il libro."
   }
  ],
  "relations": [
   {
    "id": "c_vision",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_quicksilver_mcu",
    "role": "Fratello gemello",
    "kind": "family"
   },
   {
    "id": "c_wiccan",
    "role": "Figlio (reincarnato)",
    "kind": "family"
   },
   {
    "id": "c_agatha",
    "role": "Nemica",
    "kind": "enemy"
   },
   {
    "id": "c_strange",
    "role": "Avversario",
    "kind": "enemy"
   },
   {
    "id": "c_america_chavez",
    "role": "Bersaglio",
    "kind": "enemy"
   }
  ],
  "roles": {
   "wv": "Protagonista",
   "ds2": "Protagonista",
   "whatif": "Variante",
   "mzombies": "Variante",
   "av2": "Comprimario",
   "av4": "Comprimario",
   "cap3": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_strange": {
  "realName": "Stephen Vincent Strange",
  "status": "Vivo",
  "actor": "Benedict Cumberbatch",
  "affiliations": [
   "Maestri delle Arti Mistiche",
   "Avengers"
  ],
  "summary": "Neurochirurgo arrogante che dopo un incidente alle mani impara le arti mistiche a Kamar-Taj. Diventa Stregone Supremo e affronta i pericoli del Multiverso.",
  "powers": [
   "Magia",
   "Portali",
   "Proiezione astrale",
   "Manipolazione del tempo",
   "Memoria eidetica"
  ],
  "equipment": [
   {
    "name": "Mantello della Levitazione",
    "note": ""
   },
   {
    "name": "Occhio di Agamotto",
    "note": "Conteneva la Gemma del Tempo"
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Le arti mistiche",
    "text": "Imprigiona Dormammu in un loop temporale con la Gemma del Tempo."
   },
   {
    "phase": "Fase 3",
    "title": "Una possibilità su 14 milioni",
    "text": "Cede la Gemma a Thanos perché ha visto l'unico futuro vincente."
   },
   {
    "phase": "Fase 4",
    "title": "Multiverso",
    "text": "L'incantesimo per Peter apre il Multiverso; poi affronta Wanda e acquisisce un terzo occhio."
   }
  ],
  "relations": [
   {
    "id": "c_wong",
    "role": "Amico e Stregone Supremo",
    "kind": "ally"
   },
   {
    "id": "c_christine",
    "role": "Ex compagna",
    "kind": "love"
   },
   {
    "id": "c_ancient_one",
    "role": "Maestra",
    "kind": "ally"
   },
   {
    "id": "c_mordo",
    "role": "Ex amico, rivale",
    "kind": "rival"
   },
   {
    "id": "c_america_chavez",
    "role": "Protetta",
    "kind": "ally"
   },
   {
    "id": "c_dormammu",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ds1": "Protagonista",
   "ds2": "Protagonista",
   "thor3": "Cameo",
   "whatif": "Variante",
   "av4": "Comprimario",
   "sm3": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_peter_mcu": {
  "realName": "Peter Benjamin Parker",
  "status": "Vivo — nessuno ricorda chi sia",
  "actor": "Tom Holland",
  "affiliations": [
   "Avengers (ex)"
  ],
  "summary": "Studente del Queens morso da un ragno geneticamente modificato. Cresce sotto la guida di Tony Stark; dopo No Way Home sacrifica la propria identità perché il mondo dimentichi Peter Parker.",
  "powers": [
   "Forza e agilità sovrumane",
   "Senso di ragno",
   "Adesione alle pareti",
   "Genio scientifico"
  ],
  "equipment": [
   {
    "name": "Lancia-ragnatele",
    "note": "Fatti in casa"
   },
   {
    "name": "Tuta Iron Spider",
    "note": "Regalo di Tony"
   },
   {
    "name": "Occhiali E.D.I.T.H.",
    "note": "Eredità di Tony"
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Homecoming",
    "text": "Debutto in Civil War, poi ferma l'Avvoltoio da solo."
   },
   {
    "phase": "Fase 3",
    "title": "Dopo il Blip",
    "text": "Eredita E.D.I.T.H. da Tony e affronta Mysterio, che rivela la sua identità."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Accoglie i cattivi del Multiverso, perde zia May e chiede che tutti lo dimentichino."
   },
   {
    "phase": "Fase 6",
    "title": "Brand New Day",
    "text": "Ricomincia da solo a New York, come Spider-Man di quartiere."
   }
  ],
  "relations": [
   {
    "id": "c_may_mcu",
    "role": "Zia",
    "kind": "family"
   },
   {
    "id": "c_mj_mcu",
    "role": "Fidanzata",
    "kind": "love"
   },
   {
    "id": "c_ned",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_ironman",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_happy_hogan",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_vulture_mcu",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_mysterio",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "sm1": "Protagonista",
   "sm2": "Protagonista",
   "sm3": "Protagonista",
   "sm4": "Protagonista",
   "whatif": "Variante",
   "av4": "Comprimario",
   "cap3": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_starlord": {
  "realName": "Peter Jason Quill",
  "status": "Vivo, tornato sulla Terra",
  "actor": "Chris Pratt",
  "affiliations": [
   "Guardiani della Galassia",
   "Ravagers (ex)"
  ],
  "summary": "Rapito da bambino dai Ravagers, diventa il leader dei Guardiani della Galassia. Figlio del Celestiale Ego, perde Gamora e alla fine torna sulla Terra dal nonno.",
  "powers": [
   "Pilota",
   "Combattimento",
   "Agilità",
   "Carisma"
  ],
  "equipment": [
   {
    "name": "Blaster",
    "note": ""
   },
   {
    "name": "Maschera",
    "note": ""
   },
   {
    "name": "Walkman e Awesome Mix",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "La Sfera",
    "text": "Ruba la Gemma del Potere e forma i Guardiani."
   },
   {
    "phase": "Fase 3",
    "title": "Ego",
    "text": "Scopre di essere figlio di un Celestiale e perde Yondu."
   },
   {
    "phase": "Fase 5",
    "title": "Vol. 3",
    "text": "Salva Rocket e lascia i Guardiani per tornare a casa."
   }
  ],
  "relations": [
   {
    "id": "c_gamora",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_yondu",
    "role": "Padre adottivo",
    "kind": "family"
   },
   {
    "id": "c_ego_planet",
    "role": "Padre biologico",
    "kind": "family"
   },
   {
    "id": "c_rocket",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_thanos",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "gotg1": "Protagonista",
   "gotg2": "Protagonista",
   "gotghol": "Protagonista",
   "gotg3": "Protagonista",
   "whatif": "Variante",
   "thor4": "Comprimario",
   "av4": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_rocket": {
  "realName": "89P13",
  "status": "Vivo, capo dei Guardiani",
  "actor": "Bradley Cooper (voce)",
  "affiliations": [
   "Guardiani della Galassia",
   "Avengers"
  ],
  "summary": "Procione potenziato dall'Alto Evoluzionario, genio meccanico dal carattere spinoso. Con il Vol. 3 scopriamo il suo passato e diventa il nuovo leader dei Guardiani.",
  "powers": [
   "Genio ingegneristico",
   "Pilota",
   "Armi pesanti",
   "Tattica"
  ],
  "equipment": [
   {
    "name": "Armi costruite da lui",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Cacciatore di taglie",
    "text": "Con Groot incontra Quill e Gamora."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "Sopravvive allo schiocco e partecipa al viaggio nel tempo."
   },
   {
    "phase": "Fase 5",
    "title": "Le origini",
    "text": "In fin di vita rivive gli esperimenti dell'Alto Evoluzionario; guarito, guida i Guardiani."
   }
  ],
  "relations": [
   {
    "id": "c_groot",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_starlord",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_nebula",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_high_evolutionary",
    "role": "Creatore e nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "gotg1": "Protagonista",
   "gotg2": "Protagonista",
   "gotghol": "Protagonista",
   "gotg3": "Protagonista",
   "whatif": "Variante",
   "thor4": "Comprimario",
   "av4": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_gamora": {
  "realName": "Gamora Zen Whoberi Ben Titan",
  "status": "Viva (variante del 2014)",
  "actor": "Zoe Saldaña",
  "affiliations": [
   "Ravagers",
   "Guardiani (ex)"
  ],
  "summary": "Figlia adottiva di Thanos, ultima della sua specie. La Gamora originale viene sacrificata su Vormir; una sua variante del 2014 arriva nel presente e si unisce ai Ravagers.",
  "powers": [
   "Combattimento",
   "Agilità",
   "Guarigione potenziata"
  ],
  "equipment": [
   {
    "name": "Spada Godslayer",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Tradire Thanos",
    "text": "Si allea con Quill per tenere la Gemma lontana da Ronan."
   },
   {
    "phase": "Fase 3",
    "title": "Vormir",
    "text": "Thanos la sacrifica per la Gemma dell'Anima."
   },
   {
    "phase": "Fase 5",
    "title": "La variante",
    "text": "Non ricorda Quill; resta con i Ravagers."
   }
  ],
  "relations": [
   {
    "id": "c_nebula",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_thanos",
    "role": "Padre adottivo, nemico",
    "kind": "enemy"
   },
   {
    "id": "c_starlord",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "gotg1": "Protagonista",
   "gotg2": "Protagonista",
   "av3": "Protagonista",
   "gotg3": "Protagonista",
   "av4": "Comprimario"
  }
 },
 "c_nebula": {
  "realName": "Nebula",
  "status": "Viva, guida Knowhere",
  "actor": "Karen Gillan",
  "affiliations": [
   "Guardiani della Galassia",
   "Avengers"
  ],
  "summary": "Figlia adottiva di Thanos, trasformata in cyborg dalle sue punizioni. Da nemica diventa alleata dei Guardiani e degli Avengers.",
  "powers": [
   "Corpo cibernetico",
   "Combattimento",
   "Infiltrazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Al servizio di Ronan",
    "text": "Antagonista dei Guardiani."
   },
   {
    "phase": "Fase 3",
    "title": "Riconciliazione",
    "text": "Fa pace con Gamora; dopo lo schiocco resta con Tony nello spazio."
   },
   {
    "phase": "Fase 5",
    "title": "Knowhere",
    "text": "Si stabilisce a Knowhere e ne prende la guida."
   }
  ],
  "relations": [
   {
    "id": "c_gamora",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_thanos",
    "role": "Padre adottivo, nemico",
    "kind": "enemy"
   },
   {
    "id": "c_rocket",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_ironman",
    "role": "Compagno di viaggio",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg2": "Protagonista",
   "av4": "Protagonista",
   "gotg3": "Protagonista",
   "whatif": "Variante",
   "gotg1": "Comprimario",
   "gotghol": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_drax": {
  "realName": "Drax",
  "status": "Vivo",
  "actor": "Dave Bautista",
  "affiliations": [
   "Guardiani della Galassia"
  ],
  "summary": "Guerriero che vuole vendicare moglie e figlia uccise da Ronan e Thanos; prende tutto alla lettera.",
  "powers": [
   "Forza e resistenza sovrumane",
   "Combattimento"
  ],
  "equipment": [
   {
    "name": "Coltelli",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Vendetta",
    "text": "Si unisce ai Guardiani per arrivare a Ronan."
   },
   {
    "phase": "Fase 5",
    "title": "Nuova famiglia",
    "text": "Resta su Knowhere a crescere i bambini liberati."
   }
  ],
  "relations": [
   {
    "id": "c_mantis",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_thanos",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_ronan",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "gotg1": "Protagonista",
   "gotg2": "Protagonista",
   "gotg3": "Protagonista",
   "thor4": "Cameo",
   "av4": "Comprimario",
   "gotghol": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_mantis": {
  "realName": "Mantis",
  "status": "Viva",
  "actor": "Pom Klementieff",
  "affiliations": [
   "Guardiani della Galassia"
  ],
  "summary": "Empatica cresciuta da Ego, scopre di essere sorellastra di Peter Quill; dopo il Vol. 3 parte per cercare la propria strada.",
  "powers": [
   "Empatia",
   "Induzione del sonno",
   "Manipolazione delle emozioni"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ego",
    "text": "Svela ai Guardiani il piano di Ego."
   },
   {
    "phase": "Fase 5",
    "title": "Una vita sua",
    "text": "Lascia il gruppo per viaggiare."
   }
  ],
  "relations": [
   {
    "id": "c_drax",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_starlord",
    "role": "Fratellastro",
    "kind": "family"
   },
   {
    "id": "c_ego_planet",
    "role": "Padre adottivo",
    "kind": "family"
   }
  ],
  "roles": {
   "gotg2": "Protagonista",
   "gotghol": "Protagonista",
   "gotg3": "Protagonista",
   "thor4": "Comprimario",
   "av4": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_groot": {
  "realName": "Groot",
  "status": "Vivo",
  "actor": "Vin Diesel (voce)",
  "affiliations": [
   "Guardiani della Galassia",
   "Avengers"
  ],
  "summary": "Creatura arborea che dice solo 'Io sono Groot'. Si sacrifica nel primo film e rinasce come Baby Groot, poi cresce fino all'età adulta.",
  "powers": [
   "Forza",
   "Crescita e rigenerazione",
   "Allungamento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Noi siamo Groot",
    "text": "Si sacrifica per proteggere i compagni."
   },
   {
    "phase": "Fase 3",
    "title": "Il ramoscello",
    "text": "Rinasce, cresce e affronta Thanos in Wakanda."
   }
  ],
  "relations": [
   {
    "id": "c_rocket",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg1": "Protagonista",
   "gotg2": "Protagonista",
   "groot": "Protagonista",
   "gotg3": "Protagonista",
   "thor4": "Comprimario",
   "av4": "Comprimario",
   "gotghol": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_bp_tchalla": {
  "realName": "T'Challa",
  "status": "Deceduto (malattia)",
  "actor": "Chadwick Boseman",
  "affiliations": [
   "Wakanda",
   "Avengers"
  ],
  "summary": "Re del Wakanda e Pantera Nera. Apre il suo paese al mondo dopo la sfida di Killmonger; muore di malattia dopo Endgame lasciando il trono e l'eredità a Shuri.",
  "powers": [
   "Forza e sensi potenziati (erba a forma di cuore)",
   "Combattimento",
   "Diplomazia"
  ],
  "equipment": [
   {
    "name": "Tuta in vibranio",
    "note": "Assorbe e rilascia l'energia cinetica"
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Dopo la morte del padre insegue Bucky, poi rinuncia alla vendetta."
   },
   {
    "phase": "Fase 3",
    "title": "Black Panther",
    "text": "Riconquista il trono contro Killmonger e apre il Wakanda."
   },
   {
    "phase": "Fase 3",
    "title": "Infinity War",
    "text": "Ospita la battaglia del Wakanda contro Thanos."
   }
  ],
  "relations": [
   {
    "id": "c_shuri",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_ramonda",
    "role": "Madre",
    "kind": "family"
   },
   {
    "id": "c_nakia",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_okoye",
    "role": "Generale e amica",
    "kind": "ally"
   },
   {
    "id": "c_killmonger",
    "role": "Cugino, nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "bp1": "Protagonista",
   "whatif": "Variante",
   "av4": "Comprimario",
   "cap3": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_shuri": {
  "realName": "Shuri",
  "status": "Viva, Black Panther",
  "actor": "Letitia Wright",
  "affiliations": [
   "Wakanda"
  ],
  "summary": "Sorella di T'Challa e genio tecnologico del Wakanda. Dopo la morte del fratello ricrea l'erba a forma di cuore e diventa la nuova Black Panther.",
  "powers": [
   "Genio scientifico",
   "Poteri della Pantera Nera"
  ],
  "equipment": [
   {
    "name": "Tuta Black Panther",
    "note": ""
   },
   {
    "name": "Guanti panterici",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Laboratorio del Wakanda",
    "text": "Cura Bucky e prova a estrarre la Gemma da Visione."
   },
   {
    "phase": "Fase 4",
    "title": "Wakanda Forever",
    "text": "Affronta Namor e diventa Black Panther."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Fratello",
    "kind": "family"
   },
   {
    "id": "c_ramonda",
    "role": "Madre",
    "kind": "family"
   },
   {
    "id": "c_namor",
    "role": "Avversario",
    "kind": "rival"
   },
   {
    "id": "c_ironheart",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "bp2": "Protagonista",
   "av4": "Cameo",
   "av5": "Comprimario",
   "av3": "Comprimario",
   "bp1": "Comprimario"
  }
 },
 "c_carol": {
  "realName": "Carol Susan Jane Danvers",
  "status": "Viva",
  "actor": "Brie Larson",
  "affiliations": [
   "Avengers",
   "Starforce Kree (ex)"
  ],
  "summary": "Pilota dell'aeronautica che assorbe l'energia del Tesseract. Creduta Kree, ritrova la sua identità e diventa una delle eroine più potenti dell'universo.",
  "powers": [
   "Energia cosmica",
   "Volo",
   "Forza sovrumana",
   "Assorbimento di energia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Captain Marvel",
    "text": "Nel 1995 scopre la verità sui Kree e sugli Skrull."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "Riporta Tony sulla Terra e combatte Thanos."
   },
   {
    "phase": "Fase 5",
    "title": "The Marvels",
    "text": "Scambia posto con Monica e Kamala e affronta Dar-Benn."
   }
  ],
  "relations": [
   {
    "id": "c_monica_rambeau",
    "role": "Nipote acquisita",
    "kind": "family"
   },
   {
    "id": "c_kamala",
    "role": "Fan e alleata",
    "kind": "ally"
   },
   {
    "id": "c_fury",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_maria_rambeau",
    "role": "Migliore amica",
    "kind": "ally"
   },
   {
    "id": "c_yon_rogg",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cm1": "Protagonista",
   "marvels": "Protagonista",
   "av4": "Cameo",
   "shangchi": "Cameo",
   "whatif": "Variante"
  }
 },
 "c_antman": {
  "realName": "Scott Edward Harris Lang",
  "status": "Vivo",
  "actor": "Paul Rudd",
  "affiliations": [
   "Avengers"
  ],
  "summary": "Ladro con un cuore d'oro scelto da Hank Pym come Ant-Man. Bloccato nel Regno Quantico durante lo schiocco, è lui a suggerire il viaggio nel tempo.",
  "powers": [
   "Rimpicciolirsi e ingrandirsi (particelle Pym)",
   "Comunicazione con le formiche"
  ],
  "equipment": [
   {
    "name": "Tuta di Ant-Man",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Ant-Man",
    "text": "Ruba la tuta e ferma Yellowjacket."
   },
   {
    "phase": "Fase 3",
    "title": "Il Regno Quantico",
    "text": "Resta intrappolato cinque anni e torna con l'idea del viaggio nel tempo."
   },
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Affronta Kang nel Regno Quantico."
   }
  ],
  "relations": [
   {
    "id": "c_wasp",
    "role": "Compagna",
    "kind": "love"
   },
   {
    "id": "c_cassie",
    "role": "Figlia",
    "kind": "family"
   },
   {
    "id": "c_hank_pym",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_kang",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "am1": "Protagonista",
   "am2": "Protagonista",
   "am3": "Protagonista",
   "av4": "Comprimario",
   "cap3": "Comprimario",
   "av5": "Comprimario"
  }
 },
 "c_wasp": {
  "realName": "Hope van Dyne",
  "status": "Viva",
  "actor": "Evangeline Lilly",
  "affiliations": [
   "Avengers"
  ],
  "summary": "Figlia di Hank Pym e Janet van Dyne, combatte come Wasp al fianco di Scott Lang.",
  "powers": [
   "Rimpicciolirsi",
   "Volo",
   "Blaster"
  ],
  "equipment": [
   {
    "name": "Tuta di Wasp",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Riportare Janet",
    "text": "Recupera la madre dal Regno Quantico."
   },
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Affronta Kang con la famiglia."
   }
  ],
  "relations": [
   {
    "id": "c_antman",
    "role": "Compagno",
    "kind": "love"
   },
   {
    "id": "c_hank_pym",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_janet",
    "role": "Madre",
    "kind": "family"
   }
  ],
  "roles": {
   "am2": "Protagonista",
   "am3": "Protagonista",
   "am1": "Comprimario",
   "av4": "Comprimario"
  }
 },
 "c_thanos": {
  "realName": "Thanos",
  "status": "Deceduto (due volte: Infinity War/Endgame)",
  "actor": "Josh Brolin",
  "affiliations": [
   "Ordine Nero"
  ],
  "summary": "Titano folle che vuole cancellare metà della vita nell'universo per 'salvarlo'. Raccoglie le Gemme dell'Infinito e schiocca le dita.",
  "powers": [
   "Forza immensa",
   "Resistenza",
   "Genio tattico"
  ],
  "equipment": [
   {
    "name": "Guanto dell'Infinito",
    "note": ""
   },
   {
    "name": "Spada a doppia lama",
    "note": "Endgame"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Dietro i Chitauri",
    "text": "Manda Loki sulla Terra."
   },
   {
    "phase": "Fase 3",
    "title": "Infinity War",
    "text": "Raccoglie le sei Gemme e realizza lo schiocco."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "La sua versione del 2014 viene cancellata da Tony."
   }
  ],
  "relations": [
   {
    "id": "c_gamora",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_nebula",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_ebony_maw",
    "role": "Servitore",
    "kind": "ally"
   },
   {
    "id": "c_ironman",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_thor",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av3": "Protagonista",
   "av4": "Protagonista",
   "av1": "Cameo",
   "gotg1": "Cameo",
   "av2": "Cameo",
   "whatif": "Variante"
  }
 },
 "c_vision": {
  "realName": "Visione",
  "status": "Distrutto (la sua copia 'Visione Bianco' è attiva)",
  "actor": "Paul Bettany",
  "affiliations": [
   "Avengers"
  ],
  "summary": "Androide nato dall'unione di J.A.R.V.I.S., Ultron e Gemma della Mente. Ucciso da Thanos, rivive nell'illusione di Wanda a Westview.",
  "powers": [
   "Intangibilità",
   "Volo",
   "Raggio della Gemma",
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "La nascita",
    "text": "Creato in Age of Ultron, è degno di sollevare Mjolnir."
   },
   {
    "phase": "Fase 3",
    "title": "La Gemma",
    "text": "Thanos gli strappa la Gemma della Mente."
   },
   {
    "phase": "Fase 4",
    "title": "Westview",
    "text": "Rivive con Wanda in una sitcom illusoria."
   }
  ],
  "relations": [
   {
    "id": "c_wanda",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_ironman",
    "role": "Creatore",
    "kind": "ally"
   },
   {
    "id": "c_white_vision",
    "role": "Copia",
    "kind": "family"
   },
   {
    "id": "c_ultron",
    "role": "Origine, nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av2": "Protagonista",
   "wv": "Protagonista",
   "av3": "Comprimario",
   "cap3": "Comprimario"
  }
 },
 "c_warmachine": {
  "realName": "James Rupert Rhodes",
  "status": "Vivo",
  "actor": "Don Cheadle (Terrence Howard nel 2008)",
  "affiliations": [
   "Avengers",
   "U.S. Air Force"
  ],
  "summary": "Colonnello dell'aeronautica e migliore amico di Tony Stark, pilota l'armatura War Machine.",
  "powers": [
   "Pilota",
   "Strategia militare"
  ],
  "equipment": [
   {
    "name": "Armatura War Machine",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "War Machine",
    "text": "Ottiene un'armatura in Iron Man 2."
   },
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Rimane paralizzato dopo una caduta; torna a camminare con tutori."
   },
   {
    "phase": "Fase 5",
    "title": "Secret Invasion",
    "text": "Per anni sostituito da uno Skrull."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_fury",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "av2": "Comprimario",
   "im1": "Comprimario",
   "av4": "Comprimario",
   "im3": "Comprimario",
   "cap3": "Comprimario",
   "si": "Comprimario",
   "av3": "Comprimario",
   "im2": "Comprimario"
  }
 },
 "c_pepper_potts": {
  "realName": "Virginia 'Pepper' Potts",
  "status": "Viva",
  "actor": "Gwyneth Paltrow",
  "affiliations": [
   "Stark Industries"
  ],
  "summary": "Assistente e poi CEO delle Stark Industries, moglie di Tony e madre di Morgan; in Endgame combatte come Rescue.",
  "powers": [
   "Gestione aziendale"
  ],
  "equipment": [
   {
    "name": "Armatura Rescue",
    "note": "Endgame"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Al fianco di Tony",
    "text": "Lo aiuta a sconfiggere Obadiah Stane."
   },
   {
    "phase": "Fase 3",
    "title": "Rescue",
    "text": "Combatte nella battaglia finale e assiste alla morte di Tony."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_happy_hogan",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "im1": "Comprimario",
   "av4": "Comprimario",
   "im3": "Comprimario",
   "av1": "Comprimario",
   "av3": "Comprimario",
   "im2": "Comprimario"
  }
 },
 "c_happy_hogan": {
  "realName": "Harold 'Happy' Hogan",
  "status": "Vivo",
  "actor": "Jon Favreau",
  "affiliations": [
   "Stark Industries"
  ],
  "summary": "Autista e guardia del corpo di Tony, poi 'tutore' di Peter Parker.",
  "powers": [
   "Pugile"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Babysitter",
    "text": "Controlla Peter per conto di Tony."
   },
   {
    "phase": "Fase 4",
    "title": "L'ultimo a sapere",
    "text": "Dopo l'incantesimo non ricorda Peter."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Amico e capo",
    "kind": "ally"
   },
   {
    "id": "c_peter_mcu",
    "role": "Protetto",
    "kind": "ally"
   },
   {
    "id": "c_may_mcu",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "im3": "Cameo",
   "av4": "Cameo",
   "sm2": "Comprimario",
   "im1": "Comprimario",
   "sm1": "Comprimario",
   "sm3": "Comprimario",
   "im2": "Comprimario"
  }
 },
 "c_jane_foster": {
  "realName": "Jane Foster",
  "status": "Deceduta (Valhalla)",
  "actor": "Natalie Portman",
  "affiliations": [
   "Asgard (onoraria)"
  ],
  "summary": "Astrofisica che studia i ponti Einstein-Rosen. Malata di cancro, diventa Mighty Thor grazie a Mjolnir e muore da eroina.",
  "powers": [
   "Genio scientifico",
   "Poteri di Thor (con Mjolnir)"
  ],
  "equipment": [
   {
    "name": "Mjolnir ricostruito",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "L'incontro",
    "text": "Investe Thor con l'auto nel deserto."
   },
   {
    "phase": "Fase 2",
    "title": "L'Aether",
    "text": "La Gemma della Realtà entra nel suo corpo."
   },
   {
    "phase": "Fase 4",
    "title": "Mighty Thor",
    "text": "Impugna Mjolnir e combatte Gorr."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Grande amore",
    "kind": "love"
   },
   {
    "id": "c_darcy_lewis",
    "role": "Amica e assistente",
    "kind": "ally"
   },
   {
    "id": "c_selvig",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "thor1": "Protagonista",
   "thor2": "Protagonista",
   "thor4": "Protagonista",
   "av4": "Cameo"
  }
 },
 "c_valkyrie": {
  "realName": "Brunnhilde",
  "status": "Viva, regina di Nuova Asgard",
  "actor": "Tessa Thompson",
  "affiliations": [
   "Valchirie",
   "Asgard"
  ],
  "summary": "Ultima delle Valchirie, cacciatrice di taglie su Sakaar. Thor le affida il trono di Nuova Asgard.",
  "powers": [
   "Forza asgardiana",
   "Combattimento",
   "Volo (pegaso)"
  ],
  "equipment": [
   {
    "name": "Dragonfang",
    "note": ""
   },
   {
    "name": "Pegaso alato",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Sakaar",
    "text": "Da cacciatrice di taglie diventa alleata di Thor."
   },
   {
    "phase": "Fase 4",
    "title": "Regina",
    "text": "Governa Nuova Asgard e combatte Gorr."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Alleato e amico",
    "kind": "ally"
   },
   {
    "id": "c_korg",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_hela",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor3": "Protagonista",
   "thor4": "Protagonista",
   "av4": "Cameo"
  }
 },
 "c_hela": {
  "realName": "Hela",
  "status": "Sconfitta (Ragnarok)",
  "actor": "Cate Blanchett",
  "affiliations": [
   "Asgard"
  ],
  "summary": "Primogenita di Odino e dea della morte, imprigionata per la sua sete di conquista. Ritorna alla morte del padre e viene fermata solo dal Ragnarok.",
  "powers": [
   "Forza divina",
   "Creazione di armi",
   "Immortalità legata ad Asgard"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Distrugge Mjolnir e conquista Asgard."
   }
  ],
  "relations": [
   {
    "id": "c_odin",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_thor",
    "role": "Fratello, nemico",
    "kind": "enemy"
   },
   {
    "id": "c_loki",
    "role": "Fratello",
    "kind": "family"
   }
  ],
  "roles": {
   "thor3": "Protagonista"
  }
 },
 "c_odin": {
  "realName": "Odino",
  "status": "Deceduto (Ragnarok)",
  "actor": "Anthony Hopkins",
  "affiliations": [
   "Asgard"
  ],
  "summary": "Padre di tutti e re di Asgard. Adotta Loki dopo la guerra con Jotunheim e muore in Norvegia liberando Hela.",
  "powers": [
   "Forza Odinica",
   "Magia"
  ],
  "equipment": [
   {
    "name": "Gungnir",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "L'esilio di Thor",
    "text": "Punisce l'arroganza del figlio."
   },
   {
    "phase": "Fase 3",
    "title": "Il congedo",
    "text": "Muore annunciando l'arrivo di Hela."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_loki",
    "role": "Figlio adottivo",
    "kind": "family"
   },
   {
    "id": "c_frigga",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_hela",
    "role": "Figlia",
    "kind": "family"
   }
  ],
  "roles": {
   "thor1": "Comprimario",
   "thor3": "Comprimario",
   "thor2": "Comprimario"
  }
 },
 "c_ultron": {
  "realName": "Ultron",
  "status": "Distrutto (Age of Ultron)",
  "actor": "James Spader",
  "affiliations": [],
  "summary": "Intelligenza artificiale creata da Tony Stark e Bruce Banner con la Gemma della Mente; decide che per salvare la Terra bisogna estinguere l'umanità.",
  "powers": [
   "Corpi robotici in vibranio",
   "Controllo della rete",
   "Volo",
   "Raggi energetici"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Age of Ultron",
    "text": "Solleva Sokovia per farla precipitare come un meteorite."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Creatore",
    "kind": "enemy"
   },
   {
    "id": "c_vision",
    "role": "'Figlio' ribelle",
    "kind": "enemy"
   },
   {
    "id": "c_wanda",
    "role": "Alleata tradita",
    "kind": "rival"
   }
  ],
  "roles": {
   "av2": "Protagonista",
   "whatif": "Variante",
   "vq": "Comprimario"
  }
 },
 "c_killmonger": {
  "realName": "N'Jadaka (Erik Stevens)",
  "status": "Deceduto (Black Panther)",
  "actor": "Michael B. Jordan",
  "affiliations": [],
  "summary": "Cugino di T'Challa cresciuto a Oakland, ex soldato delle forze speciali. Vuole usare il vibranio per armare gli oppressi del mondo.",
  "powers": [
   "Addestramento militare",
   "Erba a forma di cuore"
  ],
  "equipment": [
   {
    "name": "Tuta da Pantera dorata",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Il trono",
    "text": "Sconfigge T'Challa nella sfida rituale e prende il trono."
   },
   {
    "phase": "Fase 3",
    "title": "Il tramonto",
    "text": "Sceglie di morire libero."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Cugino, nemico",
    "kind": "enemy"
   },
   {
    "id": "c_klaue",
    "role": "Socio poi vittima",
    "kind": "enemy"
   }
  ],
  "roles": {
   "bp1": "Protagonista",
   "whatif": "Variante"
  }
 },
 "c_maria_hill": {
  "realName": "Maria Hill",
  "status": "Deceduta (Secret Invasion)",
  "actor": "Cobie Smulders",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Vicedirettrice dello S.H.I.E.L.D. e braccio destro di Nick Fury.",
  "powers": [
   "Spionaggio",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "S.H.I.E.L.D.",
    "text": "Al fianco di Fury sull'Helicarrier."
   },
   {
    "phase": "Fase 5",
    "title": "Secret Invasion",
    "text": "Uccisa da Gravik con le sembianze di Fury."
   }
  ],
  "relations": [
   {
    "id": "c_fury",
    "role": "Superiore",
    "kind": "ally"
   }
  ],
  "roles": {
   "av2": "Comprimario",
   "av4": "Comprimario",
   "cap2": "Comprimario",
   "si": "Comprimario",
   "av1": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_coulson": {
  "realName": "Phillip J. Coulson",
  "status": "Deceduto (vive come LMD)",
  "actor": "Clark Gregg",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Agente dello S.H.I.E.L.D. ucciso da Loki e riportato in vita con il progetto T.A.H.I.T.I.; dirige lo S.H.I.E.L.D. dopo la caduta.",
  "powers": [
   "Spionaggio",
   "Leadership"
  ],
  "equipment": [
   {
    "name": "Lola",
    "note": "La sua Corvette volante"
   }
  ],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il collegamento",
    "text": "Unisce le storie dei primi film."
   },
   {
    "phase": "Fase 2",
    "title": "Resurrezione",
    "text": "Torna a guidare una squadra di agenti."
   }
  ],
  "relations": [
   {
    "id": "c_fury",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_quake",
    "role": "Protetta",
    "kind": "ally"
   },
   {
    "id": "c_may",
    "role": "Amica",
    "kind": "love"
   }
  ],
  "roles": {
   "aos": "Protagonista",
   "im1": "Cameo",
   "im2": "Cameo",
   "thor1": "Cameo",
   "whatif": "Variante",
   "cm1": "Comprimario",
   "av1": "Comprimario"
  }
 },
 "c_okoye": {
  "realName": "Okoye",
  "status": "Viva",
  "actor": "Danai Gurira",
  "affiliations": [
   "Dora Milaje (ex)",
   "Midnight Angels"
  ],
  "summary": "Generale delle Dora Milaje, fedele al trono del Wakanda più che a chi lo occupa.",
  "powers": [
   "Combattimento con la lancia"
  ],
  "equipment": [
   {
    "name": "Lancia in vibranio",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Generale",
    "text": "Combatte Killmonger e poi Thanos."
   },
   {
    "phase": "Fase 4",
    "title": "Midnight Angel",
    "text": "Perde il grado ma non la lealtà."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Re",
    "kind": "ally"
   },
   {
    "id": "c_shuri",
    "role": "Regina",
    "kind": "ally"
   }
  ],
  "roles": {
   "wakanda_anim": "Comprimario",
   "av4": "Comprimario",
   "av3": "Comprimario",
   "bp2": "Comprimario",
   "bp1": "Comprimario"
  }
 },
 "c_ancient_one": {
  "realName": "L'Antico",
  "status": "Deceduta (Doctor Strange)",
  "actor": "Tilda Swinton",
  "affiliations": [
   "Maestri delle Arti Mistiche"
  ],
  "summary": "Stregone Supremo per secoli, maestro di Strange; ha usato la Dimensione Oscura per prolungare la sua vita.",
  "powers": [
   "Magia",
   "Proiezione astrale"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Il maestro",
    "text": "Addestra Strange prima di morire."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "Consegna la Gemma del Tempo a Hulk nel 2012."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_mordo",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_kaecilius",
    "role": "Allievo traditore",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ds1": "Protagonista",
   "av4": "Cameo",
   "whatif": "Comprimario"
  }
 },
 "c_wong": {
  "realName": "Wong",
  "status": "Vivo, Stregone Supremo",
  "actor": "Benedict Wong",
  "affiliations": [
   "Maestri delle Arti Mistiche"
  ],
  "summary": "Custode della biblioteca di Kamar-Taj e poi Stregone Supremo; amico (e spalla) di Strange.",
  "powers": [
   "Magia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Custode",
    "text": "Protegge il Sanctum durante l'attacco di Thanos."
   },
   {
    "phase": "Fase 4",
    "title": "Stregone Supremo",
    "text": "Guida i maghi mentre Strange era scomparso."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_abomination_mcu",
    "role": "Compagno di allenamento",
    "kind": "ally"
   }
  ],
  "roles": {
   "shangchi": "Cameo",
   "shehulk": "Cameo",
   "ds2": "Comprimario",
   "av4": "Comprimario",
   "ds1": "Comprimario",
   "sm3": "Comprimario",
   "av3": "Comprimario"
  }
 },
 "c_red_hulk": {
  "realName": "Thaddeus 'Thunderbolt' Ross",
  "status": "Vivo, detenuto alla Zattera",
  "actor": "William Hurt / Harrison Ford",
  "affiliations": [
   "Governo USA"
  ],
  "summary": "Generale ossessionato da Hulk, poi Segretario di Stato e Presidente degli Stati Uniti; manipolato dal Leader si trasforma in Red Hulk.",
  "powers": [
   "Trasformazione in Red Hulk (Brave New World)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il generale",
    "text": "Dà la caccia a Bruce Banner."
   },
   {
    "phase": "Fase 3",
    "title": "Accordi di Sokovia",
    "text": "Impone il controllo governativo agli Avengers."
   },
   {
    "phase": "Fase 5",
    "title": "Red Hulk",
    "text": "Da presidente si trasforma e affronta Sam Wilson."
   }
  ],
  "relations": [
   {
    "id": "c_hulk",
    "role": "Bersaglio",
    "kind": "enemy"
   },
   {
    "id": "c_sam",
    "role": "Avversario poi alleato",
    "kind": "rival"
   },
   {
    "id": "c_leader",
    "role": "Manipolatore",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap4": "Protagonista",
   "av4": "Comprimario",
   "cap3": "Comprimario",
   "hulk": "Comprimario",
   "av3": "Comprimario",
   "bw": "Comprimario"
  }
 },
 "c_zemo": {
  "realName": "Helmut Zemo",
  "status": "Vivo, detenuto alla Zattera",
  "actor": "Daniel Brühl",
  "affiliations": [
   "Sokovia (ex esercito)"
  ],
  "summary": "Ex militare sokoviano che ha perso la famiglia in Age of Ultron e decide di distruggere gli Avengers dall'interno.",
  "powers": [
   "Strategia",
   "Manipolazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Fa scontrare Iron Man e Captain America."
   },
   {
    "phase": "Fase 4",
    "title": "Alleato scomodo",
    "text": "Aiuta Sam e Bucky."
   }
  ],
  "relations": [
   {
    "id": "c_bucky",
    "role": "Pedina e alleato",
    "kind": "rival"
   },
   {
    "id": "c_cap_rogers",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap3": "Protagonista",
   "tfatws": "Protagonista"
  }
 },
 "c_yelena": {
  "realName": "Yelena Belova",
  "status": "Viva",
  "actor": "Florence Pugh",
  "affiliations": [
   "Thunderbolts / New Avengers",
   "Stanza Rossa (ex)"
  ],
  "summary": "Vedova Nera cresciuta con Natasha come sorella. Dopo la morte di lei cerca un senso e trova una nuova famiglia nei Thunderbolts.",
  "powers": [
   "Spionaggio",
   "Combattimento",
   "Armi"
  ],
  "equipment": [
   {
    "name": "Gilet tattico",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Sorelle",
    "text": "Ritrova Natasha e insieme liberano le Vedove."
   },
   {
    "phase": "Fase 4",
    "title": "Hawkeye",
    "text": "Dà la caccia a Clint, ritenendolo colpevole della morte di Natasha."
   },
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Guida la squadra e salva Bob dal Vuoto."
   }
  ],
  "relations": [
   {
    "id": "c_widow",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_red_guardian",
    "role": "Padre adottivo",
    "kind": "family"
   },
   {
    "id": "c_melina",
    "role": "Madre adottiva",
    "kind": "family"
   },
   {
    "id": "c_sentry_bob",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_val_fontaine",
    "role": "Datrice di lavoro, nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "bw": "Protagonista",
   "tbolts": "Protagonista",
   "mzombies": "Variante",
   "av5": "Comprimario",
   "hawkeye": "Comprimario"
  }
 },
 "c_kate_bishop": {
  "realName": "Katherine Elizabeth Bishop",
  "status": "Viva",
  "actor": "Hailee Steinfeld",
  "affiliations": [
   "Young Avengers (in formazione)"
  ],
  "summary": "Giovane arciera cresciuta idolatrando Occhio di Falco; diventa la nuova Hawkeye.",
  "powers": [
   "Tiro con l'arco",
   "Arti marziali",
   "Scherma"
  ],
  "equipment": [
   {
    "name": "Arco",
    "note": ""
   },
   {
    "name": "Frecce trucco",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Hawkeye",
    "text": "Indossa per caso il costume di Ronin e coinvolge Clint."
   },
   {
    "phase": "Fase 5",
    "title": "Reclutata",
    "text": "Kamala Khan le propone di formare una squadra."
   }
  ],
  "relations": [
   {
    "id": "c_hawkeye",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_yelena",
    "role": "Rivale poi amica",
    "kind": "rival"
   },
   {
    "id": "c_kamala",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_kingpin",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "hawkeye": "Protagonista",
   "marvels": "Cameo",
   "mzombies": "Variante"
  }
 },
 "c_kamala": {
  "realName": "Kamala Khan",
  "status": "Viva",
  "actor": "Iman Vellani",
  "affiliations": [
   "Young Avengers (fondatrice)"
  ],
  "summary": "Adolescente di Jersey City, fan di Captain Marvel, che ottiene poteri da un bracciale di famiglia; scopre di essere una mutante.",
  "powers": [
   "Costrutti di luce solida",
   "Allungamento",
   "Mutante"
  ],
  "equipment": [
   {
    "name": "Bracciale Quantum Band",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Ms. Marvel",
    "text": "Il bracciale risveglia i suoi poteri e la storia della sua famiglia."
   },
   {
    "phase": "Fase 5",
    "title": "The Marvels",
    "text": "Combatte con le sue eroine e recluta Kate Bishop."
   }
  ],
  "relations": [
   {
    "id": "c_carol",
    "role": "Idolo",
    "kind": "ally"
   },
   {
    "id": "c_monica_rambeau",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_kate_bishop",
    "role": "Prima recluta",
    "kind": "ally"
   }
  ],
  "roles": {
   "msmarvel": "Protagonista",
   "marvels": "Protagonista",
   "mzombies": "Variante"
  }
 },
 "c_moonknight": {
  "realName": "Marc Spector",
  "status": "Vivo",
  "actor": "Oscar Isaac",
  "affiliations": [
   "Khonshu"
  ],
  "summary": "Ex mercenario con un disturbo dissociativo d'identità (Marc, Steven Grant, Jake Lockley), avatar del dio egizio della luna Khonshu.",
  "powers": [
   "Forza e resistenza potenziate da Khonshu",
   "Guarigione",
   "Combattimento"
  ],
  "equipment": [
   {
    "name": "Costume di Moon Knight",
    "note": ""
   },
   {
    "name": "Completo di Mr. Knight",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Moon Knight",
    "text": "Steven scopre di condividere il corpo con Marc e affronta Arthur Harrow."
   }
  ],
  "relations": [
   {
    "id": "c_layla",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_harrow",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "mk": "Protagonista"
  }
 },
 "c_shehulk": {
  "realName": "Jennifer Walters",
  "status": "Viva",
  "actor": "Tatiana Maslany",
  "affiliations": [],
  "summary": "Avvocata che ottiene i poteri di Hulk dal sangue del cugino Bruce. Rompe la quarta parete e difende i superumani in tribunale.",
  "powers": [
   "Forza sovrumana",
   "Resistenza",
   "Controllo della trasformazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "She-Hulk",
    "text": "Diventa avvocata dei superumani e affronta Titania e Intelligencia."
   }
  ],
  "relations": [
   {
    "id": "c_hulk",
    "role": "Cugino",
    "kind": "family"
   },
   {
    "id": "c_daredevil",
    "role": "Amore e collega",
    "kind": "love"
   },
   {
    "id": "c_titania",
    "role": "Rivale",
    "kind": "enemy"
   }
  ],
  "roles": {
   "shehulk": "Protagonista"
  }
 },
 "c_namor": {
  "realName": "K'uk'ulkan",
  "status": "Vivo",
  "actor": "Tenoch Huerta",
  "affiliations": [
   "Talokan"
  ],
  "summary": "Re mutante del popolo sottomarino di Talokan, nato in Messico nel XVI secolo; protegge il vibranio del suo regno.",
  "powers": [
   "Forza sovrumana",
   "Volo (ali alle caviglie)",
   "Respiro subacqueo",
   "Longevità"
  ],
  "equipment": [
   {
    "name": "Lancia",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Wakanda Forever",
    "text": "Si scontra con il Wakanda per proteggere Talokan, poi si allea con Shuri."
   }
  ],
  "relations": [
   {
    "id": "c_shuri",
    "role": "Avversaria poi alleata",
    "kind": "rival"
   },
   {
    "id": "c_ironheart",
    "role": "Bersaglio",
    "kind": "enemy"
   }
  ],
  "roles": {
   "bp2": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_kang": {
  "realName": "Kang il Conquistatore (Nathaniel Richards)",
  "status": "Sconfitto nel Regno Quantico",
  "actor": "Jonathan Majors",
  "affiliations": [
   "Consiglio dei Kang"
  ],
  "summary": "Variante di Colui Che Rimane esiliata nel Regno Quantico per la sua pericolosità; le sue innumerevoli varianti minacciano il Multiverso.",
  "powers": [
   "Tecnologia del futuro",
   "Genio",
   "Viaggio nel tempo"
  ],
  "equipment": [
   {
    "name": "Tuta da battaglia",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Tenta di fuggire dal Regno Quantico e viene sconfitto da Scott e Hope."
   }
  ],
  "relations": [
   {
    "id": "c_he_who_remains",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_antman",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_janet",
    "role": "Ex alleata, nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "am3": "Protagonista",
   "loki": "Variante"
  }
 },
 "c_sylvie": {
  "realName": "Sylvie Laufeydottir",
  "status": "Viva",
  "actor": "Sophia Di Martino",
  "affiliations": [],
  "summary": "Variante femminile di Loki, braccata dalla TVA fin da bambina; uccide Colui Che Rimane liberando il Multiverso.",
  "powers": [
   "Incantamento",
   "Magia",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Loki",
    "text": "Fugge dalla TVA e raggiunge la Cittadella alla fine del tempo."
   }
  ],
  "relations": [
   {
    "id": "c_loki",
    "role": "Variante, legame speciale",
    "kind": "love"
   },
   {
    "id": "c_mobius",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_he_who_remains",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "loki": "Protagonista"
  }
 },
 "c_mobius": {
  "realName": "Mobius M. Mobius",
  "status": "Vivo",
  "actor": "Owen Wilson",
  "affiliations": [
   "TVA (ex)"
  ],
  "summary": "Analista della TVA esperto di varianti di Loki; ne diventa il migliore amico.",
  "powers": [
   "Analisi e interrogatorio"
  ],
  "equipment": [
   {
    "name": "Tempo-Pad",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Analista",
    "text": "Recluta Loki per catturare una variante."
   },
   {
    "phase": "Fase 5",
    "title": "La verità",
    "text": "Scopre di essere anch'egli una variante."
   }
  ],
  "relations": [
   {
    "id": "c_loki",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_hunter_b15",
    "role": "Collega",
    "kind": "ally"
   }
  ],
  "roles": {
   "loki": "Protagonista"
  }
 },
 "c_shangchi": {
  "realName": "Xu Shang-Chi",
  "status": "Vivo",
  "actor": "Simu Liu",
  "affiliations": [
   "Dieci Anelli (leader)"
  ],
  "summary": "Figlio di Wenwu addestrato come assassino, fugge a San Francisco; eredita i Dieci Anelli e ne prende il comando.",
  "powers": [
   "Arti marziali",
   "Padronanza dei Dieci Anelli"
  ],
  "equipment": [
   {
    "name": "I Dieci Anelli",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "La leggenda",
    "text": "Affronta il padre a Ta Lo e sconfigge il Divoratore di Anime."
   }
  ],
  "relations": [
   {
    "id": "c_wenwu",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_xialing",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_katy",
    "role": "Migliore amica",
    "kind": "ally"
   },
   {
    "id": "c_wong",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "shangchi": "Protagonista",
   "mzombies": "Variante",
   "av5": "Comprimario"
  }
 },
 "c_agatha": {
  "realName": "Agatha Harkness",
  "status": "Fantasma (dopo Agatha All Along)",
  "actor": "Kathryn Hahn",
  "affiliations": [
   "Congrega di Salem (ex)"
  ],
  "summary": "Strega del XVII secolo che assorbe i poteri delle altre streghe. Smaschera Wanda a Westview e poi percorre la Strada delle Streghe.",
  "powers": [
   "Magia",
   "Assorbimento di poteri"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "La vicina ficcanaso",
    "text": "Scopre i segreti di Westview."
   },
   {
    "phase": "Fase 5",
    "title": "La Strada delle Streghe",
    "text": "Con Billy e una congrega improvvisata affronta la Morte."
   }
  ],
  "relations": [
   {
    "id": "c_wanda",
    "role": "Nemica",
    "kind": "enemy"
   },
   {
    "id": "c_wiccan",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_rio_vidal",
    "role": "Ex amante",
    "kind": "love"
   }
  ],
  "roles": {
   "agatha": "Protagonista",
   "wv": "Comprimario"
  }
 },
 "c_ironheart": {
  "realName": "Riri Williams",
  "status": "Viva",
  "actor": "Dominique Thorne",
  "affiliations": [],
  "summary": "Genio diciannovenne del MIT che costruisce da sola un'armatura; dopo il Wakanda torna a Chicago tra tecnologia e magia.",
  "powers": [
   "Genio ingegneristico"
  ],
  "equipment": [
   {
    "name": "Armatura Ironheart",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Wakanda Forever",
    "text": "Costruisce un rilevatore di vibranio e finisce nel mirino di Namor."
   },
   {
    "phase": "Fase 5",
    "title": "Ironheart",
    "text": "Si unisce alla banda di The Hood per finanziare l'armatura."
   }
  ],
  "relations": [
   {
    "id": "c_shuri",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_parker_robbins",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_mephisto",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ironheart": "Protagonista",
   "bp2": "Comprimario"
  }
 },
 "c_red_guardian": {
  "realName": "Alexei Shostakov",
  "status": "Vivo",
  "actor": "David Harbour",
  "affiliations": [
   "Thunderbolts / New Avengers"
  ],
  "summary": "Supersoldato sovietico, 'padre' di Natasha e Yelena nella finta famiglia; vanitoso ma dal cuore grande.",
  "powers": [
   "Forza potenziata"
  ],
  "equipment": [
   {
    "name": "Scudo",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Black Widow",
    "text": "Evade di prigione per aiutare le figlie."
   },
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Fa l'autista ma si unisce alla squadra."
   }
  ],
  "relations": [
   {
    "id": "c_yelena",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_widow",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_melina",
    "role": "Ex moglie",
    "kind": "love"
   }
  ],
  "roles": {
   "bw": "Protagonista",
   "tbolts": "Protagonista",
   "mzombies": "Variante",
   "av5": "Comprimario"
  }
 },
 "c_sentry_bob": {
  "realName": "Robert 'Bob' Reynolds",
  "status": "Vivo",
  "actor": "Lewis Pullman",
  "affiliations": [
   "Thunderbolts / New Avengers"
  ],
  "summary": "Uomo fragile, unico sopravvissuto del Progetto Sentry di Valentina; dentro di sé nasconde Void.",
  "powers": [
   "Forza e volo",
   "Potere quasi illimitato",
   "Void (oscurità)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Diventa Sentry, poi Void; Yelena lo salva."
   }
  ],
  "relations": [
   {
    "id": "c_yelena",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_val_fontaine",
    "role": "Creatrice",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tbolts": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_monica_rambeau": {
  "realName": "Monica Rambeau",
  "status": "Viva, bloccata in un altro universo",
  "actor": "Teyonah Parris",
  "affiliations": [
   "S.W.O.R.D."
  ],
  "summary": "Figlia di Maria Rambeau e 'nipote' di Carol; acquisisce poteri attraversando l'Hex di Westview.",
  "powers": [
   "Percezione e manipolazione dell'energia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "WandaVision",
    "text": "Entra nell'Hex e ne esce con i poteri."
   },
   {
    "phase": "Fase 5",
    "title": "The Marvels",
    "text": "Chiude lo strappo e finisce nell'universo degli X-Men."
   }
  ],
  "relations": [
   {
    "id": "c_carol",
    "role": "Zia acquisita",
    "kind": "family"
   },
   {
    "id": "c_maria_rambeau",
    "role": "Madre",
    "kind": "family"
   },
   {
    "id": "c_kamala",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "wv": "Protagonista",
   "marvels": "Protagonista",
   "cm1": "Comprimario"
  }
 },
 "c_daredevil": {
  "realName": "Matthew Michael Murdock",
  "status": "Vivo",
  "actor": "Charlie Cox",
  "affiliations": [
   "Defenders",
   "Nelson & Murdock"
  ],
  "summary": "Avvocato cieco di Hell's Kitchen con sensi sovrumani; di notte è il diavolo che protegge il quartiere.",
  "powers": [
   "Sensi sovrumani",
   "Senso radar",
   "Arti marziali"
  ],
  "equipment": [
   {
    "name": "Bastoni da combattimento",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Daredevil",
    "text": "Affronta Fisk, la Mano e Bullseye."
   },
   {
    "phase": "Fase 5",
    "title": "Born Again",
    "text": "Dopo la morte di Foggy torna a indossare il costume contro il sindaco Fisk."
   }
  ],
  "relations": [
   {
    "id": "c_foggy_nelson",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_karen_page",
    "role": "Amore e amica",
    "kind": "love"
   },
   {
    "id": "c_elektra_netflix",
    "role": "Ex amore",
    "kind": "love"
   },
   {
    "id": "c_kingpin",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_bullseye",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_punisher",
    "role": "Alleato scomodo",
    "kind": "rival"
   }
  ],
  "roles": {
   "dd": "Protagonista",
   "def": "Protagonista",
   "ddba": "Protagonista",
   "sm3": "Cameo",
   "shehulk": "Comprimario",
   "echo": "Comprimario"
  }
 },
 "c_kingpin": {
  "realName": "Wilson Grant Fisk",
  "status": "Vivo, sindaco di New York",
  "actor": "Vincent D'Onofrio",
  "affiliations": [],
  "summary": "Re del crimine di New York, freddo e violento, ossessionato dal controllo della città fino a diventarne sindaco.",
  "powers": [
   "Forza fisica",
   "Mente criminale"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Daredevil",
    "text": "Ascesa e caduta a Hell's Kitchen."
   },
   {
    "phase": "Fase 4",
    "title": "Hawkeye",
    "text": "Capo della Tracksuit Mafia, colpito da Maya."
   },
   {
    "phase": "Fase 5",
    "title": "Sindaco",
    "text": "Vince le elezioni e dichiara guerra ai vigilanti."
   }
  ],
  "relations": [
   {
    "id": "c_vanessa_fisk",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_daredevil",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_echo_maya",
    "role": "Nipote adottiva",
    "kind": "family"
   }
  ],
  "roles": {
   "dd": "Protagonista",
   "ddba": "Protagonista",
   "echo": "Comprimario",
   "hawkeye": "Comprimario"
  }
 },
 "c_punisher": {
  "realName": "Francis Castle",
  "status": "Vivo",
  "actor": "Jon Bernthal",
  "affiliations": [],
  "summary": "Ex marine che dopo il massacro della famiglia combatte il crimine con metodi letali.",
  "powers": [
   "Addestramento militare",
   "Armi"
  ],
  "equipment": [
   {
    "name": "Giubbotto con il teschio",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Il Punitore",
    "text": "Vendica la famiglia e affronta Billy Russo."
   },
   {
    "phase": "Fase 5",
    "title": "Born Again",
    "text": "Torna a New York contro la task force di Fisk."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Alleato scomodo",
    "kind": "rival"
   },
   {
    "id": "c_karen_page",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_billy_russo",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "punisher": "Protagonista",
   "pun2": "Comprimario",
   "ddba": "Comprimario",
   "sm4": "Comprimario",
   "dd": "Comprimario"
  }
 },
 "c_jessica_jones": {
  "realName": "Jessica Jones",
  "status": "Viva",
  "actor": "Krysten Ritter",
  "affiliations": [
   "Defenders",
   "Alias Investigations"
  ],
  "summary": "Investigatrice privata con superforza, segnata dagli anni sotto il controllo di Kilgrave.",
  "powers": [
   "Forza sovrumana",
   "Salti"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Jessica Jones",
    "text": "Si libera di Kilgrave."
   },
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Si allea con Matt, Luke e Danny."
   }
  ],
  "relations": [
   {
    "id": "c_trish",
    "role": "Sorella adottiva",
    "kind": "family"
   },
   {
    "id": "c_luke_cage",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_kilgrave",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "jj": "Protagonista",
   "def": "Protagonista",
   "ddba": "Comprimario"
  }
 },
 "c_luke_cage": {
  "realName": "Carl Lucas / Luke Cage",
  "status": "Vivo",
  "actor": "Mike Colter",
  "affiliations": [
   "Defenders"
  ],
  "summary": "Ex detenuto dalla pelle impenetrabile, protettore di Harlem.",
  "powers": [
   "Pelle impenetrabile",
   "Forza sovrumana"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Luke Cage",
    "text": "Affronta Cottonmouth e Diamondback."
   },
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Combatte la Mano."
   }
  ],
  "relations": [
   {
    "id": "c_jessica_jones",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_claire_temple",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_iron_fist",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_misty_knight",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_cottonmouth",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "lc": "Protagonista",
   "def": "Protagonista",
   "jj": "Cameo",
   "if": "Cameo"
  }
 },
 "c_iron_fist": {
  "realName": "Daniel Rand",
  "status": "Vivo",
  "actor": "Finn Jones",
  "affiliations": [
   "Defenders",
   "K'un-Lun"
  ],
  "summary": "Erede miliardario cresciuto a K'un-Lun, custode del Pugno d'Acciaio.",
  "powers": [
   "Pugno d'Acciaio (chi)",
   "Arti marziali"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Iron Fist",
    "text": "Torna a New York e scopre la Mano dentro la sua azienda."
   }
  ],
  "relations": [
   {
    "id": "c_colleen",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_luke_cage",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_madame_gao",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "if": "Protagonista",
   "def": "Protagonista",
   "lc": "Cameo"
  }
 },
 "c_reed_f4": {
  "realName": "Reed Richards",
  "status": "Vivo",
  "actor": "Pedro Pascal",
  "affiliations": [
   "Fantastici Quattro"
  ],
  "summary": "Scienziato più brillante di Earth-828 e capo dei Fantastici Quattro; il suo corpo può allungarsi a piacere.",
  "powers": [
   "Elasticità",
   "Genio scientifico"
  ],
  "equipment": [
   {
    "name": "Fantasticar",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Affronta Galactus per proteggere la Terra e il figlio Franklin."
   }
  ],
  "relations": [
   {
    "id": "c_sue_f4",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_franklin",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_ben_f4",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_johnny_f4",
    "role": "Cognato",
    "kind": "family"
   },
   {
    "id": "c_galactus_f4",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "f4_25": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_sue_f4": {
  "realName": "Susan Storm",
  "status": "Viva",
  "actor": "Vanessa Kirby",
  "affiliations": [
   "Fantastici Quattro"
  ],
  "summary": "La Donna Invisibile, cuore e forza dei Fantastici Quattro.",
  "powers": [
   "Invisibilità",
   "Campi di forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Mette al mondo Franklin e affronta Galactus."
   }
  ],
  "relations": [
   {
    "id": "c_reed_f4",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_johnny_f4",
    "role": "Fratello",
    "kind": "family"
   },
   {
    "id": "c_franklin",
    "role": "Figlio",
    "kind": "family"
   }
  ],
  "roles": {
   "f4_25": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_johnny_f4": {
  "realName": "Jonathan Storm",
  "status": "Vivo",
  "actor": "Joseph Quinn",
  "affiliations": [
   "Fantastici Quattro"
  ],
  "summary": "La Torcia Umana, fratello minore di Sue, impulsivo e brillante.",
  "powers": [
   "Fiamme",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Decifra il messaggio della Silver Surfer."
   }
  ],
  "relations": [
   {
    "id": "c_sue_f4",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_silver_surfer_f4",
    "role": "Avversaria",
    "kind": "rival"
   }
  ],
  "roles": {
   "f4_25": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_ben_f4": {
  "realName": "Benjamin Grimm",
  "status": "Vivo",
  "actor": "Ebon Moss-Bachrach",
  "affiliations": [
   "Fantastici Quattro"
  ],
  "summary": "La Cosa, pilota e migliore amico di Reed, trasformato in un colosso di roccia arancione.",
  "powers": [
   "Forza sovrumana",
   "Pelle di roccia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Protegge la famiglia contro Galactus."
   }
  ],
  "relations": [
   {
    "id": "c_reed_f4",
    "role": "Migliore amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "f4_25": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_wolverine": {
  "realName": "James 'Logan' Howlett",
  "status": "Deceduto in Logan (una sua variante è viva)",
  "actor": "Hugh Jackman",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante dal fattore rigenerante e scheletro di adamantio. Dalla Fox al Multiverso: muore in Logan, mentre una sua variante 'peggiore' affianca Deadpool.",
  "powers": [
   "Fattore rigenerante",
   "Artigli di adamantio",
   "Sensi animali",
   "Longevità"
  ],
  "equipment": [
   {
    "name": "Scheletro di adamantio",
    "note": "Programma Arma X"
   }
  ],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Senza memoria, trova una casa nella scuola di Xavier."
   },
   {
    "phase": "Fox",
    "title": "Giorni di un futuro passato",
    "text": "Viaggia nel 1973 per cambiare la storia."
   },
   {
    "phase": "Fox",
    "title": "Logan",
    "text": "Nel 2029 protegge Laura e muore."
   },
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Una sua variante salva l'universo di Deadpool."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_jean_grey",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_x23",
    "role": "Figlia (clone)",
    "kind": "family"
   },
   {
    "id": "c_deadpool",
    "role": "Alleato scomodo",
    "kind": "rival"
   },
   {
    "id": "c_sabretooth_fox",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_stryker",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "x3": "Protagonista",
   "wolv1": "Protagonista",
   "wolv2": "Protagonista",
   "xdofp": "Protagonista",
   "logan": "Protagonista",
   "dp3": "Protagonista",
   "xfc": "Cameo",
   "xapoc": "Cameo"
  }
 },
 "c_xavier": {
  "realName": "Charles Francis Xavier",
  "status": "Deceduto (Logan)",
  "actor": "Patrick Stewart / James McAvoy",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Il telepate più potente del mondo, fondatore degli X-Men e della scuola per giovani dotati.",
  "powers": [
   "Telepatia",
   "Controllo mentale"
  ],
  "equipment": [
   {
    "name": "Cerebro",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Fonda gli X-Men con Erik Lehnsherr."
   },
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Guida la scuola e il sogno di convivenza."
   },
   {
    "phase": "Fox",
    "title": "Logan",
    "text": "Anziano e malato, muore proteggendo Laura."
   }
  ],
  "relations": [
   {
    "id": "c_magneto",
    "role": "Amico e rivale",
    "kind": "rival"
   },
   {
    "id": "c_wolverine",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_jean_grey",
    "role": "Allieva",
    "kind": "ally"
   },
   {
    "id": "c_mystique",
    "role": "Sorella adottiva",
    "kind": "family"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "x3": "Protagonista",
   "xfc": "Protagonista",
   "xdofp": "Protagonista",
   "xapoc": "Protagonista",
   "xdp": "Protagonista",
   "logan": "Protagonista",
   "wolv1": "Cameo",
   "wolv2": "Cameo",
   "ds2": "Variante",
   "av5": "Comprimario"
  }
 },
 "c_magneto": {
  "realName": "Erik Lehnsherr",
  "status": "Sconosciuto",
  "actor": "Ian McKellen / Michael Fassbender",
  "affiliations": [
   "Confraternita dei Mutanti"
  ],
  "summary": "Sopravvissuto all'Olocausto con il controllo del magnetismo, convinto che i mutanti debbano difendersi dagli umani con ogni mezzo.",
  "powers": [
   "Controllo del magnetismo"
  ],
  "equipment": [
   {
    "name": "Elmo",
    "note": "Blocca la telepatia"
   }
  ],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Amico di Charles, se ne separa dopo Cuba."
   },
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Guida la Confraternita contro gli umani."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Amico e rivale",
    "kind": "rival"
   },
   {
    "id": "c_mystique",
    "role": "Alleata",
    "kind": "ally"
   },
   {
    "id": "c_quicksilver_fox",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_shaw",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "x3": "Protagonista",
   "xfc": "Protagonista",
   "xdofp": "Protagonista",
   "xapoc": "Protagonista",
   "xdp": "Protagonista",
   "wolv2": "Cameo",
   "av5": "Comprimario"
  }
 },
 "c_deadpool": {
  "realName": "Wade Winston Wilson",
  "status": "Vivo",
  "actor": "Ryan Reynolds",
  "affiliations": [
   "X-Men (stagista)",
   "X-Force"
  ],
  "summary": "Mercenario sfigurato e immortale che rompe la quarta parete; finisce nel Multiverso e salva il suo universo con Wolverine.",
  "powers": [
   "Fattore rigenerante",
   "Combattimento",
   "Rottura della quarta parete"
  ],
  "equipment": [
   {
    "name": "Katane",
    "note": ""
   },
   {
    "name": "Pistole",
    "note": ""
   },
   {
    "name": "Cintura temporale",
    "note": "Deadpool 2"
   }
  ],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool",
    "text": "Diventa Deadpool e cerca vendetta su Ajax."
   },
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Forma la X-Force e salva Russell."
   },
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Arruolato (e tradito) dalla TVA, affronta Cassandra Nova nel Vuoto."
   }
  ],
  "relations": [
   {
    "id": "c_vanessa",
    "role": "Compagna",
    "kind": "love"
   },
   {
    "id": "c_wolverine",
    "role": "Alleato scomodo",
    "kind": "rival"
   },
   {
    "id": "c_cable_fox",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_colossus_fox",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_paradox",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_cassandra_nova",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dp1": "Protagonista",
   "dp2": "Protagonista",
   "dp3": "Protagonista",
   "wolv1": "Cameo"
  }
 },
 "c_venom": {
  "realName": "Edward Brock",
  "status": "Eddie vivo, simbionte sacrificato",
  "actor": "Tom Hardy",
  "affiliations": [],
  "summary": "Giornalista che si lega al simbionte alieno Venom; i due diventano un 'protettore letale' e una coppia inseparabile.",
  "powers": [
   "Forza",
   "Tentacoli e trasformazione (simbionte)",
   "Guarigione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Venom",
    "text": "Si lega al simbionte e sconfigge Riot."
   },
   {
    "phase": "Sony",
    "title": "La furia di Carnage",
    "text": "Affronta Cletus Kasady."
   },
   {
    "phase": "Sony",
    "title": "The Last Dance",
    "text": "In fuga da Knull, Venom si sacrifica."
   }
  ],
  "relations": [
   {
    "id": "c_anne_weying_sony",
    "role": "Ex fidanzata",
    "kind": "love"
   },
   {
    "id": "c_carnage",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_knull",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "venom1": "Protagonista",
   "venom2": "Protagonista",
   "venom3": "Protagonista",
   "sm3": "Cameo"
  }
 },
 "c_raimi_spidey": {
  "realName": "Peter Parker",
  "status": "Vivo",
  "actor": "Tobey Maguire",
  "affiliations": [],
  "summary": "Lo Spider-Man della trilogia di Sam Raimi: timido fotografo del Daily Bugle con ragnatele organiche.",
  "powers": [
   "Forza e agilità di ragno",
   "Senso di ragno",
   "Ragnatele organiche"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man",
    "text": "Perde zio Ben e sconfigge Green Goblin."
   },
   {
    "phase": "Sony",
    "title": "Spider-Man 2",
    "text": "Affronta Doc Ock e conquista Mary Jane."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Aiuta le sue varianti nel Multiverso."
   }
  ],
  "relations": [
   {
    "id": "c_mj_raimi",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_may_raimi",
    "role": "Zia",
    "kind": "family"
   },
   {
    "id": "c_harry_raimi",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_green_goblin_raimi",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_doc_ock_raimi",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "raimi1": "Protagonista",
   "raimi2": "Protagonista",
   "raimi3": "Protagonista",
   "sm3": "Variante"
  }
 },
 "c_tasm_spidey": {
  "realName": "Peter Parker",
  "status": "Vivo",
  "actor": "Andrew Garfield",
  "affiliations": [],
  "summary": "Lo Spider-Man di Marc Webb, segnato dalla perdita di Gwen Stacy.",
  "powers": [
   "Forza e agilità di ragno",
   "Senso di ragno"
  ],
  "equipment": [
   {
    "name": "Lancia-ragnatele",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Sony",
    "title": "The Amazing Spider-Man",
    "text": "Scopre i segreti del padre e affronta Lizard."
   },
   {
    "phase": "Sony",
    "title": "TASM 2",
    "text": "Non riesce a salvare Gwen."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Salva MJ al posto di Gwen."
   }
  ],
  "relations": [
   {
    "id": "c_gwen_tasm",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_harry_tasm",
    "role": "Amico poi nemico",
    "kind": "enemy"
   },
   {
    "id": "c_lizard_tasm",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_electro_tasm",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tasm1": "Protagonista",
   "tasm2": "Protagonista",
   "sm3": "Variante"
  }
 },
 "c_miles": {
  "realName": "Miles Morales",
  "status": "Vivo",
  "actor": "Shameik Moore (voce)",
  "affiliations": [
   "Spider-Society (in fuga)"
  ],
  "summary": "Ragazzo di Brooklyn morso da un ragno radioattivo; diventa Spider-Man e si ribella all'idea degli 'eventi canonici'.",
  "powers": [
   "Poteri di ragno",
   "Mimetismo",
   "Venom Strike"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Un nuovo universo",
    "text": "Impara a essere Spider-Man con le varianti."
   },
   {
    "phase": "Animazione",
    "title": "Across the Spider-Verse",
    "text": "Fugge dalla Spider-Society per salvare suo padre."
   }
  ],
  "relations": [
   {
    "id": "c_gwen_sv",
    "role": "Amica",
    "kind": "love"
   },
   {
    "id": "c_peter_b",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_miguel_ohara",
    "role": "Avversario",
    "kind": "rival"
   },
   {
    "id": "c_spot_sv",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "sv1": "Protagonista",
   "sv2": "Protagonista"
  }
 },
 "c_gwen_sv": {
  "realName": "Gwen Stacy",
  "status": "Viva",
  "actor": "Hailee Steinfeld (voce)",
  "affiliations": [
   "Spider-Society"
  ],
  "summary": "Spider-Woman di Earth-65, batterista e amica di Miles.",
  "powers": [
   "Poteri di ragno"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Spider-Verse",
    "text": "Aiuta Miles e poi lo cerca nel Multiverso."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Amico",
    "kind": "love"
   }
  ],
  "roles": {
   "sv1": "Protagonista",
   "sv2": "Protagonista"
  }
 },
 "c_x23": {
  "realName": "Laura Kinney",
  "status": "Viva",
  "actor": "Dafne Keen",
  "affiliations": [],
  "summary": "Clone giovane di Wolverine creato da Transigen, feroce e silenziosa.",
  "powers": [
   "Artigli di adamantio",
   "Fattore rigenerante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Logan",
    "text": "Fugge da Transigen con Logan."
   },
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Ricompare nel Vuoto."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_xavier",
    "role": "Protettore",
    "kind": "ally"
   }
  ],
  "roles": {
   "logan": "Protagonista",
   "dp3": "Cameo"
  }
 },
 "c_quake": {
  "realName": "Daisy Johnson (Skye)",
  "status": "Viva",
  "actor": "Chloe Bennet",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Hacker diventata agente dello S.H.I.E.L.D., scopre di essere un'Inumana con il potere dei terremoti.",
  "powers": [
   "Vibrazioni e terremoti"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Dalla Rising Tide a Quake."
   }
  ],
  "relations": [
   {
    "id": "c_coulson",
    "role": "Figura paterna",
    "kind": "ally"
   },
   {
    "id": "c_may",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_peggy_ac": {
  "realName": "Margaret 'Peggy' Carter",
  "status": "Deceduta (2016)",
  "actor": "Hayley Atwell",
  "affiliations": [
   "SSR",
   "S.H.I.E.L.D. (co-fondatrice)"
  ],
  "summary": "Agente britannica della Seconda guerra mondiale e grande amore di Steve Rogers; co-fonda lo S.H.I.E.L.D.",
  "powers": [
   "Spionaggio",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il primo Vendicatore",
    "text": "Affianca Steve contro l'HYDRA."
   },
   {
    "phase": "Fuori fase",
    "title": "Agent Carter",
    "text": "Nel 1946 combatte il maschilismo dell'SSR."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "Steve torna nel passato a ballare con lei."
   }
  ],
  "relations": [
   {
    "id": "c_cap_rogers",
    "role": "Grande amore",
    "kind": "love"
   },
   {
    "id": "c_howard_stark",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_jarvis",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_sharon_carter",
    "role": "Prozia",
    "kind": "family"
   }
  ],
  "roles": {
   "cap1": "Protagonista",
   "ac": "Protagonista",
   "cap2": "Cameo",
   "am1": "Cameo",
   "aos": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_captain_carter": {
  "realName": "Margaret 'Peggy' Carter",
  "status": "Viva",
  "actor": "Hayley Atwell (voce)",
  "affiliations": [
   "Guardiani del Multiverso"
  ],
  "summary": "Nella realtà di What If…? è Peggy, non Steve, a ricevere il siero del supersoldato: diventa Captain Carter e combatte nel Multiverso.",
  "powers": [
   "Forza e resistenza da supersoldato",
   "Combattimento",
   "Leadership"
  ],
  "equipment": [
   {
    "name": "Scudo con la Union Jack",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Il primo Vendicatore alternativo",
    "text": "Prende il siero al posto di Steve e combatte l'HYDRA."
   },
   {
    "phase": "Fase 4",
    "title": "Guardiani del Multiverso",
    "text": "Si unisce all'Osservatore contro Infinity Ultron."
   }
  ],
  "relations": [
   {
    "id": "c_peggy_ac",
    "role": "Sé stessa in un'altra realtà",
    "kind": "family"
   },
   {
    "id": "c_cap_rogers",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_infinity_ultron",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "whatif": "Protagonista"
  }
 },
 "c_supreme_strange": {
  "realName": "Stephen Strange",
  "status": "Vivo, intrappolato nella sua realtà",
  "actor": "Benedict Cumberbatch (voce)",
  "affiliations": [
   "Guardiani del Multiverso"
  ],
  "summary": "Variante di Strange che, pur di salvare Christine, assorbe esseri magici fino a distruggere il proprio universo.",
  "powers": [
   "Magia potenziatissima",
   "Assorbimento di entità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Ossessione",
    "text": "Cerca di cambiare un evento assoluto e condanna la sua realtà."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_christine",
    "role": "Amore perduto",
    "kind": "love"
   }
  ],
  "roles": {
   "whatif": "Protagonista"
  }
 },
 "c_infinity_ultron": {
  "realName": "Ultron",
  "status": "Distrutto",
  "actor": "Ross Marquand (voce)",
  "affiliations": [],
  "summary": "Variante di Ultron che ottiene le Gemme dell'Infinito, uccide Thanos e minaccia tutto il Multiverso.",
  "powers": [
   "Gemme dell'Infinito",
   "Corpo di Visione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Conquistatore del Multiverso",
    "text": "Sconfitto dai Guardiani del Multiverso."
   }
  ],
  "relations": [
   {
    "id": "c_ultron",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_captain_carter",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "whatif": "Protagonista"
  }
 },
 "c_tchalla_starlord": {
  "realName": "T'Challa",
  "status": "Vivo",
  "actor": "Chadwick Boseman (voce)",
  "affiliations": [
   "Ravagers"
  ],
  "summary": "Variante di T'Challa rapita da Yondu al posto di Peter Quill: diventa uno Star-Lord leggendario che cambia la galassia.",
  "powers": [
   "Combattimento",
   "Carisma",
   "Pilota"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Star-Lord",
    "text": "Convince Thanos a rinunciare alle Gemme."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_yondu",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "whatif": "Protagonista"
  }
 },
 "c_kahhori": {
  "realName": "Kahhori",
  "status": "Viva",
  "actor": "Devery Jacobs (voce)",
  "affiliations": [
   "Guardiani del Multiverso"
  ],
  "summary": "Giovane Mohawk che ottiene poteri dal Tesseract in un mondo dove i coloni europei non sono mai arrivati.",
  "powers": [
   "Energia del Tesseract",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Il cielo",
    "text": "Protegge il suo popolo dai conquistadores."
   }
  ],
  "relations": [
   {
    "id": "c_captain_carter",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "whatif": "Protagonista"
  }
 },
 "c_illuminati_strange": {
  "realName": "Stephen Strange",
  "status": "Deceduto (Earth-838)",
  "actor": "Benedict Cumberbatch",
  "affiliations": [
   "Illuminati"
  ],
  "summary": "Strange di Earth-838 che ha causato un'incursione usando il Darkhold; giustiziato dagli Illuminati.",
  "powers": [
   "Magia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Incursione",
    "text": "Gli Illuminati lo sostituiscono con Mordo."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_sinister_strange": {
  "realName": "Stephen Strange",
  "status": "Deceduto",
  "actor": "Benedict Cumberbatch",
  "affiliations": [],
  "summary": "Variante corrotta dal Darkhold con un terzo occhio, ultimo sopravvissuto del suo universo distrutto.",
  "powers": [
   "Magia oscura",
   "Darkhold"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Il duello",
    "text": "Sconfitto dallo Strange principale con le note musicali."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Variante",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ds2": "Protagonista"
  }
 },
 "c_carter_838": {
  "realName": "Margaret 'Peggy' Carter",
  "status": "Deceduta (Earth-838)",
  "actor": "Hayley Atwell",
  "affiliations": [
   "Illuminati"
  ],
  "summary": "Captain Carter di Earth-838, membro degli Illuminati; uccisa da Wanda.",
  "powers": [
   "Forza da supersoldato"
  ],
  "equipment": [
   {
    "name": "Scudo",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Illuminati",
    "text": "Affronta Scarlet Witch e cade."
   }
  ],
  "relations": [
   {
    "id": "c_wanda",
    "role": "Assassina",
    "kind": "enemy"
   },
   {
    "id": "c_captain_carter",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_maria_rambeau_838": {
  "realName": "Maria Rambeau",
  "status": "Deceduta (Earth-838)",
  "actor": "Lashana Lynch",
  "affiliations": [
   "Illuminati"
  ],
  "summary": "Nella realtà 838 è Maria, non Carol, a essere Captain Marvel.",
  "powers": [
   "Energia cosmica",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Illuminati",
    "text": "Uccisa da Wanda."
   }
  ],
  "relations": [
   {
    "id": "c_maria_rambeau",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_wanda",
    "role": "Assassina",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_reed_838": {
  "realName": "Reed Richards",
  "status": "Deceduto (Earth-838)",
  "actor": "John Krasinski",
  "affiliations": [
   "Illuminati"
  ],
  "summary": "Reed Richards di Earth-838 e membro degli Illuminati, prima apparizione di Mister Fantastic nell'MCU.",
  "powers": [
   "Elasticità",
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Illuminati",
    "text": "Wanda lo smembra durante l'attacco."
   }
  ],
  "relations": [
   {
    "id": "c_reed_f4",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_wanda",
    "role": "Assassina",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_wanda_838": {
  "realName": "Wanda Maximoff",
  "status": "Viva (Earth-838)",
  "actor": "Elizabeth Olsen",
  "affiliations": [],
  "summary": "Wanda di Earth-838, madre di Billy e Tommy, il cui corpo viene posseduto dalla Scarlet Witch.",
  "powers": [
   "Magia (latente)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Possessione",
    "text": "I suoi figli la vedono come un mostro."
   }
  ],
  "relations": [
   {
    "id": "c_wanda",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_christine_838": {
  "realName": "Christine Palmer",
  "status": "Viva",
  "actor": "Rachel McAdams",
  "affiliations": [
   "Illuminati (ricerca)"
  ],
  "summary": "Scienziata della Fondazione Baxter di Earth-838 che aiuta Strange e America.",
  "powers": [
   "Scienziata"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Earth-838",
    "text": "Accompagna Strange nell'Incursione."
   }
  ],
  "relations": [
   {
    "id": "c_christine",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_strange",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_mordo_838": {
  "realName": "Karl Mordo",
  "status": "Vivo",
  "actor": "Chiwetel Ejiofor",
  "affiliations": [
   "Illuminati"
  ],
  "summary": "Stregone Supremo di Earth-838, sospettoso nei confronti di ogni Strange.",
  "powers": [
   "Magia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Il processo",
    "text": "Accusa Strange davanti agli Illuminati."
   }
  ],
  "relations": [
   {
    "id": "c_mordo",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_strange",
    "role": "Avversario",
    "kind": "rival"
   }
  ],
  "roles": {
   "ds2": "Cameo"
  }
 },
 "c_america_chavez": {
  "realName": "America Chavez",
  "status": "Viva",
  "actor": "Xochitl Gomez",
  "affiliations": [
   "Kamar-Taj"
  ],
  "summary": "Ragazza capace di aprire portali tra universi, braccata da Scarlet Witch che vuole il suo potere.",
  "powers": [
   "Portali a stella nel Multiverso",
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "In fuga",
    "text": "Strange la protegge e lei impara a controllare il potere."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Protettore",
    "kind": "ally"
   },
   {
    "id": "c_wanda",
    "role": "Nemica",
    "kind": "enemy"
   },
   {
    "id": "c_wong",
    "role": "Insegnante",
    "kind": "ally"
   }
  ],
  "roles": {
   "ds2": "Protagonista"
  }
 },
 "c_black_bolt": {
  "realName": "Blackagar Boltagon",
  "status": "Vivo (Earth-616); deceduto (Earth-838)",
  "actor": "Anson Mount",
  "affiliations": [
   "Famiglia Reale Inumana",
   "Illuminati (838)"
  ],
  "summary": "Re degli Inumani la cui voce può radere al suolo una città; la sua versione di 838 siede tra gli Illuminati.",
  "powers": [
   "Voce distruttiva"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Inhumans",
    "text": "Perde il trono per il fratello Maximus."
   },
   {
    "phase": "Fase 4",
    "title": "Illuminati",
    "text": "Wanda gli toglie la bocca."
   }
  ],
  "relations": [
   {
    "id": "c_medusa",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_maximus",
    "role": "Fratello",
    "kind": "enemy"
   }
  ],
  "roles": {
   "inh": "Protagonista",
   "ds2": "Cameo"
  }
 },
 "c_peter_b": {
  "realName": "Peter B. Parker",
  "status": "Vivo",
  "actor": "Jake Johnson (voce)",
  "affiliations": [
   "Spider-Society"
  ],
  "summary": "Spider-Man stanco e disilluso che diventa il mentore riluttante di Miles e poi padre di Mayday.",
  "powers": [
   "Poteri di ragno"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Un nuovo universo",
    "text": "Insegna a Miles a saltare."
   },
   {
    "phase": "Animazione",
    "title": "Across the Spider-Verse",
    "text": "Entra nella Spider-Society con la figlia."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_gwen_sv",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv1": "Protagonista",
   "sv2": "Cameo"
  }
 },
 "c_miguel_ohara": {
  "realName": "Miguel O'Hara",
  "status": "Vivo",
  "actor": "Oscar Isaac (voce)",
  "affiliations": [
   "Spider-Society (capo)"
  ],
  "summary": "Spider-Man 2099 che guida la Spider-Society e difende a ogni costo gli 'eventi canonici'.",
  "powers": [
   "Forza",
   "Artigli",
   "Tecnologia futura"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Across the Spider-Verse",
    "text": "Cerca di fermare Miles."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Avversario",
    "kind": "rival"
   },
   {
    "id": "c_gwen_sv",
    "role": "Recluta",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv2": "Protagonista",
   "sv1": "Cameo"
  }
 },
 "c_spider_noir": {
  "realName": "Peter Parker",
  "status": "Vivo",
  "actor": "Nicolas Cage (voce)",
  "affiliations": [],
  "summary": "Spider-Man in bianco e nero degli anni '30, investigatore cupo.",
  "powers": [
   "Poteri di ragno",
   "Pugni"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Un nuovo universo",
    "text": "Aiuta Miles contro Kingpin."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv1": "Protagonista"
  }
 },
 "c_peni_parker": {
  "realName": "Peni Parker",
  "status": "Viva",
  "actor": "Kimiko Glenn (voce)",
  "affiliations": [],
  "summary": "Ragazza giapponese che pilota il robot SP//dr, collegato a lei da un ragno radioattivo.",
  "powers": [
   "Pilota di mecha"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Un nuovo universo",
    "text": "Torna a casa dopo aver aiutato Miles."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv1": "Protagonista"
  }
 },
 "c_spider_ham": {
  "realName": "Peter Porker",
  "status": "Vivo",
  "actor": "John Mulaney (voce)",
  "affiliations": [],
  "summary": "Maialino cartoon morso da un ragno: Spider-Ham.",
  "powers": [
   "Poteri di ragno",
   "Logica da cartone animato"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Un nuovo universo",
    "text": "Combatte con il martello e le gag."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv1": "Protagonista"
  }
 },
 "c_spot_sv": {
  "realName": "Jonathan Ohnn",
  "status": "Vivo, potentissimo",
  "actor": "Jason Schwartzman (voce)",
  "affiliations": [],
  "summary": "Scienziato trasformato in un uomo pieno di portali; da cattivo ridicolo diventa una minaccia multiversale.",
  "powers": [
   "Portali dimensionali"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Across the Spider-Verse",
    "text": "Viaggia tra gli universi e minaccia la famiglia di Miles."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "sv2": "Protagonista"
  }
 },
 "c_pavitr_sv": {
  "realName": "Pavitr Prabhakar",
  "status": "Vivo",
  "actor": "Karan Soni (voce)",
  "affiliations": [
   "Spider-Society"
  ],
  "summary": "Spider-Man di Mumbattan, allegro e ottimista.",
  "powers": [
   "Poteri di ragno"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Mumbattan",
    "text": "Affronta la Macchia con Miles e Gwen."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_hobbie_sv",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv2": "Protagonista"
  }
 },
 "c_hobbie_sv": {
  "realName": "Hobart 'Hobie' Brown",
  "status": "Vivo",
  "actor": "Daniel Kaluuya (voce)",
  "affiliations": [
   "Spider-Society (ribelle)"
  ],
  "summary": "Spider-Punk anarchico, amico di Gwen.",
  "powers": [
   "Poteri di ragno",
   "Chitarra"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Spider-Punk",
    "text": "Aiuta Miles a scappare."
   }
  ],
  "relations": [
   {
    "id": "c_gwen_sv",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_miles",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "sv2": "Protagonista"
  }
 },
 "c_kingpin_sv": {
  "realName": "Wilson Fisk",
  "status": "Arrestato",
  "actor": "Liev Schreiber (voce)",
  "affiliations": [],
  "summary": "Kingpin di Earth-1610: apre il Multiverso per riavere moglie e figlio morti.",
  "powers": [
   "Forza",
   "Ricchezza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "Il collisore",
    "text": "Il suo acceleratore porta gli Spider-Man nell'universo di Miles."
   }
  ],
  "relations": [
   {
    "id": "c_miles",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_kingpin",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "sv1": "Protagonista"
  }
 },
 "c_morbius": {
  "realName": "Michael Morbius",
  "status": "Vivo",
  "actor": "Jared Leto",
  "affiliations": [],
  "summary": "Biochimico malato che si trasforma in un vampiro vivente nel tentativo di curarsi.",
  "powers": [
   "Forza",
   "Velocità",
   "Ecolocalizzazione",
   "Sete di sangue"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Morbius",
    "text": "Affronta l'amico Milo, trasformato come lui."
   }
  ],
  "relations": [
   {
    "id": "c_milo_morbius",
    "role": "Amico poi nemico",
    "kind": "enemy"
   },
   {
    "id": "c_vulture_mcu",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "morbius": "Protagonista"
  }
 },
 "c_milo_morbius": {
  "realName": "Lucien 'Milo'",
  "status": "Deceduto",
  "actor": "Matt Smith",
  "affiliations": [],
  "summary": "Amico d'infanzia di Morbius, abusa del siero e diventa un vampiro spietato.",
  "powers": [
   "Forza",
   "Velocità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Morbius",
    "text": "Ucciso da Morbius con gli anticorpi."
   }
  ],
  "relations": [
   {
    "id": "c_morbius",
    "role": "Amico poi nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "morbius": "Protagonista"
  }
 },
 "c_vulture_mcu": {
  "realName": "Adrian Toomes",
  "status": "Vivo",
  "actor": "Michael Keaton",
  "affiliations": [],
  "summary": "Ex titolare di una ditta di recupero che costruisce armi con la tecnologia Chitauri; dopo l'incantesimo finisce nell'universo Sony.",
  "powers": [
   "Tuta alare"
  ],
  "equipment": [
   {
    "name": "Tuta da Avvoltoio",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Homecoming",
    "text": "Scopre che Peter è il fidanzato della figlia."
   },
   {
    "phase": "Sony",
    "title": "Morbius",
    "text": "Riappare in un altro universo."
   }
  ],
  "relations": [
   {
    "id": "c_peter_mcu",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_morbius",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "sm1": "Protagonista",
   "morbius": "Cameo"
  }
 },
 "c_green_goblin_raimi": {
  "realName": "Norman Osborn",
  "status": "Deceduto (poi strappato al momento della morte)",
  "actor": "Willem Dafoe",
  "affiliations": [
   "Oscorp"
  ],
  "summary": "Industriale che sperimenta su sé stesso un siero e sviluppa la personalità del Green Goblin.",
  "powers": [
   "Forza",
   "Genio",
   "Follia"
  ],
  "equipment": [
   {
    "name": "Aliante",
    "note": ""
   },
   {
    "name": "Bombe a zucca",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man",
    "text": "Muore impalato dal suo aliante."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Uccide zia May; Peter lo cura."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_harry_raimi",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_peter_mcu",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "raimi1": "Protagonista",
   "sm3": "Protagonista",
   "raimi2": "Cameo",
   "raimi3": "Cameo"
  }
 },
 "c_doc_ock_raimi": {
  "realName": "Otto Octavius",
  "status": "Deceduto (poi curato nel Multiverso)",
  "actor": "Alfred Molina",
  "affiliations": [],
  "summary": "Scienziato geniale fuso con quattro braccia meccaniche dotate di intelligenza propria.",
  "powers": [
   "Braccia meccaniche",
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man 2",
    "text": "Si sacrifica per fermare il suo reattore."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Curato, aiuta i ragazzi."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Nemico poi alleato",
    "kind": "rival"
   },
   {
    "id": "c_peter_mcu",
    "role": "Nemico poi alleato",
    "kind": "rival"
   }
  ],
  "roles": {
   "raimi2": "Protagonista",
   "sm3": "Cameo"
  }
 },
 "c_electro_tasm": {
  "realName": "Maxwell Dillon",
  "status": "Vivo (curato nel Multiverso)",
  "actor": "Jamie Foxx",
  "affiliations": [],
  "summary": "Tecnico Oscorp ignorato da tutti, trasformato in un essere di elettricità.",
  "powers": [
   "Elettrocinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "TASM 2",
    "text": "Spegne New York."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Viene curato."
   }
  ],
  "relations": [
   {
    "id": "c_tasm_spidey",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tasm2": "Protagonista",
   "sm3": "Cameo"
  }
 },
 "c_lizard_tasm": {
  "realName": "Curtis Connors",
  "status": "Vivo (curato)",
  "actor": "Rhys Ifans",
  "affiliations": [
   "Oscorp"
  ],
  "summary": "Collega del padre di Peter: con il siero di lucertola ricresce il braccio e diventa Lizard.",
  "powers": [
   "Forza",
   "Rigenerazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "The Amazing Spider-Man",
    "text": "Vuole trasformare New York in lucertole."
   }
  ],
  "relations": [
   {
    "id": "c_tasm_spidey",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tasm1": "Protagonista",
   "sm3": "Cameo"
  }
 },
 "c_sandman_raimi": {
  "realName": "Flint Marko",
  "status": "Vivo",
  "actor": "Thomas Haden Church",
  "affiliations": [],
  "summary": "Ladro trasformato in sabbia vivente; legato alla morte di zio Ben.",
  "powers": [
   "Corpo di sabbia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man 3",
    "text": "Peter lo perdona."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "raimi3": "Protagonista",
   "sm3": "Cameo"
  }
 },
 "c_carnage": {
  "realName": "Cletus Kasady",
  "status": "Deceduto",
  "actor": "Woody Harrelson",
  "affiliations": [],
  "summary": "Serial killer che si lega a un frammento del simbionte di Venom diventando Carnage.",
  "powers": [
   "Simbionte"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "La furia di Carnage",
    "text": "Evade e cerca Shriek."
   }
  ],
  "relations": [
   {
    "id": "c_venom",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "venom2": "Protagonista"
  }
 },
 "c_kraven_sony": {
  "realName": "Sergei Kravinoff",
  "status": "Vivo",
  "actor": "Aaron Taylor-Johnson",
  "affiliations": [],
  "summary": "Figlio di un boss russo che, dopo un siero di origine animale, diventa il più grande cacciatore del mondo.",
  "powers": [
   "Forza",
   "Sensi animali",
   "Caccia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Kraven",
    "text": "Sfida il padre e il Rinoceronte."
   }
  ],
  "relations": [],
  "roles": {
   "kraven": "Protagonista"
  }
 },
 "c_madame_web": {
  "realName": "Cassandra Webb",
  "status": "Viva (cieca e paralizzata)",
  "actor": "Dakota Johnson",
  "affiliations": [],
  "summary": "Paramedica che sviluppa la chiaroveggenza e protegge tre ragazze destinate a diventare Spider-Women.",
  "powers": [
   "Chiaroveggenza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Madame Web",
    "text": "Salva Julia, Mattie e Anya."
   }
  ],
  "relations": [],
  "roles": {
   "mweb": "Protagonista"
  }
 },
 "c_gwen_tasm": {
  "realName": "Gwen Stacy",
  "status": "Deceduta (TASM 2)",
  "actor": "Emma Stone",
  "affiliations": [
   "Oscorp (stagista)"
  ],
  "summary": "Studentessa brillante, grande amore di Peter (Andrew Garfield).",
  "powers": [
   "Genio scientifico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "TASM 2",
    "text": "Muore nella torre dell'orologio."
   }
  ],
  "relations": [
   {
    "id": "c_tasm_spidey",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_george_stacy",
    "role": "Padre",
    "kind": "family"
   }
  ],
  "roles": {
   "tasm1": "Protagonista",
   "tasm2": "Protagonista"
  }
 },
 "c_harry_tasm": {
  "realName": "Harry Osborn",
  "status": "Vivo (catturato)",
  "actor": "Dane DeHaan",
  "affiliations": [
   "Oscorp"
  ],
  "summary": "Amico d'infanzia di Peter che, malato, diventa Green Goblin.",
  "powers": [
   "Esoscheletro",
   "Aliante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "TASM 2",
    "text": "Causa la morte di Gwen."
   }
  ],
  "relations": [
   {
    "id": "c_tasm_spidey",
    "role": "Amico poi nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tasm2": "Protagonista"
  }
 },
 "c_anne_weying_sony": {
  "realName": "Anne Weying",
  "status": "Viva",
  "actor": "Michelle Williams",
  "affiliations": [],
  "summary": "Avvocata ed ex fidanzata di Eddie Brock; per breve tempo è She-Venom.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Venom",
    "text": "Aiuta Eddie a separarsi dal simbionte."
   }
  ],
  "relations": [
   {
    "id": "c_venom",
    "role": "Ex fidanzato",
    "kind": "love"
   },
   {
    "id": "c_dan_lewis_sony",
    "role": "Compagno",
    "kind": "love"
   }
  ],
  "roles": {
   "venom2": "Comprimario",
   "venom1": "Comprimario"
  }
 },
 "c_dan_lewis_sony": {
  "realName": "Dan Lewis",
  "status": "Vivo",
  "actor": "Reid Scott",
  "affiliations": [],
  "summary": "Medico e nuovo compagno di Anne, sempre gentile con Eddie.",
  "powers": [
   "Medicina"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Venom",
    "text": "Aiuta Eddie a riprendersi."
   }
  ],
  "relations": [
   {
    "id": "c_anne_weying_sony",
    "role": "Compagna",
    "kind": "love"
   }
  ],
  "roles": {
   "venom2": "Comprimario",
   "venom1": "Comprimario"
  }
 },
 "c_mj_raimi": {
  "realName": "Mary Jane Watson",
  "status": "Viva",
  "actor": "Kirsten Dunst",
  "affiliations": [],
  "summary": "Attrice e vicina di casa di Peter, il suo grande amore nella trilogia di Raimi.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man 2",
    "text": "Scopre l'identità di Peter e sceglie di stare con lui."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_harry_raimi",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "raimi1": "Protagonista",
   "raimi2": "Protagonista",
   "raimi3": "Protagonista"
  }
 },
 "c_harry_raimi": {
  "realName": "Harry Osborn",
  "status": "Deceduto (Spider-Man 3)",
  "actor": "James Franco",
  "affiliations": [
   "Oscorp"
  ],
  "summary": "Figlio di Norman: incolpa Spider-Man per la morte del padre e diventa il New Goblin.",
  "powers": [
   "Siero Goblin"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man 3",
    "text": "Muore salvando Peter."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_green_goblin_raimi",
    "role": "Padre",
    "kind": "family"
   }
  ],
  "roles": {
   "raimi3": "Protagonista",
   "raimi1": "Cameo",
   "raimi2": "Cameo"
  }
 },
 "c_may_raimi": {
  "realName": "May Parker",
  "status": "Viva",
  "actor": "Rosemary Harris",
  "affiliations": [],
  "summary": "Zia di Peter nella trilogia di Raimi, la sua guida morale.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man 2",
    "text": "Gli ricorda che un eroe ispira tutti."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Nipote",
    "kind": "family"
   }
  ],
  "roles": {
   "raimi1": "Comprimario",
   "raimi2": "Comprimario",
   "raimi3": "Comprimario"
  }
 },
 "c_eddie_raimi": {
  "realName": "Edward Brock Jr.",
  "status": "Deceduto (Spider-Man 3)",
  "actor": "Topher Grace",
  "affiliations": [
   "Daily Bugle"
  ],
  "summary": "Fotografo rivale di Peter che si lega al simbionte nero.",
  "powers": [
   "Simbionte"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "Spider-Man 3",
    "text": "Muore con il simbionte."
   }
  ],
  "relations": [
   {
    "id": "c_raimi_spidey",
    "role": "Rivale",
    "kind": "enemy"
   },
   {
    "id": "c_venom",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "raimi3": "Protagonista"
  }
 },
 "c_george_stacy": {
  "realName": "George Stacy",
  "status": "Deceduto (TASM)",
  "actor": "Denis Leary",
  "affiliations": [
   "NYPD"
  ],
  "summary": "Capitano della polizia e padre di Gwen; muore chiedendo a Peter di starle lontano.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "The Amazing Spider-Man",
    "text": "Muore nella lotta con Lizard."
   }
  ],
  "relations": [
   {
    "id": "c_gwen_tasm",
    "role": "Figlia",
    "kind": "family"
   },
   {
    "id": "c_tasm_spidey",
    "role": "Avversario poi alleato",
    "kind": "rival"
   }
  ],
  "roles": {
   "tasm1": "Protagonista"
  }
 },
 "c_knull": {
  "realName": "Knull",
  "status": "Imprigionato",
  "actor": "Andy Serkis",
  "affiliations": [],
  "summary": "Divinità creatrice dei simbionti, imprigionata sul suo pianeta, che cerca il Codex per liberarsi.",
  "powers": [
   "Controllo dei simbionti"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Sony",
    "title": "The Last Dance",
    "text": "Manda gli Xenofagi a caccia di Venom."
   }
  ],
  "relations": [
   {
    "id": "c_venom",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "venom3": "Protagonista"
  }
 },
 "c_mystique": {
  "realName": "Raven Darkhölme",
  "status": "Deceduta (Dark Phoenix)",
  "actor": "Rebecca Romijn / Jennifer Lawrence",
  "affiliations": [
   "Confraternita",
   "X-Men"
  ],
  "summary": "Mutaforma dalla pelle blu: alleata di Magneto da adulta, sorella adottiva di Charles da giovane.",
  "powers": [
   "Mutaforma",
   "Acrobazie"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Sceglie Erik."
   },
   {
    "phase": "Fox",
    "title": "Giorni di un futuro passato",
    "text": "Risparmia Trask e cambia il futuro."
   },
   {
    "phase": "Fox",
    "title": "Dark Phoenix",
    "text": "Uccisa da Jean."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Fratello adottivo",
    "kind": "family"
   },
   {
    "id": "c_magneto",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_beast_fox",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "xfc": "Protagonista",
   "xdofp": "Protagonista",
   "xapoc": "Protagonista",
   "x1": "Comprimario",
   "x2": "Comprimario",
   "x3": "Comprimario",
   "xdp": "Comprimario",
   "av5": "Comprimario"
  }
 },
 "c_cyclops": {
  "realName": "Scott Summers",
  "status": "Vivo (nuova linea)",
  "actor": "James Marsden / Tye Sheridan",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Leader degli X-Men che emette raggi ottici incontrollabili.",
  "powers": [
   "Raggi ottici"
  ],
  "equipment": [
   {
    "name": "Visore al quarzo rubino",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Guida la squadra e ama Jean."
   },
   {
    "phase": "Fox",
    "title": "Apocalisse",
    "text": "Ottiene i poteri da ragazzo."
   }
  ],
  "relations": [
   {
    "id": "c_jean_grey",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_wolverine",
    "role": "Rivale",
    "kind": "rival"
   },
   {
    "id": "c_havok_fox",
    "role": "Fratello",
    "kind": "family"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "xapoc": "Protagonista",
   "xdp": "Protagonista",
   "wolv1": "Cameo",
   "xdofp": "Cameo",
   "x3": "Cameo",
   "av5": "Comprimario"
  }
 },
 "c_jean_grey": {
  "realName": "Jean Grey",
  "status": "Deceduta (X3, Dark Phoenix)",
  "actor": "Famke Janssen / Sophie Turner",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Telepate e telecineta che ospita la Forza Fenice.",
  "powers": [
   "Telepatia",
   "Telecinesi",
   "Forza Fenice"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Conflitto finale",
    "text": "La Fenice prende il sopravvento."
   },
   {
    "phase": "Fox",
    "title": "Dark Phoenix",
    "text": "Nella nuova linea temporale si sacrifica."
   }
  ],
  "relations": [
   {
    "id": "c_cyclops",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_wolverine",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_xavier",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "x3": "Protagonista",
   "xdp": "Protagonista",
   "wolv2": "Cameo",
   "xdofp": "Cameo",
   "xapoc": "Cameo"
  }
 },
 "c_storm": {
  "realName": "Ororo Munroe",
  "status": "Viva",
  "actor": "Halle Berry / Alexandra Shipp",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante che controlla il clima, pilastro degli X-Men.",
  "powers": [
   "Controllo del clima",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Insegnante all'istituto."
   },
   {
    "phase": "Fox",
    "title": "Apocalisse",
    "text": "Da giovane è uno dei Cavalieri di Apocalisse."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_apocalypse_fox",
    "role": "Ex padrone",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "x3": "Protagonista",
   "xdofp": "Cameo",
   "xdp": "Cameo",
   "xapoc": "Comprimario"
  }
 },
 "c_beast_fox": {
  "realName": "Henry 'Hank' McCoy",
  "status": "Vivo",
  "actor": "Nicholas Hoult / Kelsey Grammer",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Scienziato geniale dal corpo bestiale e blu.",
  "powers": [
   "Forza",
   "Agilità",
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Il siero lo trasforma in Bestia."
   },
   {
    "phase": "Fase 5",
    "title": "The Marvels",
    "text": "Una sua versione incontra Monica."
   }
  ],
  "relations": [
   {
    "id": "c_mystique",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_xavier",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "xfc": "Protagonista",
   "xdofp": "Protagonista",
   "x2": "Cameo",
   "x3": "Cameo",
   "marvels": "Cameo",
   "xdp": "Comprimario",
   "av5": "Comprimario",
   "xapoc": "Comprimario"
  }
 },
 "c_nightcrawler_fox": {
  "realName": "Kurt Wagner",
  "status": "Vivo",
  "actor": "Alan Cumming / Kodi Smit-McPhee",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante dall'aspetto demoniaco che si teletrasporta; credente profondo.",
  "powers": [
   "Teletrasporto",
   "Acrobazie"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men 2",
    "text": "Attacca la Casa Bianca sotto controllo mentale."
   },
   {
    "phase": "Fox",
    "title": "Apocalisse",
    "text": "Salva i compagni."
   }
  ],
  "relations": [
   {
    "id": "c_mystique",
    "role": "Madre",
    "kind": "family"
   },
   {
    "id": "c_storm",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "x2": "Protagonista",
   "xapoc": "Protagonista",
   "xdp": "Cameo",
   "av5": "Comprimario"
  }
 },
 "c_quicksilver_fox": {
  "realName": "Peter Maximoff",
  "status": "Vivo",
  "actor": "Evan Peters",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante velocissimo e scanzonato, figlio di Magneto.",
  "powers": [
   "Supervelocità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Giorni di un futuro passato",
    "text": "Libera Erik dal Pentagono."
   },
   {
    "phase": "Fox",
    "title": "Apocalisse",
    "text": "Salva la scuola dall'esplosione."
   }
  ],
  "relations": [
   {
    "id": "c_magneto",
    "role": "Padre",
    "kind": "family"
   }
  ],
  "roles": {
   "xdofp": "Protagonista",
   "xapoc": "Protagonista",
   "xdp": "Cameo"
  }
 },
 "c_rogue_fox": {
  "realName": "Marie D'Ancanto",
  "status": "Viva",
  "actor": "Anna Paquin",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Ragazza che assorbe vita e poteri con il tocco; sceglie la cura per poter toccare gli altri.",
  "powers": [
   "Assorbimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Fugge e trova Logan."
   },
   {
    "phase": "Fox",
    "title": "Conflitto finale",
    "text": "Prende la cura."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Protettore",
    "kind": "ally"
   },
   {
    "id": "c_iceman",
    "role": "Fidanzato",
    "kind": "love"
   }
  ],
  "roles": {
   "x1": "Protagonista",
   "x2": "Protagonista",
   "x3": "Cameo"
  }
 },
 "c_colossus_fox": {
  "realName": "Piotr Rasputin",
  "status": "Vivo",
  "actor": "Daniel Cudmore / Stefan Kapičić (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante dalla pelle d'acciaio, cerca invano di fare di Deadpool un X-Men.",
  "powers": [
   "Pelle d'acciaio organico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool",
    "text": "Insegue Wade per reclutarlo."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_negasonic",
    "role": "Allieva",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp1": "Protagonista",
   "dp2": "Protagonista",
   "x2": "Cameo",
   "x3": "Cameo",
   "xdofp": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_cable_fox": {
  "realName": "Nathan Summers",
  "status": "Vivo",
  "actor": "Josh Brolin",
  "affiliations": [
   "X-Force"
  ],
  "summary": "Soldato dal futuro con un braccio cibernetico, venuto a uccidere Russell.",
  "powers": [
   "Braccio cibernetico",
   "Viaggio nel tempo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Si allea con Deadpool."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_firefist",
    "role": "Bersaglio",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dp2": "Protagonista"
  }
 },
 "c_domino_fox": {
  "realName": "Neena Thurman",
  "status": "Viva",
  "actor": "Zazie Beetz",
  "affiliations": [
   "X-Force"
  ],
  "summary": "Mutante la cui fortuna la fa sempre uscire indenne.",
  "powers": [
   "Fortuna"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Unica sopravvissuta della X-Force."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp2": "Protagonista"
  }
 },
 "c_magik_fox": {
  "realName": "Illyana Rasputin",
  "status": "Viva",
  "actor": "Anya Taylor-Joy",
  "affiliations": [
   "Nuovi Mutanti"
  ],
  "summary": "Ragazza russa con dischi di teletrasporto e una spada mistica.",
  "powers": [
   "Teletrasporto",
   "Spada dell'anima"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "New Mutants",
    "text": "Affronta l'Orso Demone."
   }
  ],
  "relations": [
   {
    "id": "c_dani_moonstar",
    "role": "Compagna",
    "kind": "ally"
   }
  ],
  "roles": {
   "newmut": "Protagonista"
  }
 },
 "c_sunspot_fox": {
  "realName": "Roberto da Costa",
  "status": "Vivo",
  "actor": "Henry Zaga",
  "affiliations": [
   "Nuovi Mutanti"
  ],
  "summary": "Ragazzo brasiliano che assorbe e rilascia energia solare.",
  "powers": [
   "Energia solare"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "New Mutants",
    "text": "Fugge dall'istituto."
   }
  ],
  "relations": [
   {
    "id": "c_dani_moonstar",
    "role": "Compagna",
    "kind": "ally"
   }
  ],
  "roles": {
   "newmut": "Protagonista"
  }
 },
 "c_sabretooth_fox": {
  "realName": "Victor Creed",
  "status": "Vivo (nel Vuoto)",
  "actor": "Tyler Mane / Liev Schreiber",
  "affiliations": [
   "Confraternita",
   "Arma X"
  ],
  "summary": "Mutante bestiale, nemico (e in una linea fratello) di Wolverine.",
  "powers": [
   "Fattore rigenerante",
   "Artigli"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men",
    "text": "Al servizio di Magneto."
   },
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Ricompare nel Vuoto."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_magneto",
    "role": "Capo",
    "kind": "ally"
   }
  ],
  "roles": {
   "wolv1": "Protagonista",
   "x1": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_havok_fox": {
  "realName": "Alex Summers",
  "status": "Deceduto (Apocalisse)",
  "actor": "Lucas Till",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Fratello maggiore di Scott, emette onde di plasma.",
  "powers": [
   "Plasma"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Tra i primi X-Men."
   }
  ],
  "relations": [
   {
    "id": "c_cyclops",
    "role": "Fratello",
    "kind": "family"
   }
  ],
  "roles": {
   "xfc": "Protagonista",
   "xdofp": "Cameo"
  }
 },
 "c_angel_fox": {
  "realName": "Warren Worthington III",
  "status": "Variabile",
  "actor": "Ben Foster / Ben Hardy",
  "affiliations": [
   "X-Men",
   "Cavalieri di Apocalisse"
  ],
  "summary": "Mutante con le ali, figlio dell'inventore della 'cura'.",
  "powers": [
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Conflitto finale",
    "text": "Fugge dal padre."
   },
   {
    "phase": "Fox",
    "title": "Apocalisse",
    "text": "Diventa Arcangelo."
   }
  ],
  "relations": [
   {
    "id": "c_apocalypse_fox",
    "role": "Padrone",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x3": "Cameo",
   "xapoc": "Cameo"
  }
 },
 "c_moira_fox": {
  "realName": "Moira MacTaggert",
  "status": "Viva",
  "actor": "Rose Byrne / Olivia Williams",
  "affiliations": [
   "CIA"
  ],
  "summary": "Agente della CIA amica di Charles; lui le cancella e poi le restituisce i ricordi.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Aiuta a formare la squadra."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "xfc": "Protagonista",
   "x3": "Cameo",
   "xapoc": "Cameo"
  }
 },
 "c_bolivar_trask": {
  "realName": "Bolivar Trask",
  "status": "Arrestato",
  "actor": "Peter Dinklage",
  "affiliations": [
   "Trask Industries"
  ],
  "summary": "Scienziato che crea le Sentinelle contro i mutanti.",
  "powers": [
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Giorni di un futuro passato",
    "text": "Mystica cerca di ucciderlo."
   }
  ],
  "relations": [
   {
    "id": "c_mystique",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "xdofp": "Protagonista",
   "x3": "Cameo"
  }
 },
 "c_apocalypse_fox": {
  "realName": "En Sabah Nur",
  "status": "Distrutto",
  "actor": "Oscar Isaac",
  "affiliations": [],
  "summary": "Primo mutante, risvegliato nel 1983 con il desiderio di 'purificare' il mondo.",
  "powers": [
   "Poteri multipli",
   "Trasferimento di coscienza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Apocalisse",
    "text": "Recluta i Quattro Cavalieri; Jean lo distrugge."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_magneto",
    "role": "Cavaliere",
    "kind": "ally"
   }
  ],
  "roles": {
   "xapoc": "Protagonista"
  }
 },
 "c_stryker": {
  "realName": "William Stryker",
  "status": "Deceduto (X2)",
  "actor": "Brian Cox / Danny Huston / Josh Helman",
  "affiliations": [
   "Esercito USA",
   "Arma X"
  ],
  "summary": "Militare che ha creato Arma X e odia i mutanti.",
  "powers": [
   "Strategia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men 2",
    "text": "Attacca la scuola di Xavier."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_xavier",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x2": "Protagonista",
   "wolv1": "Cameo",
   "xdofp": "Cameo",
   "xapoc": "Cameo"
  }
 },
 "c_iceman": {
  "realName": "Robert 'Bobby' Drake",
  "status": "Vivo",
  "actor": "Shawn Ashmore",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Studente che controlla il ghiaccio, fidanzato di Rogue.",
  "powers": [
   "Criocinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Conflitto finale",
    "text": "Affronta Pyro."
   }
  ],
  "relations": [
   {
    "id": "c_rogue_fox",
    "role": "Fidanzata",
    "kind": "love"
   },
   {
    "id": "c_pyro",
    "role": "Ex amico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x1": "Cameo",
   "x2": "Cameo",
   "x3": "Cameo",
   "xdofp": "Cameo"
  }
 },
 "c_pyro": {
  "realName": "John Allerdyce",
  "status": "Vivo (nel Vuoto)",
  "actor": "Aaron Stanford",
  "affiliations": [
   "Confraternita"
  ],
  "summary": "Allievo che controlla il fuoco e passa con Magneto.",
  "powers": [
   "Pirocinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "X-Men 2",
    "text": "Sceglie Magneto."
   },
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Al servizio di Cassandra Nova."
   }
  ],
  "relations": [
   {
    "id": "c_iceman",
    "role": "Ex amico",
    "kind": "enemy"
   },
   {
    "id": "c_magneto",
    "role": "Capo",
    "kind": "ally"
   },
   {
    "id": "c_cassandra_nova",
    "role": "Capo",
    "kind": "ally"
   }
  ],
  "roles": {
   "x1": "Cameo",
   "x2": "Cameo",
   "x3": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_juggernaut": {
  "realName": "Cain Marko",
  "status": "Vivo",
  "actor": "Vinnie Jones / Ryan Reynolds (voce)",
  "affiliations": [
   "Confraternita"
  ],
  "summary": "Mutante inarrestabile, fratellastro di Xavier nei fumetti.",
  "powers": [
   "Inarrestabile"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Si allea con Russell."
   }
  ],
  "relations": [
   {
    "id": "c_colossus_fox",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "x3": "Cameo",
   "dp2": "Cameo"
  }
 },
 "c_emma_frost": {
  "realName": "Emma Frost",
  "status": "Viva",
  "actor": "January Jones",
  "affiliations": [
   "Club Infernale"
  ],
  "summary": "Telepate dal corpo di diamante, braccio destro di Shaw.",
  "powers": [
   "Telepatia",
   "Forma di diamante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Catturata dalla CIA."
   }
  ],
  "relations": [
   {
    "id": "c_shaw",
    "role": "Capo",
    "kind": "ally"
   }
  ],
  "roles": {
   "xfc": "Protagonista"
  }
 },
 "c_shaw": {
  "realName": "Sebastian Shaw (Klaus Schmidt)",
  "status": "Deceduto",
  "actor": "Kevin Bacon",
  "affiliations": [
   "Club Infernale"
  ],
  "summary": "Ex nazista mutante che assorbe energia; Erik lo uccide.",
  "powers": [
   "Assorbimento di energia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'inizio",
    "text": "Vuole scatenare la guerra nucleare a Cuba."
   }
  ],
  "relations": [
   {
    "id": "c_magneto",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "xfc": "Protagonista"
  }
 },
 "c_caliban": {
  "realName": "Calibano",
  "status": "Deceduto (Logan)",
  "actor": "Tómas Lemarquis / Stephen Merchant",
  "affiliations": [],
  "summary": "Mutante albino che fiuta gli altri mutanti.",
  "powers": [
   "Rilevamento mutanti"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Logan",
    "text": "Aiuta Logan e Charles, poi si sacrifica."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_xavier",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "logan": "Protagonista",
   "xapoc": "Cameo"
  }
 },
 "c_pierce_logan": {
  "realName": "Donald Pierce",
  "status": "Deceduto",
  "actor": "Boyd Holbrook",
  "affiliations": [
   "Reavers",
   "Transigen"
  ],
  "summary": "Capo dei Reavers con un braccio cibernetico, caccia Laura.",
  "powers": [
   "Braccio cibernetico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Logan",
    "text": "Insegue i ragazzi di Transigen."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_x23",
    "role": "Bersaglio",
    "kind": "enemy"
   }
  ],
  "roles": {
   "logan": "Protagonista"
  }
 },
 "c_yukio": {
  "realName": "Yukio",
  "status": "Viva",
  "actor": "Shioli Kutsuna",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante dai poteri elettrici, fidanzata di Negasonic.",
  "powers": [
   "Elettricità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Si allea con Wade."
   }
  ],
  "relations": [
   {
    "id": "c_negasonic",
    "role": "Fidanzata",
    "kind": "love"
   },
   {
    "id": "c_deadpool",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp2": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_viper": {
  "realName": "Viper",
  "status": "Deceduta",
  "actor": "Svetlana Khodchenkova",
  "affiliations": [],
  "summary": "Scienziata mutante immune ai veleni che toglie a Logan il fattore rigenerante.",
  "powers": [
   "Veleni",
   "Muta della pelle"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "L'immortale",
    "text": "Lavora per Yashida."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "wolv2": "Protagonista"
  }
 },
 "c_negasonic": {
  "realName": "Ellie Phimister",
  "status": "Viva",
  "actor": "Brianna Hildebrand",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Adolescente annoiata che genera esplosioni atomiche.",
  "powers": [
   "Esplosioni"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool",
    "text": "Aiuta Colosso."
   }
  ],
  "relations": [
   {
    "id": "c_colossus_fox",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_yukio",
    "role": "Fidanzata",
    "kind": "love"
   },
   {
    "id": "c_deadpool",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp1": "Protagonista",
   "dp2": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_vanessa": {
  "realName": "Vanessa Carlysle",
  "status": "Viva",
  "actor": "Morena Baccarin",
  "affiliations": [],
  "summary": "Compagna di Wade Wilson, ragione per cui lui combatte.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Cable la salva nel tempo."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Compagno",
    "kind": "love"
   }
  ],
  "roles": {
   "dp1": "Protagonista",
   "dp2": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_weasel": {
  "realName": "Weasel",
  "status": "Vivo",
  "actor": "T.J. Miller",
  "affiliations": [],
  "summary": "Barista e migliore amico di Wade.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool",
    "text": "Gestisce il Sister Margaret's."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp1": "Cameo",
   "dp2": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_blind_al": {
  "realName": "Althea 'Blind Al'",
  "status": "Viva",
  "actor": "Leslie Uggams",
  "affiliations": [],
  "summary": "Anziana cieca coinquilina di Wade.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool",
    "text": "Monta i mobili IKEA con Wade."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Coinquilino",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp1": "Cameo",
   "dp2": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_dopinder": {
  "realName": "Dopinder",
  "status": "Vivo",
  "actor": "Karan Soni",
  "affiliations": [],
  "summary": "Tassista ingenuo che sogna di diventare un sicario.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Si vendica del rivale in amore."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp1": "Cameo",
   "dp2": "Cameo",
   "dp3": "Cameo"
  }
 },
 "c_ajax": {
  "realName": "Francis Freeman",
  "status": "Deceduto",
  "actor": "Ed Skrein",
  "affiliations": [
   "Programma Arma X"
  ],
  "summary": "Mutante insensibile al dolore che trasforma Wade in Deadpool.",
  "powers": [
   "Forza",
   "Insensibilità al dolore"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool",
    "text": "Rapisce Vanessa."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dp1": "Protagonista"
  }
 },
 "c_firefist": {
  "realName": "Russell Collins",
  "status": "Vivo",
  "actor": "Julian Dennison",
  "affiliations": [],
  "summary": "Giovane mutante pirocinetico maltrattato in un orfanotrofio.",
  "powers": [
   "Pirocinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "Deadpool 2",
    "text": "Deadpool lo salva dal diventare un assassino."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_cable_fox",
    "role": "Cacciatore",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dp2": "Protagonista"
  }
 },
 "c_dani_moonstar": {
  "realName": "Danielle Moonstar",
  "status": "Viva",
  "actor": "Blu Hunt",
  "affiliations": [
   "Nuovi Mutanti"
  ],
  "summary": "Ragazza cheyenne che materializza le paure altrui.",
  "powers": [
   "Illusioni"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "New Mutants",
    "text": "Libera il gruppo dall'Orso Demone."
   }
  ],
  "relations": [
   {
    "id": "c_rahne",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_magik_fox",
    "role": "Compagna",
    "kind": "ally"
   }
  ],
  "roles": {
   "newmut": "Protagonista"
  }
 },
 "c_rahne": {
  "realName": "Rahne Sinclair",
  "status": "Viva",
  "actor": "Maisie Williams",
  "affiliations": [
   "Nuovi Mutanti"
  ],
  "summary": "Ragazza scozzese che si trasforma in lupo.",
  "powers": [
   "Trasformazione in lupo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "New Mutants",
    "text": "Si innamora di Dani."
   }
  ],
  "relations": [
   {
    "id": "c_dani_moonstar",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "newmut": "Protagonista"
  }
 },
 "c_cannonball": {
  "realName": "Samuel Guthrie",
  "status": "Vivo",
  "actor": "Charlie Heaton",
  "affiliations": [
   "Nuovi Mutanti"
  ],
  "summary": "Ragazzo del Kentucky che vola come un proiettile.",
  "powers": [
   "Propulsione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fox",
    "title": "New Mutants",
    "text": "Affronta il senso di colpa per la morte del padre."
   }
  ],
  "relations": [
   {
    "id": "c_dani_moonstar",
    "role": "Compagna",
    "kind": "ally"
   }
  ],
  "roles": {
   "newmut": "Protagonista"
  }
 },
 "c_cassandra_nova": {
  "realName": "Cassandra Nova",
  "status": "Deceduta",
  "actor": "Emma Corrin",
  "affiliations": [],
  "summary": "Gemella di Charles Xavier che regna sul Vuoto con la telepatia e le mani nelle teste altrui.",
  "powers": [
   "Telepatia",
   "Telecinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Il Vuoto",
    "text": "Vuole distruggere l'universo di Deadpool."
   }
  ],
  "relations": [
   {
    "id": "c_xavier",
    "role": "Gemello",
    "kind": "family"
   },
   {
    "id": "c_deadpool",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_wolverine",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dp3": "Protagonista"
  }
 },
 "c_gambit_dp3": {
  "realName": "Remy LeBeau",
  "status": "Vivo (nel Vuoto)",
  "actor": "Channing Tatum",
  "affiliations": [
   "Resistenza del Vuoto"
  ],
  "summary": "Variante di Gambit mai arrivata al cinema, esiliata nel Vuoto; carica le carte di energia cinetica.",
  "powers": [
   "Energia cinetica",
   "Bastone"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Combatte con la resistenza."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_elektra_dp3",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp3": "Cameo",
   "av5": "Comprimario"
  }
 },
 "c_elektra_dp3": {
  "realName": "Elektra Natchios",
  "status": "Viva (nel Vuoto)",
  "actor": "Jennifer Garner",
  "affiliations": [
   "Resistenza del Vuoto"
  ],
  "summary": "La Elektra dei film degli anni 2000, ritrovata nel Vuoto.",
  "powers": [
   "Arti marziali",
   "Sai"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Si unisce alla resistenza."
   }
  ],
  "relations": [
   {
    "id": "c_gambit_dp3",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_blade_fox",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_johnny_fox": {
  "realName": "Jonathan Storm",
  "status": "Deceduto",
  "actor": "Chris Evans",
  "affiliations": [],
  "summary": "La Torcia Umana dei film Fox, ucciso da Cassandra Nova nel Vuoto.",
  "powers": [
   "Fiamme",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Muore in modo atroce."
   }
  ],
  "relations": [
   {
    "id": "c_johnny_f4",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_cassandra_nova",
    "role": "Assassina",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_blade_fox": {
  "realName": "Eric Brooks",
  "status": "Vivo (nel Vuoto)",
  "actor": "Wesley Snipes",
  "affiliations": [
   "Resistenza del Vuoto"
  ],
  "summary": "Il Blade della trilogia dei primi anni 2000, mezzo vampiro.",
  "powers": [
   "Forza",
   "Sensi",
   "Spada"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Combatte nel Vuoto."
   }
  ],
  "relations": [
   {
    "id": "c_elektra_dp3",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_paradox": {
  "realName": "Mr. Paradox",
  "status": "Vivo (catturato)",
  "actor": "Matthew Macfadyen",
  "affiliations": [
   "TVA"
  ],
  "summary": "Funzionario ambizioso della TVA che vuole accelerare la fine dell'universo di Deadpool.",
  "powers": [
   "Tecnologia TVA"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Deadpool & Wolverine",
    "text": "Recluta e tradisce Wade."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_mobius",
    "role": "Collega",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp3": "Protagonista"
  }
 },
 "c_deadpool_nicepool": {
  "realName": "Wade Wilson",
  "status": "Deceduto",
  "actor": "Ryan Reynolds",
  "affiliations": [
   "Corpo dei Deadpool"
  ],
  "summary": "Deadpool gentile e dai capelli perfetti, insopportabile per tutti.",
  "powers": [
   "Fattore rigenerante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Corpo dei Deadpool",
    "text": "Ucciso da Lady Deadpool."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_dogpool": {
  "realName": "Mary Puppins",
  "status": "Viva",
  "actor": "Peggy (cane)",
  "affiliations": [
   "Corpo dei Deadpool"
  ],
  "summary": "Variante canina di Deadpool che diventa la compagna di Wade.",
  "powers": [
   "Fattore rigenerante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Il Vuoto",
    "text": "Accompagna Wade e Logan."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Padrone",
    "kind": "ally"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_ladypool": {
  "realName": "Wanda Wilson",
  "status": "Viva",
  "actor": "Blake Lively",
  "affiliations": [
   "Corpo dei Deadpool"
  ],
  "summary": "Variante femminile di Deadpool.",
  "powers": [
   "Fattore rigenerante",
   "Katane"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Corpo dei Deadpool",
    "text": "Combatte contro Wade."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_kidpool": {
  "realName": "Wade Wilson (bambino)",
  "status": "Vivo",
  "actor": "Inez Reynolds",
  "affiliations": [
   "Corpo dei Deadpool"
  ],
  "summary": "Variante bambina di Deadpool.",
  "powers": [
   "Fattore rigenerante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Corpo dei Deadpool",
    "text": "Partecipa allo scontro."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_babypool": {
  "realName": "Wade Wilson (neonato)",
  "status": "Vivo",
  "actor": "Olin Reynolds",
  "affiliations": [
   "Corpo dei Deadpool"
  ],
  "summary": "Variante neonata di Deadpool.",
  "powers": [
   "Fattore rigenerante"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Corpo dei Deadpool",
    "text": "Partecipa allo scontro."
   }
  ],
  "relations": [
   {
    "id": "c_deadpool",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "dp3": "Cameo"
  }
 },
 "c_selvig": {
  "realName": "Erik Selvig",
  "status": "Vivo",
  "actor": "Stellan Skarsgård",
  "affiliations": [],
  "summary": "Astrofisico mentore di Jane Foster; studia il Tesseract e la Convergenza.",
  "powers": [
   "Astrofisica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "The Avengers",
    "text": "Controllato da Loki apre il portale."
   },
   {
    "phase": "Fase 2",
    "title": "The Dark World",
    "text": "Aiuta a sconfiggere Malekith."
   }
  ],
  "relations": [
   {
    "id": "c_jane_foster",
    "role": "Allieva",
    "kind": "ally"
   },
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_loki",
    "role": "Manipolatore",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av1": "Comprimario",
   "thor1": "Comprimario",
   "av2": "Comprimario",
   "thor2": "Comprimario"
  }
 },
 "c_frigga": {
  "realName": "Frigga",
  "status": "Deceduta (The Dark World)",
  "actor": "Rene Russo",
  "affiliations": [
   "Asgard"
  ],
  "summary": "Regina di Asgard e madre di Thor e di Loki, abile con la magia.",
  "powers": [
   "Magia",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "The Dark World",
    "text": "Uccisa da Algrim proteggendo Jane."
   },
   {
    "phase": "Fase 3",
    "title": "Endgame",
    "text": "Thor la rivede nel 2013."
   }
  ],
  "relations": [
   {
    "id": "c_odin",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_thor",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_loki",
    "role": "Figlio adottivo",
    "kind": "family"
   }
  ],
  "roles": {
   "av4": "Cameo",
   "thor1": "Comprimario",
   "thor2": "Comprimario"
  }
 },
 "c_malekith": {
  "realName": "Malekith",
  "status": "Deceduto",
  "actor": "Christopher Eccleston",
  "affiliations": [
   "Elfi Oscuri"
  ],
  "summary": "Re degli Elfi Oscuri che vuole spegnere l'universo con l'Aether.",
  "powers": [
   "Aether"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "The Dark World",
    "text": "Sconfitto durante la Convergenza a Greenwich."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_jane_foster",
    "role": "Ospite dell'Aether",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor2": "Protagonista"
  }
 },
 "c_obadiah": {
  "realName": "Obadiah Stane",
  "status": "Deceduto (Iron Man)",
  "actor": "Jeff Bridges",
  "affiliations": [
   "Stark Industries"
  ],
  "summary": "Socio di Howard e Tony: organizza il rapimento di Tony e costruisce l'Iron Monger.",
  "powers": [
   "Armatura Iron Monger"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Iron Man",
    "text": "Ruba il reattore dal petto di Tony."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "im1": "Protagonista"
  }
 },
 "c_howard_stark": {
  "realName": "Howard Anthony Walter Stark",
  "status": "Deceduto (1991)",
  "actor": "Dominic Cooper / John Slattery",
  "affiliations": [
   "Stark Industries",
   "SSR",
   "S.H.I.E.L.D."
  ],
  "summary": "Inventore geniale, padre di Tony, aiuta Peggy Carter e co-fonda lo S.H.I.E.L.D.",
  "powers": [
   "Genio ingegneristico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il primo Vendicatore",
    "text": "Crea lo scudo di Cap."
   },
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Si scopre che fu ucciso dal Soldato d'Inverno."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_peggy_ac",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_jarvis",
    "role": "Maggiordomo",
    "kind": "ally"
   }
  ],
  "roles": {
   "cap1": "Protagonista",
   "im2": "Cameo",
   "am1": "Cameo",
   "cap3": "Cameo",
   "av4": "Cameo",
   "ac": "Comprimario"
  }
 },
 "c_alexander_pierce": {
  "realName": "Alexander Pierce",
  "status": "Deceduto (Winter Soldier)",
  "actor": "Robert Redford",
  "affiliations": [
   "S.H.I.E.L.D.",
   "HYDRA"
  ],
  "summary": "Membro del Consiglio Mondiale che guida in segreto l'HYDRA.",
  "powers": [
   "Manipolazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "The Winter Soldier",
    "text": "Fury lo uccide."
   }
  ],
  "relations": [
   {
    "id": "c_fury",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_cap_rogers",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap2": "Protagonista"
  }
 },
 "c_sharon_carter": {
  "realName": "Sharon Carter",
  "status": "Viva",
  "actor": "Emily VanCamp",
  "affiliations": [
   "CIA (ex)",
   "Power Broker"
  ],
  "summary": "Agente 13 dello S.H.I.E.L.D.; esiliata, diventa il Power Broker di Madripoor.",
  "powers": [
   "Spionaggio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Aiuta Steve."
   },
   {
    "phase": "Fase 4",
    "title": "Madripoor",
    "text": "Si rivela il Power Broker."
   }
  ],
  "relations": [
   {
    "id": "c_peggy_ac",
    "role": "Prozia",
    "kind": "family"
   },
   {
    "id": "c_cap_rogers",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_sam",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "cap2": "Cameo",
   "cap3": "Cameo",
   "tfatws": "Cameo"
  }
 },
 "c_klaue": {
  "realName": "Ulysses Klaue",
  "status": "Deceduto (Black Panther)",
  "actor": "Andy Serkis",
  "affiliations": [],
  "summary": "Contrabbandiere di vibranio con un braccio-cannone sonico.",
  "powers": [
   "Braccio sonico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Age of Ultron",
    "text": "Ultron gli taglia il braccio."
   },
   {
    "phase": "Fase 3",
    "title": "Black Panther",
    "text": "Ucciso da Killmonger."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_killmonger",
    "role": "Assassino",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av2": "Cameo",
   "bp1": "Cameo"
  }
 },
 "c_hank_pym": {
  "realName": "Henry 'Hank' Pym",
  "status": "Vivo",
  "actor": "Michael Douglas",
  "affiliations": [
   "Pym Technologies"
  ],
  "summary": "Inventore delle particelle Pym e primo Ant-Man.",
  "powers": [
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Ant-Man",
    "text": "Sceglie Scott come erede."
   },
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Combatte Kang con le formiche."
   }
  ],
  "relations": [
   {
    "id": "c_janet",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_wasp",
    "role": "Figlia",
    "kind": "family"
   },
   {
    "id": "c_antman",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_darren_cross",
    "role": "Ex allievo",
    "kind": "enemy"
   }
  ],
  "roles": {
   "am1": "Protagonista",
   "am2": "Protagonista",
   "am3": "Protagonista",
   "av4": "Cameo"
  }
 },
 "c_janet": {
  "realName": "Janet van Dyne",
  "status": "Viva",
  "actor": "Michelle Pfeiffer",
  "affiliations": [],
  "summary": "Prima Wasp, rimasta trent'anni nel Regno Quantico dove ha aiutato Kang.",
  "powers": [
   "Rimpicciolirsi",
   "Poteri quantici"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ant-Man and the Wasp",
    "text": "Ritorna dal Regno Quantico."
   },
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Ammette la verità su Kang."
   }
  ],
  "relations": [
   {
    "id": "c_hank_pym",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_wasp",
    "role": "Figlia",
    "kind": "family"
   },
   {
    "id": "c_kang",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "am2": "Protagonista",
   "am3": "Protagonista",
   "av4": "Cameo"
  }
 },
 "c_cassie": {
  "realName": "Cassandra 'Cassie' Lang",
  "status": "Viva",
  "actor": "Abby Ryder Fortson / Emma Fuhrmann / Kathryn Newton",
  "affiliations": [],
  "summary": "Figlia di Scott che cresce fino a diventare un'eroina.",
  "powers": [
   "Particelle Pym"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Costruisce un segnale per il Regno Quantico."
   }
  ],
  "relations": [
   {
    "id": "c_antman",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_hank_pym",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "am3": "Protagonista",
   "am1": "Cameo",
   "am2": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_darren_cross": {
  "realName": "Darren Cross",
  "status": "Deceduto (Quantumania)",
  "actor": "Corey Stoll",
  "affiliations": [
   "Cross Technologies"
  ],
  "summary": "Ex allievo di Pym diventato Yellowjacket; Kang lo trasforma in M.O.D.O.K.",
  "powers": [
   "Tuta Yellowjacket",
   "Corpo di M.O.D.O.K."
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Ant-Man",
    "text": "Rimpicciolito nel Regno Quantico."
   },
   {
    "phase": "Fase 5",
    "title": "Quantumania",
    "text": "Si redime e muore."
   }
  ],
  "relations": [
   {
    "id": "c_hank_pym",
    "role": "Mentore tradito",
    "kind": "enemy"
   },
   {
    "id": "c_antman",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "am1": "Protagonista",
   "am3": "Cameo"
  }
 },
 "c_bill_foster": {
  "realName": "Bill Foster",
  "status": "Vivo",
  "actor": "Laurence Fishburne",
  "affiliations": [],
  "summary": "Ex collega di Pym che protegge Ghost come una figlia.",
  "powers": [
   "Fisica quantistica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ant-Man and the Wasp",
    "text": "Aiuta Ava."
   }
  ],
  "relations": [
   {
    "id": "c_ghost_tbolts",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_hank_pym",
    "role": "Ex collega",
    "kind": "rival"
   }
  ],
  "roles": {
   "am2": "Comprimario"
  }
 },
 "c_mordo": {
  "realName": "Karl Mordo",
  "status": "Vivo",
  "actor": "Chiwetel Ejiofor",
  "affiliations": [
   "Ex Maestri delle Arti Mistiche"
  ],
  "summary": "Maestro di Strange che, deluso dall'Antico, decide che ci sono troppi stregoni.",
  "powers": [
   "Magia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Doctor Strange",
    "text": "Abbandona Kamar-Taj."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Ex amico",
    "kind": "rival"
   },
   {
    "id": "c_ancient_one",
    "role": "Maestra",
    "kind": "ally"
   }
  ],
  "roles": {
   "ds1": "Comprimario"
  }
 },
 "c_christine": {
  "realName": "Christine Palmer",
  "status": "Viva",
  "actor": "Rachel McAdams",
  "affiliations": [
   "Metro-General Hospital"
  ],
  "summary": "Chirurga d'urgenza e grande amore di Stephen Strange.",
  "powers": [
   "Medicina"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Doctor Strange",
    "text": "Opera Strange in forma astrale."
   },
   {
    "phase": "Fase 4",
    "title": "Multiverso della follia",
    "text": "Si sposa con un altro."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Ex compagno",
    "kind": "love"
   }
  ],
  "roles": {
   "ds1": "Comprimario",
   "ds2": "Comprimario"
  }
 },
 "c_kaecilius": {
  "realName": "Kaecilius",
  "status": "Deceduto",
  "actor": "Mads Mikkelsen",
  "affiliations": [
   "Zeloti"
  ],
  "summary": "Ex allievo dell'Antico al servizio di Dormammu.",
  "powers": [
   "Magia della Dimensione Oscura"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Doctor Strange",
    "text": "Assorbito da Dormammu."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_dormammu",
    "role": "Signore",
    "kind": "ally"
   }
  ],
  "roles": {
   "ds1": "Protagonista"
  }
 },
 "c_dormammu": {
  "realName": "Dormammu",
  "status": "Bandito dalla Terra",
  "actor": "Benedict Cumberbatch (voce/motion capture)",
  "affiliations": [
   "Dimensione Oscura"
  ],
  "summary": "Entità che vuole inglobare la Terra nella Dimensione Oscura.",
  "powers": [
   "Potere cosmico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Doctor Strange",
    "text": "Strange lo incastra in un loop temporale."
   }
  ],
  "relations": [
   {
    "id": "c_strange",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "ds1": "Comprimario"
  }
 },
 "c_ramonda": {
  "realName": "Ramonda",
  "status": "Deceduta (Wakanda Forever)",
  "actor": "Angela Bassett",
  "affiliations": [
   "Wakanda"
  ],
  "summary": "Regina madre del Wakanda, guida il paese dopo la morte di T'Challa.",
  "powers": [
   "Regalità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Wakanda Forever",
    "text": "Muore salvando Riri."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_shuri",
    "role": "Figlia",
    "kind": "family"
   }
  ],
  "roles": {
   "bp2": "Protagonista",
   "bp1": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_nakia": {
  "realName": "Nakia",
  "status": "Viva",
  "actor": "Lupita Nyong'o",
  "affiliations": [
   "War Dogs"
  ],
  "summary": "Spia wakandiana e madre del figlio di T'Challa.",
  "powers": [
   "Spionaggio",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Wakanda Forever",
    "text": "Rivela a Shuri l'esistenza di Toussaint."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_shuri",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "bp1": "Cameo",
   "bp2": "Cameo"
  }
 },
 "c_mbaku": {
  "realName": "M'Baku",
  "status": "Vivo, re del Wakanda",
  "actor": "Winston Duke",
  "affiliations": [
   "Jabari",
   "Wakanda"
  ],
  "summary": "Capo della tribù Jabari che sfida T'Challa e poi diventa suo alleato e re.",
  "powers": [
   "Forza",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Black Panther",
    "text": "Salva T'Challa."
   },
   {
    "phase": "Fase 4",
    "title": "Wakanda Forever",
    "text": "Viene proclamato re."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Rivale poi alleato",
    "kind": "rival"
   },
   {
    "id": "c_shuri",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "bp1": "Cameo",
   "av3": "Cameo",
   "av4": "Cameo",
   "bp2": "Cameo",
   "av5": "Cameo"
  }
 },
 "c_everett_ross": {
  "realName": "Everett K. Ross",
  "status": "Vivo",
  "actor": "Martin Freeman",
  "affiliations": [
   "CIA (ex)"
  ],
  "summary": "Agente della CIA amico del Wakanda.",
  "powers": [
   "Pilota"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Black Panther",
    "text": "Abbatte i jet dal laboratorio."
   }
  ],
  "relations": [
   {
    "id": "c_bp_tchalla",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_val_fontaine",
    "role": "Ex moglie",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap3": "Cameo",
   "bp1": "Cameo",
   "bp2": "Cameo"
  }
 },
 "c_mj_mcu": {
  "realName": "Michelle Jones-Watson",
  "status": "Viva",
  "actor": "Zendaya",
  "affiliations": [],
  "summary": "Compagna di classe sarcastica e poi fidanzata di Peter; dopo No Way Home non lo ricorda.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Far From Home",
    "text": "Scopre il segreto di Peter."
   },
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Dimentica Peter."
   }
  ],
  "relations": [
   {
    "id": "c_peter_mcu",
    "role": "Fidanzato",
    "kind": "love"
   },
   {
    "id": "c_ned",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "sm2": "Protagonista",
   "sm3": "Protagonista",
   "sm1": "Cameo",
   "sm4": "Comprimario"
  }
 },
 "c_ned": {
  "realName": "Ned Leeds",
  "status": "Vivo",
  "actor": "Jacob Batalon",
  "affiliations": [],
  "summary": "Migliore amico di Peter, il 'tizio sulla sedia'.",
  "powers": [
   "Hacking",
   "Portali (latenti)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Apre portali con l'anello di Strange."
   }
  ],
  "relations": [
   {
    "id": "c_peter_mcu",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_mj_mcu",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "sm1": "Protagonista",
   "sm2": "Protagonista",
   "sm3": "Protagonista",
   "av3": "Cameo",
   "sm4": "Comprimario"
  }
 },
 "c_may_mcu": {
  "realName": "May Parker",
  "status": "Deceduta (No Way Home)",
  "actor": "Marisa Tomei",
  "affiliations": [
   "F.E.A.S.T."
  ],
  "summary": "Zia di Peter: è lei a dirgli 'da grandi poteri derivano grandi responsabilità'.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "No Way Home",
    "text": "Uccisa da Green Goblin."
   }
  ],
  "relations": [
   {
    "id": "c_peter_mcu",
    "role": "Nipote",
    "kind": "family"
   },
   {
    "id": "c_happy_hogan",
    "role": "Fidanzato",
    "kind": "love"
   }
  ],
  "roles": {
   "sm1": "Protagonista",
   "sm2": "Protagonista",
   "sm3": "Protagonista",
   "cap3": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_ebony_maw": {
  "realName": "Fauce d'Ebano",
  "status": "Deceduto (Infinity War)",
  "actor": "Tom Vaughan-Lawlor",
  "affiliations": [
   "Ordine Nero"
  ],
  "summary": "Il più fedele e loquace dei figli di Thanos, telecineta.",
  "powers": [
   "Telecinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Infinity War",
    "text": "Peter lo espelle nello spazio."
   }
  ],
  "relations": [
   {
    "id": "c_thanos",
    "role": "Padrone",
    "kind": "ally"
   },
   {
    "id": "c_strange",
    "role": "Prigioniero",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av3": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_yon_rogg": {
  "realName": "Yon-Rogg",
  "status": "Vivo (rispedito su Hala)",
  "actor": "Jude Law",
  "affiliations": [
   "Starforce Kree"
  ],
  "summary": "Comandante Kree che addestra Carol nascondendole il suo passato.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Captain Marvel",
    "text": "Carol lo rispedisce a casa."
   }
  ],
  "relations": [
   {
    "id": "c_carol",
    "role": "Ex allieva",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cm1": "Protagonista"
  }
 },
 "c_maria_rambeau": {
  "realName": "Maria Rambeau",
  "status": "Deceduta (malattia)",
  "actor": "Lashana Lynch",
  "affiliations": [
   "Aeronautica USA",
   "S.W.O.R.D."
  ],
  "summary": "Pilota, migliore amica di Carol e madre di Monica.",
  "powers": [
   "Pilota"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Captain Marvel",
    "text": "Aiuta Carol a ricordare."
   }
  ],
  "relations": [
   {
    "id": "c_carol",
    "role": "Migliore amica",
    "kind": "ally"
   },
   {
    "id": "c_monica_rambeau",
    "role": "Figlia",
    "kind": "family"
   }
  ],
  "roles": {
   "cm1": "Protagonista"
  }
 },
 "c_ronan": {
  "realName": "Ronan",
  "status": "Deceduto (Guardiani)",
  "actor": "Lee Pace",
  "affiliations": [
   "Accusatori Kree"
  ],
  "summary": "Fanatico Kree che vuole distruggere Xandar con la Gemma del Potere.",
  "powers": [
   "Forza",
   "Martello"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Guardiani",
    "text": "Sconfitto dai Guardiani."
   }
  ],
  "relations": [
   {
    "id": "c_starlord",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_drax",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_thanos",
    "role": "Ex alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg1": "Protagonista",
   "cm1": "Cameo"
  }
 },
 "c_talos": {
  "realName": "Talos",
  "status": "Deceduto (Secret Invasion)",
  "actor": "Ben Mendelsohn",
  "affiliations": [
   "Skrull"
  ],
  "summary": "Generale Skrull alleato di Fury e Carol dagli anni '90.",
  "powers": [
   "Mutaforma"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Captain Marvel",
    "text": "Si rivela un profugo."
   },
   {
    "phase": "Fase 5",
    "title": "Secret Invasion",
    "text": "Ucciso da Gravik."
   }
  ],
  "relations": [
   {
    "id": "c_fury",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_giah",
    "role": "Figlia",
    "kind": "family"
   },
   {
    "id": "c_gravik",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "si": "Protagonista",
   "cm1": "Cameo",
   "sm2": "Cameo"
  }
 },
 "c_giah": {
  "realName": "G'iah",
  "status": "Viva",
  "actor": "Emilia Clarke",
  "affiliations": [
   "Skrull"
  ],
  "summary": "Figlia di Talos, ottiene i poteri dell'Harvest.",
  "powers": [
   "Mutaforma",
   "Poteri di molti eroi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Secret Invasion",
    "text": "Sconfigge Gravik."
   }
  ],
  "relations": [
   {
    "id": "c_talos",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_gravik",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "si": "Protagonista",
   "cm1": "Cameo"
  }
 },
 "c_heimdall": {
  "realName": "Heimdall",
  "status": "Deceduto (Infinity War)",
  "actor": "Idris Elba",
  "affiliations": [
   "Asgard"
  ],
  "summary": "Guardiano del Bifrost che tutto vede e tutto sente.",
  "powers": [
   "Vista e udito cosmici"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Infinity War",
    "text": "Manda Hulk sulla Terra prima di morire."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_loki",
    "role": "Sorvegliato",
    "kind": "rival"
   }
  ],
  "roles": {
   "thor1": "Cameo",
   "thor2": "Cameo",
   "thor3": "Cameo",
   "av3": "Cameo",
   "thor4": "Cameo"
  }
 },
 "c_lady_sif": {
  "realName": "Sif",
  "status": "Viva",
  "actor": "Jaimie Alexander",
  "affiliations": [
   "Asgard"
  ],
  "summary": "Guerriera asgardiana amica d'infanzia di Thor.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Loki",
    "text": "Variante catturata dalla TVA."
   },
   {
    "phase": "Fase 4",
    "title": "Love and Thunder",
    "text": "Ferita contro Gorr."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "thor1": "Cameo",
   "thor2": "Cameo",
   "aos": "Cameo",
   "loki": "Cameo",
   "thor4": "Cameo"
  }
 },
 "c_fandral": {
  "realName": "Fandral",
  "status": "Deceduto (Ragnarok)",
  "actor": "Josh Dallas / Zachary Levi",
  "affiliations": [
   "Tre Guerrieri"
  ],
  "summary": "Spadaccino dongiovanni amico di Thor.",
  "powers": [
   "Scherma"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Ucciso da Hela."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_hela",
    "role": "Assassina",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor1": "Cameo",
   "thor2": "Cameo",
   "thor3": "Cameo"
  }
 },
 "c_volstagg": {
  "realName": "Volstagg",
  "status": "Deceduto (Ragnarok)",
  "actor": "Ray Stevenson",
  "affiliations": [
   "Tre Guerrieri"
  ],
  "summary": "Guerriero corpulento e gioviale amico di Thor.",
  "powers": [
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Ucciso da Hela."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_hela",
    "role": "Assassina",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor1": "Cameo",
   "thor2": "Cameo",
   "thor3": "Cameo"
  }
 },
 "c_hogun": {
  "realName": "Hogun",
  "status": "Deceduto (Ragnarok)",
  "actor": "Tadanobu Asano",
  "affiliations": [
   "Tre Guerrieri"
  ],
  "summary": "Guerriero silenzioso di Vanaheim amico di Thor.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Ucciso da Hela."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_hela",
    "role": "Assassina",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor1": "Cameo",
   "thor2": "Cameo",
   "thor3": "Cameo"
  }
 },
 "c_grandmaster": {
  "realName": "En Dwi Gast",
  "status": "Vivo",
  "actor": "Jeff Goldblum",
  "affiliations": [
   "Sakaar"
  ],
  "summary": "Eccentrico sovrano di Sakaar che organizza i giochi dei gladiatori.",
  "powers": [
   "Longevità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Perde il trono durante la rivolta."
   }
  ],
  "relations": [
   {
    "id": "c_hulk",
    "role": "Campione",
    "kind": "ally"
   },
   {
    "id": "c_thor",
    "role": "Gladiatore",
    "kind": "rival"
   },
   {
    "id": "c_valkyrie",
    "role": "Ex dipendente",
    "kind": "rival"
   }
  ],
  "roles": {
   "thor3": "Cameo"
  }
 },
 "c_collector": {
  "realName": "Taneleer Tivan",
  "status": "Vivo",
  "actor": "Benicio del Toro",
  "affiliations": [
   "Knowhere"
  ],
  "summary": "Collezionista di rarità cosmiche che custodiva l'Aether.",
  "powers": [
   "Longevità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Guardiani",
    "text": "Gli esplode il museo."
   }
  ],
  "relations": [
   {
    "id": "c_starlord",
    "role": "Venditore",
    "kind": "rival"
   },
   {
    "id": "c_thanos",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor2": "Cameo",
   "gotg1": "Cameo",
   "av3": "Cameo"
  }
 },
 "c_ego_planet": {
  "realName": "Ego",
  "status": "Deceduto (Vol. 2)",
  "actor": "Kurt Russell",
  "affiliations": [
   "Celestiali"
  ],
  "summary": "Celestiale-pianeta che vuole espandersi in tutto l'universo; padre di Peter Quill.",
  "powers": [
   "Potere cosmico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Vol. 2",
    "text": "Ucciso da Peter."
   }
  ],
  "relations": [
   {
    "id": "c_starlord",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_mantis",
    "role": "Protetta",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg2": "Protagonista"
  }
 },
 "c_yondu": {
  "realName": "Yondu Udonta",
  "status": "Deceduto (Vol. 2)",
  "actor": "Michael Rooker",
  "affiliations": [
   "Ravagers"
  ],
  "summary": "Capo dei Ravagers che ha rapito e cresciuto Peter Quill.",
  "powers": [
   "Freccia Yaka controllata con il fischio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Vol. 2",
    "text": "Muore salvando Peter: 'Era tuo padre, ma non era il tuo papà'."
   }
  ],
  "relations": [
   {
    "id": "c_starlord",
    "role": "Figlio adottivo",
    "kind": "family"
   },
   {
    "id": "c_kraglin",
    "role": "Braccio destro",
    "kind": "ally"
   },
   {
    "id": "c_rocket",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg2": "Protagonista",
   "gotg1": "Cameo"
  }
 },
 "c_kraglin": {
  "realName": "Kraglin Obfonteri",
  "status": "Vivo",
  "actor": "Sean Gunn",
  "affiliations": [
   "Guardiani della Galassia",
   "Ravagers"
  ],
  "summary": "Primo ufficiale di Yondu che diventa un Guardiano.",
  "powers": [
   "Freccia Yaka"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Vol. 3",
    "text": "Impara la freccia e si fa amico Cosmo."
   }
  ],
  "relations": [
   {
    "id": "c_yondu",
    "role": "Capitano",
    "kind": "ally"
   },
   {
    "id": "c_cosmo",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg1": "Cameo",
   "gotg2": "Cameo",
   "av4": "Cameo",
   "gotghol": "Cameo",
   "gotg3": "Cameo"
  }
 },
 "c_cosmo": {
  "realName": "Cosmo",
  "status": "Viva",
  "actor": "Fred (cane) / Maria Bakalova (voce)",
  "affiliations": [
   "Guardiani della Galassia"
  ],
  "summary": "Cagnolina sovietica telepatica, capo della sicurezza di Knowhere.",
  "powers": [
   "Telepatia",
   "Telecinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Vol. 3",
    "text": "Combatte con i Guardiani."
   }
  ],
  "relations": [
   {
    "id": "c_kraglin",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg1": "Cameo",
   "gotghol": "Cameo",
   "gotg3": "Cameo"
  }
 },
 "c_adam_warlock": {
  "realName": "Adam Warlock",
  "status": "Vivo",
  "actor": "Will Poulter",
  "affiliations": [
   "Sovereign"
  ],
  "summary": "Essere artificiale creato dai Sovereign per uccidere i Guardiani; infantile ma potentissimo.",
  "powers": [
   "Forza",
   "Volo",
   "Energia cosmica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Vol. 3",
    "text": "Salva Peter e si unisce ai Guardiani."
   }
  ],
  "relations": [
   {
    "id": "c_rocket",
    "role": "Avversario poi alleato",
    "kind": "rival"
   },
   {
    "id": "c_groot",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "gotg3": "Protagonista"
  }
 },
 "c_high_evolutionary": {
  "realName": "Alto Evoluzionario",
  "status": "Vivo (catturato)",
  "actor": "Chukwudi Iwuji",
  "affiliations": [],
  "summary": "Scienziato folle che crea specie 'perfette', tra cui Rocket.",
  "powers": [
   "Genio",
   "Tecnologia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Vol. 3",
    "text": "Cerca di riprendersi Rocket."
   }
  ],
  "relations": [
   {
    "id": "c_rocket",
    "role": "Creatura",
    "kind": "enemy"
   }
  ],
  "roles": {
   "gotg3": "Protagonista"
  }
 },
 "c_korg": {
  "realName": "Korg",
  "status": "Vivo",
  "actor": "Taika Waititi",
  "affiliations": [
   "Revengers",
   "Nuova Asgard"
  ],
  "summary": "Gladiatore di roccia kronan, gentile e chiacchierone.",
  "powers": [
   "Corpo di roccia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ragnarok",
    "text": "Si unisce a Thor."
   },
   {
    "phase": "Fase 4",
    "title": "Love and Thunder",
    "text": "Racconta la storia."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_valkyrie",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "thor4": "Protagonista",
   "thor3": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_gorr": {
  "realName": "Gorr",
  "status": "Deceduto",
  "actor": "Christian Bale",
  "affiliations": [],
  "summary": "Uomo che, dopo la morte della figlia, impugna la Necrospada e giura di uccidere tutti gli dei.",
  "powers": [
   "Necrospada"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Love and Thunder",
    "text": "All'ultimo chiede di riavere la figlia."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_zeus",
    "role": "Bersaglio",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor4": "Protagonista"
  }
 },
 "c_zeus": {
  "realName": "Zeus",
  "status": "Vivo (ferito)",
  "actor": "Russell Crowe",
  "affiliations": [
   "Omnipotence City"
  ],
  "summary": "Re degli dei vanitoso e codardo.",
  "powers": [
   "Fulmine"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Love and Thunder",
    "text": "Manda Ercole contro Thor."
   }
  ],
  "relations": [
   {
    "id": "c_thor",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "thor4": "Cameo"
  }
 },
 "c_red_skull": {
  "realName": "Johann Schmidt",
  "status": "Custode della Gemma dell'Anima",
  "actor": "Hugo Weaving / Ross Marquand",
  "affiliations": [
   "HYDRA"
  ],
  "summary": "Capo dell'HYDRA che, toccando il Tesseract, finisce su Vormir come custode.",
  "powers": [
   "Siero imperfetto"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Il primo Vendicatore",
    "text": "Afferra il Tesseract."
   },
   {
    "phase": "Fase 3",
    "title": "Infinity War",
    "text": "Guida Thanos su Vormir."
   }
  ],
  "relations": [
   {
    "id": "c_cap_rogers",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_arnim_zola",
    "role": "Scienziato",
    "kind": "ally"
   }
  ],
  "roles": {
   "cap1": "Protagonista",
   "av3": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_arnim_zola": {
  "realName": "Arnim Zola",
  "status": "Deceduto (coscienza in un computer)",
  "actor": "Toby Jones",
  "affiliations": [
   "HYDRA"
  ],
  "summary": "Scienziato dell'HYDRA che ha trasferito la mente in un supercomputer.",
  "powers": [
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "The Winter Soldier",
    "text": "Rivela il piano dell'HYDRA."
   }
  ],
  "relations": [
   {
    "id": "c_red_skull",
    "role": "Capo",
    "kind": "ally"
   },
   {
    "id": "c_cap_rogers",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap1": "Cameo",
   "cap2": "Cameo",
   "whatif": "Cameo"
  }
 },
 "c_crossbones": {
  "realName": "Brock Rumlow",
  "status": "Deceduto (Civil War)",
  "actor": "Frank Grillo",
  "affiliations": [
   "HYDRA",
   "S.T.R.I.K.E."
  ],
  "summary": "Agente HYDRA infiltrato nello S.H.I.E.L.D., sfigurato e diventato Crossbones.",
  "powers": [
   "Combattimento",
   "Armatura"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Civil War",
    "text": "Si fa esplodere a Lagos."
   }
  ],
  "relations": [
   {
    "id": "c_cap_rogers",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_wanda",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap2": "Cameo",
   "cap3": "Cameo",
   "av4": "Cameo"
  }
 },
 "c_whiplash": {
  "realName": "Ivan Vanko",
  "status": "Deceduto (Iron Man 2)",
  "actor": "Mickey Rourke",
  "affiliations": [],
  "summary": "Figlio di uno scienziato rivale di Howard Stark, costruisce fruste al plasma.",
  "powers": [
   "Fruste al plasma"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Iron Man 2",
    "text": "Attacca Tony a Monaco."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_justin_hammer",
    "role": "Finanziatore",
    "kind": "ally"
   }
  ],
  "roles": {
   "im2": "Protagonista"
  }
 },
 "c_justin_hammer": {
  "realName": "Justin Hammer",
  "status": "In prigione",
  "actor": "Sam Rockwell",
  "affiliations": [
   "Hammer Industries"
  ],
  "summary": "Rivale invidioso di Tony nel settore armi.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "Iron Man 2",
    "text": "Finisce in prigione."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Rivale",
    "kind": "enemy"
   },
   {
    "id": "c_whiplash",
    "role": "Socio",
    "kind": "ally"
   }
  ],
  "roles": {
   "im2": "Protagonista"
  }
 },
 "c_aldrich_killian": {
  "realName": "Aldrich Killian",
  "status": "Deceduto (Iron Man 3)",
  "actor": "Guy Pearce",
  "affiliations": [
   "A.I.M."
  ],
  "summary": "Scienziato respinto da Tony che crea Extremis e inventa il finto Mandarino.",
  "powers": [
   "Extremis"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Iron Man 3",
    "text": "Sconfitto da Pepper."
   }
  ],
  "relations": [
   {
    "id": "c_ironman",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_pepper_potts",
    "role": "Ostaggio",
    "kind": "enemy"
   },
   {
    "id": "c_trevor_slattery",
    "role": "Attore ingaggiato",
    "kind": "ally"
   }
  ],
  "roles": {
   "im3": "Protagonista"
  }
 },
 "c_white_vision": {
  "realName": "Visione",
  "status": "Attivo (ha recuperato i ricordi)",
  "actor": "Paul Bettany",
  "affiliations": [
   "S.W.O.R.D. (ex)"
  ],
  "summary": "Il corpo originale di Visione riattivato da S.W.O.R.D.; recupera i ricordi e se ne va.",
  "powers": [
   "Intangibilità",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "WandaVision",
    "text": "Si confronta con l'altro Visione."
   },
   {
    "phase": "Fase 6",
    "title": "VisionQuest",
    "text": "Cerca la propria identità."
   }
  ],
  "relations": [
   {
    "id": "c_vision",
    "role": "Copia",
    "kind": "family"
   },
   {
    "id": "c_wanda",
    "role": "Ex moglie",
    "kind": "love"
   }
  ],
  "roles": {
   "vq": "Protagonista",
   "wv": "Cameo"
  }
 },
 "c_quicksilver_mcu": {
  "realName": "Pietro Maximoff",
  "status": "Deceduto (Age of Ultron)",
  "actor": "Aaron Taylor-Johnson",
  "affiliations": [
   "Avengers"
  ],
  "summary": "Gemello di Wanda, velocissimo; muore salvando Clint.",
  "powers": [
   "Supervelocità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Age of Ultron",
    "text": "'Non l'hai visto arrivare?'."
   }
  ],
  "relations": [
   {
    "id": "c_wanda",
    "role": "Sorella",
    "kind": "family"
   },
   {
    "id": "c_hawkeye",
    "role": "Salvato",
    "kind": "ally"
   }
  ],
  "roles": {
   "av2": "Protagonista"
  }
 },
 "c_wiccan": {
  "realName": "Billy Maximoff / Billy Kaplan",
  "status": "Vivo",
  "actor": "Julian Hilliard / Joe Locke",
  "affiliations": [],
  "summary": "Figlio di Wanda a Westview, rinato nel corpo di Billy Kaplan; viaggia sulla Strada delle Streghe.",
  "powers": [
   "Magia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "WandaVision",
    "text": "Figlio di Wanda."
   },
   {
    "phase": "Fase 5",
    "title": "Agatha",
    "text": "Diventa allievo di Agatha."
   }
  ],
  "relations": [
   {
    "id": "c_wanda",
    "role": "Madre",
    "kind": "family"
   },
   {
    "id": "c_agatha",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "agatha": "Protagonista",
   "wv": "Cameo"
  }
 },
 "c_mysterio": {
  "realName": "Quentin Beck",
  "status": "Deceduto (Far From Home)",
  "actor": "Jake Gyllenhaal",
  "affiliations": [],
  "summary": "Ex dipendente di Stark che finge di essere un eroe con illusioni olografiche e rivela l'identità di Peter.",
  "powers": [
   "Illusioni",
   "Droni"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Far From Home",
    "text": "Prima di morire smaschera Peter."
   }
  ],
  "relations": [
   {
    "id": "c_peter_mcu",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_ironman",
    "role": "Ex capo",
    "kind": "enemy"
   }
  ],
  "roles": {
   "sm2": "Protagonista"
  }
 },
 "c_he_who_remains": {
  "realName": "Colui Che Rimane",
  "status": "Deceduto (ucciso da Sylvie)",
  "actor": "Jonathan Majors",
  "affiliations": [
   "TVA (fondatore)"
  ],
  "summary": "Variante di Kang che ha posto fine alla guerra multiversale creando la Sacra Linea Temporale.",
  "powers": [
   "Tecnologia",
   "Conoscenza del futuro"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Loki",
    "text": "Sylvie lo uccide."
   }
  ],
  "relations": [
   {
    "id": "c_kang",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_sylvie",
    "role": "Assassina",
    "kind": "enemy"
   },
   {
    "id": "c_loki",
    "role": "Successore",
    "kind": "rival"
   }
  ],
  "roles": {
   "loki": "Protagonista"
  }
 },
 "c_victor_timely": {
  "realName": "Victor Timely",
  "status": "Disperso",
  "actor": "Jonathan Majors",
  "affiliations": [],
  "summary": "Inventore del 1893, variante di Kang, che costruisce il Telaio Temporale.",
  "powers": [
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Loki",
    "text": "Prova a riparare il Telaio."
   }
  ],
  "relations": [
   {
    "id": "c_kang",
    "role": "Variante",
    "kind": "family"
   },
   {
    "id": "c_loki",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "loki": "Cameo",
   "am3": "Cameo"
  }
 },
 "c_miss_minutes": {
  "realName": "Miss Minutes",
  "status": "Disattivata",
  "actor": "Tara Strong (voce)",
  "affiliations": [
   "TVA"
  ],
  "summary": "Mascotte e IA della TVA al servizio di Colui Che Rimane.",
  "powers": [
   "Controllo dei sistemi TVA"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Loki",
    "text": "Guida le varianti."
   }
  ],
  "relations": [
   {
    "id": "c_he_who_remains",
    "role": "Creatore",
    "kind": "ally"
   }
  ],
  "roles": {
   "loki": "Protagonista"
  }
 },
 "c_hunter_b15": {
  "realName": "Verity Willis",
  "status": "Viva",
  "actor": "Wunmi Mosaku",
  "affiliations": [
   "TVA"
  ],
  "summary": "Cacciatrice della TVA che scopre di essere una variante e si ribella.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Loki",
    "text": "Sylvie le mostra la sua vita passata."
   }
  ],
  "relations": [
   {
    "id": "c_mobius",
    "role": "Collega",
    "kind": "ally"
   },
   {
    "id": "c_sylvie",
    "role": "Avversaria",
    "kind": "rival"
   }
  ],
  "roles": {
   "loki": "Protagonista"
  }
 },
 "c_ravonna_renslayer": {
  "realName": "Ravonna Renslayer",
  "status": "Dispersa (nel Vuoto)",
  "actor": "Gugu Mbatha-Raw",
  "affiliations": [
   "TVA"
  ],
  "summary": "Giudice della TVA leale a Colui Che Rimane.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Loki",
    "text": "Lascia la TVA per cercare il libero arbitrio."
   }
  ],
  "relations": [
   {
    "id": "c_mobius",
    "role": "Ex amico",
    "kind": "rival"
   },
   {
    "id": "c_he_who_remains",
    "role": "Signore",
    "kind": "ally"
   }
  ],
  "roles": {
   "loki": "Protagonista"
  }
 },
 "c_john_walker": {
  "realName": "John Walker",
  "status": "Vivo",
  "actor": "Wyatt Russell",
  "affiliations": [
   "Thunderbolts / New Avengers"
  ],
  "summary": "Soldato scelto come nuovo Captain America e destituito; diventa U.S. Agent.",
  "powers": [
   "Siero del supersoldato"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "The Falcon and the Winter Soldier",
    "text": "Uccide un Flag Smasher in pubblico."
   },
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Entra nella squadra."
   }
  ],
  "relations": [
   {
    "id": "c_sam",
    "role": "Rivale",
    "kind": "rival"
   },
   {
    "id": "c_bucky",
    "role": "Rivale poi compagno",
    "kind": "rival"
   },
   {
    "id": "c_val_fontaine",
    "role": "Datrice di lavoro",
    "kind": "ally"
   }
  ],
  "roles": {
   "tfatws": "Protagonista",
   "tbolts": "Protagonista",
   "av5": "Comprimario"
  }
 },
 "c_trevor_slattery": {
  "realName": "Trevor Slattery",
  "status": "Vivo",
  "actor": "Ben Kingsley",
  "affiliations": [],
  "summary": "Attore inglese ingaggiato per fare il finto Mandarino; da allora vive di colpi di scena.",
  "powers": [
   "Recitazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 2",
    "title": "Iron Man 3",
    "text": "Si rivela un attore."
   },
   {
    "phase": "Fase 4",
    "title": "Shang-Chi",
    "text": "Prigioniero dei Dieci Anelli."
   },
   {
    "phase": "Fase 6",
    "title": "Wonder Man",
    "text": "Affianca Simon."
   }
  ],
  "relations": [
   {
    "id": "c_simon_williams",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_wenwu",
    "role": "Carceriere",
    "kind": "enemy"
   }
  ],
  "roles": {
   "wm": "Protagonista",
   "im3": "Cameo",
   "shangchi": "Cameo"
  }
 },
 "c_darcy_lewis": {
  "realName": "Darcy Lewis",
  "status": "Viva",
  "actor": "Kat Dennings",
  "affiliations": [],
  "summary": "Assistente spiritosa di Jane Foster, poi astrofisica per S.W.O.R.D.",
  "powers": [
   "Scienze"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "WandaVision",
    "text": "Scopre la radiazione dell'Hex."
   }
  ],
  "relations": [
   {
    "id": "c_jane_foster",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_jimmy_woo",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "thor1": "Cameo",
   "thor2": "Cameo",
   "wv": "Cameo"
  }
 },
 "c_jimmy_woo": {
  "realName": "Jimmy Woo",
  "status": "Vivo",
  "actor": "Randall Park",
  "affiliations": [
   "FBI"
  ],
  "summary": "Agente dell'FBI goffo e simpatico.",
  "powers": [
   "Investigazione",
   "Prestigiazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ant-Man and the Wasp",
    "text": "Sorveglia Scott."
   },
   {
    "phase": "Fase 4",
    "title": "WandaVision",
    "text": "Indaga su Westview."
   }
  ],
  "relations": [
   {
    "id": "c_antman",
    "role": "Sorvegliato",
    "kind": "ally"
   },
   {
    "id": "c_darcy_lewis",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "am2": "Cameo",
   "wv": "Cameo",
   "mzombies": "Cameo"
  }
 },
 "c_ghost_tbolts": {
  "realName": "Ava Starr",
  "status": "Viva",
  "actor": "Hannah John-Kamen",
  "affiliations": [
   "Thunderbolts / New Avengers"
  ],
  "summary": "Donna resa instabile da un incidente quantico, capace di attraversare la materia.",
  "powers": [
   "Intangibilità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 3",
    "title": "Ant-Man and the Wasp",
    "text": "Cerca una cura."
   },
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Si unisce alla squadra."
   }
  ],
  "relations": [
   {
    "id": "c_bill_foster",
    "role": "Padre adottivo",
    "kind": "family"
   },
   {
    "id": "c_yelena",
    "role": "Compagna",
    "kind": "ally"
   }
  ],
  "roles": {
   "am2": "Protagonista",
   "tbolts": "Cameo",
   "av5": "Cameo"
  }
 },
 "c_taskmaster_mcu": {
  "realName": "Antonia Dreykov",
  "status": "Deceduta (Thunderbolts*)",
  "actor": "Olga Kurylenko",
  "affiliations": [
   "Stanza Rossa"
  ],
  "summary": "Figlia di Dreykov, controllata mentalmente; copia i movimenti di chiunque.",
  "powers": [
   "Imitazione fotografica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Black Widow",
    "text": "Natasha la libera."
   },
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Uccisa da Ghost."
   }
  ],
  "relations": [
   {
    "id": "c_dreykov",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_widow",
    "role": "Avversaria",
    "kind": "rival"
   }
  ],
  "roles": {
   "bw": "Cameo",
   "tbolts": "Cameo"
  }
 },
 "c_val_fontaine": {
  "realName": "Valentina Allegra de Fontaine",
  "status": "Viva (direttrice CIA, in difficoltà)",
  "actor": "Julia Louis-Dreyfus",
  "affiliations": [
   "CIA",
   "O.X.E."
  ],
  "summary": "Direttrice della CIA che recluta agenti scomodi e crea Sentry.",
  "powers": [
   "Manipolazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Thunderbolts*",
    "text": "Cerca di eliminare i suoi agenti."
   }
  ],
  "relations": [
   {
    "id": "c_yelena",
    "role": "Agente",
    "kind": "enemy"
   },
   {
    "id": "c_sentry_bob",
    "role": "Creazione",
    "kind": "enemy"
   },
   {
    "id": "c_everett_ross",
    "role": "Ex marito",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tbolts": "Protagonista",
   "tfatws": "Cameo",
   "bw": "Cameo",
   "bp2": "Cameo"
  }
 },
 "c_echo_maya": {
  "realName": "Maya Lopez",
  "status": "Viva",
  "actor": "Alaqua Cox",
  "affiliations": [
   "Choctaw"
  ],
  "summary": "Combattente sorda con memoria muscolare perfetta, nipote adottiva di Fisk.",
  "powers": [
   "Imitazione",
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Hawkeye",
    "text": "Spara a Fisk."
   },
   {
    "phase": "Fase 5",
    "title": "Echo",
    "text": "Scopre i poteri della sua stirpe."
   }
  ],
  "relations": [
   {
    "id": "c_kingpin",
    "role": "Zio adottivo",
    "kind": "enemy"
   },
   {
    "id": "c_hawkeye",
    "role": "Avversario",
    "kind": "rival"
   }
  ],
  "roles": {
   "echo": "Protagonista",
   "hawkeye": "Cameo"
  }
 },
 "c_abomination_mcu": {
  "realName": "Emil Blonsky",
  "status": "Vivo",
  "actor": "Tim Roth",
  "affiliations": [],
  "summary": "Soldato potenziato dal siero e dal sangue di Banner; dopo anni in prigione cerca la redenzione.",
  "powers": [
   "Forza",
   "Pelle squamosa"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 1",
    "title": "L'incredibile Hulk",
    "text": "Distrugge Harlem."
   },
   {
    "phase": "Fase 4",
    "title": "She-Hulk",
    "text": "Chiede la libertà vigilata."
   }
  ],
  "relations": [
   {
    "id": "c_hulk",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_wong",
    "role": "Avversario",
    "kind": "rival"
   },
   {
    "id": "c_shehulk",
    "role": "Cliente",
    "kind": "ally"
   }
  ],
  "roles": {
   "hulk": "Protagonista",
   "shangchi": "Cameo",
   "shehulk": "Cameo"
  }
 },
 "c_wenwu": {
  "realName": "Xu Wenwu",
  "status": "Deceduto (Shang-Chi)",
  "actor": "Tony Leung",
  "affiliations": [
   "Dieci Anelli"
  ],
  "summary": "Millenario signore dei Dieci Anelli, padre di Shang-Chi.",
  "powers": [
   "Dieci Anelli",
   "Longevità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Shang-Chi",
    "text": "Inganno dal Divoratore di Anime, muore salvando il figlio."
   }
  ],
  "relations": [
   {
    "id": "c_shangchi",
    "role": "Figlio",
    "kind": "family"
   },
   {
    "id": "c_xialing",
    "role": "Figlia",
    "kind": "family"
   }
  ],
  "roles": {
   "shangchi": "Protagonista"
  }
 },
 "c_katy": {
  "realName": "Katy Chen",
  "status": "Viva",
  "actor": "Awkwafina",
  "affiliations": [],
  "summary": "Migliore amica di Shang-Chi, valletta d'auto che diventa un'arciera provetta.",
  "powers": [
   "Tiro con l'arco"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Shang-Chi",
    "text": "Colpisce il Divoratore di Anime."
   }
  ],
  "relations": [
   {
    "id": "c_shangchi",
    "role": "Migliore amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "shangchi": "Protagonista"
  }
 },
 "c_xialing": {
  "realName": "Xu Xialing",
  "status": "Viva, guida i Dieci Anelli",
  "actor": "Meng'er Zhang",
  "affiliations": [
   "Dieci Anelli"
  ],
  "summary": "Sorella di Shang-Chi che si è allenata da sola e prende il comando dei Dieci Anelli.",
  "powers": [
   "Corda con lama"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Shang-Chi",
    "text": "Diventa capo dei Dieci Anelli."
   }
  ],
  "relations": [
   {
    "id": "c_shangchi",
    "role": "Fratello",
    "kind": "family"
   },
   {
    "id": "c_wenwu",
    "role": "Padre",
    "kind": "family"
   }
  ],
  "roles": {
   "shangchi": "Protagonista"
  }
 },
 "c_razor_fist": {
  "realName": "Razor Fist",
  "status": "Vivo",
  "actor": "Florian Munteanu",
  "affiliations": [
   "Dieci Anelli"
  ],
  "summary": "Guerriero dei Dieci Anelli con un machete al posto della mano.",
  "powers": [
   "Lama"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Shang-Chi",
    "text": "Si allea con Xialing."
   }
  ],
  "relations": [
   {
    "id": "c_shangchi",
    "role": "Avversario",
    "kind": "rival"
   }
  ],
  "roles": {
   "shangchi": "Cameo"
  }
 },
 "c_sersi": {
  "realName": "Sersi",
  "status": "Viva (presa da Arishem)",
  "actor": "Gemma Chan",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Eterna che trasforma la materia e ama gli umani.",
  "powers": [
   "Trasmutazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Ferma l'Emersione; Arishem la porta via."
   }
  ],
  "relations": [
   {
    "id": "c_ikaris",
    "role": "Ex compagno",
    "kind": "love"
   },
   {
    "id": "c_frances_sersi_dane",
    "role": "Fidanzato",
    "kind": "love"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_ikaris": {
  "realName": "Ikaris",
  "status": "Deceduto",
  "actor": "Richard Madden",
  "affiliations": [
   "Eterni"
  ],
  "summary": "L'Eterno più potente, leale ad Arishem fino a tradire la famiglia.",
  "powers": [
   "Volo",
   "Raggi ottici"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Si getta nel sole."
   }
  ],
  "relations": [
   {
    "id": "c_sersi",
    "role": "Ex compagna",
    "kind": "love"
   },
   {
    "id": "c_ajak",
    "role": "Assassinata",
    "kind": "enemy"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_ajak": {
  "realName": "Ajak",
  "status": "Deceduta",
  "actor": "Salma Hayek",
  "affiliations": [
   "Eterni (leader)"
  ],
  "summary": "Guida degli Eterni che comunica con Arishem.",
  "powers": [
   "Guarigione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Uccisa da Ikaris."
   }
  ],
  "relations": [
   {
    "id": "c_sersi",
    "role": "Erede",
    "kind": "ally"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_kingo": {
  "realName": "Kingo",
  "status": "Vivo",
  "actor": "Kumail Nanjiani",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Eterno diventato star di Bollywood.",
  "powers": [
   "Proiettili di energia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Si rifiuta di combattere."
   }
  ],
  "relations": [
   {
    "id": "c_sersi",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_druig": {
  "realName": "Druig",
  "status": "Vivo",
  "actor": "Barry Keoghan",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Eterno che controlla le menti, ribelle e solitario.",
  "powers": [
   "Controllo mentale"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Aiuta a fermare l'Emersione."
   }
  ],
  "relations": [
   {
    "id": "c_makkari",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_makkari": {
  "realName": "Makkari",
  "status": "Viva",
  "actor": "Lauren Ridloff",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Velocissima Eterna sorda.",
  "powers": [
   "Supervelocità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Combatte Ikaris."
   }
  ],
  "relations": [
   {
    "id": "c_druig",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_thena": {
  "realName": "Thena",
  "status": "Viva",
  "actor": "Angelina Jolie",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Guerriera che soffre del Mahd Wy'ry.",
  "powers": [
   "Armi cosmiche"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Uccide Kro."
   }
  ],
  "relations": [
   {
    "id": "c_gilgamesh",
    "role": "Protettore",
    "kind": "ally"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_gilgamesh": {
  "realName": "Gilgamesh",
  "status": "Deceduto",
  "actor": "Don Lee",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Eterno fortissimo che si prende cura di Thena.",
  "powers": [
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Ucciso da Kro."
   }
  ],
  "relations": [
   {
    "id": "c_thena",
    "role": "Protetta",
    "kind": "ally"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_phastos": {
  "realName": "Phastos",
  "status": "Vivo (preso da Arishem)",
  "actor": "Brian Tyree Henry",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Inventore degli Eterni, sposato e padre sulla Terra.",
  "powers": [
   "Tecnologia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Costruisce l'Uni-Mente."
   }
  ],
  "relations": [
   {
    "id": "c_sersi",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_sprite": {
  "realName": "Sprite",
  "status": "Umana",
  "actor": "Lia McHugh",
  "affiliations": [
   "Eterni"
  ],
  "summary": "Eterna eternamente bambina che crea illusioni; diventa umana.",
  "powers": [
   "Illusioni"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Sceglie di diventare umana."
   }
  ],
  "relations": [
   {
    "id": "c_ikaris",
    "role": "Amore non corrisposto",
    "kind": "love"
   }
  ],
  "roles": {
   "eternals": "Protagonista"
  }
 },
 "c_frances_sersi_dane": {
  "realName": "Dane Whitman",
  "status": "Vivo",
  "actor": "Kit Harington",
  "affiliations": [],
  "summary": "Professore e fidanzato di Sersi, erede della Spada d'Ebano.",
  "powers": [
   "Spada d'Ebano (futuro)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Trova la Spada d'Ebano."
   }
  ],
  "relations": [
   {
    "id": "c_sersi",
    "role": "Fidanzata",
    "kind": "love"
   }
  ],
  "roles": {
   "eternals": "Cameo"
  }
 },
 "c_karun": {
  "realName": "Karun Patel",
  "status": "Vivo",
  "actor": "Harish Patel",
  "affiliations": [],
  "summary": "Cameriere e regista personale di Kingo.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Eternals",
    "text": "Filma il viaggio."
   }
  ],
  "relations": [
   {
    "id": "c_kingo",
    "role": "Datore di lavoro",
    "kind": "ally"
   }
  ],
  "roles": {
   "eternals": "Cameo"
  }
 },
 "c_melina": {
  "realName": "Melina Vostokoff",
  "status": "Viva",
  "actor": "Rachel Weisz",
  "affiliations": [
   "Stanza Rossa (ex)"
  ],
  "summary": "Scienziata e Vedova Nera, 'madre' di Natasha e Yelena.",
  "powers": [
   "Spionaggio",
   "Scienza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Black Widow",
    "text": "Tradisce Dreykov."
   }
  ],
  "relations": [
   {
    "id": "c_widow",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_yelena",
    "role": "Figlia adottiva",
    "kind": "family"
   },
   {
    "id": "c_red_guardian",
    "role": "Ex marito",
    "kind": "love"
   }
  ],
  "roles": {
   "bw": "Protagonista"
  }
 },
 "c_dreykov": {
  "realName": "Dreykov",
  "status": "Deceduto",
  "actor": "Ray Winstone",
  "affiliations": [
   "Stanza Rossa"
  ],
  "summary": "Capo della Stanza Rossa che controlla le Vedove.",
  "powers": [
   "Feromoni di controllo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Black Widow",
    "text": "Natasha lo sconfigge."
   }
  ],
  "relations": [
   {
    "id": "c_widow",
    "role": "Nemica",
    "kind": "enemy"
   },
   {
    "id": "c_taskmaster_mcu",
    "role": "Figlia",
    "kind": "family"
   }
  ],
  "roles": {
   "bw": "Protagonista"
  }
 },
 "c_layla": {
  "realName": "Layla El-Faouly",
  "status": "Viva",
  "actor": "May Calamawy",
  "affiliations": [
   "Taweret"
  ],
  "summary": "Archeologa e moglie di Marc Spector, poi avatar di Taweret.",
  "powers": [
   "Avatar di Taweret"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Moon Knight",
    "text": "Diventa Scarlet Scarab."
   }
  ],
  "relations": [
   {
    "id": "c_moonknight",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_harrow",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "mk": "Protagonista"
  }
 },
 "c_harrow": {
  "realName": "Arthur Harrow",
  "status": "Deceduto",
  "actor": "Ethan Hawke",
  "affiliations": [
   "Ammit"
  ],
  "summary": "Ex avatar di Khonshu che vuole giudicare gli uomini prima che pecchino.",
  "powers": [
   "Avatar di Ammit"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Moon Knight",
    "text": "Ucciso da Jake Lockley."
   }
  ],
  "relations": [
   {
    "id": "c_moonknight",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "mk": "Protagonista"
  }
 },
 "c_titania": {
  "realName": "Mary MacPherran",
  "status": "Viva",
  "actor": "Jameela Jamil",
  "affiliations": [],
  "summary": "Influencer superforte e rivale di Jennifer.",
  "powers": [
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "She-Hulk",
    "text": "Le contende il nome 'She-Hulk'."
   }
  ],
  "relations": [
   {
    "id": "c_shehulk",
    "role": "Rivale",
    "kind": "enemy"
   }
  ],
  "roles": {
   "shehulk": "Cameo"
  }
 },
 "c_jack_russell": {
  "realName": "Jack Russell",
  "status": "Vivo",
  "actor": "Gael García Bernal",
  "affiliations": [],
  "summary": "Cacciatore di mostri che nasconde di essere un licantropo.",
  "powers": [
   "Licantropia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Licantropus",
    "text": "Elsa lo libera."
   }
  ],
  "relations": [
   {
    "id": "c_elsa_bloodstone",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "wbn": "Protagonista"
  }
 },
 "c_elsa_bloodstone": {
  "realName": "Elsa Bloodstone",
  "status": "Viva",
  "actor": "Laura Donnelly",
  "affiliations": [
   "Bloodstone"
  ],
  "summary": "Figlia ribelle di Ulysses Bloodstone che eredita la Pietra di Sangue.",
  "powers": [
   "Caccia ai mostri"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "Licantropus",
    "text": "Diventa la custode della pietra."
   }
  ],
  "relations": [
   {
    "id": "c_jack_russell",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "wbn": "Protagonista"
  }
 },
 "c_karli": {
  "realName": "Karli Morgenthau",
  "status": "Deceduta",
  "actor": "Erin Kellyman",
  "affiliations": [
   "Flag Smashers"
  ],
  "summary": "Leader dei Flag Smashers, potenziata dal siero, che combatte per un mondo senza confini.",
  "powers": [
   "Siero del supersoldato"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "The Falcon and the Winter Soldier",
    "text": "Muore tra le braccia di Sam."
   }
  ],
  "relations": [
   {
    "id": "c_sam",
    "role": "Avversario",
    "kind": "enemy"
   }
  ],
  "roles": {
   "tfatws": "Protagonista"
  }
 },
 "c_isaiah": {
  "realName": "Isaiah Bradley",
  "status": "Vivo",
  "actor": "Carl Lumbly",
  "affiliations": [],
  "summary": "Supersoldato nero degli anni '50 tenuto nascosto e imprigionato dal governo.",
  "powers": [
   "Siero del supersoldato"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "The Falcon and the Winter Soldier",
    "text": "Racconta la sua storia a Sam."
   },
   {
    "phase": "Fase 5",
    "title": "Brave New World",
    "text": "Incastrato in un attentato."
   }
  ],
  "relations": [
   {
    "id": "c_sam",
    "role": "Alleato",
    "kind": "ally"
   }
  ],
  "roles": {
   "tfatws": "Cameo",
   "cap4": "Cameo"
  }
 },
 "c_dar_benn": {
  "realName": "Dar-Benn",
  "status": "Deceduta",
  "actor": "Zawe Ashton",
  "affiliations": [
   "Kree"
  ],
  "summary": "Accusatrice Kree che vuole salvare Hala prosciugando altri pianeti.",
  "powers": [
   "Quantum Band"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "The Marvels",
    "text": "Muore usando entrambi i bracciali."
   }
  ],
  "relations": [
   {
    "id": "c_carol",
    "role": "Nemica",
    "kind": "enemy"
   }
  ],
  "roles": {
   "marvels": "Protagonista"
  }
 },
 "c_gravik": {
  "realName": "Gravik",
  "status": "Deceduto",
  "actor": "Kingsley Ben-Adir",
  "affiliations": [
   "Skrull ribelli"
  ],
  "summary": "Skrull che vuole prendersi la Terra.",
  "powers": [
   "Mutaforma",
   "Poteri dell'Harvest"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Secret Invasion",
    "text": "Ucciso da G'iah."
   }
  ],
  "relations": [
   {
    "id": "c_fury",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_talos",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "si": "Protagonista"
  }
 },
 "c_leader": {
  "realName": "Samuel Sterns",
  "status": "Arrestato",
  "actor": "Tim Blake Nelson",
  "affiliations": [],
  "summary": "Biologo trasformato dalla radiazione gamma in un genio manipolatore.",
  "powers": [
   "Intelletto gamma"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Brave New World",
    "text": "Trasforma Ross in Red Hulk."
   }
  ],
  "relations": [
   {
    "id": "c_red_hulk",
    "role": "Vittima",
    "kind": "enemy"
   },
   {
    "id": "c_sam",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "cap4": "Protagonista",
   "hulk": "Cameo"
  }
 },
 "c_rio_vidal": {
  "realName": "Rio Vidal",
  "status": "Viva (è la Morte)",
  "actor": "Aubrey Plaza",
  "affiliations": [],
  "summary": "La Morte in persona, ex amante di Agatha.",
  "powers": [
   "Potere sulla morte"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Agatha All Along",
    "text": "Insegue la congrega."
   }
  ],
  "relations": [
   {
    "id": "c_agatha",
    "role": "Ex amante",
    "kind": "love"
   },
   {
    "id": "c_wiccan",
    "role": "Bersaglio",
    "kind": "enemy"
   }
  ],
  "roles": {
   "agatha": "Protagonista"
  }
 },
 "c_parker_robbins": {
  "realName": "Parker Robbins",
  "status": "Vivo",
  "actor": "Anthony Ramos",
  "affiliations": [
   "The Hood"
  ],
  "summary": "Criminale di Chicago che ottiene un mantello dai poteri demoniaci.",
  "powers": [
   "Mantello mistico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Ironheart",
    "text": "Coinvolge Riri nei suoi colpi."
   }
  ],
  "relations": [
   {
    "id": "c_ironheart",
    "role": "Avversaria",
    "kind": "enemy"
   },
   {
    "id": "c_mephisto",
    "role": "Patrono",
    "kind": "ally"
   }
  ],
  "roles": {
   "ironheart": "Protagonista"
  }
 },
 "c_mephisto": {
  "realName": "Mephisto",
  "status": "Attivo",
  "actor": "Sacha Baron Cohen",
  "affiliations": [],
  "summary": "Demone che offre patti a caro prezzo.",
  "powers": [
   "Magia demoniaca"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Ironheart",
    "text": "Propone un patto a Riri."
   }
  ],
  "relations": [
   {
    "id": "c_ironheart",
    "role": "Bersaglio",
    "kind": "enemy"
   },
   {
    "id": "c_parker_robbins",
    "role": "Servitore",
    "kind": "ally"
   }
  ],
  "roles": {
   "ironheart": "Cameo"
  }
 },
 "c_noni": {
  "realName": "Noni",
  "status": "Viva",
  "actor": "Winnie Harlow (voce)",
  "affiliations": [
   "Hatut Zeraze"
  ],
  "summary": "Guerriera wakandiana inviata nel mondo antico a recuperare manufatti di vibranio.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Eyes of Wakanda",
    "text": "Insegue un ladro di vibranio fino a Troia."
   }
  ],
  "relations": [
   {
    "id": "c_okoye",
    "role": "Erede spirituale",
    "kind": "ally"
   }
  ],
  "roles": {
   "wakanda_anim": "Protagonista"
  }
 },
 "c_simon_williams": {
  "realName": "Simon Williams",
  "status": "Vivo",
  "actor": "Yahya Abdul-Mateen II",
  "affiliations": [],
  "summary": "Attore che nasconde superpoteri ionici e sogna la parte di Wonder Man.",
  "powers": [
   "Energia ionica",
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Wonder Man",
    "text": "Ottiene il ruolo e scopre cosa vuol dire essere un eroe."
   }
  ],
  "relations": [
   {
    "id": "c_trevor_slattery",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "wm": "Protagonista"
  }
 },
 "c_peter_yfnsp": {
  "realName": "Peter Parker",
  "status": "Vivo",
  "actor": "Hudson Thames (voce)",
  "affiliations": [
   "Oscorp (stagista)"
  ],
  "summary": "Spider-Man animato in una realtà alternativa dove è Norman Osborn a fargli da mentore.",
  "powers": [
   "Poteri di ragno"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Il vostro amichevole Spider-Man",
    "text": "Debutta e si fa nuovi amici."
   }
  ],
  "relations": [
   {
    "id": "c_norman_yfnsp",
    "role": "Mentore",
    "kind": "ally"
   },
   {
    "id": "c_nico_minoru",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_peter_mcu",
    "role": "Variante",
    "kind": "family"
   }
  ],
  "roles": {
   "yfnsp": "Protagonista"
  }
 },
 "c_norman_yfnsp": {
  "realName": "Norman Osborn",
  "status": "Vivo",
  "actor": "Colman Domingo (voce)",
  "affiliations": [
   "Oscorp"
  ],
  "summary": "Industriale che finanzia Spider-Man con intenzioni ambigue.",
  "powers": [
   "Genio",
   "Risorse"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Il vostro amichevole Spider-Man",
    "text": "Recluta Peter."
   }
  ],
  "relations": [
   {
    "id": "c_peter_yfnsp",
    "role": "Protetto",
    "kind": "ally"
   }
  ],
  "roles": {
   "yfnsp": "Protagonista"
  }
 },
 "c_nico_minoru": {
  "realName": "Nico Minoru",
  "status": "Viva",
  "actor": "Grace Song (voce)",
  "affiliations": [],
  "summary": "Compagna di scuola di Peter con un legame con la magia.",
  "powers": [
   "Magia (latente)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Il vostro amichevole Spider-Man",
    "text": "Diventa amica di Peter."
   }
  ],
  "relations": [
   {
    "id": "c_peter_yfnsp",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "yfnsp": "Protagonista"
  }
 },
 "c_franklin": {
  "realName": "Franklin Richards",
  "status": "Vivo",
  "actor": "",
  "affiliations": [
   "Fantastici Quattro"
  ],
  "summary": "Figlio neonato di Reed e Sue con poteri cosmici, ambito da Galactus.",
  "powers": [
   "Potere cosmico (latente)"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Galactus lo vuole come erede."
   }
  ],
  "relations": [
   {
    "id": "c_reed_f4",
    "role": "Padre",
    "kind": "family"
   },
   {
    "id": "c_sue_f4",
    "role": "Madre",
    "kind": "family"
   },
   {
    "id": "c_galactus_f4",
    "role": "Minaccia",
    "kind": "enemy"
   }
  ],
  "roles": {
   "f4_25": "Protagonista"
  }
 },
 "c_silver_surfer_f4": {
  "realName": "Shalla-Bal",
  "status": "Viva",
  "actor": "Julia Garner",
  "affiliations": [
   "Galactus (ex araldo)"
  ],
  "summary": "Araldo di Galactus che annuncia la fine dei mondi; alla fine si ribella al suo padrone.",
  "powers": [
   "Potere cosmico",
   "Volo",
   "Tavola"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Sacrifica la sua libertà per fermare Galactus."
   }
  ],
  "relations": [
   {
    "id": "c_galactus_f4",
    "role": "Padrone",
    "kind": "enemy"
   },
   {
    "id": "c_johnny_f4",
    "role": "Avversario",
    "kind": "rival"
   }
  ],
  "roles": {
   "f4_25": "Protagonista"
  }
 },
 "c_galactus_f4": {
  "realName": "Galactus",
  "status": "Esiliato",
  "actor": "Ralph Ineson",
  "affiliations": [],
  "summary": "Divoratore di mondi che vuole Franklin come successore.",
  "powers": [
   "Potere cosmico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Spedito lontano dai Fantastici Quattro."
   }
  ],
  "relations": [
   {
    "id": "c_franklin",
    "role": "Bersaglio",
    "kind": "enemy"
   },
   {
    "id": "c_reed_f4",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "f4_25": "Protagonista"
  }
 },
 "c_karen_page": {
  "realName": "Karen Page",
  "status": "Viva",
  "actor": "Deborah Ann Woll",
  "affiliations": [
   "Nelson & Murdock"
  ],
  "summary": "Segretaria e poi giornalista; tiene testa a Fisk ed è legata sia a Matt che a Frank.",
  "powers": [
   "Investigazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Daredevil",
    "text": "Scopre la corruzione di Fisk."
   },
   {
    "phase": "Fase 5",
    "title": "Born Again",
    "text": "Torna dopo la morte di Foggy."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_foggy_nelson",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_punisher",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "dd": "Protagonista",
   "ddba": "Protagonista",
   "def": "Cameo",
   "punisher": "Cameo"
  }
 },
 "c_foggy_nelson": {
  "realName": "Franklin 'Foggy' Nelson",
  "status": "Deceduto (Born Again)",
  "actor": "Elden Henson",
  "affiliations": [
   "Nelson & Murdock"
  ],
  "summary": "Avvocato e migliore amico di Matt Murdock, cuore della serie.",
  "powers": [
   "Diritto"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Born Again",
    "text": "Ucciso da Bullseye."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Migliore amico",
    "kind": "ally"
   },
   {
    "id": "c_karen_page",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "dd": "Protagonista",
   "def": "Cameo",
   "ddba": "Cameo"
  }
 },
 "c_bullseye": {
  "realName": "Benjamin Poindexter",
  "status": "Arrestato",
  "actor": "Wilson Bethel",
  "affiliations": [],
  "summary": "Killer che non manca mai il bersaglio, manipolato da Fisk.",
  "powers": [
   "Mira perfetta"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Born Again",
    "text": "Uccide Foggy."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_kingpin",
    "role": "Manipolatore",
    "kind": "ally"
   }
  ],
  "roles": {
   "dd": "Cameo",
   "ddba": "Cameo"
  }
 },
 "c_vanessa_fisk": {
  "realName": "Vanessa Marianna",
  "status": "Viva",
  "actor": "Ayelet Zurer",
  "affiliations": [],
  "summary": "Moglie di Fisk, sempre più al comando dei suoi affari.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 5",
    "title": "Born Again",
    "text": "Gestisce l'impero criminale."
   }
  ],
  "relations": [
   {
    "id": "c_kingpin",
    "role": "Marito",
    "kind": "love"
   }
  ],
  "roles": {
   "dd": "Cameo",
   "ddba": "Cameo"
  }
 },
 "c_claire_temple": {
  "realName": "Claire Temple",
  "status": "Viva",
  "actor": "Rosario Dawson",
  "affiliations": [],
  "summary": "Infermiera che rattoppa tutti i Defenders.",
  "powers": [
   "Medicina"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Unisce gli eroi."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Amico",
    "kind": "ally"
   },
   {
    "id": "c_luke_cage",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "dd": "Cameo",
   "jj": "Cameo",
   "lc": "Cameo",
   "if": "Cameo",
   "def": "Cameo"
  }
 },
 "c_elektra_netflix": {
  "realName": "Elektra Natchios",
  "status": "Deceduta / risorta",
  "actor": "Élodie Yung",
  "affiliations": [
   "La Mano (Black Sky)"
  ],
  "summary": "Ex amore di Matt, assassina riportata in vita dalla Mano.",
  "powers": [
   "Arti marziali",
   "Sai"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Diventa Black Sky."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_stick",
    "role": "Maestro",
    "kind": "ally"
   },
   {
    "id": "c_alexandra",
    "role": "Padrona",
    "kind": "enemy"
   }
  ],
  "roles": {
   "def": "Protagonista",
   "dd": "Cameo"
  }
 },
 "c_stick": {
  "realName": "Stick",
  "status": "Deceduto (Defenders)",
  "actor": "Scott Glenn",
  "affiliations": [
   "Casti"
  ],
  "summary": "Maestro cieco di Matt e di Elektra.",
  "powers": [
   "Arti marziali"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Ucciso da Elektra."
   }
  ],
  "relations": [
   {
    "id": "c_daredevil",
    "role": "Allievo",
    "kind": "ally"
   },
   {
    "id": "c_elektra_netflix",
    "role": "Allieva",
    "kind": "ally"
   }
  ],
  "roles": {
   "dd": "Cameo",
   "def": "Cameo"
  }
 },
 "c_madame_gao": {
  "realName": "Madame Gao",
  "status": "Sconosciuto",
  "actor": "Wai Ching Ho",
  "affiliations": [
   "La Mano"
  ],
  "summary": "Una delle cinque dita della Mano, trafficante di eroina.",
  "powers": [
   "Chi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Sopravvive al crollo."
   }
  ],
  "relations": [
   {
    "id": "c_iron_fist",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_daredevil",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "dd": "Cameo",
   "if": "Cameo",
   "def": "Cameo"
  }
 },
 "c_alexandra": {
  "realName": "Alexandra Reid",
  "status": "Deceduta",
  "actor": "Sigourney Weaver",
  "affiliations": [
   "La Mano (leader)"
  ],
  "summary": "Antica leader della Mano che resuscita Elektra.",
  "powers": [
   "Longevità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Uccisa da Elektra."
   }
  ],
  "relations": [
   {
    "id": "c_elektra_netflix",
    "role": "Strumento",
    "kind": "enemy"
   }
  ],
  "roles": {
   "def": "Protagonista"
  }
 },
 "c_kilgrave": {
  "realName": "Kevin Thompson",
  "status": "Deceduto",
  "actor": "David Tennant",
  "affiliations": [],
  "summary": "Manipolatore che controlla le persone con la voce.",
  "powers": [
   "Controllo mentale"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Jessica Jones",
    "text": "Jessica gli spezza il collo."
   }
  ],
  "relations": [
   {
    "id": "c_jessica_jones",
    "role": "Ossessione",
    "kind": "enemy"
   }
  ],
  "roles": {
   "jj": "Protagonista"
  }
 },
 "c_trish": {
  "realName": "Patricia Walker",
  "status": "Viva (arrestata)",
  "actor": "Rachael Taylor",
  "affiliations": [],
  "summary": "Sorella adottiva di Jessica, conduttrice radio che ottiene poteri.",
  "powers": [
   "Agilità"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Jessica Jones",
    "text": "Diventa Hellcat."
   }
  ],
  "relations": [
   {
    "id": "c_jessica_jones",
    "role": "Sorella",
    "kind": "family"
   }
  ],
  "roles": {
   "jj": "Protagonista"
  }
 },
 "c_misty_knight": {
  "realName": "Mercedes 'Misty' Knight",
  "status": "Viva",
  "actor": "Simone Missick",
  "affiliations": [
   "NYPD"
  ],
  "summary": "Detective di Harlem con un braccio bionico.",
  "powers": [
   "Braccio bionico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Defenders",
    "text": "Perde il braccio."
   }
  ],
  "relations": [
   {
    "id": "c_luke_cage",
    "role": "Alleato",
    "kind": "ally"
   },
   {
    "id": "c_colleen",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "lc": "Cameo",
   "if": "Cameo",
   "def": "Cameo"
  }
 },
 "c_cottonmouth": {
  "realName": "Cornell Stokes",
  "status": "Deceduto",
  "actor": "Mahershala Ali",
  "affiliations": [],
  "summary": "Boss criminale di Harlem.",
  "powers": [],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Luke Cage",
    "text": "Ucciso dalla cugina Mariah."
   }
  ],
  "relations": [
   {
    "id": "c_luke_cage",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "lc": "Protagonista"
  }
 },
 "c_colleen": {
  "realName": "Colleen Wing",
  "status": "Viva",
  "actor": "Jessica Henwick",
  "affiliations": [],
  "summary": "Sensei che diventa custode del Pugno d'Acciaio.",
  "powers": [
   "Spada",
   "Pugno d'Acciaio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Iron Fist",
    "text": "Eredita il chi."
   }
  ],
  "relations": [
   {
    "id": "c_iron_fist",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_misty_knight",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "if": "Protagonista",
   "lc": "Cameo",
   "def": "Cameo"
  }
 },
 "c_billy_russo": {
  "realName": "William Russo",
  "status": "Deceduto",
  "actor": "Ben Barnes",
  "affiliations": [
   "Anvil"
  ],
  "summary": "Commilitone di Frank che lo tradisce; sfigurato, diventa Jigsaw.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "The Punisher",
    "text": "Ucciso da Frank."
   }
  ],
  "relations": [
   {
    "id": "c_punisher",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "punisher": "Protagonista"
  }
 },
 "c_may": {
  "realName": "Melinda May",
  "status": "Viva",
  "actor": "Ming-Na Wen",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Agente leggendaria soprannominata 'la Cavalleria', pilota e combattente.",
  "powers": [
   "Combattimento",
   "Pilota"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Protegge la squadra."
   }
  ],
  "relations": [
   {
    "id": "c_coulson",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_quake",
    "role": "Allieva",
    "kind": "ally"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_fitz": {
  "realName": "Leo Fitz",
  "status": "Vivo",
  "actor": "Iain De Caestecker",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Ingegnere geniale della squadra di Coulson.",
  "powers": [
   "Ingegneria"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Sposa Jemma."
   }
  ],
  "relations": [
   {
    "id": "c_simmons",
    "role": "Moglie",
    "kind": "love"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_simmons": {
  "realName": "Jemma Simmons",
  "status": "Viva",
  "actor": "Elizabeth Henstridge",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Biochimica geniale, inseparabile da Fitz.",
  "powers": [
   "Biochimica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Sopravvive a Maveth."
   }
  ],
  "relations": [
   {
    "id": "c_fitz",
    "role": "Marito",
    "kind": "love"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_ward_aos": {
  "realName": "Grant Ward",
  "status": "Deceduto",
  "actor": "Brett Dalton",
  "affiliations": [
   "HYDRA"
  ],
  "summary": "Agente specializzato che si rivela un infiltrato dell'HYDRA.",
  "powers": [
   "Combattimento"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Il tradimento."
   }
  ],
  "relations": [
   {
    "id": "c_quake",
    "role": "Ex interesse",
    "kind": "enemy"
   },
   {
    "id": "c_coulson",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_mack_aos": {
  "realName": "Alphonso Mackenzie",
  "status": "Vivo",
  "actor": "Henry Simmons",
  "affiliations": [
   "S.H.I.E.L.D. (direttore)"
  ],
  "summary": "Meccanico enorme e affidabile che diventa direttore dello S.H.I.E.L.D.",
  "powers": [
   "Forza"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Diventa direttore."
   }
  ],
  "relations": [
   {
    "id": "c_yoyo_aos",
    "role": "Compagna",
    "kind": "love"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_yoyo_aos": {
  "realName": "Elena Rodriguez",
  "status": "Viva",
  "actor": "Natalia Cordova-Buckley",
  "affiliations": [
   "S.H.I.E.L.D."
  ],
  "summary": "Inumana velocissima che torna sempre al punto di partenza.",
  "powers": [
   "Supervelocità a rimbalzo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Perde e riottiene le braccia."
   }
  ],
  "relations": [
   {
    "id": "c_mack_aos",
    "role": "Compagno",
    "kind": "love"
   }
  ],
  "roles": {
   "aos": "Protagonista"
  }
 },
 "c_ghost_rider_mcu": {
  "realName": "Robbie Reyes",
  "status": "Vivo",
  "actor": "Gabriel Luna",
  "affiliations": [],
  "summary": "Meccanico posseduto da uno Spirito della Vendetta.",
  "powers": [
   "Fuoco infernale"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Aiuta la squadra contro il Darkhold."
   }
  ],
  "relations": [
   {
    "id": "c_quake",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "aos": "Cameo"
  }
 },
 "c_medusa": {
  "realName": "Medusa",
  "status": "Viva",
  "actor": "Serinda Swan",
  "affiliations": [
   "Famiglia Reale Inumana"
  ],
  "summary": "Regina degli Inumani dai capelli prensili.",
  "powers": [
   "Capelli prensili"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Inhumans",
    "text": "Perde i capelli per mano di Maximus."
   }
  ],
  "relations": [
   {
    "id": "c_black_bolt",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_maximus",
    "role": "Cognato",
    "kind": "enemy"
   }
  ],
  "roles": {
   "inh": "Protagonista"
  }
 },
 "c_maximus": {
  "realName": "Maximus",
  "status": "Imprigionato",
  "actor": "Iwan Rheon",
  "affiliations": [],
  "summary": "Fratello di Freccia Nera senza poteri che usurpa il trono.",
  "powers": [
   "Astuzia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Inhumans",
    "text": "Viene murato vivo."
   }
  ],
  "relations": [
   {
    "id": "c_black_bolt",
    "role": "Fratello",
    "kind": "enemy"
   }
  ],
  "roles": {
   "inh": "Protagonista"
  }
 },
 "c_jarvis": {
  "realName": "Edwin Jarvis",
  "status": "Deceduto (anziano)",
  "actor": "James D'Arcy",
  "affiliations": [
   "Stark"
  ],
  "summary": "Maggiordomo di Howard Stark e spalla di Peggy.",
  "powers": [
   "Lealtà"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agent Carter",
    "text": "Aiuta Peggy nelle missioni."
   }
  ],
  "relations": [
   {
    "id": "c_peggy_ac",
    "role": "Amica",
    "kind": "ally"
   },
   {
    "id": "c_howard_stark",
    "role": "Datore di lavoro",
    "kind": "ally"
   }
  ],
  "roles": {
   "ac": "Protagonista",
   "av4": "Cameo"
  }
 },
 "c_sousa": {
  "realName": "Daniel Sousa",
  "status": "Vivo (linea alternativa)",
  "actor": "Enver Gjokaj",
  "affiliations": [
   "SSR",
   "S.H.I.E.L.D."
  ],
  "summary": "Agente reduce di guerra, innamorato di Peggy, salvato dalla squadra di Coulson.",
  "powers": [
   "Investigazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fuori fase",
    "title": "Agents of S.H.I.E.L.D.",
    "text": "Sfugge alla morte grazie ai viaggi nel tempo."
   }
  ],
  "relations": [
   {
    "id": "c_peggy_ac",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_quake",
    "role": "Compagna",
    "kind": "love"
   }
  ],
  "roles": {
   "ac": "Protagonista",
   "aos": "Cameo"
  }
 },
 "c_cyclops_xm97": {
  "realName": "Scott Summers",
  "status": "Vivo",
  "actor": "Ray Chase (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Leader degli X-Men alle prese con il ritorno di Jean e il clone Madelyne.",
  "powers": [
   "Raggi ottici"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Guida la squadra dopo Genosha."
   }
  ],
  "relations": [
   {
    "id": "c_jean_xm97",
    "role": "Moglie",
    "kind": "love"
   },
   {
    "id": "c_madelyne_xm97",
    "role": "Moglie (clone)",
    "kind": "love"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_jean_xm97": {
  "realName": "Jean Grey",
  "status": "Viva",
  "actor": "Jennifer Hale (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Telepate tornata da un rapimento di Mister Sinistro.",
  "powers": [
   "Telepatia",
   "Telecinesi"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Affronta il suo clone."
   }
  ],
  "relations": [
   {
    "id": "c_cyclops_xm97",
    "role": "Marito",
    "kind": "love"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_magneto_xm97": {
  "realName": "Erik Lehnsherr",
  "status": "Vivo",
  "actor": "Matthew Waterson (voce)",
  "affiliations": [
   "X-Men (guida)"
  ],
  "summary": "Erede del sogno di Xavier, poi tornato radicale dopo Genosha.",
  "powers": [
   "Magnetismo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Strappa l'adamantio a Wolverine."
   }
  ],
  "relations": [
   {
    "id": "c_rogue_xm97",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_wolverine_xm97",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_storm_xm97": {
  "realName": "Ororo Munroe",
  "status": "Viva",
  "actor": "Alison Sealy-Smith (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Perde e riconquista i poteri.",
  "powers": [
   "Controllo del clima"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Affronta l'Avversario."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine_xm97",
    "role": "Compagno",
    "kind": "ally"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_wolverine_xm97": {
  "realName": "Logan",
  "status": "Vivo",
  "actor": "Cal Dodd (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Il Wolverine della serie animata.",
  "powers": [
   "Artigli",
   "Rigenerazione"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Perde l'adamantio."
   }
  ],
  "relations": [
   {
    "id": "c_magneto_xm97",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_jean_xm97",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_rogue_xm97": {
  "realName": "Rogue",
  "status": "Viva",
  "actor": "Lenore Zann (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Dopo Genosha perde Gambit e cerca vendetta.",
  "powers": [
   "Assorbimento",
   "Forza",
   "Volo"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Piange Gambit."
   }
  ],
  "relations": [
   {
    "id": "c_gambit_xm97",
    "role": "Amore",
    "kind": "love"
   },
   {
    "id": "c_magneto_xm97",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_gambit_xm97": {
  "realName": "Remy LeBeau",
  "status": "Deceduto (Genosha)",
  "actor": "A.J. LoCascio (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Ladro cajun che carica gli oggetti di energia; muore a Genosha.",
  "powers": [
   "Energia cinetica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Si sacrifica contro la Sentinella."
   }
  ],
  "relations": [
   {
    "id": "c_rogue_xm97",
    "role": "Amore",
    "kind": "love"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_beast_xm97": {
  "realName": "Hank McCoy",
  "status": "Vivo",
  "actor": "George Buza (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Scienziato e medico della squadra.",
  "powers": [
   "Agilità",
   "Genio"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Cura i compagni."
   }
  ],
  "relations": [
   {
    "id": "c_storm_xm97",
    "role": "Amica",
    "kind": "ally"
   }
  ],
  "roles": {
   "xm97": "Cameo"
  }
 },
 "c_jubilee_xm97": {
  "realName": "Jubilation Lee",
  "status": "Viva",
  "actor": "Holly Chou (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "La più giovane degli X-Men, crea fuochi d'artificio.",
  "powers": [
   "Plasma pirotecnico"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Compie 18 anni."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine_xm97",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_morph_xm97": {
  "realName": "Kevin Sydney",
  "status": "Vivo",
  "actor": "J.P. Karliak (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutaforma ironico.",
  "powers": [
   "Mutaforma"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Aiuta la squadra."
   }
  ],
  "relations": [
   {
    "id": "c_wolverine_xm97",
    "role": "Amico",
    "kind": "ally"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_bishop_xm97": {
  "realName": "Lucas Bishop",
  "status": "Vivo",
  "actor": "Isaac Robinson-Smith (voce)",
  "affiliations": [
   "X-Men"
  ],
  "summary": "Mutante dal futuro che assorbe energia.",
  "powers": [
   "Assorbimento di energia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Torna nel tempo."
   }
  ],
  "relations": [
   {
    "id": "c_storm_xm97",
    "role": "Alleata",
    "kind": "ally"
   }
  ],
  "roles": {
   "xm97": "Cameo"
  }
 },
 "c_madelyne_xm97": {
  "realName": "Madelyne Pryor",
  "status": "Viva",
  "actor": "Jennifer Hale (voce)",
  "affiliations": [],
  "summary": "Clone di Jean creato da Mister Sinistro che diventa la Regina dei Goblin.",
  "powers": [
   "Telepatia",
   "Magia"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Inferno."
   }
  ],
  "relations": [
   {
    "id": "c_cyclops_xm97",
    "role": "Marito",
    "kind": "love"
   },
   {
    "id": "c_mr_sinister_xm97",
    "role": "Creatore",
    "kind": "enemy"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_mr_sinister_xm97": {
  "realName": "Nathaniel Essex",
  "status": "Sconfitto",
  "actor": "Christopher Britton (voce)",
  "affiliations": [],
  "summary": "Genetista che manipola le vite degli X-Men.",
  "powers": [
   "Genetica"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Crea Madelyne."
   }
  ],
  "relations": [
   {
    "id": "c_jean_xm97",
    "role": "Vittima",
    "kind": "enemy"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_bastion": {
  "realName": "Sebastian Gilberti",
  "status": "Sconfitto",
  "actor": "Theo James (voce)",
  "affiliations": [
   "Operazione Tolleranza Zero"
  ],
  "summary": "Ibrido uomo-Sentinella che orchestra l'attacco a Genosha.",
  "powers": [
   "Tecnologia Sentinella"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Animazione",
    "title": "X-Men '97",
    "text": "Distrugge Genosha."
   }
  ],
  "relations": [
   {
    "id": "c_magneto_xm97",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "xm97": "Protagonista"
  }
 },
 "c_doom": {
  "realName": "Victor von Doom",
  "status": "Vivo",
  "actor": "Robert Downey Jr.",
  "affiliations": [
   "Latveria"
  ],
  "summary": "Sovrano della Latveria e genio della scienza e della magia: il grande nemico della Saga del Multiverso.",
  "powers": [
   "Genio",
   "Magia",
   "Armatura"
  ],
  "equipment": [
   {
    "name": "Armatura e maschera",
    "note": ""
   }
  ],
  "story": [
   {
    "phase": "Fase 6",
    "title": "Gli inizi",
    "text": "Appare nella scena post-credit."
   },
   {
    "phase": "Fase 6",
    "title": "Doomsday",
    "text": "Minaccia il Multiverso."
   }
  ],
  "relations": [
   {
    "id": "c_reed_f4",
    "role": "Nemico",
    "kind": "enemy"
   },
   {
    "id": "c_thor",
    "role": "Nemico",
    "kind": "enemy"
   }
  ],
  "roles": {
   "av5": "Protagonista",
   "f4_25": "Cameo"
  }
 },
 "c_joaquin": {
  "realName": "Joaquín Torres",
  "status": "Vivo",
  "actor": "Danny Ramirez",
  "affiliations": [
   "Aeronautica USA"
  ],
  "summary": "Tenente amico di Sam che diventa il nuovo Falcon.",
  "powers": [
   "Pilota",
   "Tuta alare"
  ],
  "equipment": [],
  "story": [
   {
    "phase": "Fase 4",
    "title": "The Falcon and the Winter Soldier",
    "text": "Aiuta Sam e Bucky."
   },
   {
    "phase": "Fase 5",
    "title": "Brave New World",
    "text": "Indossa le ali di Falcon."
   }
  ],
  "relations": [
   {
    "id": "c_sam",
    "role": "Mentore",
    "kind": "ally"
   }
  ],
  "roles": {
   "cap4": "Protagonista",
   "tfatws": "Cameo",
   "av5": "Comprimario"
  }
 }
};

// Gruppi di varianti dello stesso personaggio (mostrati nella sezione "Varianti").
export const VARIANT_GROUPS = [["c_peter_mcu", "c_raimi_spidey", "c_tasm_spidey", "c_peter_yfnsp", "c_peter_b"], ["c_peggy_ac", "c_captain_carter", "c_carter_838"], ["c_strange", "c_supreme_strange", "c_illuminati_strange", "c_sinister_strange"], ["c_wanda", "c_wanda_838"], ["c_reed_f4", "c_reed_838"], ["c_johnny_f4", "c_johnny_fox"], ["c_venom", "c_eddie_raimi"], ["c_kingpin", "c_kingpin_sv"], ["c_loki", "c_sylvie"], ["c_kang", "c_he_who_remains", "c_victor_timely"], ["c_wolverine", "c_wolverine_xm97"], ["c_cyclops", "c_cyclops_xm97"], ["c_jean_grey", "c_jean_xm97"], ["c_magneto", "c_magneto_xm97"], ["c_storm", "c_storm_xm97"], ["c_elektra_netflix", "c_elektra_dp3"], ["c_gwen_tasm", "c_gwen_sv"], ["c_green_goblin_raimi", "c_norman_yfnsp"], ["c_mj_mcu", "c_mj_raimi"], ["c_may_mcu", "c_may_raimi"], ["c_harry_raimi", "c_harry_tasm"], ["c_quicksilver_mcu", "c_quicksilver_fox"], ["c_beast_fox", "c_beast_xm97"], ["c_rogue_fox", "c_rogue_xm97"], ["c_gambit_dp3", "c_gambit_xm97"], ["c_mordo", "c_mordo_838"], ["c_christine", "c_christine_838"], ["c_maria_rambeau", "c_maria_rambeau_838"], ["c_vision", "c_white_vision"], ["c_ultron", "c_infinity_ultron"], ["c_bp_tchalla", "c_tchalla_starlord"], ["c_deadpool", "c_deadpool_nicepool", "c_ladypool", "c_kidpool", "c_babypool", "c_dogpool"]];
