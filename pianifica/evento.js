// Evento del pianificatore · Tuscany Trail 2027, percorsi Originale e Newbie con il Detour all'Isola d'Elba. Prova del 10/12/2026 fatta sulla copia del Marocco. JSON stretto (lo legge anche scripts/gen_pianifica.py).
window.PIANIFICA_EVENTO = {
  "id": "tuscany-trail-2027",
  "nome": "Tuscany Trail",
  "edizione": "2027",
  "lingue": [
    "it",
    "en"
  ],
  "lingua_predefinita": "it",
  "chiavi": {
    "prefisso": "tto27-",
    "lingua": "tto27-lang",
    "percorso_preferito": "tto27-route"
  },
  "logo": "tt-logo.png",
  "colori": {
    "primario": "#a80030",
    "primario_chiaro": "#c41d47",
    "accento": "#b8860b",
    "fondo": "#f7f3eb",
    "carta": "#ffffff",
    "inchiostro": "#241419",
    "spento": "#5c4a4e"
  },
  "font": {
    "titoli": "Space Grotesk",
    "testo": "Inter",
    "css": "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
  },
  "testi": {
    "intro": {},
    "fonte_servizi": {},
    "segnala": {
      "testo": {
        "it": "Hai trovato un errore o una strada cambiata? Scrivici",
        "en": "Found a mistake or a road that has changed? Write to us"
      },
      "url": "mailto:info@tuscanytrail.it?subject=Il%20percorso"
    },
    "treno_partenza": {
      "it": "La stazione di riferimento è Campiglia Marittima, sulla linea tirrenica, a 3 km dalla Fiera. Nel 2026 Trenitalia ha aggiunto carrozze dedicate alle bici fra Pisa e Grosseto nei giorni del ritiro. Nel 2027 sarà come nel 2026.",
      "en": "The station is Campiglia Marittima, on the Tyrrhenian coast line, 3 km from the venue. In 2026 Trenitalia added carriages for bikes between Pisa and Grosseto on the pick-up days. In 2027 it will be the same as in 2026."
    },
    "treno_arrivo": {
      "it": "La stazione di riferimento è Campiglia Marittima, sulla linea tirrenica, a 3 km dalla Fiera. Nel 2026 Trenitalia ha aggiunto carrozze dedicate alle bici fra Pisa e Grosseto nei giorni del ritiro. Nel 2027 sarà come nel 2026.",
      "en": "The station is Campiglia Marittima, on the Tyrrhenian coast line, 3 km from the venue. In 2026 Trenitalia added carriages for bikes between Pisa and Grosseto on the pick-up days. In 2027 it will be the same as in 2026."
    }
  },
  "rwgps": {
    "logo_serie": "logo-bas.svg",
    "partnership": false
  },
  "stay22": {
    "aid": "adventurelabsrl",
    "campaign": "ttapp2027",
    "provider": "booking"
  },
  "tratti": {
    "originale": {
      "gpx": "../gpx/originale.gpx",
      "km": 477,
      "dplus": 5900,
      "nome": {
        "it": "percorso Originale",
        "en": "Original route"
      }
    },
    "newbie": {
      "gpx": "../gpx/newbie.gpx",
      "km": 161,
      "dplus": 1600,
      "nome": {
        "it": "percorso Newbie",
        "en": "Newbie route"
      }
    },
    "elba": {
      "gpx": "../gpx/elba.gpx",
      "km": 114,
      "dplus": 1800,
      "nome": {
        "it": "Detour all'Isola d'Elba",
        "en": "Elba Island Detour"
      }
    },
    "newbie-piombino": {
      "gpx": "../gpx/newbie-verso-piombino.gpx",
      "nome": {
        "it": "strada per il porto di Piombino",
        "en": "road to Piombino port"
      }
    },
    "piombino-venturina": {
      "gpx": "../gpx/piombino-venturina.gpx",
      "nome": {
        "it": "ritorno da Piombino a Venturina Terme",
        "en": "return from Piombino to Venturina Terme"
      }
    }
  },
  "paesaggi": [
    {
      "tratto": "originale",
      "da": 0,
      "a": 61,
      "nome": {
        "it": "La costa e il Golfo di Follonica",
        "en": "The coast and the Gulf of Follonica"
      },
      "testo": {
        "it": "Una salita subito, quella al borgo di Campiglia, poi si torna giù verso il mare. Quasi in piano fra la pineta della Sterpaia e il Golfo di Follonica, poi dopo il Puntone la macchia sul mare sale e scende. Si arriva a Castiglione della Pescaia, borgo medievale e porto, con il castello sopra le case.",
        "en": "A climb straight away, up to the village of Campiglia, then you drop back towards the sea. Nearly flat between the Sterpaia pine forest and the Gulf of Follonica, then past the Puntone the scrub by the sea goes up and down. You reach Castiglione della Pescaia, a medieval village and harbour, with the castle above the houses."
      }
    },
    {
      "tratto": "originale",
      "da": 61,
      "a": 132,
      "nome": {
        "it": "La Maremma dei borghi etruschi",
        "en": "The Maremma of the Etruscan villages"
      },
      "testo": {
        "it": "Dal mare all'interno. Si sale verso Vetulonia, che è stata una delle città etrusche più importanti, poi colline di uliveti, querce e grano fino alla valle dell'Ombrone. Lunghe strade bianche fra borghi in cima ai poggi e le vigne della DOC Maremma Toscana. Paganico è un borgo murato sul fiume. Dopo Sasso d'Ombrone la strada comincia a salire verso la Val d'Orcia.",
        "en": "From the sea inland. You climb towards Vetulonia, once one of the most important Etruscan cities, then hills of olive groves, oaks and wheat down to the Ombrone valley. Long white roads between villages on the hilltops and the vineyards of the Maremma Toscana DOC. Paganico is a walled village on the river. After Sasso d'Ombrone the road starts climbing towards the Val d'Orcia."
      }
    },
    {
      "tratto": "originale",
      "da": 132,
      "a": 207,
      "nome": {
        "it": "La Val d'Orcia",
        "en": "The Val d'Orcia"
      },
      "testo": {
        "it": "La parte più alta del giro, patrimonio UNESCO, con i cipressi in fila e i casali sulle creste. Salite lunghe da Sant'Angelo Scalo a Castelnuovo dell'Abate e all'Abbazia di Sant'Antimo, poi il punto più alto verso Castiglione d'Orcia, con la rocca sopra la valle. Bagno Vignoni, Pienza e San Quirico d'Orcia, su strade bianche fra i cipressi e il grano ancora verde a fine maggio. Il centro di Pienza nel 2026 era chiuso alle bici, si scende e si va a piedi.",
        "en": "The highest part of the loop, a UNESCO site, with rows of cypresses and farmhouses on the ridges. Long climbs from Sant'Angelo Scalo to Castelnuovo dell'Abate and the Abbey of Sant'Antimo, then the high point near Castiglione d'Orcia, with its fortress above the valley. Bagno Vignoni, Pienza and San Quirico d'Orcia, on white roads among cypresses and wheat still green at the end of May. The centre of Pienza was closed to bikes in 2026. You get off and walk."
      }
    },
    {
      "tratto": "originale",
      "da": 207,
      "a": 262,
      "nome": {
        "it": "La Val d'Arbia, fino alle porte di Siena",
        "en": "The Val d'Arbia, up to the gates of Siena"
      },
      "testo": {
        "it": "Si perde quota. Si scende lungo l'Arbia e il profilo si fa più dolce, fra le colline di argilla delle Crete Senesi, che a maggio si riempiono di papaveri. Buonconvento ha le mura di mattoni intatte. A Siena non si entra in bicicletta, lo vieta il Comune. Il percorso passa alle porte della città e chi vuole visita il centro a piedi.",
        "en": "You lose height. You ride down along the Arbia and the profile gets gentler, through the clay hills of the Crete Senesi, which fill with poppies in May. Buonconvento has its brick walls intact. You cannot ride into Siena, the town council forbids it. The route passes the gates of the city and if you want you visit the centre on foot."
      }
    },
    {
      "tratto": "originale",
      "da": 262,
      "a": 332,
      "nome": {
        "it": "Monteriggioni, San Gimignano e la Valdelsa",
        "en": "Monteriggioni, San Gimignano and the Valdelsa"
      },
      "testo": {
        "it": "Sulla Via Francigena per un lungo tratto. Monteriggioni è un cerchio di mura con quattordici torri, Colle di Val d'Elsa sta su uno sperone di roccia, San Gimignano si riconosce da lontano per le sue torri e il centro si visita a piedi. Dopo San Gimignano, verso Gambassi Terme, c'è uno dei tratti con più salita del giro, fra boschi e pievi.",
        "en": "On the Via Francigena for a long way. Monteriggioni is a ring of walls with fourteen towers, Colle di Val d'Elsa sits on a spur of rock, San Gimignano is recognisable from afar by its towers and you visit the centre on foot. After San Gimignano, towards Gambassi Terme, comes one of the stretches with the most climbing of the loop, among woods and country churches."
      }
    },
    {
      "tratto": "originale",
      "da": 332,
      "a": 392,
      "nome": {
        "it": "La Val di Cecina, sotto Volterra",
        "en": "The Val di Cecina, below Volterra"
      },
      "testo": {
        "it": "Più aspra e più solitaria. Colline aperte, boschi di querce, calanchi e poderi isolati, e si sale e si scende spesso. Volterra resta alta sulla collina, a pochi chilometri dalla traccia. Poi si scende verso Guardistallo e Casale Marittimo, borghi da cui si rivede il mare. Parti con acqua e cibo a sufficienza.",
        "en": "Harsher and lonelier. Open hills, oak woods, clay badlands and isolated farms, and it goes up and down often. Volterra stays high on its hill, a few kilometres from the track. Then you drop towards Guardistallo and Casale Marittimo, villages from which you see the sea again. Set off with enough water and food."
      }
    },
    {
      "tratto": "originale",
      "da": 392,
      "a": 477,
      "nome": {
        "it": "Il ritorno al mare",
        "en": "Back to the sea"
      },
      "testo": {
        "it": "Verso la costa per le colline sotto Castagneto Carducci, fino a San Vincenzo. L'ultima salita è il promontorio di Populonia e Piombino. Populonia è l'unica città etrusca costruita sul mare, sopra il golfo di Baratti, e dal promontorio si vede l'Elba. Poi si torna a Venturina, all'arrivo.",
        "en": "Towards the coast through the hills below Castagneto Carducci, down to San Vincenzo. The last climb is the Populonia and Piombino headland. Populonia is the only Etruscan city built on the sea, above the Gulf of Baratti, and from the headland you see Elba. Then you return to Venturina, to the finish."
      }
    },
    {
      "tratto": "newbie",
      "da": 0,
      "a": 61,
      "nome": {
        "it": "La costa",
        "en": "The coast"
      },
      "testo": {
        "it": "Lo stesso tratto del percorso Originale. Una salita subito, quella al borgo di Campiglia, poi quasi in piano fra la pineta della Sterpaia e il Golfo di Follonica. Dopo il Puntone la macchia sul mare sale e scende fino a Castiglione della Pescaia.",
        "en": "The same stretch as the Original route. A climb straight away, up to the village of Campiglia, then nearly flat between the Sterpaia pine forest and the Gulf of Follonica. Past the Puntone the scrub by the sea goes up and down to Castiglione della Pescaia."
      }
    },
    {
      "tratto": "newbie",
      "da": 61,
      "a": 135,
      "nome": {
        "it": "Le Colline Metallifere",
        "en": "The Colline Metallifere"
      },
      "testo": {
        "it": "Le salite più lunghe del percorso Newbie, fra Vetulonia, Ravi e Gavorrano. Boschi e ulivi secolari, su colline segnate dalle miniere. Caldana è costruita a cerchi attorno alla chiesa, Gavorrano ha avuto una delle più grandi miniere di pirite d'Europa e oggi la racconta nel suo parco minerario. Da Valpiana si vede Massa Marittima sulla collina, a pochi chilometri.",
        "en": "The longest climbs of the Newbie route, between Vetulonia, Ravi and Gavorrano. Woods and centuries-old olive trees, on hills marked by the mines. Caldana is built in rings around its church, Gavorrano had one of the largest pyrite mines in Europe and now tells its story in a mining park. From Valpiana you see Massa Marittima on its hill, a few kilometres away."
      }
    },
    {
      "tratto": "newbie",
      "da": 135,
      "a": 161,
      "nome": {
        "it": "Il rientro per Suvereto e Campiglia",
        "en": "The way back through Suvereto and Campiglia"
      },
      "testo": {
        "it": "Si scende in Val di Cornia fino a Suvereto, borgo medievale di pietra fra le vigne. L'ultimo tratto riporta sotto Campiglia e alla Fiera.",
        "en": "You ride down into the Val di Cornia to Suvereto, a medieval stone village among the vineyards. The last stretch takes you back below Campiglia and to the Fiera."
      }
    },
    {
      "tratto": "elba",
      "da": 0,
      "a": 34,
      "nome": {
        "it": "L'Elba, il nord e la salita a Poggio",
        "en": "Elba, the north and the climb to Poggio"
      },
      "testo": {
        "it": "Da Portoferraio, la città dei Medici e di Napoleone, verso Procchio e Marciana Marina, con il suo porticciolo. Poi la salita a Poggio, paese di granito sul fianco del Monte Capanne, e la discesa verso Sant'Andrea. Il giro dell'isola va in senso antiorario.",
        "en": "From Portoferraio, the town of the Medici and of Napoleon, towards Procchio and Marciana Marina, with its small harbour. Then the climb to Poggio, a granite village on the side of Monte Capanne, and the descent towards Sant'Andrea. The island loop runs anticlockwise."
      }
    },
    {
      "tratto": "elba",
      "da": 34,
      "a": 51,
      "nome": {
        "it": "L'Elba, la costa ovest",
        "en": "Elba, the west coast"
      },
      "testo": {
        "it": "La parte più selvaggia dell'isola. Si sale e si scende sopra il mare, fra scogliere di granito e macchia che profuma di elicriso, e nelle giornate limpide si vede la Corsica. Fetovaia e Cavoli sono due spiagge chiare in fondo a piccole baie.",
        "en": "The wildest part of the island. It goes up and down above the sea, between granite cliffs and scrub that smells of helichrysum, and on clear days you see Corsica. Fetovaia and Cavoli are two pale beaches at the end of small bays."
      }
    },
    {
      "tratto": "elba",
      "da": 51,
      "a": 114,
      "nome": {
        "it": "L'Elba, il sud e l'est",
        "en": "Elba, the south and the east"
      },
      "testo": {
        "it": "Marina di Campo, con la spiaggia più lunga dell'isola, poi Lacona. Porto Azzurro ha la fortezza spagnola sul porto, Capoliveri è un borgo in collina sopra le vecchie miniere di ferro, che gli Etruschi scavavano già tremila anni fa. Si torna a Portoferraio e al traghetto per Piombino.",
        "en": "Marina di Campo, with the longest beach on the island, then Lacona. Porto Azzurro has the Spanish fortress over its harbour, Capoliveri is a hill village above the old iron mines, which the Etruscans were already digging three thousand years ago. Back to Portoferraio and the ferry to Piombino."
      }
    },
    {
      "tratto": "newbie-piombino",
      "da": 0,
      "a": 32.1,
      "nome": {
        "it": "Verso il porto di Piombino",
        "en": "Towards Piombino port"
      },
      "testo": {
        "it": "Da Venturina Terme si va verso il mare e il porto di Piombino, dove parte il traghetto per l'Elba.",
        "en": "From Venturina Terme you head for the sea and Piombino port, where the ferry to Elba leaves."
      }
    },
    {
      "tratto": "piombino-venturina",
      "da": 0,
      "a": 23.6,
      "nome": {
        "it": "Il rientro a Venturina Terme",
        "en": "Back to Venturina Terme"
      },
      "testo": {
        "it": "Sbarcati a Piombino si torna a Venturina Terme e all'arrivo, per una strada diversa da quella dell'andata.",
        "en": "Off the ferry in Piombino you ride back to Venturina Terme and the finish, on a different road from the way out."
      }
    }
  ],
  "agganci": {
    "bivio-piombino": {
      "tratto": "originale",
      "vicino_a": [
        42.92823,
        10.545624
      ],
      "dopo_km": 400
    },
    "bivio-newbie": {
      "tratto": "newbie",
      "vicino_a": [
        43.027578,
        10.603182
      ],
      "dopo_km": 150
    }
  },
  "trasferimenti": {
    "traghetto-elba": {
      "tipo": "traghetto",
      "da": {
        "nome": "Piombino",
        "lat": 42.92823,
        "lon": 10.545624
      },
      "a": {
        "nome": "Portoferraio",
        "lat": 42.8135,
        "lon": 10.3293
      },
      "minuti": 60,
      "fatica": 20,
      "testo": {
        "it": "Traghetto fra Piombino e Portoferraio. Presentati all'imbarco almeno mezz'ora prima, la traversata dura circa un'ora e le corse sono frequenti.",
        "en": "Ferry between Piombino and Portoferraio. Be at the boarding point at least half an hour before departure, the crossing takes about an hour and there are frequent sailings."
      },
      "avviso": {
        "it": "Hai scelto il Detour all'Isola d'Elba. Sull'isola si arriva in traghetto da Piombino, con Moby e le altre compagnie che fanno la traversata. Presentati all'imbarco almeno mezz'ora prima della partenza. La traversata dura circa un'ora e le corse sono frequenti. Non prenotare adesso, le indicazioni sui traghetti arrivano a gennaio.",
        "en": "You chose the Elba Island Detour. You reach the island by ferry from Piombino, with Moby and the other companies that make the crossing. Be at the boarding point at least half an hour before departure. The crossing takes about an hour and there are frequent sailings. Don't book now, the ferry instructions arrive in January."
      }
    }
  },
  "scelte": {
    "base": [
      {
        "id": "originale",
        "nome": {
          "it": "Originale",
          "en": "Original"
        },
        "giorni": 4
      },
      {
        "id": "newbie",
        "nome": {
          "it": "Newbie",
          "en": "Newbie"
        },
        "giorni": 2
      }
    ],
    "varianti": [
      {
        "id": "elba",
        "nome": {
          "it": "Con il Detour all'Isola d'Elba",
          "en": "With the Elba Island Detour"
        },
        "giorni_in_piu": 1
      }
    ]
  },
  "percorsi": {
    "originale": {
      "pezzi": [
        {
          "tratto": "originale"
        }
      ],
      "note": [
        "originale"
      ],
      "provvisorio": true
    },
    "newbie": {
      "pezzi": [
        {
          "tratto": "newbie"
        }
      ],
      "note": [
        "newbie"
      ],
      "provvisorio": true
    },
    "originale+elba": {
      "pezzi": [
        {
          "tratto": "originale",
          "a": "bivio-piombino"
        },
        {
          "trasferimento": "traghetto-elba"
        },
        {
          "tratto": "elba"
        },
        {
          "trasferimento": "traghetto-elba",
          "inverso": true
        },
        {
          "tratto": "originale",
          "da": "bivio-piombino"
        }
      ],
      "note": [
        "originale",
        "elba"
      ],
      "provvisorio": true
    },
    "newbie+elba": {
      "pezzi": [
        {
          "tratto": "newbie",
          "a": "bivio-newbie"
        },
        {
          "tratto": "newbie-piombino"
        },
        {
          "trasferimento": "traghetto-elba"
        },
        {
          "tratto": "elba"
        },
        {
          "trasferimento": "traghetto-elba",
          "inverso": true
        },
        {
          "tratto": "piombino-venturina"
        }
      ],
      "note": [
        "newbie",
        "elba",
        "newbie_elba"
      ],
      "provvisorio": true,
      "giorni": 4
    }
  },
  "anello": null,
  "giorni": {
    "min": 1,
    "max": 7
  },
  "date": {
    "partenza_min": "2027-05-19",
    "partenza_max": "2027-05-22",
    "ultimo_giorno": "2027-05-25",
    "avviso_oltre": {
      "it": "Finisher a Campiglia Marittima. L'organizzazione resta alla Fiera fino al 25 maggio.",
      "en": "Finishers in Campiglia Marittima. The organisation stays at the venue until 25 May."
    }
  },
  "dormire": [
    "H",
    "C",
    "B",
    "V"
  ],
  "dormire_iniziale": [
    "H",
    "B"
  ],
  "punti_evento": {
    "base_camp": {
      "sigla": "B",
      "nome": {
        "it": "Base Camp",
        "en": "Base Camp"
      },
      "avviso": {
        "it": "I Base Camp sono riservati ai partecipanti. Si entra con il braccialetto dell'evento, e ci saranno controlli. La lista è provvisoria. I Base Camp potrebbero essere di meno, ma anche di più. Contano solo quelli che leggerai come confermati.",
        "en": "The Base Camps are reserved for riders. You get in with the event wristband, and there will be checks. The list is provisional. There may be fewer Base Camps, or more. Only the ones you read as confirmed count."
      },
      "punti": [
        {
          "id": "bc-1",
          "n": 1,
          "nome": "Fiera di Venturina",
          "lat": 43.030164,
          "lon": 10.6055133,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 0
          },
          "testo": {}
        },
        {
          "id": "bc-2",
          "n": 2,
          "nome": "Paganico",
          "lat": 42.9329498,
          "lon": 11.2700421,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 120
          },
          "testo": {}
        },
        {
          "id": "bc-3",
          "n": 3,
          "nome": "Sasso d'Ombrone",
          "lat": 42.932204,
          "lon": 11.3250002,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 130
          },
          "testo": {}
        },
        {
          "id": "bc-4",
          "n": 4,
          "nome": "Castiglione d'Orcia",
          "lat": 43.0071166,
          "lon": 11.6155411,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 170
          },
          "testo": {}
        },
        {
          "id": "bc-5",
          "n": 5,
          "nome": "Torrenieri",
          "lat": 43.0856511,
          "lon": 11.5486003,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 205
          },
          "testo": {}
        },
        {
          "id": "bc-6",
          "n": 6,
          "nome": "Buonconvento",
          "lat": 43.1381881,
          "lon": 11.482096,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 220
          },
          "testo": {}
        },
        {
          "id": "bc-8",
          "n": 8,
          "nome": "Taverne d'Arbia",
          "lat": 43.2951512,
          "lon": 11.3980624,
          "stato": "confermato",
          "km_circa": {
            "originale": 245
          },
          "testo": {}
        },
        {
          "id": "bc-9",
          "n": 9,
          "nome": "Campiglia dei Foci",
          "lat": 43.4141115,
          "lon": 11.0792575,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 295
          },
          "testo": {}
        },
        {
          "id": "bc-10",
          "n": 10,
          "nome": "Prato d'Era",
          "lat": 43.425698,
          "lon": 10.8765494,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 340
          },
          "testo": {}
        },
        {
          "id": "bc-11",
          "n": 11,
          "nome": "Montecatini Val di Cecina",
          "lat": 43.3928165,
          "lon": 10.7490933,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 360
          },
          "testo": {}
        },
        {
          "id": "bc-12",
          "n": 12,
          "nome": "Casino di Terra",
          "lat": 43.3283123,
          "lon": 10.6667023,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 375
          },
          "testo": {}
        },
        {
          "id": "bc-13",
          "n": 13,
          "nome": "Casale Marittimo",
          "lat": 43.297061,
          "lon": 10.6153077,
          "stato": "da_confermare",
          "km_circa": {
            "originale": 385
          },
          "testo": {}
        }
      ],
      "esclusi": [
        {
          "n": 7,
          "nome": "Podere Sant'Antonio",
          "motivo": "nella guida Il percorso il km è da confermare (nel 2026 era fra Buonconvento e Siena) e nei dati non c'è la posizione"
        }
      ]
    }
  },
  "note": {
    "originale": {
      "it": "Il giro grande della Toscana, dalla costa alla Val d'Orcia, Siena, San Gimignano, la Val di Cecina e di nuovo al mare.",
      "en": "The big loop of Tuscany, from the coast to the Val d'Orcia, Siena, San Gimignano, the Val di Cecina and back to the sea."
    },
    "newbie": {
      "it": "La Maremma e le Colline Metallifere in un anello dalla costa alle miniere di Gavorrano. Il percorso giusto per la tua prima esperienza di bikepacking.",
      "en": "The Maremma and the Colline Metallifere in a loop from the coast to the mines of Gavorrano. The right route for your first bikepacking experience."
    },
    "elba": {
      "it": "Il Detour all'Isola d'Elba aggiunge circa 114 km e 1.800 metri di dislivello sull'isola, compresi nel biglietto. Si aggiunge al percorso Originale o al percorso Newbie e si può fare o lasciare anche durante il viaggio.",
      "en": "The Elba Island Detour adds about 114 km and 1,800 metres of climbing on the island, included in the ticket. It adds to the Original route or to the Newbie route, and you can take it or leave it even during the trip."
    },
    "newbie_elba": {
      "it": "Con il Detour all'Isola d'Elba il giro del Newbie si fa quasi tutto. Arrivati a Venturina Terme si prosegue per circa 32 km fino al porto di Piombino e si prende il traghetto. Tornati dall'isola, da Piombino si rientra a Venturina Terme per un'altra strada, circa 23 km.",
      "en": "With the Elba Island Detour you ride almost the whole Newbie loop. Back in Venturina Terme you carry on for about 32 km to Piombino port and take the ferry. Back from the island, you ride from Piombino to Venturina Terme on a different road, about 23 km."
    }
  },
  "zone": [],
  "soste": [],
  "partner": [
    {
      "id": "villa-toscana",
      "nome": "Villa Toscana",
      "lat": 42.99,
      "lon": 10.606,
      "testo": {
        "it": "Partner del Tuscany Trail per la notte prima della partenza. A Venturina Terme, in campagna, a pochi minuti dalla Fiera. Deposito e lavaggio bici, colazione presto il giorno della partenza, lavanderia.",
        "en": "Tuscany Trail partner for the night before the start. In Venturina Terme, in the countryside, a few minutes from the Fiera. Bike storage and bike wash, early breakfast on the day you start, laundry."
      },
      "link": "https://365.tuscanytrail.it/strutture/villa-toscana/"
    },
    {
      "id": "villaggio-orizzonte",
      "nome": "Villaggio Orizzonte",
      "lat": 42.945,
      "lon": 10.624,
      "testo": {
        "it": "Partner del Tuscany Trail. A Riotorto, dentro il Parco Costiero della Sterpaia, con la spiaggia privata. Deposito bici, appartamenti per famiglie e gruppi.",
        "en": "Tuscany Trail partner. In Riotorto, inside the Sterpaia Coastal Park, with a private beach. Bike storage, apartments for families and groups."
      },
      "link": "https://365.tuscanytrail.it/strutture/villaggio-orizzonte/"
    },
    {
      "id": "puntala",
      "nome": "PuntAla Camp & Resort",
      "lat": 42.811,
      "lon": 10.741,
      "raggio_m": 2500,
      "testo": {
        "it": "Partner del Tuscany Trail, a poco più di un chilometro dal percorso fra Follonica e Castiglione della Pescaia. Pineta sul mare, spiaggia Bandiera Blu e il Trail Center con l'officina, per una sosta, un bagno o una notte.",
        "en": "Tuscany Trail partner, just over a kilometre from the route between Follonica and Castiglione della Pescaia. A pine forest by the sea, the Blue Flag beach and the Trail Center with its workshop, for a stop, a swim or a night."
      },
      "link": "https://365.tuscanytrail.it/strutture/punta-ala/"
    }
  ]
};
