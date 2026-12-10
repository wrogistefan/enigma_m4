import type { Locale } from "../content";

interface DiscoveryCopy {
  eyebrow: string;
  heading: string;
  intro: string;
  learn: string;
  articles: string;
  simulator: string;
  project: string;
  latest: string;
  foundations: string;
  readArticle: string;
  openLesson: string;
  lessonDescription: string;
  articleDescription: string;
  topics: string[];
  reading: string;
  continueReading: string;
  browse: string;
  homeDescription: string;
}

export const discovery: Record<Locale, DiscoveryCopy> = {
  en: {
    eyebrow: "Enigma · History and cryptography",
    heading: "Understand the machine. Discover the story.",
    intro:
      "Start with a guided lesson or explore the history of codebreaking. Read, follow the evidence and try the ideas for yourself.",
    learn: "Learn",
    articles: "Articles",
    simulator: "Simulator",
    project: "The project",
    latest: "New articles",
    foundations: "Start learning",
    readArticle: "Read the article",
    openLesson: "Open the lesson",
    lessonDescription:
      "A guided introduction with diagrams, worked examples and exercises. No prior knowledge of cryptography needed.",
    articleDescription:
      "What did it mean to break Enigma—and why did the work have to continue? The first article in our historical series.",
    topics: ["Signal path", "Machine settings", "Exercises"],
    reading: "Read and learn",
    continueReading: "Keep exploring",
    browse: "All articles and lessons",
    homeDescription:
      "Return to the reading selection and choose your next topic.",
  },
  pl: {
    eyebrow: "Enigma · Historia i kryptografia",
    heading: "Zrozum maszynę. Poznaj jej historię.",
    intro:
      "Zacznij od lekcji z przykładami lub poznaj historię łamania szyfrów. Czytaj, sprawdzaj źródła i samodzielnie wypróbuj poznane zasady.",
    learn: "Nauka",
    articles: "Artykuły",
    simulator: "Symulator",
    project: "Projekt",
    latest: "Nowe artykuły",
    foundations: "Zacznij naukę",
    readArticle: "Czytaj artykuł",
    openLesson: "Przejdź do lekcji",
    lessonDescription:
      "Wprowadzenie ze schematami, rozwiązanymi przykładami i ćwiczeniami. Nie wymaga wcześniejszej znajomości kryptografii.",
    articleDescription:
      "Co oznaczało złamanie Enigmy i dlaczego pracę trzeba było kontynuować? Pierwszy artykuł z naszej serii historycznej.",
    topics: ["Droga sygnału", "Ustawienia maszyny", "Ćwiczenia"],
    reading: "Czytaj i poznawaj",
    continueReading: "Poznawaj dalej",
    browse: "Wszystkie artykuły i lekcje",
    homeDescription: "Wróć do wyboru materiałów i znajdź kolejny temat.",
  },
  de: {
    eyebrow: "Enigma · Geschichte und Kryptografie",
    heading: "Die Maschine verstehen. Ihre Geschichte entdecken.",
    intro:
      "Beginnen Sie mit einer angeleiteten Lektion oder erkunden Sie die Geschichte der Entzifferung. Lesen Sie, prüfen Sie die Quellen und erproben Sie die Grundlagen selbst.",
    learn: "Lernen",
    articles: "Artikel",
    simulator: "Simulator",
    project: "Das Projekt",
    latest: "Neue Artikel",
    foundations: "Mit dem Lernen beginnen",
    readArticle: "Artikel lesen",
    openLesson: "Lektion öffnen",
    lessonDescription:
      "Eine Einführung mit Schaubildern, durchgerechneten Beispielen und Übungen. Vorkenntnisse in Kryptografie sind nicht erforderlich.",
    articleDescription:
      "Was bedeutete es, Enigma zu brechen, und warum musste die Arbeit weitergehen? Der erste Artikel unserer historischen Reihe.",
    topics: ["Signalweg", "Maschineneinstellungen", "Übungen"],
    reading: "Lesen und lernen",
    continueReading: "Weiter entdecken",
    browse: "Alle Artikel und Lektionen",
    homeDescription: "Zurück zur Leseauswahl und zum nächsten Thema.",
  },
  it: {
    eyebrow: "Enigma · Storia e crittografia",
    heading: "Comprendi la macchina. Scopri la sua storia.",
    intro:
      "Inizia con una lezione guidata o esplora la storia della decifrazione. Leggi, consulta le fonti e metti alla prova ciò che impari.",
    learn: "Impara",
    articles: "Articoli",
    simulator: "Simulatore",
    project: "Il progetto",
    latest: "Nuovi articoli",
    foundations: "Inizia a imparare",
    readArticle: "Leggi l’articolo",
    openLesson: "Apri la lezione",
    lessonDescription:
      "Un’introduzione guidata con schemi, esempi svolti ed esercizi. Non richiede conoscenze preliminari di crittografia.",
    articleDescription:
      "Che cosa significava violare Enigma e perché il lavoro doveva continuare? Il primo articolo della nostra serie storica.",
    topics: ["Percorso del segnale", "Impostazioni", "Esercizi"],
    reading: "Leggi e impara",
    continueReading: "Continua a esplorare",
    browse: "Tutti gli articoli e le lezioni",
    homeDescription:
      "Torna alla selezione dei contenuti e scegli il prossimo argomento.",
  },
  ja: {
    eyebrow: "Enigma · 歴史と暗号",
    heading: "仕組みを理解し、歴史を知る。",
    intro:
      "基礎レッスンから始めることも、暗号解読の歴史を読むこともできます。資料を確かめ、自分で試しながら学びましょう。",
    learn: "学ぶ",
    articles: "記事",
    simulator: "シミュレーター",
    project: "プロジェクト",
    latest: "新着記事",
    foundations: "学習を始める",
    readArticle: "記事を読む",
    openLesson: "レッスンを開く",
    lessonDescription:
      "図解、解説付きの例題、練習問題で学ぶ入門レッスンです。暗号の予備知識は必要ありません。",
    articleDescription:
      "Enigmaを「解読する」とは何を意味し、なぜ作業を続ける必要があったのでしょうか。歴史シリーズの第1回です。",
    topics: ["信号の経路", "機械の設定", "練習問題"],
    reading: "読んで学ぶ",
    continueReading: "さらに学ぶ",
    browse: "記事とレッスンの一覧",
    homeDescription: "教材の一覧に戻り、次に学ぶテーマを選びましょう。",
  },
};
