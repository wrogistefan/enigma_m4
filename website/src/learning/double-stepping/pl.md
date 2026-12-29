## 1. Co dziś przewidzisz?

Po tej lekcji wskażesz dwa kolejne naciśnięcia, przy których przesuwa się środkowy wirnik, i odróżnisz je od dwóch przesunięć podczas jednego naciśnięcia. Wyjaśnisz też, dlaczego proste przeniesienie jak w liczniku nie wystarcza do odwzorowania tej sekwencji.

Przyda się [lekcja o stanie początkowym](/pl/learn/practice/initial-state/). Możesz użyć [aplikacji Windows](/pl/projects/) lub przeanalizować tabele i odpowiedzi bez instalacji. Nie ma tu jeszcze interaktywnego symulatora w przeglądarce. Pracujemy na syntetycznym tekście; Enigma nie służy do współczesnej ochrony danych.

Zakres to M3 z wirnikami I–II–III od lewej do prawej. Historyczny mechanizm zapadkowy opisuje źródło [1](#source-1); konkretne stany w ćwiczeniu sprawdzamy w implementacji i testach projektu [2](#source-2). Nie rozszerzaj tych samych liter granicznych na dowolny zestaw wirników.

## 2. Najpierw przewiduj

Startujesz od okienek **ADU od lewej do prawej**. Zapisz trzy następne stany przy trzech naciśnięciach. Pomoc: pierwsze dwa to ADV i AEW. Czy jako trzeci wybierzesz AEX, czy BFX? Uzasadnij wybór, zanim odsłonisz tabelę. [2](#source-2)

W prostej analogii licznika można oczekiwać, że środkowa pozycja po przeniesieniu przez dłuższy czas się nie zmieni. Potraktuj to jako hipotezę do sprawdzenia, a nie zasadę działania Enigmy.

## 3. Wykonaj jedną ciągłą próbę

Ustaw M3, reflektor B, pustą tablicę wtyczkową i pierścienie AAA. W aplikacji kolejność jest **od prawej do lewej**: wirniki `III,II,I`, pierścienie `0,0,0`, pozycje `U,D,A`. Wyłącz grupowanie i włącz ślad. Przetwórz `AAA` w jednej operacji. Nie wykonuj trzech osobnych operacji z pojedynczym `A`: każda z nich zaczęłaby ponownie od ADU. [2](#source-2)

<details>
<summary>Porównaj trzy kroki ze swoim przewidywaniem</summary>

Okienka są zapisane od lewej do prawej. „Przed” oznacza stan, z którego podejmowana jest decyzja o następnym ruchu. [2](#source-2)

| Klawisz | Przed | Po ruchu |
| ------- | ----- | -------- |
| 1       | ADU   | ADV      |
| 2       | ADV   | AEW      |
| 3       | AEW   | BFX      |

Środkowy wirnik zmienia D na E przy drugim naciśnięciu, a E na F przy trzecim. To dwa kolejne naciśnięcia, każde z przesunięciem o jedną pozycję. Wynik literowy tej próby to `EQI`, ale zadanie dotyczy przede wszystkim stanów wirników. [2](#source-2)

</details>

## 4. Wyjaśnij ruch na podstawie stanu przed klawiszem

W modelu użytym w ćwiczeniu prawy wirnik III ma pozycję graniczną V, a środkowy II — E. Sprawdzasz je **przed ruchem**, nie po przestawieniu pierwszego wirnika. Dla tej konfiguracji reguły implementacji są następujące: [2](#source-2)

- Prawy przesuwa się przy każdym naciśnięciu.
- Lewy przesuwa się, jeśli środkowy przed ruchem pokazuje E.
- Środkowy przesuwa się, jeśli prawy przed ruchem pokazuje V **lub** środkowy pokazuje E. Nawet przy spełnieniu obu warunków przesuwa się tylko raz.

Przy ADU żaden z warunków granicznych nie zachodzi. Przy ADV prawy jest na V, więc porusza się także środkowy: D → E. Lewy pozostaje na A, ponieważ decyzję podjęto przy środkowym D. Dopiero następne naciśnięcie zaczyna się od AEW: środkowy jest na E, więc przesuwają się lewy i środkowy, a prawy wykonuje swój zwykły krok. Otrzymujesz BFX. [2](#source-2)

Wyjaśnij teraz własnymi słowami, dlaczego trzeci stan nie jest AEX. W odpowiedzi wskaż środkowe E **przed trzecim naciśnięciem**. Samo przepisanie BFX nie wystarcza. Przedstawione reguły opisują wynik mechanizmu dla wybranego modelu; nie są rysunkiem jego części.

## 5. Zmień początek: dwa warunki jednocześnie

Pozostaw całą konfigurację, ale zacznij od **AEV od lewej do prawej**, czyli `V,E,A` w polu aplikacji. Prawy jest teraz na V, a środkowy na E. Przewidź pierwsze dwa stany po ruchu. Czy środkowy przesunie się o jedną, czy o dwie pozycje przy pierwszym klawiszu? Sprawdź jedną operacją na `AA`. [2](#source-2)

<details>
<summary>Sprawdź rozwiązanie zmienionego warunku</summary>

Sekwencja to `AEV → BFW → BFX`. Przy pierwszym naciśnięciu lewy przesuwa się A → B, środkowy E → F, prawy V → W. Dwa prawdziwe warunki nie oznaczają dwóch przesunięć środkowego: wynik nie jest BGW. Przy drugim naciśnięciu z BFW przesuwa się tylko prawy. [2](#source-2)

Pełna odpowiedź podaje oba stany oraz wyjaśnia, że wszystkie decyzje pochodzą ze stanu sprzed ruchu, a każdy wirnik przesuwa się najwyżej raz w danym naciśnięciu. Podwójny krok w poprzedniej próbie oznaczał dwa naciśnięcia, nie dwa kroki w jednym.

</details>

## 6. Co zabierasz dalej?

- Oceniaj warunki przed wykonaniem jakiegokolwiek ruchu.
- Podwójny krok środkowego wirnika zachodzi przy kolejnych naciśnięciach.
- Dwa warunki ruchu środkowego nie sumują się do dwóch przesunięć.
- Nie traktuj wirników jak prostego licznika ani nie pomijaj kierunku zapisu okienek.
- Porównaj to z [artykułem o wirnikach](/pl/learn/enigma-rotors/). Oddziel zmianę położenia od zmiany pierścienia; w tej próbie pierścienie pozostają stałe.

## Źródła i granice przykładu

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, oryginalne s. 3–4, „Turnovers, Ringstellung, Window position, Rod position”. Transkrypcja: Ralph Erskine, Philip Marks i Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Dostęp: 2026-12-29. Opis mechanizmu, nie źródło naszego szyfrogramu.</p>

<p id="source-2">[2] Projekt Enigma M4, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/core/machine.py">EnigmaMachine.step</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/data/rotors.py">dane wirników</a> i <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_stepping_fidelity.py">testy kolejnych naciśnięć oraz obu warunków granicznych</a>. Dostęp i lokalne odtworzenie prób: 2026-12-29. Tabele są zapisami syntetycznych prób programowych. Dotyczą wymienionych ustawień; nie dowodzą zgodności wszystkich odmian ani bezpieczeństwa szyfru.</p>

Materiał opracowany z pomocą AI na podstawie podanych źródeł i odtworzonych prób. Czas jest orientacyjny; ćwiczenie możesz wykonać także przez porównanie własnych przewidywań z tabelami.
