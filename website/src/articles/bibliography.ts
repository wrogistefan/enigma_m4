export const bibliography = [
  {
    id: "p1",
    group: "primary",
    author: "Marian Rejewski",
    title:
      "An Application of the Theory of Permutations in Breaking the Enigma Cipher",
    publication:
      "Applicationes Mathematicae 16(4), 1980, 543–559. DOI: 10.4064/am-16-4-543-559.",
    href: "https://doi.org/10.4064/am-16-4-543-559",
    scan: "https://www.impan.pl/shop/en/publication/transaction/download/product/102945",
  },
  {
    id: "p2",
    group: "primary",
    author: "C. H. O'D. Alexander",
    title: "Cryptographic History of Work on the German Naval Enigma",
    publication:
      "c. 1945. Government Code and Cypher School. The National Archives (UK), HW 25/1. I, III–VI, IX–X.",
    href: "https://www.alanturing.net/turing_archive/archive/b/b01/B01.php",
    scan: "http://www.ellsbury.com/gne/gne-000.htm",
  },
  {
    id: "b1",
    group: "books",
    author: "A. Ray Miller",
    title: "The Cryptographic Mathematics of Enigma",
    publication:
      "2019. National Security Agency, Center for Cryptologic History, Fort George G. Meade.",
    href: "https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo252341/pdf/GOVPUB-D-PURL-gpo252341.pdf",
  },
  {
    id: "a2",
    group: "academic",
    author: "Marek Grajek",
    title:
      "Dawn of Mathematical Cryptology: Probabilists vs Algebraists or Algebraists & Probabilists?",
    publication:
      "2020. Proceedings of the 3rd International Conference on Historical Cryptology, HistoCrypt 2020, 70–76. Linköping University Electronic Press. 72, 74.",
    href: "https://ep.liu.se/ecp/171/010/ecp2020_171_010.pdf",
  },
  {
    id: "i1",
    group: "institutions",
    author: "Lee A. Gladwin",
    title:
      "Alan Turing, Enigma, and the Breaking of German Machine Ciphers in World War II",
    publication:
      "Prologue 29(3), 1997, 202–217. US National Archives and Records Administration.",
    href: "https://www.archives.gov/files/publications/prologue/1997/fall/turing.pdf",
  },
  {
    id: "i2",
    group: "institutions",
    author: "Agencja Wywiadu",
    title: "To oni złamali Enigmę",
    publication: "",
    href: "https://aw.gov.pl/pl/historia/348%2CTo-oni-zlamali-Enigme.html",
  },
  {
    id: "i3",
    group: "institutions",
    author: "The National Museum of Computing",
    title: "The Turing-Welchman Bombe",
    publication: "",
    href: "https://www.tnmoc.org/bombe",
  },
  {
    id: "i4",
    group: "institutions",
    author: "US National Archives and Records Administration",
    title: "New Books: Bletchley Park Visitors' Book",
    publication: "",
    href: "https://www.archives.gov/research/alic/reference/military/bletchley-park-visitors-book.html",
  },
  {
    id: "i5",
    group: "institutions",
    author: "Crypto Museum",
    title: "Enigma M4",
    publication: "",
    href: "https://www.cryptomuseum.com/crypto/enigma/m4/index.htm",
  },
  {
    id: "i6",
    group: "institutions",
    author: "Bletchley Park Trust",
    title: "Sir Francis Harry Hinsley",
    publication: "",
    href: "https://bletchleypark.org.uk/wp-content/uploads/record_attachments/2199.pdf",
  },
  {
    id: "i7",
    group: "institutions",
    author: "UK Parliament",
    title: "75th Anniversary of the Seizure of Enigma Documents from the U-559",
    publication: "2017-10-30. Early Day Motion 476 (2017–19).",
    href: "https://edm.parliament.uk/early-day-motion/50941",
  },
] as const;

