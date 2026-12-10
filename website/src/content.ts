export const locales = ["en", "pl", "it", "de", "ja"] as const;

export type Locale = (typeof locales)[number];

// Published release verified against GitHub on 2026-12-08. Keep links pinned
// together so the installer guidance describes the offered release.
export const desktopRelease = {
  version: "1.1.2",
  url: "https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.2",
  guideUrl:
    "https://github.com/wrogistefan/enigma_m4/blob/v1.1.2/docs/desktop/WINDOWS_DOWNLOAD.md",
} as const;

export interface PageContent {
  languageName: string;
  title: string;
  description: string;
  skipToContent: string;
  navigation: {
    label: string;
    machine: string;
    learn: string;
    getStarted: string;
    github: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    intro: string;
    primaryAction: string;
    secondaryAction: string;
    note: string;
    artCaption: string;
    facts: {
      movingRotors: string;
      navalMachine: string;
      license: string;
    };
  };
  machine: {
    heading: string;
    body: string;
    m3: string;
    m3Body: string;
    m4: string;
    m4Body: string;
    m3Kicker: string;
    m4Kicker: string;
    imageAlt: string;
  };
  learn: {
    heading: string;
    body: string;
    first: string;
    second: string;
    third: string;
  };
  getStarted: {
    heading: string;
    library: string;
    libraryBody: string;
    terminal: string;
    terminalBody: string;
    desktop: string;
    desktopBody: string;
    downloadAction: string;
    downloadGuide: string;
  };
  footer: {
    copyright: string;
    disclaimer: string;
    source: string;
    manual: string;
    roadmap: string;
    contribute: string;
    language: string;
    projectLinks: string;
  };
}

