// Each section follows the same block order as the English source.
export interface PlatformTranslation {
  eyebrow: string;
  home: string;
  nav: [string, string, string];
  pages: {
    title: string;
    intro: string;
    blocks: [string, string, string?][];
  }[];
}

export const translations = {
  de: {
    eyebrow: "ENIGMA / OFFENES LERNEN",
    home: "Startseite",
    nav: ["Über das Projekt", "Entwicklungsplan", "Projekte"],
    pages: [
      {
        title: "Verstehe das System. Erprobe es in der Praxis.",
        intro:
          "Enigma entwickelt sich zu einer offenen Lernplattform für Kryptografie, Cybersicherheit, Netzwerke und Computersysteme. Ein funktionierender historischer Simulator ist unser Ausgangspunkt. Lernen durch Experimente ist unser Ziel.",
        blocks: [
          [
            "Von Neugier zu Verständnis",
            "Sage das Ergebnis voraus, ändere eine Einstellung, beobachte und erkläre. Jede Lernerfahrung soll mit einer Fähigkeit enden, die du selbstständig demonstrieren kannst.",
          ],
          [
            "Geschichte als Ausgangspunkt",
            "Der Enigma-M3/M4-Simulator verbindet Computergeschichte mit praktischer Untersuchung. Er bleibt ein unterstütztes Projekt der größeren Plattform. Quellcode und Offline-Werkzeuge sind bereits verfügbar.",
            "Projekt entdecken",
          ],
          [
            "Ein offener Ansatz",
            "Lies den Code, wiederhole ein Experiment oder verbessere eine Erklärung. Das Projekt ist Open Source. Beiträge zu Code, Barrierefreiheit, Lernmaterialien und Übersetzungen sind willkommen.",
            "Quellcode und Mitarbeit",
          ],
          [
            "Klare Grenzen",
            "Die historische Enigma ist ein Lernmodell und kein Schutz für heutige Daten. Neue Lektionen und Browserexperimente sind in Entwicklung. Wir unterscheiden verfügbare Werkzeuge von Zukunftsplänen.",
            "Nächste Schritte ansehen",
          ],
        ],
      },
      {
        title: "Eine Plattform wächst durch nützliche Lernerfahrungen.",
        intro:
          "Unsere Prioritäten sind die Bildungswebsite und die Wartung der offline nutzbaren Windows-App. Verfügbare Materialien und geplante Browseraktivitäten werden getrennt dargestellt.",
        blocks: [
          [
            "Jetzt verfügbar / Enigma M3 und M4",
            "Nutze die Python-Bibliothek, die Terminaloberfläche oder die Windows-App offline. Windows-Version 1.2.0 enthält übersichtlichere Einstellungen und zeigt den griechischen Rotor nur für M4. Version 1.1.2 korrigiert die Rotorbewegung bei gleichzeitigen Kerben und berücksichtigt für VI–VIII beide Übertragungspositionen M und Z. Für mit dem früheren fehlerhaften Mechanismus erzeugte Geheimtexte kann die ursprüngliche Version erforderlich sein.",
            "Verfügbare Werkzeuge nutzen",
          ],
          [
            "Verfügbar / Lesen und Üben",
            "Grundlagen, fünf Artikel und drei Übungslektionen sind in allen fünf Sprachen verfügbar. Nutzen Sie den Simulator oder folgen Sie den Tabellen ohne Installation.",
          ],
          [
            "Als Nächstes / Ein Browserexperiment",
            "Eine klar begrenzte, anhand von Referenzergebnissen geprüfte Browseraktivität vorbereiten, dann den Lernweg verbinden und mit Lernenden erproben. Die interaktive Browseraktivität ist noch nicht verfügbar.",
          ],
          [
            "Parallel / Windows-Bedienbarkeit",
            "In 1.1.2 enthalten: größere Einstellungsfelder, verständlichere übersetzte Beschriftungen und alle zum Modell passenden Einstellungen ohne erweiterte Ansicht. Microsoft Store bietet jetzt 1.2.0 neben dem separaten EXE-Download an.",
          ],
          [
            "Später / Über die historische Maschine hinaus",
            "Authentifizierung, Netzwerke, Linux, Betriebssysteme und Sicherheitsgrundlagen. Weitere Projekte und Unterrichtsmaterialien folgen mit vollständigen Lernpfaden.",
          ],
          [
            "Die Entwicklung verfolgen",
            "Der öffentliche Tracker nennt Umfang und Abhängigkeiten. Enigma M4 1.2.0 ist im Microsoft Store und als abgenommene Windows-EXE verfügbar. Python-Paket 1.2.1 korrigiert die PyPI-Beschreibung und Textual-Bilder.",
            "Entwicklung auf GitHub verfolgen",
          ],
        ],
      },
      {
        title: "Werkzeuge zum Erkunden, Prüfen und Weiterentwickeln.",
        intro:
          "Beginne mit Enigma M3/M4: einem historischen Simulator als Python-Bibliothek, tastaturorientierter Terminal-App und Windows-App für den Offline-Betrieb. Browserlabore sind geplant, aber noch nicht verfügbar.",
        blocks: [
          [
            "Windows / Enigma M3 und M4",
            "Version 1.2.0 läuft offline auf Windows 11 x64 und bietet fünf Oberflächensprachen. Das Installationsprogramm ist nicht signiert. Lies vor dem Start die Anleitung und prüfe SHA-256.",
            "Windows-Version 1.2.0 herunterladen",
          ],
          [
            "Vor der Installation",
            "Anleitungen zu Prüfsummen, Installation, Aktualisierung und Deinstallation sowie eine Erklärung der Windows-Signaturwarnungen.",
            "Download-Anleitung lesen",
          ],
          [
            "Python-Bibliothek",
            "Installiere enigma-m4, um Maschinen zu konfigurieren und Nachrichten in deinem Python-Projekt zu verarbeiten. Jeder unabhängige Vorgang beginnt mit den festgelegten Anfangspositionen.",
            "API erkunden",
          ],
          [
            "Terminal / Textual",
            "Installiere das optionale Paket enigma-m4[ui] und starte enigma. Konfiguriere die Maschine, verarbeite Nachrichten und untersuche Rotorbewegungen mit der Tastatur.",
            "Benutzerhandbuch lesen",
          ],
          [
            "Verantwortungsvoll experimentieren",
            "Enigma bietet keine moderne sichere Verschlüsselung. Nutze synthetische Beispielnachrichten. Gleiche Einstellungen und Anfangspositionen ermöglichen es, die reziproke Funktionsweise zu untersuchen.",
          ],
        ],
      },
    ],
  },
  it: {
    eyebrow: "ENIGMA / APPRENDIMENTO APERTO",
    home: "Pagina iniziale",
    nav: ["Il progetto", "Piano di sviluppo", "Progetti"],
    pages: [
      {
        title: "Comprendi il sistema. Mettilo alla prova.",
        intro:
          "Enigma sta diventando una piattaforma educativa aperta dedicata a crittografia, sicurezza informatica, reti e sistemi informatici. Partiamo da un simulatore storico funzionante e puntiamo a imparare attraverso gli esperimenti.",
        blocks: [
          [
            "Dalla curiosità alla comprensione",
            "Prevedi il risultato, modifica un'impostazione, osserva e spiega. Ogni esperienza dovrebbe portarti a una capacità che sai dimostrare autonomamente.",
          ],
          [
            "La storia come punto di partenza",
            "Il simulatore Enigma M3/M4 unisce la storia dell'informatica all'indagine pratica. Resta un progetto supportato all'interno di una piattaforma più ampia. Codice sorgente e strumenti offline sono già disponibili.",
            "Esplora il progetto",
          ],
          [
            "Un approccio aperto",
            "Leggi il codice, riproduci un esperimento o migliora una spiegazione. Il progetto è open source. Sono benvenuti contributi al codice, all'accessibilità, alla didattica e alle traduzioni.",
            "Codice e contributi",
          ],
          [
            "Limiti chiari",
            "L'Enigma storica è un modello educativo, non una protezione per i dati moderni. Nuove lezioni ed esperimenti nel browser sono in sviluppo. Distinguiamo gli strumenti disponibili dai piani futuri.",
            "Scopri i prossimi passi",
          ],
        ],
      },
      {
        title: "Una piattaforma che cresce con esperienze utili.",
        intro:
          "Le priorità sono il sito educativo e la manutenzione dell’app Windows offline. I materiali disponibili sono distinti dalle attività future nel browser.",
        blocks: [
          [
            "Disponibile ora / Enigma M3 e M4",
            "Usa la libreria Python, l'interfaccia da terminale o l'app Windows offline. La versione Windows 1.2.0 include impostazioni più chiare e mostra il rotore greco solo per M4. La versione 1.1.2 corregge l’avanzamento con tacche simultanee e ripristina entrambe le posizioni di scatto M e Z dei rotori VI–VIII. Per decifrare testi prodotti dal precedente meccanismo errato potrebbe essere necessaria la versione originale.",
            "Usa gli strumenti disponibili",
          ],
          [
            "Disponibile / Letture ed esercizi",
            "Fondamenti, cinque articoli e tre lezioni con esercizi sono disponibili in tutte e cinque le lingue. Usa il simulatore oppure segui le tabelle senza installazione.",
          ],
          [
            "Poi / Un esperimento nel browser",
            "Preparare un’attività nel browser con ambito limitato, verificata con risultati di riferimento, poi collegare il percorso e provarlo con chi impara. L’attività interattiva nel browser non è ancora disponibile.",
          ],
          [
            "In parallelo / Usabilità su Windows",
            "Disponibile nella 1.1.1: campi più ampi, etichette tradotte più chiare e tutte le impostazioni del modello senza aprire opzioni avanzate. Microsoft Store offre ora la 1.2.0 accanto al download EXE separato.",
          ],
          [
            "In futuro / Oltre la macchina storica",
            "Autenticazione, reti, Linux, sistemi operativi e fondamenti di sicurezza. Aggiungeremo progetti e materiali per le lezioni quando i percorsi saranno completi.",
          ],
          [
            "Segui lo sviluppo",
            "Il tracker pubblico descrive ambito e dipendenze. Enigma M4 1.2.0 è disponibile su Microsoft Store e come installer Windows EXE approvato. Il pacchetto Python 1.2.1 corregge la descrizione PyPI e le schermate Textual.",
            "Apri il piano su GitHub",
          ],
        ],
      },
      {
        title: "Strumenti da esplorare, analizzare e sviluppare.",
        intro:
          "Inizia con Enigma M3/M4: un simulatore storico disponibile come libreria Python, app da terminale orientata alla tastiera e applicazione Windows offline. I laboratori nel browser sono previsti, ma non ancora disponibili.",
        blocks: [
          [
            "Windows / Enigma M3 e M4",
            "La versione 1.2.0 funziona offline su Windows 11 x64 e include cinque lingue dell'interfaccia. L'installer non è firmato. Leggi la guida e verifica SHA-256 prima di eseguirlo.",
            "Scarica la versione Windows 1.2.0",
          ],
          [
            "Prima dell'installazione",
            "Istruzioni per verificare la somma di controllo, installare, aggiornare e disinstallare, con una spiegazione degli avvisi di Windows sulla firma.",
            "Leggi la guida al download",
          ],
          [
            "Libreria Python",
            "Installa enigma-m4 per configurare macchine ed elaborare messaggi nel tuo progetto Python. Ogni operazione indipendente parte dalle posizioni iniziali configurate.",
            "Esplora l'API",
          ],
          [
            "Terminale / Textual",
            "Installa il pacchetto opzionale enigma-m4[ui] e avvia enigma. Configura la macchina, elabora messaggi e osserva il movimento dei rotori dalla tastiera.",
            "Leggi il manuale",
          ],
          [
            "Sperimenta responsabilmente",
            "Enigma non offre una cifratura sicura moderna. Usa messaggi di esempio sintetici. Impostazioni e posizioni iniziali uguali permettono di esplorarne il funzionamento reciproco.",
          ],
        ],
      },
    ],
  },
  ja: {
    eyebrow: "ENIGMA / 開かれた学び",
    home: "ホーム",
    nav: ["プロジェクトについて", "開発計画", "プロジェクト"],
    pages: [
      {
        title: "仕組みを理解し、実際に試す。",
        intro:
          "Enigmaは、暗号、サイバーセキュリティ、ネットワーク、コンピューターシステムを学ぶオープンな教育プラットフォームへと発展しています。動作する歴史的シミュレーターを出発点に、実験を通じた学習を目指します。",
        blocks: [
          [
            "好奇心から理解へ",
            "結果を予想し、設定を一つ変え、観察して説明する。それぞれの学習体験を、自分の力で実演できる技能につなげたいと考えています。",
          ],
          [
            "歴史を出発点に",
            "Enigma M3/M4シミュレーターは、コンピューターの歴史と実践的な探究をつなぎます。より大きなプラットフォームの一部として、今後も保守を続けます。ソースコードとオフラインツールは現在利用できます。",
            "プロジェクトを見る",
          ],
          [
            "開かれた取り組み",
            "コードを読み、実験を再現し、説明を改善できます。オープンソースのプロジェクトとして、コード、アクセシビリティ、教材、翻訳への貢献を歓迎します。",
            "ソースコードと参加方法",
          ],
          [
            "できることの境界",
            "歴史的なEnigmaは学習用モデルであり、現代のデータを保護するものではありません。新しいレッスンやブラウザー実験は開発中です。利用できるツールと将来の計画を区別して紹介します。",
            "今後の計画を見る",
          ],
        ],
      },
      {
        title: "役立つ学習体験を一つずつ積み重ねる。",
        intro:
          "教育サイトとオフラインのWindowsアプリの保守を優先します。利用できる教材と、計画中のブラウザー実験を区別して示します。",
        blocks: [
          [
            "現在利用可能 / Enigma M3・M4",
            "Pythonライブラリ、ターミナル画面、オフラインのWindowsアプリを利用できます。Windows版1.1.2では設定画面が改善され、ギリシャ文字ローターはM4でのみ表示されます。 バージョン1.1.2では、切り欠きが同時に作用する場合の回転を修正し、VI〜VIIIの繰り上がり位置MとZの両方に対応しました。以前の誤った回転処理で生成された暗号文の復号には、元のバージョンが必要になる場合があります。",
            "利用できるツールを見る",
          ],
          [
            "利用可能 / 読み物と練習",
            "基礎、5本の記事、3つの練習レッスンを5言語すべてで利用できます。シミュレーターを使うほか、インストールせずに表をたどることもできます。",
          ],
          [
            "次の予定 / ブラウザー実験",
            "参照結果で検証した範囲の限られたブラウザー実験を用意し、学習の流れをつないで学習者と試します。操作できるブラウザー実験はまだ利用できません。",
          ],
          [
            "並行して / Windowsの操作性",
            "1.1.1で対応済み：設定欄を広げ、翻訳されたラベルを読みやすくし、詳細設定を開かずに各モデルの設定を使えるようにしました。個別のEXEダウンロードに加え、Microsoft Storeで1.2.0を公開しました。",
          ],
          [
            "将来 / 歴史的な機械の先へ",
            "認証、ネットワーク、Linux、オペレーティングシステム、セキュリティの基礎へと広げます。学習コースが整い次第、実践プロジェクトや授業用教材を追加します。",
          ],
          [
            "開発状況を追う",
            "公開トラッカーで作業範囲と依存関係を確認できます。Enigma M4 1.2.0はMicrosoft Storeと確認済みWindows EXEで公開しています。Python版1.2.1ではPyPIの説明とTextualの画像を修正しました。",
            "GitHubで開発計画を見る",
          ],
        ],
      },
      {
        title: "探究し、確かめ、発展させるツール。",
        intro:
          "まずはEnigma M3/M4から。歴史的シミュレーターを、Pythonライブラリ、キーボード中心のターミナルアプリ、オフラインのWindowsアプリとして利用できます。ブラウザーの実習環境は計画段階で、まだ利用できません。",
        blocks: [
          [
            "Windows / Enigma M3・M4",
            "バージョン1.2.0はWindows 11 x64でオフライン動作し、五つの表示言語に対応しています。インストーラーは未署名です。実行前に手順を読み、SHA-256を確認してください。",
            "Windows版1.2.0をダウンロード",
          ],
          [
            "インストールの前に",
            "チェックサムの確認、インストール、更新、アンインストールの手順と、Windowsの署名に関する警告の説明を確認できます。",
            "ダウンロード手順を読む",
          ],
          [
            "Pythonライブラリ",
            "enigma-m4をインストールすると、自分のPythonプロジェクトで機械を設定し、メッセージを処理できます。独立した処理は毎回、設定された初期位置から始まります。",
            "APIを調べる",
          ],
          [
            "ターミナル / Textual",
            "オプションのenigma-m4[ui]をインストールし、enigmaを起動します。キーボードで機械の設定、メッセージの処理、ローターの動きの確認ができます。",
            "ユーザーマニュアルを読む",
          ],
          [
            "適切な用途で実験する",
            "Enigmaは現代の安全な暗号ではありません。架空の例文を使ってください。同じ設定と初期位置で、暗号化と復号に同じ操作を使う仕組みを調べられます。",
          ],
        ],
      },
    ],
  },
} satisfies Record<"de" | "it" | "ja", PlatformTranslation>;
