import { desktopRelease } from "./content";

export default {
  eyebrow: "ENIGMA / OTWARTA EDUKACJA",
  home: "Strona główna",
  nav: { about: "O projekcie", roadmap: "Plan rozwoju", projects: "Projekty" },
  pages: {
    about: {
      title: "Zrozum system. Sprawdź go w praktyce.",
      intro:
        "Enigma rozwija się w otwartą platformę edukacyjną o kryptografii, cyberbezpieczeństwie, sieciach i systemach komputerowych. Zaczynamy od działającego symulatora historycznego, a naszym kierunkiem jest nauka przez eksperymenty.",
      blocks: [
        {
          title: "Od ciekawości do zrozumienia",
          body: "Przewiduj wynik, zmieniaj jedno ustawienie, obserwuj i wyjaśniaj. Chcemy, aby każde doświadczenie kończyło się umiejętnością, którą potrafisz pokazać samodzielnie.",
        },
        {
          title: "Historia jako punkt wyjścia",
          body: "Symulator Enigmy M3/M4 łączy historię komputerów z praktycznym badaniem mechanizmów. Pozostaje wspieranym projektem większej platformy. Kod i narzędzia offline są dostępne już teraz.",
          href: "/pl/projects/",
          action: "Poznaj projekt",
        },
        {
          title: "Otwarte podejście",
          body: "Czytaj kod, odtwarzaj eksperymenty i poprawiaj wyjaśnienia. Projekt jest open source. Możesz pomagać w programowaniu, dostępności, materiałach edukacyjnych i tłumaczeniach.",
          href: "https://github.com/wrogistefan/enigma_m4",
          action: "Kod i współtworzenie",
        },
        {
          title: "Jasne granice",
          body: "Historyczna Enigma jest modelem edukacyjnym, nie ochroną współczesnych danych. Nowe lekcje i eksperymenty przeglądarkowe są w przygotowaniu. Oddzielamy dostępne narzędzia od planów.",
          href: "/pl/roadmap/",
          action: "Zobacz kolejne kroki",
        },
      ],
    },
    roadmap: {
      title: "Platforma, która rośnie dzięki użytecznym doświadczeniom.",
      intro:
        "Priorytetami są strona edukacyjna i utrzymanie aplikacji Windows offline. Dostępne materiały pokazujemy osobno od planowanych doświadczeń przeglądarkowych.",
      blocks: [
        {
          title: "Dostępne / Enigma M3 i M4",
          body: "Korzystaj z biblioteki Python, interfejsu terminalowego lub aplikacji Windows offline. Wydanie Windows 1.2.0 zawiera czytelniejszy układ ustawień i pokazuje wirnik grecki tylko dla M4. Wersja 1.1.2 poprawia krok przy jednoczesnych wycięciach i przywraca oba punkty obrotu M i Z dla wirników VI–VIII. Odczyt szyfrogramów utworzonych przez wcześniejszy błędny mechanizm może wymagać pierwotnej wersji aplikacji.",
          href: "/pl/projects/",
          action: "Poznaj dostępne narzędzia",
        },
        {
          title: "Dostępne / Czytanie i ćwiczenia",
          body: "Podstawy, pięć artykułów i trzy lekcje z ćwiczeniami są dostępne we wszystkich pięciu językach. Użyj symulatora lub przejdź tabele lekcji bez instalacji.",
        },
        {
          title: "Następnie / Doświadczenie w przeglądarce",
          body: "Przygotujemy ograniczone zakresem doświadczenie przeglądarkowe, sprawdzone z wynikami referencyjnymi, a potem połączymy ścieżkę i przetestujemy ją z uczącymi się. Interaktywne doświadczenie przeglądarkowe nie jest jeszcze dostępne.",
        },
        {
          title: "Równolegle / Wygodniejszy Windows",
          body: "Dostarczone w 1.1.1: większe pola ustawień, czytelniejsze tłumaczenia i cała konfiguracja danego modelu bez rozwijania ustawień zaawansowanych. Microsoft Store oferuje już wersję 1.2.0 obok osobnego instalatora EXE.",
        },
        {
          title: "Dalej / Poza historyczną maszyną",
          body: "Uwierzytelnianie, sieci, Linux, systemy operacyjne i podstawy bezpieczeństwa. Kolejne projekty i materiały na zajęcia będą pojawiać się wraz z gotowymi ścieżkami nauki.",
        },
        {
          title: "Śledź prace",
          body: "Publiczny tracker opisuje zakres i zależności zadań. Enigma M4 1.2.0 jest dostępna w Microsoft Store i jako zaakceptowany instalator Windows EXE. Pakiet Python 1.2.1 poprawia opis PyPI i zrzuty Textual.",
          href: "https://github.com/wrogistefan/enigma_m4/issues/43",
          action: "Otwórz plan prac na GitHubie",
        },
      ],
    },
    projects: {
      title: "Narzędzia, które możesz poznać i rozbudować.",
      intro:
        "Zacznij od Enigmy M3/M4: historycznego symulatora dostępnego jako biblioteka Python, interfejs terminalowy i aplikacja Windows offline. Laboratoria przeglądarkowe są planowane, jeszcze nie są dostępne.",
      blocks: [
        {
          title: "Windows / Enigma M3 i M4",
          body: "Wersja 1.2.0 działa offline na Windows 11 x64 i zawiera pięć języków interfejsu. Instalator jest niepodpisany. Przed uruchomieniem przeczytaj instrukcję i sprawdź sumę SHA-256.",
          href: desktopRelease.url,
          action: "Pobierz wydanie Windows 1.2.0",
        },
        {
          title: "Przed instalacją",
          body: "Weryfikacja sumy kontrolnej, instalacja, aktualizacja i usuwanie aplikacji oraz wyjaśnienie ostrzeżeń Windows o podpisie.",
          href: desktopRelease.guideUrl,
          action: "Przeczytaj instrukcję pobierania",
        },
        {
          title: "Biblioteka Python",
          body: "Zainstaluj enigma-m4, konfiguruj maszyny i przetwarzaj wiadomości we własnym projekcie. Każda niezależna operacja zaczyna się od ustawionych pozycji początkowych.",
          href: "https://github.com/wrogistefan/enigma_m4/blob/main/docs/API_REFERENCE.md",
          action: "Poznaj API",
        },
        {
          title: "Terminal / Textual",
          body: "Zainstaluj opcjonalny pakiet enigma-m4[ui] i uruchom enigma. Konfiguruj maszynę, przetwarzaj wiadomości i obserwuj ruch wirników z klawiatury.",
          href: "https://github.com/wrogistefan/enigma_m4/blob/main/docs/USER_MANUAL.md",
          action: "Otwórz podręcznik",
        },
        {
          title: "Eksperymentuj świadomie",
          body: "Enigma nie zapewnia współczesnego bezpiecznego szyfrowania. Używaj przykładowych wiadomości. Te same ustawienia i pozycje początkowe pozwalają badać wzajemność maszyny.",
        },
      ],
    },
  },
};
