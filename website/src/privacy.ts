import { getContent, locales, type Locale } from "./content";
import { homeHref, type LanguageLink } from "./navigation";

export const privacyUpdated = "2026-12-28";
export const supportHref = "https://github.com/wrogistefan/enigma_m4/issues";
export const privacySectionIds = [
  "local-processing",
  "preferences",
  "clipboard",
  "choices",
  "external-services",
  "support",
] as const;
type PrivacySection = (typeof privacySectionIds)[number];
interface PrivacyCopy {
  title: string;
  description: string;
  link: string;
  home: string;
  updated: string;
  publisher: string;
  supportLink: string;
  sections: Record<PrivacySection, { title: string; paragraphs: string[] }>;
}
export const privacy: Record<Locale, PrivacyCopy> = {
  en: {
    title: "Desktop app privacy",
    description:
      "How the Enigma M3/M4 Windows desktop app handles example text, local preferences, clipboard actions and support requests.",
    link: "Desktop app privacy",
    home: "Home",
    updated: "Updated",
    publisher:
      "Publisher: Łukasz Perek. Scope: the Enigma M3/M4 Windows desktop application, versions 1.x.",
    supportLink: "Project support on GitHub",
    sections: {
      "local-processing": {
        title: "Text stays in the local simulator",
        paragraphs: [
          "The app processes the text and machine settings you enter on your device. It does not automatically save input, output or the stepping trace to disk, upload them to the developer, or provide cloud synchronization. No account is required, and the desktop app has no advertising or application analytics endpoint.",
          "Enigma is a historical educational simulator, not protection for modern confidential information. Use synthetic example text rather than personal or sensitive information.",
        ],
      },
      preferences: {
        title: "Saved language preference",
        paragraphs: [
          "The app stores your selected interface language locally using Windows application settings. Selecting the system-language option removes the app's explicit language preference. Appearance selection is not saved by this implementation.",
          "The developer does not receive these preferences through the app. A Store installation may keep package-private preferences separately from an EXE installation; reset or uninstall may remove them.",
        ],
      },
      clipboard: {
        title: "Copying is your choice",
        paragraphs: [
          "Selecting Copy output places the result on the Windows clipboard. Other software, clipboard history or Windows clipboard synchronization may access that copy according to your Windows settings. The app cannot revoke copies already made by other software.",
        ],
      },
      choices: {
        title: "Your controls and retention",
        paragraphs: [
          "Clear removes the displayed message and output, and closing the app ends the current simulator session. This is not a guarantee of secure erasure from memory, clipboard history, screenshots, system diagnostics or copies you make yourself.",
          "You control any text that you copy or save outside the app. Use Windows controls to manage clipboard history and application reset or removal. No server-side simulator-message archive is operated by the developer.",
        ],
      },
      "external-services": {
        title: "Windows, Store and this website",
        paragraphs: [
          "Microsoft operates Windows diagnostics, Microsoft Store distribution and updates under its own privacy terms. Visiting this website or an external support/source link creates web requests handled by those sites and their hosting providers. These services are separate from the desktop app's local text processing.",
        ],
      },
      support: {
        title: "Publisher and support",
        paragraphs: [
          "The publisher maintains this open-source project on GitHub. If you voluntarily open a support issue, GitHub processes your account and submitted content under its terms. Public issues can be read by others. Share only synthetic reproductions; do not submit private messages, credentials or personal information.",
          "Submitted support content is used to investigate the report. You choose what to submit and can use GitHub's controls or ask the maintainer in the issue about corrections or removal, subject to GitHub's retention and existing public copies. Changes to the app's data practices will be reflected on this page.",
        ],
      },
    },
  },
  pl: {
    title: "Prywatność aplikacji desktopowej",
    description:
      "Jak aplikacja Enigma M3/M4 dla Windows obsługuje przykładowy tekst, lokalne preferencje, schowek i zgłoszenia pomocy.",
    link: "Prywatność aplikacji",
    home: "Strona główna",
    updated: "Aktualizacja",
    publisher:
      "Wydawca: Łukasz Perek. Zakres: aplikacja desktopowa Enigma M3/M4 dla Windows, wersje 1.x.",
    supportLink: "Pomoc projektu na GitHubie",
    sections: {
      "local-processing": {
        title: "Tekst pozostaje w lokalnym symulatorze",
        paragraphs: [
          "Aplikacja przetwarza wpisany tekst i ustawienia maszyny na Twoim urządzeniu. Nie zapisuje automatycznie treści wejściowej, wyniku ani śladu kroków na dysku, nie wysyła ich do twórcy i nie zapewnia synchronizacji w chmurze. Konto nie jest wymagane, a aplikacja desktopowa nie ma reklam ani punktu wysyłania analityki aplikacji.",
          "Enigma jest historycznym symulatorem edukacyjnym, a nie narzędziem do współczesnej ochrony informacji poufnych. Używaj tekstów testowych zamiast danych osobowych lub wrażliwych.",
        ],
      },
      preferences: {
        title: "Zapisany wybór języka",
        paragraphs: [
          "Aplikacja zapisuje wybrany język interfejsu lokalnie w ustawieniach aplikacji Windows. Wybranie języka systemowego usuwa jej własną preferencję języka. W tej implementacji wybór wyglądu nie jest zapisywany.",
          "Twórca nie otrzymuje tych preferencji przez aplikację. Instalacja ze Store może przechowywać prywatne ustawienia pakietu oddzielnie od instalacji EXE; reset lub odinstalowanie może je usunąć.",
        ],
      },
      clipboard: {
        title: "Kopiowanie zależy od Ciebie",
        paragraphs: [
          "Wybranie Kopiuj wynik umieszcza wynik w schowku Windows. Inne programy, historia schowka lub jego synchronizacja mogą uzyskać dostęp do tej kopii zgodnie z ustawieniami Windows. Aplikacja nie może cofnąć kopii wykonanych już przez inne oprogramowanie.",
        ],
      },
      choices: {
        title: "Twoje możliwości i przechowywanie danych",
        paragraphs: [
          "Wyczyść usuwa wyświetlaną wiadomość i wynik, a zamknięcie aplikacji kończy bieżącą sesję symulatora. Nie oznacza to bezpiecznego wymazania danych z pamięci, historii schowka, zrzutów ekranu, diagnostyki systemowej ani własnych kopii.",
          "Kontrolujesz tekst kopiowany lub zapisywany poza aplikacją. Zarządzaj historią schowka, resetem i usuwaniem aplikacji za pomocą ustawień Windows. Twórca nie prowadzi serwerowego archiwum wiadomości z symulatora.",
        ],
      },
      "external-services": {
        title: "Windows, Store i ta witryna",
        paragraphs: [
          "Microsoft obsługuje diagnostykę Windows, dystrybucję w Microsoft Store i aktualizacje na własnych zasadach prywatności. Odwiedzenie tej witryny lub zewnętrznego odnośnika do pomocy bądź kodu źródłowego powoduje żądania internetowe obsługiwane przez te serwisy i ich dostawców hostingu. Są one oddzielne od lokalnego przetwarzania tekstu w aplikacji.",
        ],
      },
      support: {
        title: "Wydawca i pomoc",
        paragraphs: [
          "Wydawca utrzymuje ten otwarty projekt na GitHubie. Jeśli dobrowolnie utworzysz zgłoszenie, GitHub przetwarza Twoje konto i przesłaną treść według własnych zasad. Zgłoszenia publiczne mogą czytać inni. Udostępniaj tylko testowe przykłady; nie przesyłaj prywatnych wiadomości, danych logowania ani danych osobowych.",
          "Treść zgłoszenia służy analizie opisanego problemu. Decydujesz, co przesłać, i możesz użyć narzędzi GitHuba lub zapytać opiekuna w zgłoszeniu o poprawienie albo usunięcie treści, z uwzględnieniem zasad przechowywania GitHuba i istniejących publicznych kopii. Zmiany sposobu obsługi danych przez aplikację będą uwzględniane na tej stronie.",
        ],
      },
    },
  },
  de: {
    title: "Datenschutz der Desktop-App",
    description:
      "Wie die Enigma-M3/M4-App für Windows Beispieltexte, lokale Einstellungen, Zwischenablage und Supportanfragen behandelt.",
    link: "Datenschutz der App",
    home: "Startseite",
    updated: "Aktualisiert",
    publisher:
      "Herausgeber: Łukasz Perek. Geltungsbereich: Enigma-M3/M4-Desktop-App für Windows, Versionen 1.x.",
    supportLink: "Projekt-Support auf GitHub",
    sections: {
      "local-processing": {
        title: "Texte bleiben im lokalen Simulator",
        paragraphs: [
          "Die App verarbeitet eingegebene Texte und Maschineneinstellungen auf Ihrem Gerät. Sie speichert Eingabe, Ausgabe und Schrittanzeige nicht automatisch auf dem Datenträger, überträgt sie nicht an den Entwickler und bietet keine Cloud-Synchronisierung. Ein Konto ist nicht erforderlich; die Desktop-App enthält keine Werbung und keinen Endpunkt für App-Analysedaten.",
          "Enigma ist ein historischer Lernsimulator und kein Werkzeug zum heutigen Schutz vertraulicher Informationen. Verwenden Sie Testtexte statt personenbezogener oder sensibler Angaben.",
        ],
      },
      preferences: {
        title: "Gespeicherte Spracheinstellung",
        paragraphs: [
          "Die App speichert die gewählte Oberflächensprache lokal in den Windows-Anwendungseinstellungen. Die Auswahl der Systemsprache entfernt die ausdrücklich gespeicherte Spracheinstellung. Die Darstellungsauswahl wird in dieser Implementierung nicht gespeichert.",
          "Der Entwickler erhält diese Einstellungen nicht über die App. Eine Store-Installation kann paketprivate Einstellungen getrennt von einer EXE-Installation speichern; Zurücksetzen oder Deinstallieren kann sie entfernen.",
        ],
      },
      clipboard: {
        title: "Sie entscheiden über das Kopieren",
        paragraphs: [
          "Ergebnis kopieren legt das Ergebnis in der Windows-Zwischenablage ab. Andere Programme, der Zwischenablageverlauf oder die Windows-Synchronisierung können entsprechend Ihren Windows-Einstellungen auf diese Kopie zugreifen. Bereits von anderer Software angelegte Kopien kann die App nicht zurückrufen.",
        ],
      },
      choices: {
        title: "Ihre Möglichkeiten und die Aufbewahrung",
        paragraphs: [
          "Leeren entfernt die angezeigte Nachricht und Ausgabe; das Schließen der App beendet die aktuelle Sitzung. Dies garantiert keine sichere Löschung aus dem Arbeitsspeicher, Zwischenablageverlauf, Bildschirmaufnahmen, Systemdiagnosen oder selbst angelegten Kopien.",
          "Sie kontrollieren Texte, die Sie außerhalb der App kopieren oder speichern. Nutzen Sie die Windows-Funktionen für Zwischenablageverlauf, Zurücksetzen und Deinstallation. Der Entwickler betreibt kein serverseitiges Archiv der Simulatornachrichten.",
        ],
      },
      "external-services": {
        title: "Windows, Store und diese Website",
        paragraphs: [
          "Microsoft betreibt Windows-Diagnosen, Microsoft-Store-Verteilung und Updates nach eigenen Datenschutzbedingungen. Der Besuch dieser Website oder externer Support- und Quellcode-Links erzeugt Webanfragen bei diesen Diensten und ihren Hosting-Anbietern. Dies ist von der lokalen Textverarbeitung der App getrennt.",
        ],
      },
      support: {
        title: "Herausgeber und Support",
        paragraphs: [
          "Der Herausgeber betreut dieses Open-Source-Projekt auf GitHub. Wenn Sie freiwillig ein Support-Issue eröffnen, verarbeitet GitHub Ihr Konto und den eingereichten Inhalt nach seinen Bedingungen. Öffentliche Issues sind für andere sichtbar. Teilen Sie nur Testbeispiele, keine privaten Nachrichten, Zugangsdaten oder personenbezogenen Angaben.",
          "Supportinhalte dienen der Untersuchung des gemeldeten Problems. Sie bestimmen den Inhalt und können GitHub-Funktionen nutzen oder im Issue beim Betreuer Korrektur oder Entfernung anfragen, unter Berücksichtigung der Aufbewahrung durch GitHub und vorhandener öffentlicher Kopien. Änderungen der Datenverarbeitung der App werden auf dieser Seite dokumentiert.",
        ],
      },
    },
  },
  it: {
    title: "Privacy dell'app desktop",
    description:
      "Come l'app Enigma M3/M4 per Windows gestisce testi di esempio, preferenze locali, appunti e richieste di assistenza.",
    link: "Privacy dell'app",
    home: "Pagina iniziale",
    updated: "Aggiornamento",
    publisher:
      "Editore: Łukasz Perek. Ambito: applicazione desktop Enigma M3/M4 per Windows, versioni 1.x.",
    supportLink: "Assistenza del progetto su GitHub",
    sections: {
      "local-processing": {
        title: "Il testo resta nel simulatore locale",
        paragraphs: [
          "L'app elabora sul tuo dispositivo il testo e le impostazioni della macchina che inserisci. Non salva automaticamente su disco l'input, l'output o la traccia degli scatti, non li invia allo sviluppatore e non offre sincronizzazione cloud. Non serve un account e l'app desktop non contiene pubblicità né un endpoint di analisi dell'applicazione.",
          "Enigma è un simulatore storico didattico, non uno strumento moderno per proteggere informazioni riservate. Usa testi di prova anziché dati personali o sensibili.",
        ],
      },
      preferences: {
        title: "Preferenza della lingua salvata",
        paragraphs: [
          "L'app salva localmente la lingua scelta nelle impostazioni delle applicazioni Windows. Selezionare la lingua di sistema rimuove la preferenza esplicita dell'app. Questa implementazione non salva la scelta dell'aspetto.",
          "Lo sviluppatore non riceve queste preferenze tramite l'app. Un'installazione dallo Store può mantenere impostazioni private del pacchetto separate da quelle dell'installazione EXE; il ripristino o la disinstallazione possono rimuoverle.",
        ],
      },
      clipboard: {
        title: "La copia è una tua scelta",
        paragraphs: [
          "Copia risultato inserisce il risultato negli appunti di Windows. Altri programmi, la cronologia o la sincronizzazione degli appunti possono accedere alla copia secondo le impostazioni di Windows. L'app non può revocare copie già effettuate da altri programmi.",
        ],
      },
      choices: {
        title: "Controlli e conservazione",
        paragraphs: [
          "Cancella rimuove il messaggio e il risultato visualizzati; chiudere l'app termina la sessione del simulatore. Non è una garanzia di cancellazione sicura dalla memoria, dalla cronologia degli appunti, dalle schermate, dalla diagnostica di sistema o dalle copie che crei.",
          "Controlli tu i testi copiati o salvati fuori dall'app. Usa i controlli di Windows per gestire cronologia degli appunti, ripristino e rimozione dell'applicazione. Lo sviluppatore non gestisce un archivio server dei messaggi del simulatore.",
        ],
      },
      "external-services": {
        title: "Windows, Store e questo sito",
        paragraphs: [
          "Microsoft gestisce diagnostica Windows, distribuzione tramite Microsoft Store e aggiornamenti secondo le proprie condizioni di privacy. Visitare questo sito o collegamenti esterni di assistenza e codice sorgente genera richieste web gestite da tali servizi e dai loro fornitori di hosting. Questi servizi sono separati dall'elaborazione locale del testo nell'app.",
        ],
      },
      support: {
        title: "Editore e assistenza",
        paragraphs: [
          "L'editore mantiene questo progetto open source su GitHub. Se apri volontariamente una segnalazione, GitHub elabora account e contenuto secondo le proprie condizioni. Le segnalazioni pubbliche sono visibili ad altri. Condividi solo esempi di prova, senza messaggi privati, credenziali o dati personali.",
          "I contenuti dell'assistenza servono a esaminare il problema segnalato. Decidi tu cosa inviare e puoi usare i controlli di GitHub o chiedere al responsabile nella segnalazione correzioni o rimozione, tenendo conto della conservazione di GitHub e delle copie pubbliche esistenti. Questa pagina rifletterà eventuali cambiamenti nel trattamento dei dati dell'app.",
        ],
      },
    },
  },
  ja: {
    title: "デスクトップアプリのプライバシー",
    description:
      "Windows向けEnigma M3/M4によるサンプル文章、ローカル設定、クリップボード、サポート情報の取り扱いについて。",
    link: "アプリのプライバシー",
    home: "ホーム",
    updated: "更新日",
    publisher:
      "発行者：Łukasz Perek。対象：Windows向けEnigma M3/M4デスクトップアプリの1.x系列。",
    supportLink: "GitHubのプロジェクトサポート",
    sections: {
      "local-processing": {
        title: "文章はローカルのシミュレーターで処理されます",
        paragraphs: [
          "入力した文章と機械の設定は、ご自身の端末内で処理されます。入力、出力、ステップ表示をディスクに自動保存したり、開発者へ送信したりする機能や、クラウド同期はありません。アカウントは不要で、デスクトップアプリには広告やアプリ分析データの送信先はありません。",
          "Enigmaは歴史を学ぶためのシミュレーターであり、現在の機密情報を保護するためのツールではありません。個人情報や機密情報ではなく、架空のサンプル文章を使用してください。",
        ],
      },
      preferences: {
        title: "保存される言語設定",
        paragraphs: [
          "選択した表示言語は、Windowsのアプリ設定として端末内に保存されます。システムの言語を選ぶと、アプリ独自の言語設定が削除されます。この実装では表示テーマの選択は保存されません。",
          "アプリを通じてこれらの設定が開発者に送られることはありません。Store版はEXE版とは別のパッケージ専用設定を持つ場合があり、リセットやアンインストールによって削除されることがあります。",
        ],
      },
      clipboard: {
        title: "コピーは利用者が選択します",
        paragraphs: [
          "結果のコピーを選ぶと、処理結果がWindowsのクリップボードに入ります。他のソフトウェア、クリップボードの履歴や同期が、Windowsの設定に従ってその内容にアクセスする場合があります。他のソフトウェアが既に作成したコピーをアプリから取り消すことはできません。",
        ],
      },
      choices: {
        title: "操作とデータの保持",
        paragraphs: [
          "クリアは表示中の文章と結果を消し、アプリを閉じると現在のシミュレーターのセッションが終了します。ただし、メモリ、クリップボードの履歴、画面の記録、システムの診断情報、ご自身で作成したコピーからの安全な消去を保証するものではありません。",
          "アプリの外へコピーしたり保存したりする文章は、ご自身で管理します。クリップボードの履歴、アプリのリセットや削除にはWindowsの機能を使用してください。開発者はシミュレーターの文章を保存するサーバー側の保管庫を運営していません。",
        ],
      },
      "external-services": {
        title: "Windows、Store、このウェブサイト",
        paragraphs: [
          "Windowsの診断、Microsoft Storeでの配布と更新は、Microsoft自身のプライバシー条件で運営されます。このサイトや外部のサポート・ソースコードへのリンクを開くと、各サイトとホスティング事業者が扱うウェブリクエストが発生します。これらはアプリ内のローカルな文章処理とは別のサービスです。",
        ],
      },
      support: {
        title: "発行者とサポート",
        paragraphs: [
          "発行者はこのオープンソースプロジェクトをGitHubで管理しています。任意で問い合わせのIssueを作成すると、アカウントと投稿内容はGitHubの条件で処理されます。公開Issueは他の人も閲覧できます。再現用の架空の例だけを共有し、私的な文章、認証情報、個人情報を投稿しないでください。",
          "投稿されたサポート情報は報告内容の調査に使われます。送る内容はご自身で選び、GitHubの機能やIssue内での管理者への依頼により、訂正や削除を求めることができます。ただし、GitHubの保持方針や既存の公開コピーの影響を受けます。アプリのデータの取り扱いに変更があった場合は、このページに反映します。",
        ],
      },
    },
  },
};

export function privacyHref(locale: Locale): string {
  return `${homeHref(locale)}privacy/`;
}
export const privacyLanguages: LanguageLink[] = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: privacyHref(code),
}));
