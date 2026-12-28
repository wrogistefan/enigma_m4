import type { Locale } from "../../content";
import { mediaCopy } from "../media";

export const reviewMediaIds = [
  "cryptologists",
  "rotor-photo",
  "rotation",
  "ring",
  "rejewski-portrait",
  "alphabet-rings",
  "m4-windows",
] as const;
export type ReviewMediaId = (typeof reviewMediaIds)[number];
export const isReviewMediaId = (id: string): id is ReviewMediaId =>
  reviewMediaIds.some((value) => value === id);

interface Copy {
  rotorAlt: string;
  rotorCaption: string;
  rotationAlt: string;
  rotationCaption: string;
  ringAlt: string;
  ringCaption: string;
  before: string;
  after: string;
  ringBefore: string;
  ringAfter: string;
  diagramCredit: string;
}

const localized: Record<Locale, Copy> = {
  en: {
    rotorAlt:
      "A rotor photographed from its contact side: 26 projecting pins surround the hub marked VI; the toothed disc and outer finger grooves are visible.",
    rotorCaption:
      "Museum photograph of rotor VI, displayed at Bletchley Park. The projecting contacts connect it to the neighbouring component. The visible ratchet teeth must not be confused with the turnover notches on the alphabet ring.",
    rotationAlt:
      "Two schematic rotor views. After one step the letter at the fixed reference changes from A to B. The ring, core marker and three coloured paths all rotate together; the paths keep their shapes.",
    rotationCaption:
      "Rotation changes orientation, not internal wiring. Both ends of each highlighted path move with the core. Only three illustrative connections are shown; this is neither historical wiring nor a physical cross-section. The top arrow is a fixed reference for the window.",
    ringAlt:
      "Two schematic views with A at the same fixed window reference. The alphabet ring stays in place while the core marker and three illustrative paths have a different orientation relative to it.",
    ringCaption:
      "Window position and ring setting are different information. Here the same window letter A accompanies two core orientations relative to the marked ring. These are configuration comparisons, not two successive keypresses. Geometry and three highlighted connections are illustrative.",
    before: "Before · A",
    after: "After one step · B",
    ringBefore: "Window A · first setting",
    ringAfter: "Window A · changed ring setting",
    diagramCredit:
      "Enigma.edu.pl · original AI-assisted educational SVG · project MIT license.",
  },
  pl: {
    rotorAlt:
      "Wirnik od strony styków: 26 wystających pinów otacza piastę z oznaczeniem VI; widać tarczę z zębami i zewnętrzne zagłębienia do obracania palcami.",
    rotorCaption:
      "Fotografia muzealna wirnika VI wystawionego w Bletchley Park. Wystające styki łączą go z sąsiednim elementem. Widocznych zębów zapadkowych nie należy mylić z wycięciami przekazania ruchu na pierścieniu oznaczeń.",
    rotationAlt:
      "Dwa schematyczne widoki wirnika. Po jednym kroku litera przy stałym punkcie odniesienia zmienia się z A na B. Pierścień, znacznik rdzenia i trzy kolorowe połączenia obracają się razem; połączenia zachowują kształt.",
    rotationCaption:
      "Obrót zmienia położenie, a nie okablowanie wewnętrzne. Oba końce wyróżnionego połączenia przesuwają się wraz z rdzeniem. Pokazano tylko trzy przykładowe połączenia: nie jest to historyczne okablowanie ani fizyczny przekrój. Strzałka u góry jest stałym odniesieniem dla okienka.",
    ringAlt:
      "Dwa schematy z literą A przy tym samym stałym odniesieniu okienka. Pierścień oznaczeń pozostaje na miejscu, a znacznik rdzenia i trzy przykładowe połączenia mają inną orientację względem niego.",
    ringCaption:
      "Pozycja okienka i ustawienie pierścienia to różne informacje. Tej samej literze A odpowiadają tu dwa położenia rdzenia względem pierścienia oznaczeń. Porównujemy konfiguracje, a nie dwa kolejne naciśnięcia klawisza. Geometria i trzy wyróżnione połączenia są umowne.",
    before: "Przed obrotem · A",
    after: "Po jednym kroku · B",
    ringBefore: "Okienko A · pierwsze ustawienie",
    ringAfter: "Okienko A · zmieniony pierścień",
    diagramCredit:
      "Enigma.edu.pl · autorski schemat edukacyjny SVG przygotowany z pomocą AI · licencja MIT projektu.",
  },
  de: {
    rotorAlt:
      "Kontaktseite einer Walze: 26 hervorstehende Stifte umgeben die mit VI markierte Nabe; Zahnscheibe und äußere Griffmulden sind sichtbar.",
    rotorCaption:
      "Museumsfotografie der in Bletchley Park ausgestellten Walze VI. Die hervorstehenden Kontakte verbinden sie mit dem Nachbarelement. Die sichtbaren Schaltrad-Zähne sind nicht mit den Übertragskerben am Buchstabenring zu verwechseln.",
    rotationAlt:
      "Zwei schematische Walzenansichten. Nach einem Schritt wechselt der Buchstabe an der festen Referenz von A zu B. Ring, Kernmarkierung und drei farbige Verbindungen drehen sich gemeinsam; die Verbindungen behalten ihre Form.",
    rotationCaption:
      "Die Drehung ändert die Orientierung, nicht die interne Verdrahtung. Beide Enden jeder hervorgehobenen Verbindung bewegen sich mit dem Kern. Gezeigt sind nur drei Beispielverbindungen, keine historische Verdrahtung und kein physischer Querschnitt. Der obere Pfeil dient als feste Fensterreferenz.",
    ringAlt:
      "Zwei Schemata mit A an derselben festen Fensterreferenz. Der Buchstabenring bleibt stehen, während Kernmarkierung und drei Beispielverbindungen relativ dazu anders ausgerichtet sind.",
    ringCaption:
      "Fensterposition und Ringstellung sind unterschiedliche Angaben. Zum gleichen Fensterbuchstaben A gehören hier zwei Ausrichtungen des Kerns zum Buchstabenring. Verglichen werden Konfigurationen, nicht zwei aufeinanderfolgende Tastenanschläge. Geometrie und drei Verbindungen sind schematisch.",
    before: "Vorher · A",
    after: "Nach einem Schritt · B",
    ringBefore: "Fenster A · erste Einstellung",
    ringAfter: "Fenster A · andere Ringstellung",
    diagramCredit:
      "Enigma.edu.pl · eigenes KI-unterstütztes SVG-Lehrschema · MIT-Projektlizenz.",
  },
  it: {
    rotorAlt:
      "Lato dei contatti di un rotore: 26 perni sporgenti circondano il mozzo marcato VI; sono visibili il disco dentato e gli incavi esterni per le dita.",
    rotorCaption:
      "Fotografia museale del rotore VI esposto a Bletchley Park. I contatti sporgenti lo collegano al componente vicino. I denti del cricchetto visibili non vanno confusi con le tacche di avanzamento sull'anello alfabetico.",
    rotationAlt:
      "Due viste schematiche del rotore. Dopo un passo la lettera al riferimento fisso cambia da A a B. Anello, indicatore del nucleo e tre collegamenti colorati ruotano insieme; i collegamenti mantengono la propria forma.",
    rotationCaption:
      "La rotazione cambia l'orientamento, non il cablaggio interno. Entrambe le estremità di ogni collegamento evidenziato si muovono con il nucleo. Sono mostrati solo tre collegamenti illustrativi: non è un cablaggio storico né una sezione fisica. La freccia in alto è il riferimento fisso della finestrella.",
    ringAlt:
      "Due schemi con A allo stesso riferimento fisso della finestrella. L'anello alfabetico resta fermo, mentre l'indicatore del nucleo e tre collegamenti illustrativi hanno un orientamento diverso rispetto ad esso.",
    ringCaption:
      "Posizione della finestrella e regolazione dell'anello sono informazioni distinte. Qui la stessa lettera A corrisponde a due orientamenti del nucleo rispetto all'anello alfabetico. Si confrontano configurazioni, non due pressioni consecutive. Geometria e tre collegamenti sono illustrativi.",
    before: "Prima · A",
    after: "Dopo un passo · B",
    ringBefore: "Finestrella A · prima regolazione",
    ringAfter: "Finestrella A · anello regolato",
    diagramCredit:
      "Enigma.edu.pl · schema educativo SVG originale assistito dall'AI · licenza MIT del progetto.",
  },
  ja: {
    rotorAlt:
      "ローターの接点側。VIと記された軸の周りに26本の突き出したピンがあり、歯のある円盤と外周の指掛けが見える。",
    rotorCaption:
      "ブレッチリー・パークに展示されたローターVIの博物館写真。突き出した接点が隣の部品につながる。写真に見えるラチェットの歯と、文字リングの繰り上げ用切り欠きは別のものである。",
    rotationAlt:
      "ローターの概念図2枚。1ステップ後、固定された基準位置の文字がAからBに変わる。リング、芯の印、色付きの3本の接続は一緒に回転し、接続の形は変わらない。",
    rotationCaption:
      "回転で変わるのは向きであり、内部配線ではない。強調した接続の両端は芯と共に動く。3本の接続は説明用の例で、歴史上の配線や実物の断面ではない。上の矢印は窓の固定基準を示す。",
    ringAlt:
      "固定した窓の基準に同じAを示す2枚の概念図。文字リングの位置は同じだが、芯の印と説明用の3本の接続はリングに対して異なる向きにある。",
    ringCaption:
      "窓の位置とリング設定は別の情報である。同じ窓文字Aでも、文字リングに対する芯の向きは異なり得る。これは設定の比較であり、連続する2回のキー入力ではない。形状と3本の接続は説明用の模式表現である。",
    before: "回転前・A",
    after: "1ステップ後・B",
    ringBefore: "窓A・最初の設定",
    ringAfter: "窓A・リング設定を変更",
    diagramCredit:
      "Enigma.edu.pl・AI支援で作成した独自のSVG教育図・プロジェクトのMITライセンス。",
  },
};

