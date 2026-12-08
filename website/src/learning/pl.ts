import type { EnigmaLesson } from "./types";

export default {
  title: "Enigma: od klawisza do szyfrogramu",
  subtitle:
    "Krótka historia, droga sygnału i mechaniczny szczegół, przez który symulacja licznika nie wystarcza.",
  entry: "Przeczytaj: jak działa Enigma",
  meta: "Podstawy · około 15 minut · bez znajomości programowania",
  contents: "W tym artykule",
  goalsTitle: "Po lekturze potrafisz…",
  goals: [
    "Prześledzić sygnał w M3 i wyjaśnić, co dodaje M4.",
    "Odróżnić kolejność wirników, pozycje początkowe i ustawienia pierścieni.",
    "Przewidzieć podwójny krok środkowego wirnika i wyjaśnić, dlaczego sama odwracalność nie potwierdza poprawności symulatora.",
  ],
  headings: {
    history: "01 / Maszyna z historią",
    signal: "02 / Co robi jedno naciśnięcie klawisza",
    settings: "03 / Ustawienia, które łatwo pomylić",
    mathematics: "04 / Matematyka potrzebuje stanu",
    stepping: "05 / Dlaczego wirniki nie są licznikiem",
    practice: "06 / Sprawdź zrozumienie",
    sources: "Źródła i dalsza lektura",
  },
  history: [
    {
      date: "1918 → lata 20.",
      title: "Przed wojną: wynalazek komercyjny",
      body: "Arthur Scherbius złożył niemiecki wniosek patentowy na aparat szyfrujący 23 lutego 1918 roku. W latach 20. pojawiły się maszyny komercyjne, a później warianty wojskowe. Enigma była rodziną urządzeń, a nie jednym niezmiennym modelem wojennym.",
      refs: [1],
    },
    {
      date: "1932",
      title: "Polski przełom matematyczny",
      body: "Marian Rejewski odtworzył okablowanie wojskowej maszyny za pomocą teorii permutacji i materiałów uzyskanych dzięki francuskiemu wywiadowi. Wraz z Jerzym Różyckim i Henrykiem Zygalskim rozwijał metody oraz narzędzia odzyskiwania zmieniających się kluczy. Poznanie konstrukcji i znalezienie ustawień konkretnej wiadomości to różne osiągnięcia.",
      refs: [2, 3],
    },
    {
      date: "Lipiec 1939 → II wojna światowa",
      title: "Przekazana wiedza, dalsza współpraca",
      body: "W lipcu 1939 roku pod Warszawą polscy specjaliści przekazali wyniki Brytyjczykom i Francuzom. W czasie wojny prace kontynuowały zespoły alianckie. W Bletchley Park bomba Turinga–Welchmana wspomagała poszukiwanie ustawień. Nie istniało jedno magiczne rozwiązanie dla każdej sieci i każdego dnia.",
      refs: [3, 4, 10],
    },
    {
      date: "1942",
      title: "M4 zmienia problem marynarki",
      body: "Czterowirnikowa M4 weszła do operacyjnego użycia w łączności U-Bootów 1 lutego 1942 roku. Dodano ręcznie ustawiany wirnik grecki i cienki reflektor, zachowując trzy wirniki ruchome. Nie oznaczało to jednoczesnej wymiany wszystkich maszyn marynarki.",
      refs: [5],
    },
  ],
  signal: [
    "Enigma jest maszyną elektromechaniczną. Naciśnięcie klawisza najpierw przesuwa odpowiednie wirniki, a dopiero potem obwód elektryczny wybiera lampkę. Świecąca litera jest wynikiem, nie znakiem drukowanym na papierze. Kolejne naciśnięcie korzysta już z nowego stanu.",
    "Łącznica zamienia litery połączone parami w obu kierunkach. Koło wejściowe ETW łączy stronę klawiatury z zespołem wirników. Wirnik jest permutacją 26 styków. W drodze powrotnej sygnał przechodzi przez odwrotność okablowania, a nie drugi raz przez to samo przekształcenie w przód.",
    "Reflektor łączy styki parami i zawraca sygnał. Przy identycznej pełnej konfiguracji i pozycjach początkowych ta sama operacja odzyskuje tekst jawny. Przed osobnym odszyfrowaniem trzeba odtworzyć stan początkowy; kontynuacja od końcowych pozycji szyfrowania nie wystarczy.",
  ],
  diagramTitle: "Przepływ sygnału / M3",
  workedExample:
    "Przykład: I–II–III od lewej, reflektor B, pierścienie AAA, początkowe okienka AAA, pusta łącznica. Naciśnij A: przed przepływem sygnału okienka zmienią się na AAB. Dwa poniższe wiersze podają wartości liter w siedmiu kolejnych polach każdego wiersza diagramu; zaświeci B.",
  diagramCaption:
    "Autorski diagram logiczny, nie fizyczny schemat połączeń. R, M i L oznaczają prawy, środkowy i lewy wirnik z perspektywy operatora. Oba wiersze czytaj od lewej do prawej. Wszystkie wirniki są już w pozycjach po kroku. Wiersz powrotny zaczyna się przy tym samym reflektorze.",
  signalLabels: [
    "Klawisz",
    "Łącznica",
    "Wejście",
    "Prawy",
    "Środkowy",
    "Lewy",
    "Reflektor",
    "Lampka",
  ],
  forward: "1 / Droga do reflektora",
  backward: "2 / Droga powrotna",
  m4: "M4 umieszcza nieruchomy wirnik Beta lub Gamma między L a cienkim reflektorem. Sygnał przechodzi przez niego w przód, a wraca przez odwrotność jego okablowania. Ma on pozycję i ustawienie pierścienia, ale nie przesuwa się przy naciskaniu klawiszy.",
  settingsIntro:
    "Opis klucza powinien określać model i wszystkie istotne ustawienia. Przykłady są syntetyczne. Dokumenty historyczne zwykle podają wirniki od lewej do prawej; pola konfiguracji tego projektu stosują kolejność od prawej do lewej.",
  settingHeaders: ["Ustawienie", "Co zmienia", "Przykład / konwencja"],
  settings: [
    [
      "Model i wybór wirników",
      "M3 ma trzy ruchome wirniki. M4 ma trzy ruchome i osobny wirnik grecki. Tożsamość wirnika określa okablowanie i pozycje przeniesienia ruchu.",
      "I–V mają po jednej pozycji przeniesienia. Morskie VI–VIII mają dwie: M i Z.",
    ],
    [
      "Kolejność / Walzenlage",
      "Określa, która permutacja znajduje się w danym gnieździe. Te same wirniki w innej kolejności zmieniają szyfr.",
      "Historyczne I–II–III od lewej odpowiada wpisowi III,II,I w projekcie.",
    ],
    [
      "Okienka początkowe / Grundstellung",
      "Litery widoczne przed pierwszym naciśnięciem klawisza. To stan wirników, a nie przesunięcia pierścieni.",
      "Historyczne A–D–U odpowiada wpisowi U,D,A w projekcie.",
    ],
    [
      "Pierścienie / Ringstellung",
      "Przesuwają pierścień alfabetu względem rdzenia z przewodami. W omawianych wirnikach wojskowych wycięcie jest częścią pierścienia, więc przeniesienie ruchu nadal zachodzi przy tej samej literze w okienku mimo zmiany pierścienia.",
      "Historyczne A / 01 = tutaj 0; B / 02 = 1. Nie przepisuj 01 bezpośrednio jako wartości 1.",
    ],
    [
      "Reflektor / UKW",
      "Określa pary połączeń zawracających sygnał. M4 wymaga zgodnego cienkiego reflektora zamiast zwykłego szerokiego reflektora M3.",
      "W przykładach M3: B lub C. M4: B-THIN lub C-THIN.",
    ],
    [
      "Wirnik grecki / Zusatzwalze",
      "Tylko M4: Beta lub Gamma, jego pierścień i pozycja początkowa. Nie jest to czwarty szybki wirnik.",
      "M3 nie ma ustawienia wirnika greckiego.",
    ],
    [
      "Łącznica i prezentacja",
      "Pary łącznicy wpływają na szyfr. Grupowanie w bloki po pięć zmienia wyłącznie prezentację; ślad ruchu tylko objaśnia działanie.",
      "A-B zamienia A z B; litera nie może należeć do dwóch par. Aplikacja zachowuje spacje i interpunkcję bez ruchu wirników — to konwencja programu, nie fizyczny klawisz spacji.",
    ],
  ],
  mathematics: [
    "Poprawny model matematyczny może odtworzyć Enigmę. Nie wystarczy statyczne podstawienie ani licznik pomijający mechanizm zapadek. Oddziel przejście stanu T od podstawienia E dla danego stanu: najpierw aktualizuj stan, potem przekształcaj literę.",
    "S oznacza łącznicę, R, M i L — permutacje wirników przy bieżących przesunięciach, a U — reflektor. Złożenie funkcji obliczamy od prawej do lewej. Wojskowe ETW jest w tej konwencji przekształceniem identycznościowym; dla modelu z innym okablowaniem wejściowym trzeba je jawnie uwzględnić.",
    "Reflektor nie ma punktów stałych i łączy styki parami. Sprzężenie przez drogę wirników i łącznicę zachowuje te własności: E(E(x)) = x oraz E(x) ≠ x dla tego samego nieruchomego stanu. To wyprowadzenie, nie test mechaniki. Błędny symulator także może odszyfrowywać własny wynik, jeśli w obu kierunkach powtarza tę samą błędną sekwencję stanów.",
  ],
  formulaCaption:
    "M3 po wykonaniu kroku. Wykładnik −1 oznacza odwrotność przekształcenia, a nie mechaniczny obrót wstecz. W M4 na drodze sygnału dodaj G przed U oraz G⁻¹ za nim.",
  rotorFormula:
    "Dla permutacji przewodów W, indeksu litery x, pozycji okienka p i pierścienia r (wszędzie A = 0), przejście w przód wynosi F(x) = (W((x + p − r) mod 26) − p + r) mod 26. Powrót zastępuje W przez W⁻¹. Wynik zawsze sprowadź do 0…25. Te równania opisują przesunięcie elektryczne; nie decydują, kiedy zmienić p.",
  stepping: [
    "Maszyna wojskowa używa zapadek i kół zapadkowych, a nie zwykłych kół licznika. Wycięcie pozwala zapadce zazębić kolejny wirnik. Kiedy środkowy wirnik jest we własnej pozycji przeniesienia, mechanizm przesuwa go razem z lewym. Dlatego może ruszyć przy dwóch kolejnych naciśnięciach.",
    "Wszystkie warunki przeniesienia odczytaj z okienek przed ruchem. Prawy wirnik rusza zawsze. Środkowy rusza, jeśli prawy jest przy wycięciu LUB środkowy jest przy wycięciu. Lewy rusza, jeśli środkowy jest przy wycięciu. Każdy wykonuje najwyżej jeden krok na naciśnięcie, także gdy oba warunki są prawdziwe.",
  ],
  orderNote:
    "Konwencja przykładu: widok operatora, LEWY–ŚRODKOWY–PRAWY = I–II–III, pierścienie A–A–A. III przenosi ruch przy V, a II przy E. Tabela pokazuje stan przed pierwszym naciśnięciem i po każdym kolejnym. Wejście programu ma odwrotną kolejność.",
  timelineTitle: "Trzy naciśnięcia obejmujące podwójny krok",
  timelineHeaders: ["Naciśnięcie", "Okienka L–M–R", "Dlaczego nastąpił ruch"],
  timelineReasons: [
    "Stan początkowy. Prawy U i środkowy D nie są przy pozycjach przeniesienia.",
    "Rusza tylko prawy wirnik: U → V.",
    "Prawy zaczyna przy V, więc przesuwa środkowy D → E, sam przechodząc V → W.",
    "Środkowy zaczyna przy E: rusza E → F razem z lewym A → B. Prawy też rusza W → X.",
  ],
  odometer:
    "Środkowy przechodzi D → E → F przy dwóch kolejnych naciśnięciach. Naiwny licznik daje ADU → ADV → ADW → ADX, bo czeka na Z → A. Nawet model z przeniesieniem przy poprawnym wycięciu daje ADU → ADV → AEW → AEX: nadal pomija ruch od własnego wycięcia środkowego wirnika. Double-stepping nie oznacza E → G podczas jednego naciśnięcia.",
  algorithmTitle: "Najpierw decyzja. Potem ruch. Na końcu sygnał.",
  algorithmCaption:
    "Pseudokod opisuje jedno naciśnięcie klawisza litery w zapadkowym mechanizmie wojskowej M3/M4. Zbiór pozycji przeniesienia obsługuje wirniki z jednym i dwoma wycięciami. Wirnik grecki nie uczestniczy w tym przejściu.",
  decisionLabels: [
    "Odczytaj stare pozycje",
    "Zapamiętaj oba warunki wycięć",
    "Przesuń wybrane wirniki raz",
    "Przeprowadź sygnał elektryczny",
  ],
  pitfallsTitle: "Co powinien sprawdzać symulator?",
  pitfalls: [
    "Niezależny wektor z oczekiwanym szyfrogramem, nie tylko powrót szyfrowanie–odszyfrowanie. Dla M3 I–II–III od lewej, reflektora B, pierścieni AAA, początku AAA i pustej łącznicy: AAAAA → BDZGO. To syntetyczny przykład regresji.",
    "Powyższą sekwencję graniczną oraz oba wycięcia jednocześnie: AEV → BFW, nigdy BGW. Dwa powody ruchu środkowego łączy LUB, a nie dwa zwiększenia pozycji.",
    "Pierścienie inne niż A, odwrotność okablowania i jawną kolejność wirników. Morskie VI–VIII wymagają obu pozycji M i Z; jedno zapisane wycięcie nie wystarcza.",
    "Nieruchomy wirnik grecki M4 i zgodny cienki reflektor. Krótki wektor M3 nie potwierdza ani zgodności M4, ani wszystkich granic przeniesienia.",
  ],
  practiceIntro:
    "Najpierw przewiduj, potem otwórz wyjaśnienie. Pytania działają bez JavaScriptu, nie wysyłają ani nie zapisują odpowiedzi.",
  exercises: [
    {
      question:
        "Zaczynasz przy ADV z przykładu. Jakie będą dwa kolejne stany okienek?",
      answer:
        "AEW, następnie BFX. Przy drugim naciśnięciu środkowy zaczyna na E, więc rusza ponownie, przesuwając lewy wirnik. Model licznika to pomija.",
    },
    {
      question:
        "Czy program odszyfrowujący własny wynik musi być zgodny z prawdziwą Enigmą?",
      answer:
        "Nie. Program z błędnym przejściem może używać tej samej błędnej sekwencji stanów w obu kierunkach. Potrzeba niezależnego oczekiwanego szyfrogramu i testów granicznych stanów mechanizmu.",
    },
    {
      question:
        "Czy zmiana pierścienia z A na B przesuwa literę okienka, przy której wirnik II przenosi ruch?",
      answer:
        "Nie w omawianych wirnikach wojskowych: wycięcie leży na pierścieniu alfabetu, więc literą przeniesienia pozostaje E. Zmienia się przesunięcie rdzenia z przewodami. Nie uogólniaj tego na każdą maszynę wirnikową.",
    },
  ],
  reveal: "Pokaż wyjaśnienie",
  sourcesIntro:
    "Źródła sprawdzono 8 grudnia 2026 roku. Materiały historyczne i techniczne pełnią różne role. Równania, przykłady i diagramy są naszym autorskim sposobem objaśnienia, a nie reprodukcjami ilustracji ze źródeł.",
  rights:
    "Autorski tekst i diagramy; nie reprodukujemy cudzych fotografii, zrzutów ani faksymiliów. Prawa do źródeł pozostają przy ich właścicielach. Publiczny dostęp do archiwum lub PDF nie daje zgody na ponowne publikowanie ilustracji. Materiał dotyczy historycznej maszyny, nie współczesnego bezpiecznego szyfrowania.",
} satisfies EnigmaLesson;
