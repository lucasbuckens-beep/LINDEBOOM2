/* Gegevens van de Lokaalzoeker. ALLES IS VERZONNEN.
   Pas hier de lokalen, lesuren of het rooster aan. De app rekent met deze gegevens.
   Namen van leerkrachten staan hier bewust niet in: de app heeft ze niet nodig. */
const LOKALEN = [
  {"naam": "B101", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B102", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B103", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B104", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B105", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B106", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B107", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B108", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B109", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "B110", "soort": "Klaslokaal", "plaatsen": 24},
  {"naam": "Turnzaal 1", "soort": "Turnzaal", "plaatsen": 30},
  {"naam": "Turnzaal 2", "soort": "Turnzaal", "plaatsen": 30},
  {"naam": "Labo 1", "soort": "Labo", "plaatsen": 24},
  {"naam": "Labo 2", "soort": "Labo", "plaatsen": 24},
  {"naam": "PC-lokaal", "soort": "Computerlokaal", "plaatsen": 24},
  {"naam": "Technieklokaal", "soort": "Vaklokaal", "plaatsen": 20},
  {"naam": "Studiezaal", "soort": "Studiezaal", "plaatsen": 60}
];

const LESUREN = [
  {"nr": 1, "van": "08:25", "tot": "09:15"},
  {"nr": 2, "van": "09:15", "tot": "10:05"},
  {"nr": 3, "van": "10:20", "tot": "11:10"},
  {"nr": 4, "van": "11:10", "tot": "12:00"},
  {"nr": 5, "van": "12:55", "tot": "13:45"},
  {"nr": 6, "van": "13:45", "tot": "14:35"},
  {"nr": 7, "van": "14:45", "tot": "15:35"}
];

