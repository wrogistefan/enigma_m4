import type { Locale } from "./content";

export const release = {
  version: "1.2.0",
  date: "2026-12-29",
  storeUrl: "https://apps.microsoft.com/detail/9MVBNPBJD0LR",
  pypiUrl: "https://pypi.org/project/enigma-m4/1.2.0/",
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
    python: "Python package 1.2.0",
    notes: "Release notes and source",
    channels:
      "Store and Python: 1.2.0. The separately tested direct-download EXE remains 1.1.2; its download and verification guide are below.",
    description:
      "Explore Enigma through lessons and practical exercises. Get the offline Enigma M4 1.2.0 simulator from Microsoft Store or PyPI, in five interface languages.",
  },
  pl: {
    heading: "Enigma M4 1.2.0 już dostępna",
    body: "Nasz symulator Enigmy M3/M4 działający offline jest już w Microsoft Store dla Windows 11 x64. Wersja 1.2.0 dodaje informacje o aplikacji i przeglądarkę licencji, z interfejsem po polsku, angielsku, niemiecku, włosku i japońsku.",
    store: "Pobierz z Microsoft Store",
    python: "Pakiet Python 1.2.0",
    notes: "Opis wydania i kod źródłowy",
    channels:
      "Store i Python: 1.2.0. Osobno testowany instalator EXE do pobrania bezpośrednio pozostaje w wersji 1.1.2; link i instrukcja weryfikacji znajdują się poniżej.",
    description:
      "Poznaj Enigmę przez lekcje i ćwiczenia. Pobierz symulator offline Enigma M4 1.2.0 z Microsoft Store lub PyPI, z interfejsem w pięciu językach.",
  },
  de: {
    heading: "Enigma M4 1.2.0 ist da",
    body: "Unser offline nutzbarer Enigma-M3/M4-Simulator ist jetzt im Microsoft Store für Windows 11 x64 erhältlich. Version 1.2.0 ergänzt Anwendungsinformationen und einen Lizenzbetrachter mit englischer, polnischer, deutscher, italienischer und japanischer Oberfläche.",
    store: "Im Microsoft Store herunterladen",
    python: "Python-Paket 1.2.0",
    notes: "Versionshinweise und Quellcode",
    channels:
      "Store und Python: 1.2.0. Der separat getestete EXE-Direktdownload bleibt bei 1.1.2; Download und Prüfanleitung stehen unten.",
    description:
      "Enigma mit Lektionen und Übungen erkunden. Den Offline-Simulator Enigma M4 1.2.0 aus dem Microsoft Store oder von PyPI in fünf Oberflächensprachen nutzen.",
  },
  it: {
    heading: "Enigma M4 1.2.0 è disponibile",
    body: "Il nostro simulatore offline Enigma M3/M4 è ora disponibile su Microsoft Store per Windows 11 x64. La versione 1.2.0 aggiunge informazioni sull’app e un lettore delle licenze, con interfaccia in inglese, polacco, tedesco, italiano e giapponese.",
    store: "Scarica da Microsoft Store",
    python: "Pacchetto Python 1.2.0",
    notes: "Note di rilascio e codice sorgente",
    channels:
      "Store e Python: 1.2.0. L’installer EXE per il download diretto, verificato separatamente, resta alla versione 1.1.2; download e guida alla verifica sono sotto.",
    description:
      "Esplora Enigma con lezioni ed esercizi. Scarica il simulatore offline Enigma M4 1.2.0 da Microsoft Store o PyPI, con interfaccia in cinque lingue.",
  },
  ja: {
    heading: "Enigma M4 1.2.0を公開しました",
    body: "オフラインで使えるEnigma M3/M4シミュレーターを、Windows 11 x64向けにMicrosoft Storeで公開しました。1.2.0ではアプリ情報とライセンス閲覧機能を追加。英語、ポーランド語、ドイツ語、イタリア語、日本語の表示に対応しています。",
    store: "Microsoft Storeから入手",
    python: "Pythonパッケージ1.2.0",
    notes: "リリースノートとソースコード",
    channels:
      "Store版とPython版は1.2.0です。個別にテストする直接ダウンロード用EXEは引き続き1.1.2です。ダウンロードと検証手順は下にあります。",
    description:
      "レッスンと演習でエニグマを学ぼう。5言語対応のオフラインシミュレーターEnigma M4 1.2.0をMicrosoft StoreまたはPyPIから入手できます。",
  },
};
