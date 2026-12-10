import type { Locale } from "../content";
import cryptologists from "../assets/articles/enigma-broken/cryptologists.jpg";
import m3 from "../assets/articles/enigma-broken/m3.png";
import m4 from "../assets/articles/enigma-broken/m4.jpg";
import sheets from "../assets/articles/enigma-broken/sheets.jpg";
import bombe from "../assets/articles/enigma-broken/bombe.jpg";
import licenses from "./media-licenses.json";

export const photos = { cryptologists, m3, m4, sheets, bombe };
export type PhotoId = keyof typeof photos;
export const illustrationIds = [
  "cryptologists",
  "machines",
  "sheets",
  "bombe",
  "timeline",
] as const;
export type IllustrationId = (typeof illustrationIds)[number];
export function isIllustrationId(value: string): value is IllustrationId {
  return illustrationIds.some((id) => id === value);
}
export function mediaLicense(id: PhotoId) {
  const license = licenses.find((item) => item.id === id);
  if (!license) throw new Error(`Missing image rights record: ${id}`);
  return license;
}

interface MediaCopy {
  source: string;
  changes: string;
  acknowledgement: string;
  captions: Record<IllustrationId, string>;
  alt: Record<PhotoId, string>;
  timelineTitle: string;
  timelineDates: string[];
  timelineEvents: [string, string][];
  diagramCredit: string;
}