export const bibliographyCopy = {
  en: {
    groups: ["Primary Sources", "Books", "Academic Sources", "Institutions"],
    source: "Source",
    scan: "Scan / transcription",
    undated: "Undated; publisher not separately identified where absent.",
    accessed:
      "Accessed 10 December 2026. Page references use printed pagination. Original titles and institutional names are retained for retrieval. B1 is the revised edition.",
    academic:
      "A1: Rejewski's scholarly paper is listed as P1 because it is also participant testimony. These categories overlap; it is not independent corroboration of itself.",
    limits:
      "Source limits: I3's opening reference to Polish success in the 1920s conflicts with P1's 1932–1933 chronology; this article follows P1. P2 groups results by traffic periods: those are not automatically decryption dates. I1 and B1 are not used as exact stepping tutorials. I4's speculative bomba naming story and I7's unquantified lives-saved claim are not adopted. I5's blackout summary is qualified using P2's documented exceptions.",
  },
  pl: {
    groups: ["Źródła pierwotne", "Książki", "Źródła naukowe", "Instytucje"],
    source: "Źródło",
    scan: "Skan / transkrypcja",
    undated: "Brak daty; niewskazany wydawca, jeśli nie podano go oddzielnie.",
    accessed:
      "Dostęp: 10 grudnia 2026. Odsyłacze wskazują numerację drukowaną. Oryginalne tytuły i nazwy instytucji ułatwiają odnalezienie źródeł. B1 to wydanie poprawione.",
    academic:
      "A1: Artykuł naukowy Rejewskiego występuje jako P1, ponieważ jest również świadectwem uczestnika. Kategorie się nakładają; nie jest to niezależne potwierdzenie samego siebie.",
    limits:
      "Ograniczenia źródeł: wzmianka I3 o polskim sukcesie w latach 20. przeczy chronologii 1932–1933 z P1; przyjmujemy P1. P2 porządkuje wyniki według okresów korespondencji, niekoniecznie dat odczytu. I1 i B1 nie służą tu jako dokładne instrukcje przesuwu wirników. Nie przyjmujemy spekulacji I4 o nazwie bomby ani nieokreślonych liczbowo twierdzeń I7 o uratowanym życiu. Skrótowy opis przerwy w I5 uzupełniamy wyjątkami udokumentowanymi w P2.",
  },
  de: {
    groups: [
      "Primärquellen",
      "Bücher",
      "Wissenschaftliche Quellen",
      "Institutionen",
    ],
    source: "Quelle",
    scan: "Scan / Transkription",
    undated:
      "Ohne Datum; Verlag nicht gesondert bezeichnet, soweit nicht angegeben.",
    accessed:
      "Zugriff am 10. Dezember 2026. Seitenangaben beziehen sich auf die gedruckte Zählung. Originaltitel und Institutionsnamen dienen der Auffindbarkeit. B1 ist die überarbeitete Ausgabe.",
    academic:
      "A1: Rejewskis wissenschaftlicher Aufsatz steht als P1, da er zugleich ein Teilnehmerbericht ist. Kategorien überschneiden sich; die Arbeit bestätigt sich nicht unabhängig selbst.",
    limits:
      "Quellengrenzen: I3 nennt eingangs polnische Erfolge in den 1920er Jahren, abweichend von P1 mit 1932–1933; der Artikel folgt P1. P2 ordnet nach Nachrichtenzeiträumen, nicht automatisch nach Entschlüsselungsdaten. I1 und B1 dienen nicht als genaue Fortschaltanleitungen. I4s Vermutung zum Namen Bomba und I7s unbezifferte Aussage über gerettete Leben werden nicht übernommen. I5s Blackout-Zusammenfassung wird durch P2s belegte Ausnahmen eingeschränkt.",
  },
  it: {
    groups: ["Fonti primarie", "Libri", "Fonti accademiche", "Istituzioni"],
    source: "Fonte",
    scan: "Scansione / trascrizione",
    undated:
      "Senza data; editore non identificato separatamente se non indicato.",
    accessed:
      "Accesso: 10 dicembre 2026. I riferimenti usano la paginazione stampata. Titoli e nomi istituzionali originali facilitano la ricerca. B1 è l'edizione riveduta.",
    academic:
      "A1: Il lavoro accademico di Rejewski figura come P1 perché è anche testimonianza di un partecipante. Le categorie si sovrappongono: non è una conferma indipendente di se stesso.",
    limits:
      "Limiti: I3 colloca inizialmente il successo polacco negli anni Venti, in contrasto con il 1932–1933 di P1; seguiamo P1. P2 raggruppa risultati per periodi del traffico, non automaticamente per date di lettura. I1 e B1 non sono istruzioni precise sull'avanzamento. Non adottiamo l'ipotesi I4 sul nome bomba né l'affermazione non quantificata I7 sulle vite salvate. La sintesi del blackout in I5 è precisata con le eccezioni documentate da P2.",
  },
  ja: {
    groups: ["一次資料", "書籍", "学術資料", "機関資料"],
    source: "資料",
    scan: "スキャン・翻刻",
    undated: "日付不明。別記がない場合、刊行者の個別表示なし。",
    accessed:
      "閲覧日：2026年12月10日。ページ番号は印刷上の番号を示す。検索のため原題と機関の原名を保持する。B1は改訂版。",
    academic:
      "A1：レイェフスキの学術論文は当事者の証言でもあるためP1に掲載する。分類は重なり、一つの資料を独立した相互裏づけとは数えない。",
    limits:
      "資料の限界：I3冒頭の1920年代という記述はP1の1932–1933年と異なるため、本稿はP1に従う。P2の通信期間は必ずしも解読日ではない。I1とB1は正確な送り機構の解説には用いない。I4のボンバの命名に関する推測やI7の救命数を定めない主張は採用しない。I5の中断の要約には、P2に記録された例外を補う。",
  },
};