export function reviewMediaCopy(locale: Locale) {
  return { ...mediaCopy[locale], ...localized[locale] };
}

export const extraPhotos: Record<
  Locale,
  Record<
    "rejewski-portrait" | "alphabet-rings" | "m4-windows",
    { alt: string; caption: string }
  >
> = {
  en: {
    "rejewski-portrait": {
      alt: "Black-and-white portrait of a young Marian Rejewski in a suit and tie, looking slightly to the side.",
      caption:
        "Archival portrait of Marian Rejewski from his daughter's private collection, courtesy of Janina Sylwestrzak. Photographer unknown. The source describes the date as probably 1932; this remains approximate. The small original is shown without enlargement.",
    },
    "alphabet-rings": {
      alt: "Close-up of three rotors mounted side by side, with lettered alphabet rings beside the metal finger wheels.",
      caption:
        "Modern photograph of installed rotors and their alphabet rings, by TedColes. The visible letters belong to the outer marked rings; this view does not reveal the internal wiring or determine the ring settings.",
    },
    "m4-windows": {
      alt: "Four Enigma M4 rotor windows show R, D, K and P from left to right, with finger wheels protruding through the lid.",
      caption:
        "Modern photograph of M4's four rotor windows. From the operator's left to right they show RDKP. Four visible windows do not mean four automatically stepping rotors; the Greek rotor is set manually.",
    },
  },
  pl: {
    "rejewski-portrait": {
      alt: "Czarno-biały portret młodego Mariana Rejewskiego w garniturze i krawacie, patrzącego lekko w bok.",
      caption:
        "Archiwalny portret Mariana Rejewskiego z prywatnego zbioru jego córki, udostępniony dzięki uprzejmości Janiny Sylwestrzak. Fotograf nieznany. Źródło datuje zdjęcie prawdopodobnie na 1932 rok; data pozostaje przybliżona. Mały oryginał pokazujemy bez powiększania.",
    },
    "alphabet-rings": {
      alt: "Zbliżenie trzech zamontowanych obok siebie wirników z literami na pierścieniach obok metalowych kółek do obracania.",
      caption:
        "Współczesne zdjęcie zamontowanych wirników i pierścieni oznaczeń, autorstwa TedColes. Widoczne litery należą do zewnętrznych pierścieni; ten widok nie pokazuje wewnętrznego okablowania ani nie wyznacza ustawień pierścieni.",
    },
    "m4-windows": {
      alt: "Cztery okienka wirników Enigmy M4 pokazują od lewej R, D, K i P; kółka do obracania wystają przez pokrywę.",
      caption:
        "Współczesne zdjęcie czterech okienek M4. Od lewej do prawej z perspektywy operatora widać RDKP. Cztery okienka nie oznaczają czterech wirników przesuwanych automatycznie; wirnik grecki ustawia się ręcznie.",
    },
  },
  de: {
    "rejewski-portrait": {
      alt: "Schwarzweißporträt des jungen Marian Rejewski im Anzug mit Krawatte, leicht zur Seite blickend.",
      caption:
        "Archivporträt von Marian Rejewski aus der Privatsammlung seiner Tochter, mit freundlicher Genehmigung von Janina Sylwestrzak. Fotograf unbekannt. Die Quelle nennt vermutlich 1932; die Datierung bleibt ungefähr. Das kleine Original wird nicht vergrößert.",
    },
    "alphabet-rings": {
      alt: "Nahaufnahme dreier nebeneinander eingesetzter Walzen mit Buchstabenringen neben den metallenen Griffscheiben.",
      caption:
        "Moderne Fotografie eingesetzter Walzen und ihrer Buchstabenringe von TedColes. Die sichtbaren Buchstaben gehören zu den äußeren Ringen; die interne Verdrahtung und die Ringstellungen lassen sich daraus nicht ablesen.",
    },
    "m4-windows": {
      alt: "Vier Walzenfenster der Enigma M4 zeigen von links R, D, K und P; die Griffscheiben ragen durch den Deckel.",
      caption:
        "Moderne Fotografie der vier M4-Walzenfenster. Aus Bedienersicht ist von links nach rechts RDKP zu lesen. Vier Fenster bedeuten nicht vier automatisch fortgeschaltete Walzen; die griechische Walze wird von Hand eingestellt.",
    },
  },
  it: {
    "rejewski-portrait": {
      alt: "Ritratto in bianco e nero del giovane Marian Rejewski in abito e cravatta, con lo sguardo leggermente di lato.",
      caption:
        "Ritratto d'archivio di Marian Rejewski dalla raccolta privata della figlia, per gentile concessione di Janina Sylwestrzak. Fotografo sconosciuto. La fonte indica probabilmente il 1932; la data resta approssimativa. Il piccolo originale è mostrato senza ingrandimento.",
    },
    "alphabet-rings": {
      alt: "Primo piano di tre rotori montati affiancati, con gli anelli alfabetici accanto alle ruote metalliche per la regolazione manuale.",
      caption:
        "Fotografia moderna dei rotori montati e degli anelli alfabetici, di TedColes. Le lettere visibili appartengono agli anelli esterni; questa vista non mostra il cablaggio interno e non determina le regolazioni degli anelli.",
    },
    "m4-windows": {
      alt: "Quattro finestrelle dei rotori dell'Enigma M4 mostrano da sinistra R, D, K e P; le ruote manuali sporgono dal coperchio.",
      caption:
        "Fotografia moderna delle quattro finestrelle della M4. Da sinistra a destra, dal punto di vista dell'operatore, si legge RDKP. Quattro finestrelle non significano quattro rotori ad avanzamento automatico: il rotore greco si regola a mano.",
    },
  },
  ja: {
    "rejewski-portrait": {
      alt: "スーツとネクタイ姿で少し横を向く、若いマリアン・レイェフスキの白黒肖像写真。",
      caption:
        "娘の個人コレクションにあるマリアン・レイェフスキの資料写真。ヤニナ・シルヴェストシャクの厚意による。撮影者不明。出典はおそらく1932年としており、年代は概算である。小さな原画像を拡大せずに表示する。",
    },
    "alphabet-rings": {
      alt: "並べて取り付けられた3個のローターの接写。金属の指掛け円盤の横に文字リングが見える。",
      caption:
        "TedColesによる、取り付けられたローターと文字リングの現代の写真。見える文字は外側のリングのものである。内部配線やリング設定は、この写真からは分からない。",
    },
    "m4-windows": {
      alt: "エニグマM4の4つのローター窓に左からR、D、K、Pが見え、蓋から指掛けが突き出している。",
      caption:
        "M4の4つのローター窓の現代の写真。操作する人から見て左から右へRDKPと読める。4つの窓があっても、4個すべてが自動で進むわけではない。ギリシャ文字ローターは手で設定する。",
    },
  },
};
