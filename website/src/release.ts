import type { Locale } from "./content";

export const release = {
  version: "1.2.0",
  date: "2026-12-29",
  storeUrl: "https://apps.microsoft.com/detail/9MVBNPBJD0LR",
  pypiUrl: "https://pypi.org/project/enigma-m4/1.2.1/",
  githubUrl: "https://github.com/wrogistefan/enigma_m4/releases/tag/v1.2.0",
} as const;

export const releaseCopy: Record<
  Locale,
  {
    heading: string;
    body: string;
    store: string;
    python: string;
    notes: string;
    channels: string;
    description: string;
  }
> = {
  en: {
    heading: "Enigma M4 1.2.0 is here",
    body: "Our offline Enigma M3/M4 simulator is now available in Microsoft Store for Windows 11 x64. Version 1.2.0 adds application information and an in-app license reader, with English, Polish, German, Italian and Japanese interfaces.",
    store: "Get it from Microsoft Store",
    python: "Python package 1.2.1",
    notes: "Release notes and source",
    channels:
      "Store and accepted Windows EXE: 1.2.0. Python: 1.2.1, with a corrected PyPI description and Textual screenshots. The EXE download and verification guide are below.",
    description:
      "Explore Enigma with lessons and exercises. Get the offline Windows app 1.2.0 from Microsoft Store or as an EXE, or use Python/Textual package 1.2.1.",
  },
  pl: {
    heading: "Enigma M4 1.2.0 już dostępna",
    body: "Nasz symulator Enigmy M3/M4 działający offline jest już w Microsoft Store dla Windows 11 x64. Wersja 1.2.0 dodaje informacje o aplikacji i przeglądarkę licencji, z interfejsem po polsku, angielsku, niemiecku, włosku i japońsku.",
    store: "Pobierz z Microsoft Store",
    python: "Pakiet Python 1.2.1",
    notes: "Opis wydania i kod źródłowy",
    channels:
      "Store i zaakceptowany instalator Windows EXE: 1.2.0. Python: 1.2.1, z poprawionym opisem PyPI i zrzutami Textual. Link do EXE i instrukcja weryfikacji znajdują się poniżej.",
    description:
      "Poznaj Enigmę przez lekcje i ćwiczenia. Pobierz aplikację Windows offline 1.2.0 z Microsoft Store lub jako EXE albo użyj pakietu Python/Textual 1.2.1.",
  },
  de: {
    heading: "Enigma M4 1.2.0 ist da",
    body: "Unser offline nutzbarer Enigma-M3/M4-Simulator ist jetzt im Microsoft Store für Windows 11 x64 erhältlich. Version 1.2.0 ergänzt Anwendungsinformationen und einen Lizenzbetrachter mit englischer, polnischer, deutscher, italienischer und japanischer Oberfläche.",
    store: "Im Microsoft Store herunterladen",
    python: "Python-Paket 1.2.1",
    notes: "Versionshinweise und Quellcode",
    channels:
      "Store und abgenommene Windows-EXE: 1.2.0. Python: 1.2.1 mit korrigierter PyPI-Beschreibung und Textual-Bildern. EXE-Download und Prüfanleitung stehen unten.",
    description:
      "Enigma mit Lektionen und Übungen erkunden. Windows-App 1.2.0 offline aus dem Microsoft Store oder als EXE nutzen, oder Python/Textual-Paket 1.2.1 installieren.",
  },
  it: {
    heading: "Enigma M4 1.2.0 è disponibile",
    body: "Il nostro simulatore offline Enigma M3/M4 è ora disponibile su Microsoft Store per Windows 11 x64. La versione 1.2.0 aggiunge informazioni sull’app e un lettore delle licenze, con interfaccia in inglese, polacco, tedesco, italiano e giapponese.",
    store: "Scarica da Microsoft Store",
    python: "Pacchetto Python 1.2.1",
    notes: "Note di rilascio e codice sorgente",
    channels:
      "Store e installer Windows EXE approvato: 1.2.0. Python: 1.2.1, con descrizione PyPI corretta e schermate Textual. Download EXE e guida alla verifica sono sotto.",
    description:
      "Esplora Enigma con lezioni ed esercizi. Scarica l’app Windows offline 1.2.0 da Microsoft Store o come EXE, oppure usa il pacchetto Python/Textual 1.2.1.",
  },
  ja: {
    heading: "Enigma M4 1.2.0を公開しました",
    body: "オフラインで使えるEnigma M3/M4シミュレーターを、Windows 11 x64向けにMicrosoft Storeで公開しました。1.2.0ではアプリ情報とライセンス閲覧機能を追加。英語、ポーランド語、ドイツ語、イタリア語、日本語の表示に対応しています。",
    store: "Microsoft Storeから入手",
    python: "Pythonパッケージ1.2.1",
    notes: "リリースノートとソースコード",
    channels:
      "Store版と確認済みWindows EXEは1.2.0です。Python版は1.2.1で、PyPIの説明とTextualの画像を修正しました。EXEのダウンロードと検証手順は下にあります。",
    description:
      "レッスンと演習でエニグマを学ぼう。Windows向けオフライン版1.2.0をMicrosoft StoreまたはEXEで入手するか、Python/Textualパッケージ1.2.1を使えます。",
  },
};