export const content: Record<Locale, PageContent> = {
  en: {
    languageName: "English",
    title: "Enigma — history, cryptography and learning",
    description:
      "Learn how Enigma works through illustrated lessons, historical articles and practical exercises. Explore the M3/M4 simulator when you are ready to experiment.",
    skipToContent: "Skip to content",
    navigation: {
      label: "Main navigation",
      machine: "The machine",
      learn: "What you can learn",
      getStarted: "Get started",
      github: "GitHub",
    },
    hero: {
      eyebrow: "An open-source historical simulator",
      heading: "A cipher machine you can understand by using.",
      intro:
        "Explore the moving parts, configure M3 or M4, and follow a message through a historically grounded Enigma simulator.",
      primaryAction: "Explore the project",
      secondaryAction: "See how it works",
      note: "Built for learning, experimentation, and historical curiosity.",
      artCaption: "M3 / M4 · historical simulator",
      facts: {
        movingRotors: "3 moving rotors",
        navalMachine: "4-rotor naval machine",
        license: "open source",
      },
    },
    machine: {
      heading: "One machine. Two chapters of history.",
      body: "The simulator brings the standard Army/Navy Enigma M3 and the four-rotor naval M4 together in one approachable project.",
      m3: "Enigma M3",
      m3Body:
        "Set three moving rotors, a reflector, ring settings, starting positions, and a plugboard.",
      m4: "Kriegsmarine M4",
      m4Body:
        "Add the Greek rotor and thin reflector to explore the four-rotor naval machine.",
      m3Kicker: "M3 · 3 ROTORS",
      m4Kicker: "M4 · 4 ROTORS",
      imageAlt:
        "Enigma M3 terminal interface with machine settings, a sample message, and processed output.",
    },
    learn: {
      heading: "See the mechanism, not just the output.",
      body: "Use the simulator to explore how rotor stepping, ring settings, reflectors, and plugboard connections shape each letter.",
      first: "Watch the rotors move as letters are processed.",
      second: "Compare M3 and M4 configurations side by side.",
      third: "Repeat the same setup to see Enigma's reciprocal operation.",
    },
    getStarted: {
      heading: "Choose how you want to explore.",
      library: "Python library",
      libraryBody:
        "Use the validated machine configuration and processing API in your own Python project.",
      terminal: "Terminal interface",
      terminalBody:
        "Install the optional Textual interface for a keyboard-first workflow.",
      desktop: "Windows desktop app",
      desktopBody:
        "The offline Windows 11 x64 app includes all five interface languages. The installer is unsigned; read the download guide and verify its SHA-256 before running it.",
      downloadAction: "Download for Windows",
      downloadGuide: "Download and verification guide",
    },
    footer: {
      copyright: "Łukasz Perek",
      disclaimer:
        "Educational historical simulator. Enigma is not suitable for protecting modern data.",
      source: "Source code",
      manual: "User manual",
      roadmap: "Roadmap",
      contribute: "Contribute",
      language: "Language",
      projectLinks: "Project links",
    },
  },
  pl: {
    languageName: "Polski",
    title: "Enigma — historia, kryptografia i nauka",
    description:
      "Poznaj działanie Enigmy dzięki ilustrowanym lekcjom, artykułom historycznym i ćwiczeniom. Wypróbuj symulator M3/M4, gdy zechcesz eksperymentować.",
    skipToContent: "Przejdź do treści",
    navigation: {
      label: "Nawigacja główna",
      machine: "Maszyna",
      learn: "Czego się nauczysz",
      getStarted: "Rozpocznij",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Otwarty symulator historycznej maszyny",
      heading: "Maszyna szyfrująca, którą poznasz w praktyce.",
      intro:
        "Poznaj mechanikę, skonfiguruj Enigmę M3 lub M4 i prześledź drogę wiadomości przez historycznie wierny symulator.",
      primaryAction: "Poznaj projekt",
      secondaryAction: "Zobacz, jak działa",
      note: "Do nauki, eksperymentów i odkrywania historii.",
      artCaption: "M3 / M4 · symulator historyczny",
      facts: {
        movingRotors: "3 ruchome wirniki",
        navalMachine: "morska maszyna 4-wirnikowa",
        license: "otwarte źródło",
      },
    },
    machine: {
      heading: "Jedna maszyna. Dwa rozdziały historii.",
      body: "Symulator łączy standardowe wersje wojskową Enigmy M3 i czterowirnikową Enigmę M4 marynarki wojennej.",
      m3: "Enigma M3",
      m3Body:
        "Ustaw trzy ruchome wirniki, reflektor, pierścienie, pozycje początkowe i łącznicę.",
      m4: "Kriegsmarine M4",
      m4Body:
        "Dodaj wirnik grecki i wąski reflektor, aby poznać czterowirnikową maszynę morską.",
      m3Kicker: "M3 · 3 WIRNIKI",
      m4Kicker: "M4 · 4 WIRNIKI",
      imageAlt:
        "Interfejs terminalowy Enigmy M3 z ustawieniami maszyny, przykładową wiadomością i wynikiem.",
    },
    learn: {
      heading: "Zobacz mechanizm, nie tylko wynik.",
      body: "Sprawdź, jak ruch wirników, ustawienia pierścieni, reflektor i łącznica wpływają na każdą literę.",
      first: "Obserwuj ruch wirników podczas przetwarzania liter.",
      second: "Porównuj konfiguracje M3 i M4.",
      third: "Odtwórz te same ustawienia i sprawdź wzajemność Enigmy.",
    },
    getStarted: {
      heading: "Wybierz sposób odkrywania Enigmy.",
      library: "Biblioteka Python",
      libraryBody:
        "Wykorzystaj sprawdzoną konfigurację maszyny i API we własnym projekcie Python.",
      terminal: "Interfejs terminalowy",
      terminalBody:
        "Zainstaluj opcjonalny interfejs Textual i pracuj głównie z klawiaturą.",
      desktop: "Aplikacja Windows",
      desktopBody:
        "Aplikacja dla Windows 11 x64 działa offline i zawiera pięć języków interfejsu. Instalator jest niepodpisany; przed uruchomieniem przeczytaj instrukcję pobierania i sprawdź sumę SHA-256.",
      downloadAction: "Pobierz dla Windows",
      downloadGuide: "Instrukcja pobierania i weryfikacji",
    },
    footer: {
      copyright: "Łukasz Perek",
      disclaimer:
        "Edukacyjny symulator historyczny. Enigma nie nadaje się do ochrony współczesnych danych.",
      source: "Kod źródłowy",
      manual: "Podręcznik",
      roadmap: "Plan rozwoju",
      contribute: "Współtwórz",
      language: "Język",
      projectLinks: "Linki do projektu",
    },
  },
  it: {
    languageName: "Italiano",
    title: "Enigma — storia, crittografia e apprendimento",
    description:
      "Scopri come funziona Enigma con lezioni illustrate, articoli storici ed esercizi pratici. Esplora il simulatore M3/M4 quando vuoi sperimentare.",
    skipToContent: "Vai al contenuto",
    navigation: {
      label: "Navigazione principale",
      machine: "La macchina",
      learn: "Cosa imparare",
      getStarted: "Inizia",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Un simulatore storico open source",
      heading: "Una macchina cifrante da capire usandola.",
      intro:
        "Esplora i componenti, configura M3 o M4 e segui il percorso di un messaggio in un simulatore storicamente documentato.",
      primaryAction: "Esplora il progetto",
      secondaryAction: "Scopri come funziona",
      note: "Per imparare, sperimentare e coltivare la curiosità storica.",
      artCaption: "M3 / M4 · simulatore storico",
      facts: {
        movingRotors: "3 rotori mobili",
        navalMachine: "macchina navale a 4 rotori",
        license: "open source",
      },
    },
    machine: {
      heading: "Una macchina. Due capitoli di storia.",
      body: "Il simulatore riunisce l'Enigma M3 standard e la macchina navale M4 a quattro rotori.",
      m3: "Enigma M3",
      m3Body:
        "Imposta tre rotori mobili, un riflettore, gli anelli, le posizioni iniziali e il pannello a spine.",
      m4: "Kriegsmarine M4",
      m4Body:
        "Aggiungi il rotore greco e il riflettore sottile per esplorare la macchina navale a quattro rotori.",
      m3Kicker: "M3 · 3 ROTORI",
      m4Kicker: "M4 · 4 ROTORI",
      imageAlt:
        "Interfaccia terminale Enigma M3 con impostazioni, un messaggio di esempio e il risultato.",
    },
    learn: {
      heading: "Osserva il meccanismo, non solo il risultato.",
      body: "Scopri come avanzamento dei rotori, anelli, riflettore e collegamenti del pannello influenzano ogni lettera.",
      first: "Osserva i rotori avanzare durante l'elaborazione.",
      second: "Confronta le configurazioni M3 e M4.",
      third:
        "Ripeti la stessa configurazione e verifica la reciprocità di Enigma.",
    },
    getStarted: {
      heading: "Scegli come esplorare.",
      library: "Libreria Python",
      libraryBody:
        "Usa la configurazione della macchina e l'API di elaborazione verificate nei tuoi progetti Python.",
      terminal: "Interfaccia terminale",
      terminalBody:
        "Installa l'interfaccia opzionale Textual per un flusso di lavoro da tastiera.",
      desktop: "App desktop per Windows",
      desktopBody:
        "L'app per Windows 11 x64 funziona offline e include cinque lingue. Il programma di installazione non è firmato: leggi la guida e verifica il checksum SHA-256 prima di eseguirlo.",
      downloadAction: "Scarica per Windows",
      downloadGuide: "Guida al download e alla verifica",
    },
    footer: {
      copyright: "Łukasz Perek",
      disclaimer:
        "Simulatore storico a scopo didattico. Enigma non protegge i dati moderni.",
      source: "Codice sorgente",
      manual: "Manuale utente",
      roadmap: "Roadmap",
      contribute: "Contribuisci",
      language: "Lingua",
      projectLinks: "Link del progetto",
    },
  },
  de: {
    languageName: "Deutsch",
    title: "Enigma — Geschichte, Kryptografie und Lernen",
    description:
      "Lernen Sie Enigma mit illustrierten Lektionen, historischen Artikeln und praktischen Übungen kennen. Experimentieren Sie anschließend mit dem M3/M4-Simulator.",
    skipToContent: "Zum Inhalt springen",
    navigation: {
      label: "Hauptnavigation",
      machine: "Die Maschine",
      learn: "Was Sie lernen",
      getStarted: "Erste Schritte",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Ein quelloffener historischer Simulator",
      heading: "Eine Chiffriermaschine zum Verstehen und Ausprobieren.",
      intro:
        "Entdecken Sie die Mechanik, konfigurieren Sie M3 oder M4 und verfolgen Sie den Signalweg einer Nachricht.",
      primaryAction: "Projekt entdecken",
      secondaryAction: "Funktionsweise ansehen",
      note: "Zum Lernen, Experimentieren und aus historischem Interesse.",
      artCaption: "M3 / M4 · historischer Simulator",
      facts: {
        movingRotors: "3 bewegliche Walzen",
        navalMachine: "Marine-Maschine mit 4 Walzen",
        license: "Open Source",
      },
    },
    machine: {
      heading: "Eine Maschine. Zwei Kapitel Geschichte.",
      body: "Der Simulator vereint die Standard-Enigma M3 und die vierwalzige Marine-Enigma M4.",
      m3: "Enigma M3",
      m3Body:
        "Konfigurieren Sie drei bewegliche Walzen, Umkehrwalze, Ringstellungen, Startpositionen und Steckerbrett.",
      m4: "Kriegsmarine M4",
      m4Body:
        "Ergänzen Sie die griechische Walze und den dünnen Reflektor für die vierwalzige Marine-Maschine.",
      m3Kicker: "M3 · 3 WALZEN",
      m4Kicker: "M4 · 4 WALZEN",
      imageAlt:
        "Enigma-M3-Terminaloberfläche mit Maschineneinstellungen, Beispielnachricht und Ergebnis.",
    },
    learn: {
      heading: "Den Mechanismus sehen, nicht nur das Ergebnis.",
      body: "Erkunden Sie, wie Walzenbewegung, Ringstellungen, Reflektor und Steckerverbindungen jeden Buchstaben beeinflussen.",
      first: "Beobachten Sie die Walzenbewegung bei jedem Buchstaben.",
      second: "Vergleichen Sie die Konfigurationen M3 und M4.",
      third:
        "Wiederholen Sie dieselbe Einstellung und prüfen Sie Enigmas Reziprozität.",
    },
    getStarted: {
      heading: "Wählen Sie Ihren Einstieg.",
      library: "Python-Bibliothek",
      libraryBody:
        "Nutzen Sie die geprüfte Maschinenkonfiguration und Verarbeitungs-API in eigenen Python-Projekten.",
      terminal: "Terminaloberfläche",
      terminalBody:
        "Installieren Sie die optionale Textual-Oberfläche für einen tastaturorientierten Ablauf.",
      desktop: "Windows-Desktop-App",
      desktopBody:
        "Die App für Windows 11 x64 funktioniert offline und enthält fünf Sprachen. Das Installationsprogramm ist nicht signiert. Lesen Sie die Anleitung und prüfen Sie vor dem Start die SHA-256-Prüfsumme.",
      downloadAction: "Für Windows herunterladen",
      downloadGuide: "Anleitung zum Download und zur Prüfung",
    },
    footer: {
      copyright: "Łukasz Perek",
      disclaimer:
        "Historischer Simulator zu Bildungszwecken. Enigma schützt keine modernen Daten.",
      source: "Quellcode",
      manual: "Benutzerhandbuch",
      roadmap: "Roadmap",
      contribute: "Mitwirken",
      language: "Sprache",
      projectLinks: "Projektlinks",
    },
  },
  ja: {
    languageName: "日本語",
    title: "Enigma — 歴史と暗号を学ぶ",
    description:
      "図解付きレッスン、歴史記事、練習問題でEnigmaの仕組みを学べます。実験したくなったら、M3/M4シミュレーターを試してみましょう。",
    skipToContent: "本文へ移動",
    navigation: {
      label: "メインナビゲーション",
      machine: "暗号機",
      learn: "学べること",
      getStarted: "使い始める",
      github: "GitHub",
    },
    hero: {
      eyebrow: "オープンソースの歴史的シミュレーター",
      heading: "使いながら仕組みを理解する暗号機。",
      intro:
        "構造を調べ、M3またはM4を設定し、歴史に基づいたシミュレーターで文字の信号経路をたどります。",
      primaryAction: "プロジェクトを見る",
      secondaryAction: "仕組みを見る",
      note: "学習、実験、歴史への関心のために。",
      artCaption: "M3 / M4 · 歴史シミュレーター",
      facts: {
        movingRotors: "可動ローター3個",
        navalMachine: "4ローター海軍用機",
        license: "オープンソース",
      },
    },
    machine: {
      heading: "一台の暗号機、歴史の二つの章。",
      body: "標準的なエニグマM3と、四つのローターを持つ海軍用M4を一つのプロジェクトで体験できます。",
      m3: "エニグマ M3",
      m3Body:
        "可動ローター3個、反射板、リング設定、開始位置、プラグボードを設定します。",
      m4: "海軍用 M4",
      m4Body:
        "ギリシャローターと薄型反射板を加え、四ローターの海軍用暗号機を探ります。",
      m3Kicker: "M3 · ローター3個",
      m4Kicker: "M4 · ローター4個",
      imageAlt:
        "機械設定、サンプルメッセージ、処理結果を表示するエニグマM3ターミナル画面。",
    },
    learn: {
      heading: "結果だけでなく、仕組みを見よう。",
      body: "ローターの回転、リング設定、反射板、プラグボードが各文字に与える影響を確認できます。",
      first: "文字を処理するとローターが動く様子を確認。",
      second: "M3とM4の設定を比べてみましょう。",
      third: "同じ設定で再度処理し、エニグマの相互性を確かめましょう。",
    },
    getStarted: {
      heading: "好きな方法で始めましょう。",
      library: "Pythonライブラリ",
      libraryBody:
        "検証済みのマシン設定と処理APIを、自分のPythonプロジェクトで使用できます。",
      terminal: "ターミナルUI",
      terminalBody:
        "キーボード中心の操作には、オプションのTextual UIをインストールします。",
      desktop: "Windowsデスクトップアプリ",
      desktopBody:
        "Windows 11 x64向けアプリはオフラインで動作し、5言語に対応しています。インストーラーは未署名です。実行前にダウンロード手順を読み、SHA-256チェックサムを確認してください。",
      downloadAction: "Windows版をダウンロード",
      downloadGuide: "ダウンロードと検証の手順",
    },
    footer: {
      copyright: "Łukasz Perek",
      disclaimer:
        "教育目的の歴史的シミュレーターです。現代のデータ保護には使用できません。",
      source: "ソースコード",
      manual: "ユーザーマニュアル",
      roadmap: "ロードマップ",
      contribute: "開発に参加",
      language: "言語",
      projectLinks: "プロジェクトリンク",
    },
  },
};

export function getContent(locale: Locale): PageContent {
  return content[locale];
}