/* Rooster: "dag-lesuur" (1 = maandag) -> per bezet lokaal [klas, vak]. */
const ROOSTER = {
  "1-1": {"B101": ["1A", "Frans"], "Labo 2": ["1B", "Wetenschappen"], "B103": ["2A", "Geschiedenis"], "B104": ["2B", "Wiskunde"], "Labo 1": ["3A", "Wetenschappen"], "PC-lokaal": ["3B", "Informatica"], "B107": ["4A", "Nederlands"], "B108": ["4B", "Nederlands"], "B109": ["5A", "Geschiedenis"], "Technieklokaal": ["6A", "Techniek"]},
  "1-2": {"Technieklokaal": ["1A", "Techniek"], "B102": ["1B", "Geschiedenis"], "B103": ["2A", "Godsdienst"], "B104": ["2B", "Engels"], "B105": ["3A", "Nederlands"], "B106": ["3B", "Nederlands"], "B107": ["4A", "Wiskunde"], "B108": ["4B", "Wiskunde"], "B109": ["5A", "Wiskunde"], "PC-lokaal": ["6A", "Informatica"]},
  "1-3": {"Turnzaal 1": ["1A", "Lichamelijke opvoeding"], "B102": ["1B", "Nederlands"], "B103": ["2A", "Engels"], "Labo 1": ["2B", "Wetenschappen"], "B105": ["3A", "Wiskunde"], "B106": ["3B", "Geschiedenis"], "B107": ["4A", "Economie"], "PC-lokaal": ["4B", "Informatica"], "B109": ["5A", "Beeld"], "B110": ["6A", "Frans"]},
  "1-4": {"B101": ["1A", "Wiskunde"], "B102": ["1B", "Aardrijkskunde"], "Turnzaal 1": ["2A", "Lichamelijke opvoeding"], "B104": ["2B", "Nederlands"], "B105": ["3A", "Engels"], "B106": ["3B", "Wiskunde"], "PC-lokaal": ["4A", "Informatica"], "B108": ["4B", "Geschiedenis"], "B109": ["5A", "Frans"], "B110": ["6A", "Wiskunde"]},
  "1-5": {"PC-lokaal": ["1A", "Informatica"], "B102": ["1B", "Frans"], "B103": ["2A", "Nederlands"], "Technieklokaal": ["2B", "Techniek"], "Turnzaal 1": ["3A", "Lichamelijke opvoeding"], "B106": ["3B", "Beeld"], "B107": ["4A", "Wiskunde"], "B108": ["4B", "Godsdienst"], "Labo 1": ["5A", "Wetenschappen"], "B110": ["6A", "Nederlands"]},
  "1-6": {"B101": ["1A", "Nederlands"], "PC-lokaal": ["1B", "Informatica"], "B103": ["2A", "Wiskunde"], "B104": ["2B", "Frans"], "B105": ["3A", "Aardrijkskunde"], "B106": ["3B", "Godsdienst"], "Technieklokaal": ["4A", "Techniek"], "B108": ["4B", "Nederlands"], "B109": ["5A", "Engels"], "B110": ["6A", "Aardrijkskunde"]},
  "1-7": {"B101": ["1A", "Economie"], "B102": ["1B", "Godsdienst"], "PC-lokaal": ["2A", "Informatica"], "Turnzaal 1": ["2B", "Lichamelijke opvoeding"], "Technieklokaal": ["3A", "Techniek"], "B106": ["3B", "Aardrijkskunde"], "Labo 1": ["4A", "Wetenschappen"], "B108": ["4B", "Engels"], "B109": ["5A", "Nederlands"], "B110": ["6A", "Frans"]},
  "2-1": {"Technieklokaal": ["1A", "Techniek"], "B102": ["1B", "Wiskunde"], "B103": ["2A", "Wiskunde"], "B104": ["2B", "Wiskunde"], "B105": ["3A", "Nederlands"], "B106": ["3B", "Frans"], "B107": ["4A", "Geschiedenis"], "Turnzaal 1": ["4B", "Lichamelijke opvoeding"], "PC-lokaal": ["5A", "Informatica"], "B110": ["6A", "Engels"]},
  "2-2": {"B101": ["1A", "Beeld"], "Turnzaal 1": ["1B", "Lichamelijke opvoeding"], "B103": ["2A", "Nederlands"], "B104": ["2B", "Godsdienst"], "B105": ["3A", "Geschiedenis"], "B106": ["3B", "Engels"], "B107": ["4A", "Wiskunde"], "B108": ["4B", "Economie"], "B109": ["5A", "Nederlands"], "B110": ["6A", "Nederlands"]},
  "2-3": {"B101": ["1A", "Aardrijkskunde"], "PC-lokaal": ["1B", "Informatica"], "Labo 2": ["2A", "Wetenschappen"], "B104": ["2B", "Economie"], "B105": ["3A", "Frans"], "B106": ["3B", "Wiskunde"], "Labo 1": ["4A", "Wetenschappen"], "B108": ["4B", "Geschiedenis"], "B109": ["5A", "Wiskunde"], "B110": ["6A", "Godsdienst"]},
  "2-4": {"B101": ["1A", "Engels"], "B102": ["1B", "Wiskunde"], "B103": ["2A", "Frans"], "Turnzaal 1": ["2B", "Lichamelijke opvoeding"], "PC-lokaal": ["3A", "Informatica"], "Labo 1": ["3B", "Wetenschappen"], "B107": ["4A", "Aardrijkskunde"], "Labo 2": ["4B", "Wetenschappen"], "B109": ["5A", "Nederlands"], "B110": ["6A", "Beeld"]},
  "2-5": {"B101": ["1A", "Nederlands"], "B102": ["1B", "Nederlands"], "B103": ["2A", "Economie"], "B104": ["2B", "Frans"], "B105": ["3A", "Wiskunde"], "B106": ["3B", "Wiskunde"], "PC-lokaal": ["4A", "Informatica"], "B108": ["4B", "Nederlands"], "B109": ["5A", "Frans"], "B110": ["6A", "Geschiedenis"]},
  "2-6": {"Labo 1": ["1A", "Wetenschappen"], "B102": ["1B", "Wiskunde"], "B103": ["2A", "Godsdienst"], "PC-lokaal": ["2B", "Informatica"], "B105": ["3A", "Engels"], "B106": ["3B", "Geschiedenis"], "B107": ["4A", "Frans"], "B108": ["4B", "Aardrijkskunde"], "Turnzaal 1": ["5A", "Lichamelijke opvoeding"], "B110": ["6A", "Frans"]},
  "2-7": {"B101": ["1A", "Wiskunde"], "B102": ["1B", "Engels"], "B103": ["2A", "Frans"], "Labo 1": ["2B", "Wetenschappen"], "Technieklokaal": ["3A", "Techniek"], "B106": ["3B", "Godsdienst"], "B107": ["4A", "Engels"], "B108": ["4B", "Wiskunde"], "B109": ["5A", "Aardrijkskunde"], "B110": ["6A", "Wiskunde"]},
  "3-1": {"B101": ["1A", "Frans"], "Turnzaal 1": ["1B", "Lichamelijke opvoeding"], "B103": ["2A", "Nederlands"], "B104": ["2B", "Geschiedenis"], "B105": ["3A", "Wiskunde"], "B106": ["3B", "Engels"], "B107": ["4A", "Nederlands"], "PC-lokaal": ["4B", "Informatica"], "B109": ["5A", "Engels"], "Labo 1": ["6A", "Wetenschappen"]},
  "3-2": {"B101": ["1A", "Wiskunde"], "B102": ["1B", "Geschiedenis"], "B103": ["2A", "Wiskunde"], "B104": ["2B", "Aardrijkskunde"], "B105": ["3A", "Nederlands"], "B106": ["3B", "Nederlands"], "Labo 1": ["4A", "Wetenschappen"], "Technieklokaal": ["4B", "Techniek"], "B109": ["5A", "Frans"], "B110": ["6A", "Engels"]},
  "3-3": {"B101": ["1A", "Geschiedenis"], "B102": ["1B", "Economie"], "Labo 1": ["2A", "Wetenschappen"], "B104": ["2B", "Frans"], "B105": ["3A", "Godsdienst"], "Labo 2": ["3B", "Wetenschappen"], "B107": ["4A", "Wiskunde"], "B108": ["4B", "Wiskunde"], "B109": ["5A", "Wiskunde"], "Technieklokaal": ["6A", "Techniek"]},
  "3-4": {"B101": ["1A", "Godsdienst"], "B102": ["1B", "Engels"], "Technieklokaal": ["2A", "Techniek"], "B104": ["2B", "Wiskunde"], "Labo 1": ["3A", "Wetenschappen"], "B106": ["3B", "Frans"], "B107": ["4A", "Geschiedenis"], "B108": ["4B", "Frans"], "B109": ["5A", "Wiskunde"], "Turnzaal 1": ["6A", "Lichamelijke opvoeding"]},
  "4-1": {"B101": ["1A", "Aardrijkskunde"], "B102": ["1B", "Frans"], "Labo 1": ["2A", "Wetenschappen"], "B104": ["2B", "Engels"], "B105": ["3A", "Nederlands"], "B106": ["3B", "Wiskunde"], "Turnzaal 1": ["4A", "Lichamelijke opvoeding"], "Technieklokaal": ["4B", "Techniek"], "B109": ["5A", "Godsdienst"], "B110": ["6A", "Nederlands"]},
  "4-2": {"B101": ["1A", "Engels"], "Labo 1": ["1B", "Wetenschappen"], "B103": ["2A", "Wiskunde"], "B104": ["2B", "Beeld"], "B105": ["3A", "Geschiedenis"], "Turnzaal 1": ["3B", "Lichamelijke opvoeding"], "B107": ["4A", "Aardrijkskunde"], "B108": ["4B", "Wiskunde"], "B109": ["5A", "Economie"], "PC-lokaal": ["6A", "Informatica"]},
  "4-3": {"B101": ["1A", "Frans"], "Technieklokaal": ["1B", "Techniek"], "B103": ["2A", "Aardrijkskunde"], "B104": ["2B", "Godsdienst"], "PC-lokaal": ["3A", "Informatica"], "B106": ["3B", "Economie"], "B107": ["4A", "Engels"], "B108": ["4B", "Aardrijkskunde"], "Labo 1": ["5A", "Wetenschappen"], "B110": ["6A", "Wiskunde"]},
  "4-4": {"Turnzaal 1": ["1A", "Lichamelijke opvoeding"], "B102": ["1B", "Beeld"], "PC-lokaal": ["2A", "Informatica"], "B104": ["2B", "Wiskunde"], "B105": ["3A", "Frans"], "B106": ["3B", "Nederlands"], "B107": ["4A", "Godsdienst"], "B108": ["4B", "Engels"], "B109": ["5A", "Wiskunde"], "Labo 1": ["6A", "Wetenschappen"]},
  "4-5": {"Labo 1": ["1A", "Wetenschappen"], "B102": ["1B", "Wiskunde"], "B103": ["2A", "Frans"], "B104": ["2B", "Nederlands"], "Turnzaal 1": ["3A", "Lichamelijke opvoeding"], "Technieklokaal": ["3B", "Techniek"], "B107": ["4A", "Nederlands"], "B108": ["4B", "Godsdienst"], "PC-lokaal": ["5A", "Informatica"], "B110": ["6A", "Economie"]},
  "4-6": {"B101": ["1A", "Nederlands"], "B102": ["1B", "Nederlands"], "B103": ["2A", "Geschiedenis"], "B104": ["2B", "Nederlands"], "Labo 2": ["3A", "Wetenschappen"], "Labo 1": ["3B", "Wetenschappen"], "Technieklokaal": ["4A", "Techniek"], "B108": ["4B", "Frans"], "Turnzaal 1": ["5A", "Lichamelijke opvoeding"], "B110": ["6A", "Engels"]},
  "4-7": {"B101": ["1A", "Wiskunde"], "B102": ["1B", "Godsdienst"], "B103": ["2A", "Engels"], "B104": ["2B", "Nederlands"], "B105": ["3A", "Wiskunde"], "PC-lokaal": ["3B", "Informatica"], "B107": ["4A", "Frans"], "Labo 1": ["4B", "Wetenschappen"], "Technieklokaal": ["5A", "Techniek"], "Turnzaal 1": ["6A", "Lichamelijke opvoeding"]},
  "5-1": {"B101": ["1A", "Nederlands"], "B102": ["1B", "Frans"], "B103": ["2A", "Wiskunde"], "Technieklokaal": ["2B", "Techniek"], "B105": ["3A", "Economie"], "B106": ["3B", "Engels"], "B107": ["4A", "Godsdienst"], "B108": ["4B", "Wiskunde"], "B109": ["5A", "Aardrijkskunde"], "B110": ["6A", "Geschiedenis"]},
  "5-2": {"B101": ["1A", "Godsdienst"], "Technieklokaal": ["1B", "Techniek"], "B103": ["2A", "Engels"], "B104": ["2B", "Aardrijkskunde"], "B105": ["3A", "Wiskunde"], "Turnzaal 1": ["3B", "Lichamelijke opvoeding"], "B107": ["4A", "Frans"], "B108": ["4B", "Nederlands"], "B109": ["5A", "Geschiedenis"], "B110": ["6A", "Wiskunde"]},
  "5-3": {"B101": ["1A", "Geschiedenis"], "B102": ["1B", "Wiskunde"], "Turnzaal 1": ["2A", "Lichamelijke opvoeding"], "PC-lokaal": ["2B", "Informatica"], "B105": ["3A", "Engels"], "B106": ["3B", "Aardrijkskunde"], "B107": ["4A", "Engels"], "B108": ["4B", "Beeld"], "Technieklokaal": ["5A", "Techniek"], "B110": ["6A", "Godsdienst"]},
  "5-4": {"B101": ["1A", "Wiskunde"], "B102": ["1B", "Engels"], "Technieklokaal": ["2A", "Techniek"], "B104": ["2B", "Geschiedenis"], "B105": ["3A", "Beeld"], "B106": ["3B", "Nederlands"], "B107": ["4A", "Wiskunde"], "Turnzaal 1": ["4B", "Lichamelijke opvoeding"], "B109": ["5A", "Godsdienst"], "B110": ["6A", "Aardrijkskunde"]},
  "5-5": {"B101": ["1A", "Engels"], "B102": ["1B", "Nederlands"], "B103": ["2A", "Aardrijkskunde"], "Labo 1": ["2B", "Wetenschappen"], "B105": ["3A", "Frans"], "Technieklokaal": ["3B", "Techniek"], "B107": ["4A", "Beeld"], "Labo 2": ["4B", "Wetenschappen"], "B109": ["5A", "Engels"], "B110": ["6A", "Nederlands"]},
  "5-6": {"PC-lokaal": ["1A", "Informatica"], "Labo 2": ["1B", "Wetenschappen"], "B103": ["2A", "Nederlands"], "B104": ["2B", "Engels"], "B105": ["3A", "Aardrijkskunde"], "B106": ["3B", "Wiskunde"], "B107": ["4A", "Nederlands"], "B108": ["4B", "Frans"], "Labo 1": ["5A", "Wetenschappen"], "B110": ["6A", "Wiskunde"]},
  "5-7": {"Labo 1": ["1A", "Wetenschappen"], "B102": ["1B", "Aardrijkskunde"], "B103": ["2A", "Beeld"], "B104": ["2B", "Wiskunde"], "B105": ["3A", "Godsdienst"], "B106": ["3B", "Frans"], "Turnzaal 1": ["4A", "Lichamelijke opvoeding"], "B108": ["4B", "Engels"], "B109": ["5A", "Nederlands"], "Labo 2": ["6A", "Wetenschappen"]}
};
