const CHARACTERS_DATA = {
  kamenRider: {
    "Kamen Rider": [
      { name: "Takeshi Hongo", role: "Kamen Rider 1", color: "#2d5a27", image: "", description: "Científico secuestrado por Shocker y convertido en ciborg. Escapó antes de ser completamente controlado y jura destruir a la organización. Usa gafas y chaqueta de cuero verde." },
      { name: "Hayato Ichimonji", role: "Kamen Rider 2", color: "#c41e3a", image: "", description: "El segundo Kamen Rider, también secuestrado por Shocker. Se une a Hongo para luchar contra la organización. Conocido como 'El Rider que siempre llega'." }
    ],
    "Kamen Rider V3": [
      { name: "Shiro Kazami", role: "Kamen Rider V3", color: "#c41e3a", image: "", description: "Sobreviviente de la masacre de su familia a manos de Destron. Busca venganza y se convierte en V3, combinando los poderes de Rider 1 y Rider 2." }
    ],
    "Black": [
      { name: "Kohtaro Minami", role: "Kamen Rider Black", color: "#1a1a1a", image: "", description: "Joven motociclista secuestrado por la organización Gorgom para ser el Rey Mesías. Escapa y lucha contra ellos como Kamen Rider Black." },
      { name: "Nobuhiko Akizuki", role: "Shadow Moon", color: "#228b22", image: "", description: "Hermano adoptivo de Kohtaro, elegido como Rey Crepuscular por Gorgom. Se convierte en el némesis de Black." }
    ],
    "Kuuga": [
      { name: "Yusuke Godai", role: "Kamen Rider Kuuga", color: "#dc143c", image: "", description: "Joven que descubre el Cinturón Arcano y se convierte en Kuuga para luchar contra los Gurongi. Su lema es proteger las sonrisas de todos." },
      { name: "Kaoru Ichijo", role: "Oficial de policía", color: "#4169e1", image: "", description: "Oficial de policía que se alía con Godai para investigar y detener a los Gurongi." }
    ],
    "Agito": [
      { name: "Shoichi Tsugami", role: "Kamen Rider Agito", color: "#ffd700", image: "https://upload.wikimedia.org/wikipedia/en/4/45/Agito_Riders.jpg", description: "Hombre sin memoria que descubre que puede transformarse en Agito. Su verdadera naturaleza determinará el destino de la humanidad. Utiliza el Altering belt y puede asumir múltiples formas: Ground, Storm, Flame, Trinity, Burning y Shining." },
      { name: "Makoto Hikawa", role: "Kamen Rider G3", color: "#4169e1", image: "https://upload.wikimedia.org/wikipedia/en/4/45/Agito_Riders.jpg", description: "Oficial de policía del departamento SAUL que usa el traje G3, un exoesqueleto desarrollado para luchar contra los Unknown. Es el héroe del incidente Akatsuki." },
      { name: "Ryo Ashihara", role: "Kamen Rider Gills", color: "#228b22", image: "https://upload.wikimedia.org/wikipedia/en/4/45/Agito_Riders.jpg", description: "Ex-nadador universitario que se transforma en Gills, un pre-Agito inestable y agresivo. Busca la verdad detrás del suicidio de su padre." }
    ],
    "Ryuki": [
      { name: "Shinji Kido", role: "Kamen Rider Ryuki", color: "#b22222", image: "", description: "Camarógrafo que se convierte en Ryuki para participar en la Batalla del Rider. Su objetivo es proteger a los inocentes." },
      { name: "Ren Akiyama", role: "Kamen Rider Knight", color: "#191970", image: "", description: "Misterioso luchador que participa en la Batalla del Rider con motivos personales." },
      { name: "Satoru Tojo", role: "Kamen Rider Tiger", color: "#4169e1", image: "", description: "Empresario ambicioso que busca el poder absoluto a través de la Batalla del Rider." }
    ],
    "555 (Faiz)": [
      { name: "Takumi Inui", role: "Kamen Rider Faiz", color: "#ff4500", image: "", description: "Joven misterioso que puede usar el Faiz Gear para transformarse. Tiene una conexión especial con los Orphnochs." },
      { name: "Masato Kusaka", role: "Kamen Rider Kaixa", color: "#ffd700", image: "", description: "Enviado por Smart Brain para destruir a todos los Orphnochs, pero sus motivos son más complejos." },
      { name: "Yuji Kiba", role: "Kamen Rider Chalice", color: "#0000cd", image: "", description: "Orphnoch que se convierte en el héroe Chalice mientras busca su lugar en el mundo." }
    ],
    "Blade": [
      { name: "Kazuma Kenzaki", role: "Kamen Rider Blade", color: "#0000cd", image: "", description: "Guarda de seguridad que se convierte en Blade para contener a los Undead. Usa cartas de Blackjack para atacar." },
      { name: "Hajime Aikawa", role: "Kamen Rider Chalice", color: "#228b22", image: "", description: "El Joker Undead que se transforma en Chalice. Kenzaki lo protege a pesar de ser un peligro para la humanidad." }
    ],
    "Kabuto": [
      { name: "Soji Tendo", role: "Kamen Rider Kabuto", color: "#4169e1", image: "", description: "El 'héroe elegido' que se transforma en Kabuto para luchar contra los Worms alienígenas. Siempre camina por la ruta más recta." },
      { name: "Souji Tani", role: "Kamen Rider Gatack", color: "#b22222", image: "", description: "Rival de Tendo que se convierte en Gatack, el segundo KabutoZect." }
    ],
    "Den-O": [
      { name: "Ryotaro Nogami", role: "Kamen Rider Den-O", color: "#ff6347", image: "", description: "Chico con mala suerte que se convierte en Den-O después de ser poseído por el Imagin Momotaros." },
      { name: "Momotaros", role: "Imagin Rojo", color: "#e94560", image: "", description: "Imagin que habita en Den-O. Luchador y apasionado, es el más popular de los Imagin." },
      { name: "Urataros", role: "Imagin Azul", color: "#4169e1", image: "", description: "Imagin mujeriego que habita en la forma Rod Form de Den-O." },
      { name: "Kintaros", role: "Imagin Amarillo", color: "#ffd700", image: "", description: "Imagin fuerte y leal que habita en la forma Ax Form de Den-O." },
      { name: "Ryutaros", role: "Imagin Púrpura", color: "#9932cc", image: "", description: "Imagin infantil que habita en la forma Gun Form de Den-O." }
    ],
    "W (Double)": [
      { name: "Shotaro Hidari", role: "W (Lado Cyclone)", color: "#228b22", image: "", description: "Detective privado que actúa como el lado derecho de W. Siempre analiza las cosas con su gorra." },
      { name: "Philip", role: "W (Lado Joker)", color: "#1a1a1a", image: "", description: "El lado izquierdo de W, un chico con amnesia que puede acceder a la Gaia Memory." },
      { name: "Akiko Narumi", role: "Asistente", color: "#ff69b4", image: "", description: "Hija del fundador de la agencia Narumi, se convierte en la asistente de los detectives." }
    ],
    "OOO": [
      { name: "Eiji Hino", role: "Kamen Rider OOO", color: "#ff8c00", image: "", description: "Viajero que se convierte en OOO para luchar contra los Greeed. No tiene deseos personales, solo quiere ayudar a los demás." },
      { name: "Ankh", role: "Greeed", color: "#ff4500", image: "", description: "Greeed que se alía con Eiji a cambio de que este le dé.medals de desea." }
    ],
    "Fourze": [
      { name: "Gentaro Kisaragi", role: "Kamen Rider Fourze", color: "#1e90ff", image: "", description: "Estudiante que se convierte en Fourze para luchar contra los Zodiarts. Su lema es hacer amigos con todos." },
      { name: "Kouta Kazuraba", role: "Kamen Rider Gaim", color: "#ff4500", image: "", description: "Ex-bailarín de street dance que se convierte en Gaim para luchar en la guerra por los Over Lords." }
    ],
    "Build": [
      { name: "Sento Kiryu", role: "Kamen Rider Build", color: "#4169e1", image: "", description: "Científico genio que usa los FullBottles para transformarse en Build. Busca la verdad sobre su pasado." },
      { name: "Ryuga Banjo", role: "Kamen Rider Cross-Z", color: "#b22222", image: "", description: "Sospechoso de asesinato que se alía con Sento y se convierte en Cross-Z." }
    ],
    "Zero-One": [
      { name: "Aruto Hiden", role: "Kamen Rider Zero-One", color: "#ffd700", image: "", description: "CEO de Hiden Intelligence que se convierte en Zero-One para proteger a humanos y HumaGears. Su sueño es que todos sonrían." },
      { name: "Is", role: "HumaGear", color: "#ff69b4", image: "", description: "HumaGear secretaria de Aruto que se convierte en su aliada más leal." }
    ]
  },
  superSentai: {
    "Kyoryu Sentai Zyuranger": [
      { name: "Geki", role: "Tyranno Ranger (Rojo)", color: "#e94560", image: "", description: "Príncipe de los Wyldos, luchador nato y líder del equipo. Pilot el Tyranno Ranger." },
      { name: "Goushi", role: "Mammoth Ranger (Negro)", color: "#1a1a1a", image: "", description: "El más fuerte del equipo, guardián del mamut. Silencioso pero leal." },
      { name: "Dan", role: "Tricera Ranger (Azul)", color: "#4169e1", image: "", description: "Guerrero gentil que cuida del triceratops. A menudo se preocupa por los demás." },
      { name: "Mei", role: "Tiger Ranger (Rosa)", color: "#ff69b4", image: "", description: "La única mujer del equipo, guerrera ágil y determinada. Pilot el sabertooth tiger." },
      { name: "Boi", role: "Zakutor Ranger (Amarillo)", color: "#ffd700", image: "", description: "El más joven del equipo, luchador rápido y ágil. Pilot el zakutor." }
    ],
    "Gokaiger": [
      { name: "Captain Marvelous", role: "Gokai Red", color: "#e94560", image: "", description: "Capitán de los Gokaiger, pirata espacial que busca el Gran Tesoro. Líder carismático." },
      { name: "Joe Gibken", role: "Gokai Blue", color: "#4169e1", image: "", description: "Samurái pirata que se une al equipo. Luchador elegante y leal." },
      { name: "Luka Millfy", role: "Gokai Yellow", color: "#ffd700", image: "", description: "La ladrona del equipo, ágil y astuta. Siempre busca tesoros." },
      { name: "Don Dogoier", role: "Gokai Green", color: "#228b22", image: "", description: "El ingeniero del equipo, inventor y soñador. A veces distraído pero muy hábil." },
      { name: "Ahim de Famille", role: "Gokai Pink", color: "#ff69b4", image: "", description: "Princesa de un planeta destruido, elegante y fuerte. Busca venganza por su planeta." },
      { name: "Gai Yuki", role: "Gokai Silver", color: "#c0c0c0", image: "", description: "El sexto miembro, misterioso y poderoso. Se une al equipo más tarde." }
    ],
    "Hurricaneger": [
      { name: "Yousuke Shiou", role: "Hurricane Red", color: "#e94560", image: "", description: "Estudiante de la escuela ninja que se convierte en Hurricane Red. Optimista y leal." },
      { name: "Kabuki", role: "Hurricane Blue", color: "#4169e1", image: "", description: "Ninja femenina del equipo, rápida y sigilosa. Pilot el Hurricane Blue." },
      { name: "Nagare Tatsumi", role: "Hurricane Yellow", color: "#ffd700", image: "", description: "Ninja del agua, calmado y estratega del equipo." }
    ]
  },
  ultraman: {
    "Ultraman": [
      { name: "Shin Hayata", role: "Host humano", color: "#e43f5a", image: "", description: "Miembro de la Science Special Search Party (SSSP) que se fusiona con Ultraman para proteger la Tierra." },
      { name: "Ultraman", role: "Ultra Hero", color: "#e43f5a", image: "", description: "Gigante alienígena de la Nebulosa M78 que se fusiona con Hayata. Tiene 3 minutos de energía en la Tierra." }
    ],
    "Ultra Seven": [
      { name: "Dan Moroboshi", role: "Host humano", color: "#e43f5a", image: "", description: "Agente de la Ultra Guard que se transforma en Ultra Seven para luchar contra alienígenas." },
      { name: "Ultra Seven", role: "Ultra Hero", color: "#e43f5a", image: "", description: "Ultra Hero que lucha contra alienígenas y monstruos. Conocido por su Eye Slugger y Wide Shot." }
    ],
    "Ultraman Tiga": [
      { name: "Daigo Madoka", role: "Host humano", color: "#e43f5a", image: "", description: "Miembro de GUTS que se convierte en Ultraman Tiga. Es el héroe más popular de la era Heisei." },
      { name: "Ultraman Tiga", role: "Ultra Hero", color: "#e43f5a", image: "", description: "Primer Ultraman con tres formas: Multi, Power y Sky. Puede cambiar de forma según la batalla." }
    ],
    "Ultraman Zero": [
      { name: "Zero", role: "Ultra Hero", color: "#e43f5a", image: "", description: "Hijo de Ultra Seven, el Ultra Hero más popular de la era moderna. Luchador arrogante pero poderoso." }
    ],
    "Ultraman Geed": [
      { name: "Riku Asakura", role: "Host humano", color: "#e43f5a", image: "", description: "Joven que descubre que es hijo del villano Ultraman Belial. Busca ser un héroe a su manera." },
      { name: "Ultraman Geed", role: "Ultra Hero", color: "#e43f5a", image: "", description: "Ultra Hero que usa capsules de otros Ultras para transformarse. Hijo de Belial." }
    ]
  },
  powerRangers: {
    "Mighty Morphin Power Rangers": [
      { name: "Jason Lee Scott", role: "Red Ranger", color: "#e94560", image: "", description: "Líder original de los Power Rangers. Luchador experto y líder nato." },
      { name: "Zack Taylor", role: "Black Ranger", color: "#1a1a1a", image: "", description: "El bailarín del equipo, creador del 'Hip Hop Kido'. Siempre optimista." },
      { name: "Billy Cranston", role: "Blue Ranger", color: "#4169e1", image: "", description: "El genio del equipo, responsable de la mayoría de invenciones." },
      { name: "Trini Kwan", role: "Yellow Ranger", color: "#ffd700", image: "", description: "Guerrera marcial y ambientalista. Luchadora hábil y pacifista." },
      { name: "Kimberly Hart", role: "Pink Ranger", color: "#ff69b4", image: "", description: "Gimnasta y la miembro más popular del equipo. Dulce pero fuerte." },
      { name: "Tommy Oliver", role: "Green/White Ranger", color: "#228b22", image: "", description: "El Ranger más icónico. Primero villano bajo control de Rita, luego héroe. Se convierte en Green y luego White Ranger." }
    ],
    "Power Rangers Zeo": [
      { name: "Tommy Oliver", role: "Zeo Ranger V", color: "#e94560", image: "", description: "Continúa como líder en la era Zeo. Ahora con poderes de la Zeo Crystal." },
      { name: "Adam Park", role: "Zeo Ranger IV", color: "#228b22", image: "", description: "Luchador experto que toma el lugar de Zack como Green Ranger." },
      { name: "Tanya Sloan", role: "Zeo Ranger II", color: "#ffd700", image: "", description: "Reemplaza a Trini como Yellow Ranger." },
      { name: "Kat Hillard", role: "Zeo Ranger III", color: "#ff69b4", image: "", description: "Reemplaza a Kimberly como Pink Ranger." },
      { name: "Rocky DeSantos", role: "Zeo Ranger I", color: "#4169e1", image: "", description: "Reemplaza a Billy como Blue Ranger." }
    ],
    "Power Rangers In Space": [
      { name: "Andros", role: "Red Space Ranger", color: "#e94560", image: "", description: "Alienígena de KO-35 que se convierte en el líder de los Space Rangers." },
      { name: "Carlos Valencia", role: "Blue Space Ranger", color: "#4169e1", image: "", description: "Luchador experto que se une al equipo espacial." },
      { name: "T.J. McCormick", role: "Green Space Ranger", color: "#228b22", image: "", description: "El estratega del equipo espacial." },
      { name: "Ashley Hammond", role: "Yellow Space Ranger", color: "#ffd700", image: "", description: "La ingeniera del equipo, experta en tecnología." },
      { name: "Cassie Chan", role: "Pink Space Ranger", color: "#ff69b4", image: "", description: "Luchadora ágil y determinada del equipo espacial." }
    ]
  }
};
