---
locale: pl
title: Jak działała Enigma krok po kroku?
subtitle: Prześledź jedno naciśnięcie klawisza — od klawiatury do zapalonej litery na panelu.
description: Prześledź drogę sygnału przez łącznicę, wirniki i reflektor Enigmy. Zobacz, dlaczego szyfrowanie zmieniało się po każdym naciśnięciu klawisza.
series: "Seria B · Jak działała Enigma · 01"
contents: W tym artykule
keywords:
  [
    maszyna Enigma,
    jak działała Enigma,
    Enigma krok po kroku,
    wirniki Enigmy,
    łącznica wtyczkowa,
    reflektor Enigmy,
    ruch wirników,
  ]
---

Naciskasz literę na klawiaturze Enigmy, a nad nią zapala się inna litera. Zapisujesz wskazanie lampki, naciskasz kolejny klawisz i powtarzasz tę czynność. Z perspektywy operatora szyfrowanie odbywało się znak po znaku.

Wewnątrz maszyny każde naciśnięcie klawisza łączyło ruch mechaniczny z działaniem obwodu elektrycznego. Ruch zmieniał położenie wirników. Następnie obwód łączył naciśnięty klawisz z lampką poprzez wewnętrzne okablowanie. [1](#source-1)

Enigma była rodziną maszyn szyfrujących używanych przez niemieckie siły zbrojne podczas drugiej wojny światowej. **Szyfr** przekształca czytelną wiadomość, czyli **tekst jawny**, w wiadomość zaszyfrowaną, czyli **szyfrogram**. Zrozumienie tej przemiany pozwala dostrzec zarówno siłę Enigmy, jak i ograniczenia wynikające z jej konstrukcji. [2](#source-2)

Przyjrzymy się standardowej wojskowej Enigmie z trzema wirnikami i łącznicą wtyczkową. Inne wersje różniły się konstrukcją. Na przykład morska M4 miała dodatkowy, czwarty wirnik, który podczas pisania pozostawał nieruchomy. Odłożymy te różnice na bok i prześledzimy działanie maszyny trzywirnikowej od klawisza do lampki. [3](#source-3)

## Główne części maszyny

### Klawiatura: wybór litery wejściowej

Klawiatura miała 26 klawiszy literowych. Naciśnięcie jednego z nich wybierało literę do przetworzenia.

W odróżnieniu od zwykłej maszyny do pisania standardowa Enigma z panelem lampek nie drukowała wyniku. Naciśnięcie klawisza uruchamiało mechaniczne połączenie i przełącznik elektryczny. Klawiatura nie służyła więc wyłącznie do wprowadzania danych: pomagała skoordynować ruch i elektryczne działanie urządzenia. [4](#source-4)

### Panel lampek: wyświetlanie wyniku

Nad klawiaturą znajdował się panel z podświetlanymi literami. Ten **panel lampek** wskazywał wynik: po zamknięciu obwodu zapalała się jedna lampka.

Operator lub jego pomocnik zapisywał wskazaną literę. Przy szyfrowaniu stawała się ona częścią szyfrogramu. Przy odszyfrowywaniu lampki pokazywały odzyskany tekst jawny.

Warto rozróżniać wejście i wyjście. Naciśnięty klawisz wskazywał przetwarzaną literę, a zapalona lampka — wynik. [5](#source-5)

### Łącznica wtyczkowa: zamiana par połączeń

Z przodu wojskowej maszyny znajdowała się łącznica z gniazdami. Przewody łączyły wybrane pary liter.

Załóżmy, że przewód łączył A z G. Sygnał wchodzący przez A był kierowany na połączenie G, a sygnał wchodzący przez G — na A. Litera bez przewodu przechodziła przez ten etap bez zamiany.

Łącznica działała również na sygnał powracający, zanim dotarł on do lampek. Wpływała zatem na obie strony obwodu wirników.

Przewód między A i G nie oznaczał, że naciśnięcie A po prostu zapali G. Sygnał musiał jeszcze przebyć resztę maszyny. Przewód zmieniał jego drogę wejścia do tego obwodu i wyjścia z niego. [6](#source-6)

### Wirniki: obracające się koła z okablowaniem

**Wirnik** był kołem z 26 stykami elektrycznymi po każdej stronie. Wewnętrzne przewody łączyły styki jednej strony ze stykami drugiej w przemieszanym układzie.

Trzy wirniki umieszczono obok siebie. Sygnał przechodził kolejno przez ich okablowanie: wyjście jednego stawało się wejściem następnego.

Obrót koła zmieniał ustawienie jego styków względem sąsiednich połączeń. Wewnętrzne przewody pozostawały takie same; zmieniało się ich ustawienie względem otoczenia.

Wyobraź sobie obracanie szablonu nad rzędem oznaczonych miejsc. Szablon pozostaje ten sam, ale jego otwory trafiają na inne oznaczenia. To analogia pomagająca zrozumieć zmianę ustawienia, a nie opis fizycznej budowy Enigmy. [7](#source-7)

### Reflektor: zawracanie sygnału

Po lewej stronie zespołu wirników znajdował się **reflektor**. Jego styki łączono w pary, dzięki czemu sygnał wracał przez wirniki inną drogą.

Ten układ nadawał standardowej maszynie dwie ważne właściwości. Szyfrowanie można było odwrócić przy tych samych ustawieniach maszyny, a żadna litera nie mogła zostać zaszyfrowana w samą siebie.

Druga właściwość dotyczyła całego obwodu. Pojedynczy wirnik mógł pozostawić konkretne połączenie bez zmiany, lecz cała maszyna nie mogła przekształcić jawnego A w szyfrowe A. [1, oryginalne s. 2–3](#source-1)

## Co się dzieje po naciśnięciu klawisza?

Posłużmy się demonstracją, którą można odtworzyć.

Umieścimy wirniki **I, II i III od lewej do prawej**, zastosujemy standardowy szeroki **reflektor B**, ustawimy wszystkie trzy pierścienie alfabetowe na **A** i zaczniemy od wskazania **A A A** w okienkach. Łącznica pozostanie bez przewodów.

To celowo proste ustawienia demonstracyjne, a nie twierdzenie dotyczące historycznej depeszy czy wojennego klucza. Poniższe wyniki obliczono na podstawie udokumentowanego okablowania wirników i reflektora. [4, tabele okablowania](#source-4)

### 1. Operator naciska A

Klawisz wprawia w ruch mechanizm przesuwu. Przy pierwszym naciśnięciu prawy wirnik przesuwa się o jedną pozycję, zmieniając wskazanie okienek z **A A A** na **A A B**.

Ruch następuje **zanim** obwód elektryczny przetworzy literę. Wynik odpowiada więc nowej pozycji wirnika, a nie pozycji widocznej przed naciśnięciem klawisza. [8, „A Brief Description of the Enigma Machine”](#source-8)

### 2. Przełącznik klawisza zamyka obwód

Po pełnym wciśnięciu klawisza jego przełącznik łączy zasilanie z wybranym wejściem.

Maszyna nie analizuje znaczenia A ani nie rozpoznaje tej litery jako części słowa. Reaguje na fizyczne połączenie. Litery są oznaczeniami, dzięki którym ludzie mogą korzystać z obwodu i zapisywać jego wyniki. [4, schemat obwodu](#source-4)

### 3. Sygnał dociera do łącznicy

W naszej demonstracji nie ma przewodów, więc sygnał przechodzi przez połączenie A bez zamiany z inną literą.

Zainstalowane przewody mogłyby przekierować go przed dotarciem do wirników. Pusta łącznica ułatwia prześledzenie przykładu, nie usuwając samego mechanizmu wirników. [6](#source-6)

### 4. Sygnał przechodzi przez wirniki

Stały element łączący, nazywany **walcem wejściowym**, prowadzi sygnał do zespołu wirników.

Patrząc od strony operatora, sygnał przechodzi przez **wirnik prawy, środkowy i lewy**. W naszym przykładzie oznacza to kolejno III, II i I.

Każde koło kieruje prąd przez swoje wewnętrzne okablowanie do styku po drugiej stronie. Trzy koła działają wspólnie: zmiana pozycji jednego zmienia jego połączenia z resztą zespołu. [7, schemat obwodu](#source-7)

### 5. Reflektor przekierowuje sygnał

Sygnał dociera do reflektora, który łączy styk wejścia z innym stykiem.

Powstaje droga powrotna przez zespół wirników. Reflektor jest połączeniem elektrycznym, a nie lustrem odsyłającym sygnał dokładnie tym samym przewodem, którym przyszedł. [7](#source-7)

### 6. Sygnał wraca przez wirniki

Droga powrotna prowadzi przez **wirnik lewy, środkowy i prawy**.

Prąd płynie przez okablowanie w przeciwnym kierunku, lecz nie oznacza to prostego anulowania wcześniejszej drogi. Reflektor skierował go na inne połączenie początkowe dla podróży powrotnej. [5](#source-5)

### 7. Sygnał ponownie przechodzi przez łącznicę

Po wyjściu z zespołu wirników przez walec wejściowy sygnał po raz drugi dociera do łącznicy.

Połączona para mogłaby ponownie zamienić jego drogę. Bez przewodów powracające połączenie pozostaje w naszym przykładzie niezmienione. Łatwo przeoczyć to drugie przejście, wyobrażając sobie maszynę jako jednokierunkowy łańcuch. [5](#source-5)

### 8. Zapala się lampka B

Przy podanych ustawieniach i pierwszym naciśnięciu zamknięty obwód zapala **B**. Operator zapisuje B jako szyfrowy odpowiednik tego konkretnego A.

Zwolnienie klawisza gasi lampkę. Wirniki pozostają w nowych pozycjach, gotowe na następne naciśnięcie. Przytrzymywanie klawisza nie powoduje ciągłego przetwarzania kolejnych liter. [4, schemat obwodu](#source-4)

Cała droga wyglądała tak:

**Klawiatura → łącznica → walec wejściowy → wirniki → reflektor → wirniki → walec wejściowy → łącznica → panel lampek.**

## Dlaczego szyfrowanie zmienia się przy każdym naciśnięciu?

Wyobraź sobie prosty szyfr podstawieniowy, który zawsze zastępuje A literą D. Pięć kolejnych A dałoby pięć kolejnych D. Podstawienie pozostaje stałe przez całą wiadomość.

Enigma zmieniała układ elektryczny podczas pisania. Wynik dla litery zależał od miejsca maszyny w sekwencji działania, zamiast od jednego niezmiennego alfabetu zastępczego. [1](#source-1)

### Klawisz przesuwa mechanizm

W standardowym mechanizmie trzywirnikowym prawy wirnik przesuwał się przy każdym pełnym naciśnięciu klawisza. Wycięcia i dźwignie mechaniczne sterowały momentem przesunięcia pozostałych wirników.

Na początek wystarczy wiedzieć, że prawe koło porusza się najczęściej, a pozostałe rzadziej. Mechanizm nie działał jednak dokładnie jak licznik przebiegu samochodu.

Podczas sekwencji przeniesienia środkowy wirnik mógł przesunąć się przy dwóch kolejnych naciśnięciach. To **podwójny krok**: dwa kroki przy następujących po sobie naciśnięciach, a nie skok o dwie pozycje za jednym razem. [9, s. 47–50](#source-9)

Nie musisz jeszcze zapamiętywać tej sekwencji. Najważniejsze, że ruch wynikał z reguł mechanicznych. Nie był nowym losowym przemieszaniem po każdej literze.

### Powtarzanie A daje zmieniające się wyniki

Kontynuujmy demonstrację bez resetowania maszyny:

| Naciśnięcie | Tekst jawny | Szyfrogram |
| ----------- | ----------- | ---------- |
| 1           | A           | B          |
| 2           | A           | D          |
| 3           | A           | Z          |
| 4           | A           | G          |
| 5           | A           | O          |

**AAAAA → BDZGO**

Wejście pozostaje takie samo, ale pozycje wirników się zmieniają. Każdy wynik trzeba rozumieć w kontekście konkretnego naciśnięcia.

To **nie** oznacza, że każda powtórzona litera tekstu jawnego musi dawać inną literę szyfrogramu. Litery wynikowe mogą się powtarzać. Istotne jest to, że Enigma nie stosowała stałej reguły w rodzaju „A zawsze zmienia się w B”.

Ruch nie czynił też maszyny nieprzewidywalną dla kogoś znającego pełną konfigurację początkową. Przywrócenie tej konfiguracji i powtórzenie wejścia odtwarzało tę samą sekwencję. [4, tabele okablowania; obliczona demonstracja](#source-4)

### Dlaczego ta sama maszyna mogła odszyfrowywać?

Obwód powrotny nadawał Enigmie **wzajemność**: przy danej pozycji wirników połączenie przekształcające A w B przekształcało również B w A.

W naszej demonstracji przywrócenie ustawień początkowych i wpisanie **BDZGO** pozwala odzyskać **AAAAA**.

Resetowanie jest kluczowe. Wpisanie B zaraz po zaszyfrowaniu pierwszego A ponownie przesunęłoby maszynę. Aby odwrócić wiadomość, maszyna odbiorcy musiała odtworzyć sekwencję pozycji maszyny nadawcy. [1, oryginalne s. 2–4](#source-1)

## Dlaczego złamanie Enigmy było tak trudne?

Trudność wynikała z połączenia zmiennych podstawień z kilkoma regulowanymi ustawieniami.

### Wiele konfiguracji początkowych

Operator mógł wybierać i układać wirniki, regulować pierścienie alfabetowe, ustawiać początkowe wskazania okienek i łączyć pary na łącznicy.

Trzy okienka, każde z 26 pozycjami, dają **17 576 możliwych wskazań**. To liczba możliwych wskazań, a nie twierdzenie, że mechanizm przechodził przez każde z nich przed powtórzeniem cyklu.

Łącznica dodawała szczególnie wiele możliwości. Przy dokładnie dziesięciu połączonych parach istnieje około **150 bilionów możliwych układów par**. Liczba dotyczy samej łącznicy przy tym założeniu; nie jest uniwersalną sumą dla wszystkich modeli czy procedur Enigmy. [10, kombinacje łącznicy i ustawienia wirników](#source-10)

Wielka liczba ustawień utrudniała proste przeszukiwanie. Nie dowodziła, że każda możliwa metoda ataku musiała sprawdzać je osobno.

### Litery w okienkach nie były całym ustawieniem

Pierścień alfabetowy można było regulować względem rdzenia wirnika z okablowaniem. To **ustawienie pierścienia** różniło się od obrócenia złożonego koła tak, aby w okienku pokazała się wybrana litera.

Sama fotografia trzech liter w okienkach nie ujawniałaby zatem wszystkiego, co potrzebne do odtworzenia działania maszyny. Znaczenie miały też tożsamość wirników, ich kolejność, ustawienia pierścieni i połączenia łącznicy. [5, „The Ring Setting”](#source-5)

### Ustawienia należały do procedur

Arkusze kluczy niemieckich wojsk lądowych i lotnictwa określały ustawienia dla poszczególnych sieci i dat. Procedury nadawania ustalały również pozycje wirników używane do konkretnych wiadomości.

Procedury zmieniały się z czasem i różniły między rodzajami sił zbrojnych. Mylące byłoby więc opisanie Enigmy jako urządzenia z jednym uniwersalnym hasłem używanym przez wszystkich niemieckich operatorów przez cały dzień.

Odbiorca potrzebował odpowiednich wspólnych ustawień i prawidłowej procedury wiadomości, a nie tylko dostępu do Enigmy. [11](#source-11)

### Zmienne podstawienia utrudniały analizę

Przy stałym podstawieniu ta sama litera tekstu jawnego zawsze zwiększa liczbę wystąpień jednej odpowiadającej jej litery szyfrogramu. Enigma rozdzielała powtarzającą się literę między zmieniające się wyniki.

Analizujący szyfrogram nie mógł po prostu stworzyć jednej tabeli zamiany i stosować jej bez zmian od początku do końca.

Złożoność nie oznaczała jednak nietykalności. Konstrukcja maszyny narzucała reguły, a operatorzy działali według procedur, które mogły wprowadzać słabości. Zakaz zaszyfrowania litery w samą siebie, wynikający z reflektora, był przykładem ograniczenia, a nie dodatkowej swobody. [7, słabości konstrukcji](#source-7)

Artykuł [„Czy Enigma naprawdę została złamana?”](/pl/learn/was-enigma-really-broken/) wyjaśnia, dlaczego zrozumienie maszyny i utrzymanie dostępu do jej wiadomości były odmiennymi osiągnięciami. Możesz też zajrzeć do [lekcji podstaw Enigmy](/pl/learn/enigma/).

## Najważniejsze wnioski

- Enigma łączyła obwód elektryczny z mechanicznym przesuwem wirników.
- Wirniki poruszały się, zanim obwód wytworzył wynik naciśnięcia klawisza.
- Łącznica zamieniała wybrane pary połączeń zarówno w drodze do wirników, jak i z powrotem.
- Sygnał przechodził przez wirniki, docierał do reflektora i wracał przez wirniki.
- W opisanej standardowej maszynie litera nigdy nie mogła zostać zaszyfrowana w samą siebie.
- Zmiany pozycji wirników uniemożliwiały stosowanie jednego stałego podstawienia przez całą wiadomość; pojedyncze litery szyfrogramu mogły się jednak powtarzać.
- Odszyfrowanie wymagało właściwej konfiguracji i pozycji początkowej, aby odtworzyć sekwencję nadawcy.

## Co dalej?

Prześledziliśmy całą drogę od klawisza do lampki. Następny artykuł, **„Wirniki: serce Enigmy”**, przyjrzy się pojedynczemu wirnikowi: jego okablowaniu, pierścieniowi alfabetowemu i zmianom połączeń podczas obrotu.

## Często zadawane pytania

### Czy wirniki poruszały się przed szyfrowaniem, czy po nim?

Przesuwały się, zanim obwód elektryczny wskazał literę wynikową. Pierwsze naciśnięcie w demonstracji wykorzystuje więc AAB, chociaż początkowe wskazanie wynosiło AAA. [8](#source-8)

### Czy powtarzana litera zawsze dawała inny wynik?

Nie. Mechanizm zmieniał podstawienie podczas pisania, ale litery wynikowe mogły się powtarzać. Pięć różnych wyników w AAAAA → BDZGO ilustruje jedną konkretną konfigurację początkową. [4](#source-4)

### Dlaczego sygnał dwukrotnie przechodził przez łącznicę?

Łącznica łączyła obwody klawiatury i lampek z zespołem wirników. Sygnał przechodził przez nią w drodze do wirników, a następnie po powrocie z nich. [6](#source-6)

### Czy ta sama maszyna mogła odszyfrować wiadomość?

Tak, przy odpowiedniej konfiguracji i pozycji początkowej. Przywrócenie ustawień demonstracji i wpisanie BDZGO daje AAAAA; kontynuacja od końcowej pozycji szyfrowania nie odtworzyłaby tej sekwencji. [1](#source-1)

## Bibliografia

### Źródła pierwotne

<span id="source-1"></span>

1. Alan M. Turing. _Turing’s Treatise on Enigma_, rozdział 1, oryginalne s. 1–4. Rękopis wojenny; red. Ralph Erskine, Philip Marks i Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, nr 964. [Transkrypcja](https://cryptocellar.org/turing/turchap1.pdf).

### Publikacje naukowe i rządowe

<span id="source-9"></span> 9. David H. Hamer. „Enigma: Actions Involved in the ‘Double Stepping’ of the Middle Rotor”. _Cryptologia_ 21(1), 1997, s. 47–50. DOI: 10.1080/0161-119791885779. [Wersja autorska](https://doranchak.github.io/intelligenia.org/downloads/rotors1.pdf).

<span id="source-10"></span> 10. A. Ray Miller. _The Cryptographic Mathematics of Enigma_. Wydanie poprawione, 2019. NSA, Center for Cryptologic History. Części o kombinacjach łącznicy i ustawieniach wirników. [Wydanie rządowe](https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo252341/pdf/GOVPUB-D-PURL-gpo252341.pdf).

### Instytucje i opracowania techniczne

<span id="source-2"></span> 2. National Museums Scotland. [„The Role of the Enigma Encoding Machine in World War 2”](https://www.nms.ac.uk/discover-catalogue/the-role-of-the-enigma-encoding-machine-in-world-war-2).

<span id="source-3"></span> 3. Crypto Museum. [„Enigma M4”](https://www.cryptomuseum.com/crypto/enigma/m4/index.htm).

<span id="source-4"></span> 4. Dirk Rijmenants. [„Technical Details of the Enigma Machine”](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Schemat obwodu, tabele okablowania i konstrukcja wirników.

<span id="source-5"></span> 5. Tony Sale. [„The Components of the Enigma Machine”](https://codesandciphers.org.uk/enigma/enigma2.htm). Obwód i ustawienie pierścienia.

<span id="source-6"></span> 6. Tony Sale. [„The Plug Board”](https://codesandciphers.org.uk/enigma/plugbd.htm).

<span id="source-7"></span> 7. Crypto Museum. [„Enigma Explained”](https://www.cryptomuseum.com/crypto/enigma/working.htm). Obwód, okablowanie i ograniczenia konstrukcji.

<span id="source-8"></span> 8. Frank Carter. [„The Turing Bombe”](https://museum.cs.auckland.ac.nz/rutherfordjournal/article030108.html). _The Rutherford Journal_, t. 3, 2010. Część „A Brief Description of the Enigma Machine”.

<span id="source-11"></span> 11. Dirk Rijmenants. [„Enigma Message Procedures”](https://www.ciphermachinesandcryptology.com/en/enigmaproc.htm).

Źródła internetowe sprawdzono 10 grudnia 2026 r. Strony bez ustalonej daty publikacji opisano autorem lub instytucją i tytułem; nie przypisano im domyślnej daty.
