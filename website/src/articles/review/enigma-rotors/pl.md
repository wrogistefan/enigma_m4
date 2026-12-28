---
locale: "pl"
title: "Wirniki: serce Enigmy"
subtitle: "Co obracało się w maszynie, co pozostawało stałe i dlaczego litera w okienku nie opisywała całego ustawienia."
description: "Poznaj wirnik Enigmy: okablowanie, pozycję, pierścień i wycięcie. Rozróżnij obrót, Ringstellung oraz nieruchomy wirnik grecki modelu M4."
series: "Seria B · Jak działała Enigma · Wirniki"
contents: "W tym artykule"
keywords:
  [wirniki Enigmy, rotor, Ringstellung, pozycja wirnika, Enigma M3, Enigma M4]
---

Spójrz na trzy litery widoczne w okienkach Enigmy. Po naciśnięciu klawisza przynajmniej jedna z nich się zmieni. Łatwo uznać, że te litery są całym ustawieniem maszyny. W rzeczywistości opisują tylko jeden element: położenie oznaczeń na pierścieniach względem obudowy. Wewnątrz znajdują się jeszcze rdzenie z okablowaniem, a relację między rdzeniem i oznaczonym pierścieniem można ustawiać oddzielnie. [S1, s. 3–5](#s1)

W [poprzednim artykule](/pl/learn/how-did-enigma-work-step-by-step/) śledziliśmy całą drogę sygnału. Teraz zatrzymamy się przy jednym elemencie. Celem jest odróżnienie czterech rzeczy: wyboru wirnika, jego pozycji w zestawie, ustawienia okienka i ustawienia pierścienia. Zakres obejmuje wojskowe modele z trzema wirnikami ruchomymi oraz M4; nie opisuje wszystkich odmian rodziny Enigma.

## Wirnik jest połączeniem mechaniki i elektryki

Wirnik, po niemiecku **Walze**, można sobie wyobrazić jako koło z dwiema stronami kontaktów. W omawianych wirnikach ruchomych z prawej strony znajdują się 26 styków sprężynujących, a z lewej 26 styków płaskich. Każdy styk jednej strony jest połączony wewnętrznym przewodem z dokładnie jednym stykiem drugiej strony. Kontakty umożliwiają zestawienie sąsiednich elementów w obwód. [S1, s. 2–3](#s1); [S2, „The Rotors”](#s2)

Okablowanie można opisać jako **permutację**: uporządkowanie, w którym każdy z 26 punktów wyjściowych występuje dokładnie raz. To słowo porządkuje opis połączeń; nie oznacza, że w środku działa komputer obliczający wzór. Prąd płynie fizycznie przez styki i przewody. W symulatorze te same relacje trzeba zapisać jako dane i operacje programu. [S1, s. 2–3](#s1)

Ważna jest trwałość wewnętrznego połączenia. Normalne przesunięcie wirnika nie przekłada kabli między jego stykami. Obraca cały element, przez co inne styki rdzenia spotykają się z określonymi kontaktami sąsiadów. Zmienia się położenie istniejącej sieci połączeń w maszynie, a nie fizyczny porządek przewodów w rdzeniu. [S1, s. 3–5](#s1)

<div data-review-media="rotor-photo"></div>

## Numer wirnika, kolejność i litera to różne informacje

Oznaczenia **I, II, III** identyfikują typy wirników o różnych połączeniach. Litera **A** w okienku oznacza pozycję, a nie typ. Można więc wybrać wirnik III i ustawić na nim A. Można też umieścić ten sam typ w innym miejscu zestawu. Każda z tych czynności odpowiada na inne pytanie. [S2, „The Rotors”, „Rotor Wiring Tables”](#s2)

Przy opisywaniu zestawu zawsze trzeba podać kierunek zapisu. W tekście mówimy o **prawym, środkowym i lewym wirniku**, patrząc na maszynę z pozycji operatora. Zapis „od lewej do prawej” i zapis „od prawej do lewej” mogą wskazywać ten sam zestaw, ale ich listy wyglądają odwrotnie. Nasz symulator podpisuje kolejność pól; przy porównywaniu przykładów warto najpierw przeczytać ten podpis.

Nie należy utożsamiać kierunku zapisu ustawień z kierunkiem całej drogi elektrycznej. W stronę reflektora sygnał przechodzi przez wirniki od prawej do lewej, a wraca przez nie od lewej do prawej. Sama lista wirników nie pokazuje jeszcze obu przejść. Właśnie dlatego opis działania wymaga osobnego wskazania miejsca elementu i kierunku ruchu sygnału. [S1, s. 2–3](#s1); [S2, „Wiring Diagram”](#s2)

<div data-review-media="alphabet-rings"></div>

## Dlaczego obrót zmienia połączenia widziane przez maszynę?

Wyobraź sobie dwa koła z punktami na obwodzie. Jedno jest oznaczoną skalą odniesienia, drugie obracanym rdzeniem. Gdy przesuniesz rdzeń o jeden krok, jego kolejne punkty znajdą się naprzeciw tych samych miejsc skali. To uproszczona analogia geometryczna, nie dodatkowy mechanizm Enigmy. Pomaga oddzielić nieruchomy opis miejsca od obracającego się przedmiotu.

W rzeczywistym wirniku zmieniają się oba końce rozpatrywanej drogi: miejsce wejścia sygnału do rdzenia i położenie wyjścia względem następnego elementu. Nie wystarczy wyobrazić sobie „przesunięcia litery na wejściu” i zapomnieć o drugiej stronie. Przewód nadal łączy tę samą parę styków rdzenia, ale cała para znajduje się pod innym kątem. [S1, s. 3–5](#s1); [S2, „Rotor Encryption Process”](#s2)

Z tego powodu tabela okablowania nie jest gotowym wynikiem dla litery naciskanej na klawiaturze w dowolnym stanie maszyny. Trzeba wiedzieć, jak ustawiono wirnik i jego pierścień oraz jakie elementy otaczają go w obwodzie. Tabela opisuje komponent w określonym odniesieniu. Cała maszyna wykonuje złożenie przejść przez wiele komponentów. [S2, „Rotor Wiring Tables”, „Rotor Encryption Process”](#s2)

<div data-review-media="rotation"></div>

## Okienko i Ringstellung

**Pozycja okienka** to widoczne oznaczenie ustawionego wirnika. **Ringstellung**, czyli ustawienie pierścienia, opisuje relację oznaczonego pierścienia do wewnętrznego rdzenia. Można ustawić pierścień względem rdzenia, a następnie obrócić cały wirnik tak, by w okienku znów pojawiła się wybrana litera. Widok tej samej litery nie gwarantuje wtedy tego samego ustawienia rdzenia. [S1, s. 3–5](#s1)

Pomocne jest oddzielenie dwóch czynności. Obrót podczas użytkowania zmienia bieżącą pozycję wirnika w maszynie. Ustawienie pierścienia jest inną regulacją, wykonywaną jako część konfiguracji. Żadna z tych czynności nie zmienia samych przewodów wewnątrz rdzenia. Mylenie regulacji pierścienia z przerabianiem okablowania prowadzi do błędnego obrazu urządzenia. [S1, s. 3–5](#s1); [S2, „The Rotors”](#s2)

Historyczne oznaczenia mogły używać liter lub liczb. W naszym symulatorze ustawienia pierścieni są zerowane: **0 odpowiada A**, 1 odpowiada B i tak dalej. To konwencja interfejsu tego projektu, nie twierdzenie, że każdy wojskowy formularz wyglądał tak samo. Przy porównywaniu materiałów należy sprawdzić, czy pierwszą pozycję zapisano jako A, 01 czy 0. [S2, „The Rotors”](#s2)

<div data-review-media="ring"></div>

## Wycięcie steruje ruchem sąsiada

Na pierścieniu znajduje się także wycięcie współpracujące z mechanizmem przesuwu. W omawianych wojskowych wirnikach oznaczony pierścień i wycięcie są ze sobą związane. Dlatego nie wolno przenosić tej zależności bez sprawdzenia na każdą konstrukcję określaną jako Enigma. [S1, s. 3–4](#s1); [S2, „The Rotors”](#s2)

Ustawienie pierścienia zmienia relację oznaczeń i wycięcia do rdzenia. Nie oznacza to jednak, że dla tego samego wirnika należy po prostu przesunąć literę okienka, przy której zachodzi przekazanie ruchu. Turing odróżnia pozycję okienka od położenia samego rdzenia i wskazuje zależność przekazania ruchu od oznaczonego pierścienia. To rozróżnienie jest ważniejsze niż zapamiętanie pojedynczej tabeli. [S1, s. 3–5](#s1)

Wirniki nie pracują jak idealny licznik, w którym każde koło czeka na pełny obrót prawego sąsiada. Mechanizm zapadek powoduje między innymi tak zwany podwójny krok środkowego wirnika: może on przesunąć się przy dwóch kolejnych naciśnięciach. Tutaj odnotowujemy zjawisko, aby nie utrwalać błędnej analogii do licznika. Pełny przebieg przesuwu zasługuje na osobną lekcję. [S1, s. 3–4, przykłady pozycji](#s1)

## Sygnał wraca przez te same przewody

Po dojściu do reflektora sygnał jest kierowany z powrotem przez zestaw wirników. Powrót przez pojedynczy wirnik oznacza przejście po jego połączeniach w przeciwnym kierunku. Nie należy drugi raz stosować tej samej tabeli tak, jakby prąd znów wchodził z pierwotnej strony. W opisie programowym odpowiada temu odwrócenie relacji połączeń. [S1, s. 2–3](#s1); [S2, „Wiring Diagram”](#s2)

To dobry moment, by odróżnić wirnik od reflektora. W wirniku każde wejście ma jedno wyjście, ale połączenia nie muszą tworzyć par takich jak A z E oraz E z A w tej samej tabeli kierunkowej. Reflektor łączy swoje kontakty parami. Wzajemność działania całej maszyny wynika z budowy pełnej drogi, a nie z założenia, że każdy wirnik samodzielnie zamienia litery wyłącznie parami. [S1, s. 2–3](#s1); [S2, „The Reflector”](#s2)

## Czwarty wirnik M4

M4 ma trzy wirniki ruchome oraz dodatkowy cienki wirnik grecki, **Beta** lub **Gamma**, umieszczony przy cienkim reflektorze. Wirnik grecki ustawia się ręcznie i nie jest przesuwany przez mechanizm klawiszy w trakcie wpisywania wiadomości. Wyrażenie „czterowirnikowa Enigma” nie powinno zatem tworzyć obrazu czterech kół wykonujących automatyczne kroki. [S2, „The Rotors”, „The Stepping Mechanism”](#s2)

Jego brak ruchu nie usuwa go z obwodu. Sygnał nadal przechodzi przez ten element w obu kierunkach. Jest to wygodny przykład pokazujący, że „wirnik” nazywa część konstrukcji, natomiast „ruchomy podczas pisania” opisuje jej rolę w konkretnym modelu. Pełne porównanie M3 i M4 wymaga również wskazania odpowiednich reflektorów i procedur. [S2, „The Rotors”, „The Reflector”](#s2)

<div data-review-media="m4-windows"></div>

## Ćwiczenie obserwacyjne

Do ćwiczenia użyj desktopowego symulatora; [lekcja podstawowa](/pl/learn/enigma/) dostarcza kontekstu. Użyj wyłącznie syntetycznego tekstu, na przykład `AAAAA`. Zapisz model, typy i kolejność wirników, pozycje początkowe, pierścienie, reflektor oraz pary łącznicy. Zachowuj opis kierunku kolejności widoczny w danym narzędziu.

Najpierw wykonaj tę samą operację dwukrotnie, za każdym razem rozpoczynając od tych samych ustawień. Następnie zmień tylko ustawienie jednego pierścienia i powtórz eksperyment od początku. Porównaj wynik i końcowe pozycje. Zmiana jednego parametru pozwala zaobserwować jego rolę; sam wynik nie zastępuje znajomości konstrukcji. Nie zakładaj też, że każda porównywana litera wyniku musi się różnić.

Jeśli wybrane narzędzie pokazuje tylko końcowe pozycje, nie traktuj ich jako pełnego zapisu wszystkich pośrednich kroków. Wersja desktopowa udostępnia osobny ślad przesuwu. W tym projekcie niezależne operacje zaczynają się ze świeżego stanu początkowego, więc ponowne uruchomienie przetwarzania nie jest automatycznie kontynuacją poprzedniej depeszy. To opis zachowania naszego interfejsu, nie wszystkich historycznych procedur operatorów.

## Co warto zapamiętać

- Okablowanie jest stałe; obrót zmienia jego położenie względem sąsiadów.
- Typ wirnika, kolejność, pozycja okienka i ustawienie pierścienia to różne dane.
- Ringstellung opisuje relację oznaczonego pierścienia i rdzenia.
- Mechanizm zapadek nie jest idealnym licznikiem.
- Powrót sygnału wykorzystuje połączenia wirnika w przeciwnym kierunku.
- Czwarty wirnik M4 uczestniczy w obwodzie, choć nie przesuwa się podczas pisania. [S1](#s1); [S2](#s2)

## Często zadawane pytania

### Czy obrót wirnika zmienia jego okablowanie?

Nie. Zmienia orientację stałego okablowania względem sąsiednich kontaktów. [S1, s. 3–5](#s1)

### Czy litera A w okienku i pierścień A oznaczają to samo?

Nie. Pierwsza opisuje pozycję widoczną w obudowie, druga relację pierścienia i rdzenia. Do pełnego opisu potrzebne są oba ustawienia. [S1, s. 3–5](#s1)

### Czy wszystkie cztery wirniki M4 obracają się przy pisaniu?

Nie. Mechanizm klawiszy przesuwa trzy wirniki ruchome; grecki wirnik pozostaje na ręcznie ustawionej pozycji. [S2, „The Stepping Mechanism”](#s2)

### Czy tabela jednego wirnika podaje wynik całej Enigmy?

Nie. Opisuje połączenia jednego elementu w określonym odniesieniu; pełna droga obejmuje inne elementy i przejście powrotne. [S1, s. 2–3](#s1); [S2, „Rotor Wiring Tables”](#s2)

## Dalsza lektura

[Historia odczytywania Enigmy](/pl/learn/was-enigma-really-broken/) pokazuje szerszy kontekst historyczny działania opisanych części.

## Bibliografia

<span id="s1"></span>

**S1.** Alan M. Turing, _Turing’s Treatise on Enigma_, rozdział 1, oryginalne strony 2–5. Rękopis wojenny; redakcja Ralph Erskine, Philip Marks i Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, nr 964. [Transkrypcja](https://cryptocellar.org/turing/turchap1.pdf). Wykorzystano opis urządzenia i mechanizmu, bez części dotyczących metod ataku.

<span id="s2"></span>

**S2.** Dirk Rijmenants, _Technical Details of the Enigma Machine_. Data publikacji strony niewskazana. Rozdziały „The Rotors”, „Rotor Wiring Tables”, „Rotor Encryption Process”, „The Reflector”, „The Stepping Mechanism”. [Opracowanie autora](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Współczesny opis techniczny, nie dokument wojenny.

Źródła internetowe sprawdzono 28 grudnia 2026. Określenia dotyczą wskazanych wojskowych modeli; ich mechaniki nie należy automatycznie przenosić na całą rodzinę Enigmy. Ćwiczenie jest współczesną ilustracją działania, a nie rekonstrukcją wojskowej procedury łączności. Enigma jest tu narzędziem nauki historii, nie współczesnej ochrony danych.