export const mediaCopy: Record<Locale, MediaCopy> = {
  en: {
    source: "Source",
    changes:
      "Resized WebP delivery copy; no additional crop or retouching. Image license retained.",
    acknowledgement: "Acknowledgement: Bombe Rebuild Project volunteers.",
    captions: {
      cryptologists:
        "An archival photograph of the three cryptologists. From left: Henryk Zygalski, Jerzy Różycki and Marian Rejewski. Photographer unknown.",
      machines:
        "Museum photographs: a three-rotor Enigma in Vienna and a naval M4 at the Mémorial de Caen. M4 added a stationary fourth rotor alongside three moving rotors; these photographs are not to a common scale.",
      sheets:
        "A modern demonstration of perforated sheets at Bletchley Park, photographed by Toby Oxborrow. These are demonstration materials, not surviving wartime originals.",
      bombe:
        "The British Bombe Rebuild Project: a modern reconstruction with its internal wiring exposed. This is not a surviving wartime machine.",
      timeline:
        "An educational timeline of Shark access, not a proportionally scaled chart. Isolated successes, delayed readings and changing methods qualify the apparent blackout and recovery.",
    },
    alt: {
      cryptologists:
        "Black-and-white group photograph: Zygalski on the left, Różycki in the centre and Rejewski on the right, standing on a tree-lined path.",
      m3: "Three-rotor Enigma in an open wooden case at the Vienna Technical Museum, with its keyboard, rotor windows and plugboard visible.",
      m4: "Naval M4 in a museum display at Caen, with four rotor windows above the keyboard and a plugboard on the front.",
      sheets:
        "Overlaid perforated demonstration sheets in a glass display case; aligned holes illustrate how possible settings could be narrowed.",
      bombe:
        "A large reconstruction of a British bombe, shown from an open side with dense wiring and rows of electrical components.",
    },
    timelineTitle: "Shark: access changed over time",
    timelineDates: [
      "1 February 1942",
      "December 1942",
      "10 March 1943",
      "Later in 1943",
    ],
    timelineEvents: [
      [
        "Routine access lost",
        "A separate four-wheel key created a new practical challenge; Dolphin remained accessible.",
      ],
      [
        "Access regained",
        "Captured short-signal material and continuing analytical work reopened the traffic.",
      ],
      [
        "Another procedure change",
        "A new weather codebook removed an important crib source; other short signals helped.",
      ],
      [
        "Greater capacity",
        "More four-wheel bombe capacity and revised methods improved access, without making every key readable.",
      ],
    ],
    diagramCredit:
      "Enigma.edu.pl · AI-assisted educational diagram in HTML/CSS · MIT project license.",
  },
  pl: {
    source: "Źródło",
    changes:
      "Wersja WebP o zmniejszonych wymiarach; bez dodatkowego kadrowania i retuszu. Zachowano licencję obrazu.",
    acknowledgement: "Podziękowanie: wolontariusze Bombe Rebuild Project.",
    captions: {
      cryptologists:
        "Archiwalna fotografia trzech kryptologów. Od lewej: Henryk Zygalski, Jerzy Różycki i Marian Rejewski. Fotograf nieznany.",
      machines:
        "Fotografie muzealne: trzywirnikowa Enigma w Wiedniu i morska M4 w Mémorial de Caen. M4 miała dodatkowy nieruchomy czwarty wirnik obok trzech ruchomych; zdjęcia nie zachowują wspólnej skali.",
      sheets:
        "Współczesna demonstracja perforowanych płacht w Bletchley Park, sfotografowana przez Toby’ego Oxborrowa. To materiały demonstracyjne, nie zachowane oryginały z czasu wojny.",
      bombe:
        "Brytyjski Bombe Rebuild Project: współczesna rekonstrukcja z odsłoniętymi połączeniami wewnętrznymi. Nie jest to zachowana maszyna z okresu wojny.",
      timeline:
        "Dydaktyczna oś dostępu do Shark, bez proporcjonalnej skali czasu. Pojedyncze sukcesy, opóźnione odczyty i zmiany metod uzupełniają obraz przerwy i odzyskania dostępu.",
    },
    alt: {
      cryptologists:
        "Czarno-białe zdjęcie grupowe: Zygalski po lewej, Różycki w środku i Rejewski po prawej, stojący na alejce wśród drzew.",
      m3: "Trzywirnikowa Enigma w otwartej drewnianej skrzynce w wiedeńskim muzeum techniki; widoczne klawiatura, okienka wirników i łącznica wtyczkowa.",
      m4: "Morska M4 na ekspozycji w Caen, z czterema okienkami wirników nad klawiaturą i łącznicą wtyczkową z przodu.",
      sheets:
        "Nałożone perforowane płachty demonstracyjne w gablocie; pokrywające się otwory ilustrują zawężanie możliwych ustawień.",
      bombe:
        "Duża rekonstrukcja brytyjskiej bomby widoczna od otwartej strony, z gęstą siecią przewodów i rzędami elementów elektrycznych.",
    },
    timelineTitle: "Shark: dostęp zmieniał się w czasie",
    timelineDates: [
      "1 lutego 1942",
      "Grudzień 1942",
      "10 marca 1943",
      "Dalsza część 1943 roku",
    ],
    timelineEvents: [
      [
        "Utrata rutynowego dostępu",
        "Oddzielny klucz czterowirnikowy stworzył nowe wyzwanie praktyczne; Dolphin pozostał dostępny.",
      ],
      [
        "Odzyskanie dostępu",
        "Zdobyte materiały krótkich sygnałów i ciągła praca analityczna ponownie otworzyły korespondencję.",
      ],
      [
        "Kolejna zmiana procedury",
        "Nowa książka kodowa pogody usunęła ważne źródło cribów; pomogły inne krótkie sygnały.",
      ],
      [
        "Większe możliwości",
        "Rosnące możliwości bomb czterowirnikowych i nowe metody poprawiły dostęp, ale nie zapewniały odczytu każdego klucza.",
      ],
    ],
    diagramCredit:
      "Enigma.edu.pl · dydaktyczny schemat HTML/CSS wspomagany AI · projektowa licencja MIT.",
  },
  de: {
    source: "Quelle",
    changes:
      "Verkleinerte WebP-Ausgabe; kein zusätzlicher Zuschnitt oder Retusche. Bildlizenz beibehalten.",
    acknowledgement: "Dank an die Freiwilligen des Bombe Rebuild Project.",
    captions: {
      cryptologists:
        "Archivfotografie der drei Kryptologen. Von links: Henryk Zygalski, Jerzy Różycki und Marian Rejewski. Fotograf unbekannt.",
      machines:
        "Museumsaufnahmen: eine Dreiwalzen-Enigma in Wien und eine Marine-M4 im Mémorial de Caen. M4 ergänzte neben drei beweglichen Walzen eine unbewegliche vierte; die Fotos haben keinen gemeinsamen Maßstab.",
      sheets:
        "Moderne Vorführung von Lochblättern in Bletchley Park, fotografiert von Toby Oxborrow. Dies sind Demonstrationsmaterialien, keine erhaltenen Kriegsoriginale.",
      bombe:
        "Das britische Bombe Rebuild Project: eine moderne Rekonstruktion mit offener innerer Verdrahtung. Keine erhaltene Kriegsmaschine.",
      timeline:
        "Lehrzeitleiste zum Shark-Zugang ohne proportionalen Zeitmaßstab. Einzelne Erfolge, verspätete Lesungen und wechselnde Methoden ergänzen das Bild von Unterbrechung und Wiederherstellung.",
    },
    alt: {
      cryptologists:
        "Schwarzweiß-Gruppenfoto: Zygalski links, Różycki in der Mitte und Rejewski rechts auf einem baumgesäumten Weg.",
      m3: "Dreiwalzen-Enigma im geöffneten Holzkasten im Technischen Museum Wien; Tastatur, Walzenfenster und Steckerbrett sind sichtbar.",
      m4: "Marine-M4 in einer Ausstellung in Caen, mit vier Walzenfenstern über der Tastatur und einem Steckerbrett vorn.",
      sheets:
        "Übereinandergelegte Demonstrations-Lochblätter in einer Glasvitrine; deckungsgleiche Löcher veranschaulichen die Eingrenzung möglicher Einstellungen.",
      bombe:
        "Großer Nachbau einer britischen Bombe von einer offenen Seite mit dichter Verdrahtung und Reihen elektrischer Bauteile.",
    },
    timelineTitle: "Shark: Zugang im Wandel",
    timelineDates: [
      "1. Februar 1942",
      "Dezember 1942",
      "10. März 1943",
      "Im weiteren Jahr 1943",
    ],
    timelineEvents: [
      [
        "Regelmäßiger Zugang verloren",
        "Ein eigener Vierwalzenschlüssel schuf neue praktische Schwierigkeiten; Dolphin blieb zugänglich.",
      ],
      [
        "Zugang wiederhergestellt",
        "Erbeutete Kurzsignalunterlagen und fortgesetzte Analyse erschlossen den Verkehr erneut.",
      ],
      [
        "Erneute Verfahrensänderung",
        "Ein neues Wettercodebuch beseitigte eine wichtige Crib-Quelle; andere Kurzsignale halfen.",
      ],
      [
        "Größere Kapazität",
        "Mehr Vierwalzen-Bomben und angepasste Methoden verbesserten den Zugang, ohne jeden Schlüssel lesbar zu machen.",
      ],
    ],
    diagramCredit:
      "Enigma.edu.pl · KI-unterstützte Lehrgrafik in HTML/CSS · MIT-Projektlizenz.",
  },
  it: {
    source: "Fonte",
    changes:
      "Copia WebP ridimensionata; nessun ulteriore ritaglio o ritocco. Licenza dell'immagine mantenuta.",
    acknowledgement: "Ringraziamento ai volontari del Bombe Rebuild Project.",
    captions: {
      cryptologists:
        "Fotografia d'archivio dei tre crittologi. Da sinistra: Henryk Zygalski, Jerzy Różycki e Marian Rejewski. Fotografo sconosciuto.",
      machines:
        "Fotografie museali: un'Enigma a tre rotori a Vienna e una M4 navale al Mémorial de Caen. La M4 aggiungeva un quarto rotore fermo accanto ai tre mobili; le fotografie non sono nella stessa scala.",
      sheets:
        "Dimostrazione moderna di fogli perforati a Bletchley Park, fotografata da Toby Oxborrow. Sono materiali dimostrativi, non originali sopravvissuti alla guerra.",
      bombe:
        "Il britannico Bombe Rebuild Project: ricostruzione moderna con il cablaggio interno esposto. Non è una macchina originale della guerra.",
      timeline:
        "Cronologia didattica dell'accesso a Shark, senza scala temporale proporzionale. Successi isolati, letture tardive e metodi mutevoli precisano il quadro dell'interruzione e del recupero.",
    },
    alt: {
      cryptologists:
        "Foto di gruppo in bianco e nero: Zygalski a sinistra, Różycki al centro e Rejewski a destra, su un sentiero alberato.",
      m3: "Enigma a tre rotori in una custodia di legno aperta al museo tecnico di Vienna; visibili tastiera, finestrelle dei rotori e pannello a spine.",
      m4: "M4 navale esposta a Caen, con quattro finestrelle dei rotori sopra la tastiera e pannello a spine anteriore.",
      sheets:
        "Fogli perforati dimostrativi sovrapposti in una vetrina; i fori allineati illustrano la riduzione delle impostazioni possibili.",
      bombe:
        "Grande ricostruzione di una bombe britannica, vista da un lato aperto con fitti cavi e file di componenti elettrici.",
    },
    timelineTitle: "Shark: l'accesso cambiava nel tempo",
    timelineDates: [
      "1º febbraio 1942",
      "Dicembre 1942",
      "10 marzo 1943",
      "Più avanti nel 1943",
    ],
    timelineEvents: [
      [
        "Accesso ordinario perduto",
        "Una chiave separata a quattro rotori creò una nuova sfida pratica; Dolphin restava accessibile.",
      ],
      [
        "Accesso recuperato",
        "Materiali catturati sui segnali brevi e analisi continuativa riaprirono il traffico.",
      ],
      [
        "Un altro cambio di procedura",
        "Un nuovo libro meteorologico eliminò una fonte importante di crib; altri segnali brevi aiutarono.",
      ],
      [
        "Capacità maggiore",
        "Più bombe a quattro rotori e metodi riveduti migliorarono l'accesso, senza rendere leggibile ogni chiave.",
      ],
    ],
    diagramCredit:
      "Enigma.edu.pl · diagramma didattico HTML/CSS assistito dall'AI · licenza MIT del progetto.",
  },
  ja: {
    source: "出典",
    changes:
      "縮小したWebP配信用画像。追加の切り抜き・修整なし。元の画像ライセンスを保持。",
    acknowledgement:
      "Bombe Rebuild Projectのボランティアの皆様に謝意を表します。",
    captions: {
      cryptologists:
        "3人の暗号学者の資料写真。左からヘンリク・ジガルスキ、イェジ・ルジツキ、マリアン・レイェフスキ。撮影者不明。",
      machines:
        "博物館の写真：ウィーンの3ローター型エニグマと、Mémorial de Caenの海軍M4。M4は動く3個に加えて動かない第4ローターを備えた。写真の縮尺は共通ではない。",
      sheets:
        "Toby Oxborrowが撮影した、ブレッチリー・パークの穴あきシートの現代の実演。戦時の現存原物ではなく、実演用の資料である。",
      bombe:
        "英国のBombe Rebuild Projectによる現代の復元機。内部配線が見える。戦時から現存する機械ではない。",
      timeline:
        "Sharkへのアクセスを説明する教育用年表。時間の長さは比例していない。個別の成功、遅れた解読、方法の変更を考慮する必要がある。",
    },
    alt: {
      cryptologists:
        "並木道に立つ3人の白黒集合写真。左にジガルスキ、中央にルジツキ、右にレイェフスキ。",
      m3: "ウィーンの技術博物館にある、木箱を開いた3ローター型エニグマ。キーボード、ローター窓、プラグボードが見える。",
      m4: "カーンの博物館展示にある海軍M4。キーボード上に4つのローター窓、前面にプラグボードがある。",
      sheets:
        "ガラスケースの中で重ねられた穴あきシートの実演用資料。重なる穴が設定候補を絞る方法を示す。",
      bombe:
        "英国のボンブの大型復元機。開いた側面から多数の配線と電気部品の列が見える。",
    },
    timelineTitle: "Shark：時期によって変わるアクセス",
    timelineDates: [
      "1942年2月1日",
      "1942年12月",
      "1943年3月10日",
      "1943年のその後",
    ],
    timelineEvents: [
      [
        "通常のアクセスを喪失",
        "独立した4ローターの鍵が新しい実務上の課題を生んだ。Dolphinは引き続き読めた。",
      ],
      [
        "アクセスが回復",
        "回収した短縮信号の資料と継続的な分析が、再び通信を読む道を開いた。",
      ],
      [
        "さらに手順が変更",
        "新しい気象符号書で重要なクリブ供給源が失われた。他の短縮信号が役立った。",
      ],
      [
        "処理能力が拡大",
        "4ローターボンブの増加と方法の改良でアクセスは改善したが、すべての鍵を解けるわけではなかった。",
      ],
    ],
    diagramCredit:
      "Enigma.edu.pl・AI支援によるHTML/CSSの教育図・プロジェクトのMITライセンス。",
  },
};
