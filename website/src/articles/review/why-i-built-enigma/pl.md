---
locale: "pl"
title: "Dlaczego napisałem symulator Enigmy?"
subtitle: "Od zadania z C++ około 2004–2005 roku do powrotu z Pythonem po dwudziestu latach."
description: "Historia mojego symulatora Enigmy: zadanie z C++, dwadzieścia lat przerwy, powrót z Pythonem i testy, które wymusiły dokładniejszy model."
series: "Seria C · Budowa symulatora · C01"
contents: "W tym artykule"
keywords:
  [symulator Enigmy, nauka Pythona, C++, testy zgodności, double-stepping]
---

Mój pierwszy symulator Enigmy powstał jako zadanie na zaliczenie z podstaw programowania. Było to około 2004–2005 roku, a pisałem w C++. Oparłem program na ogólnodostępnym modelu matematycznym maszyny. Zaliczenie dostałem. Dopiero później, kiedy zacząłem więcej czytać o Enigmie i sprawdzać wyniki, okazało się, jak dużym uproszczeniem był ten model. [S1](#s1)

To początek tej historii, a nie opowieść o gotowym produkcie. Między pierwszym programem a obecnym projektem minęło około dwudziestu lat. Do Enigmy wróciłem, gdy postanowiłem wrócić do programowania i nauczyć się Pythona. Ten niedokończony temat od razu przyszedł mi do głowy. [S1](#s1)

## Zaliczenie nie było testem zgodności

Pierwszy program spełnił wymagania zadania, ale nie przechodził standardowych testów, które zacząłem później sprawdzać. Dziś rozdzielam te dwa fakty: otrzymanie zaliczenia potwierdzało wykonanie zadania, natomiast porównanie wyniku z niezależnym przykładem stawiało inne wymaganie. Program miał odtworzyć zachowanie konkretnej maszyny, a nie tylko przekształcać litery według przyjętego wzoru. [S1](#s1)

Nie podam tutaj dokładnej nazwy tamtego modelu ani konkretnego pierwszego testu. Nie mam ich potwierdzonych w obecnej historii projektu. Pamiętam wynik: rozbieżności były, a program odłożyłem. Nie chcę po latach dopisywać do tego precyzyjniejszej chronologii, niż mogę uzasadnić. [S1](#s1)

To rozróżnienie jest ważne także dla osoby, która dopiero uczy się programowania. Można poprawnie zaimplementować uproszczenie, które nie odpowiada całemu urządzeniu. Wtedy szukanie literówki w kodzie nie wystarczy: trzeba wrócić do opisu tego, co program ma odtwarzać.

## Powrót z Pythonem

Po około dwudziestu latach chciałem znów programować i nauczyć się Pythona. Wróciłem do Enigmy. Nie była to już tylko możliwość oddania zadania, lecz okazja do ponownego sprawdzenia problemu, który wcześniej zostawiłem z niezgodnymi wynikami. [S1](#s1)

Obecne repozytorium ma pierwszy zapis z **20 grudnia 2025 roku**. To data pierwszego zachowanego commita z początkową strukturą i README, a nie dowód, że dokładnie tego dnia napisałem pierwszą linijkę nowej wersji. Ta różnica między wspomnieniem a śladem w repozytorium pozwala uczciwie opowiedzieć początki. [S2](#s2)

Projekt dał mi konkretny przedmiot nauki: można było opisać element maszyny, zapisać go w Pythonie, a potem porównać zachowanie z oczekiwanym wynikiem. Jeśli chcesz najpierw poznać samo urządzenie, zacznij od [podstaw Enigmy](/pl/learn/enigma/) i [drogi sygnału krok po kroku](/pl/learn/how-did-enigma-work-step-by-step/).

## Historyczne przykłady i podwójny krok

Kolejnym etapem były próby z historycznymi przykładami wiadomości i związane z nimi niepowodzenia. W tej drodze pojawiło się odkrycie **double-steppingu**, czyli podwójnego kroku środkowego wirnika. To element mojej relacji o pracy; nie przypisuję jednemu znalezionemu dziś testowi roli dokładnego momentu tego odkrycia. [S1](#s1)

Repozytorium pozwala natomiast wskazać konkretny punkt: **21 grudnia 2025 roku** dodano kod przesuwu i test `test_forced_double_step`. Sprawdza on między innymi zachowanie przy środkowym wirniku ustawionym na własnym wycięciu. To rzeczywista zawartość commita, nie tylko obietnica z jego tytułu. [S3](#s3)

Podwójny krok nie oznacza dwóch przesunięć środkowego wirnika podczas jednego naciśnięcia. Chodzi o jego ruch przy dwóch kolejnych naciśnięciach. Dokładne kolejne pozycje są obecnie sprawdzane przez `test_successive_keypress_double_step`. Samo stwierdzenie „wirnik się poruszył” byłoby słabszym sprawdzeniem. [S4](#s4)

Pełne wyjaśnienie mechaniki zostawiam osobnej lekcji. Tutaj ważny jest wpływ tego szczegółu na budowę programu: model wirników musi uwzględniać ich rzeczywisty sposób przesuwu. Sama tabela połączeń elektrycznych nie opisuje całej pracy maszyny.

## Dlaczego nie napiszę „idealnie zgodny”

Pierwsza obsługa double-steppingu nie zakończyła sprawdzania projektu. W grudniu 2026 roku dodano dokładniejsze regresje i poprawiono także przypadek jednoczesnego ustawienia sąsiednich wirników na wycięciach oraz obsługę obu wycięć wirników marynarki. To późniejszy etap niż implementacja z 2025 roku. Nie należy łączyć ich w jedno wydarzenie. [S4](#s4)

Obecna wersja wydaje mi się historycznie dokładna, ale opis projektu powinien mówić konkretniej: jakie zachowania sprawdzamy i czego wyniki nie dowodzą. Testy dokładnych pozycji i porównania z niezależnym symulatorem dają mocniejsze podstawy niż samo odzyskanie tekstu po operacji odwrotnej. Nie dowodzą jednak zgodności ze wszystkimi egzemplarzami, odmianami i procedurami obsługi Enigmy. [S4](#s4)

Nie twierdzę też, że budowa symulatora oznacza złamanie historycznych szyfrów. Odtwarzanie działania maszyny przy znanych ustawieniach jest innym zadaniem. Szerszy kontekst znajdziesz w [artykule o odczytywaniu Enigmy](/pl/learn/was-enigma-really-broken/).

## Po co o tym opowiadam?

Ta historia zaczęła się od nauki programowania i do niej wraca. Zmienił się język, minęły lata, a najważniejsze pytanie pozostało konkretne: czy wynik mojego programu odpowiada temu, co próbuję odtworzyć?

Serię C otwieram od tej drogi, zanim przejdziemy do kodu. Kolejne teksty mogą pokazać model wirnika, mechanizm przesuwu i testy zgodności. Będą to opisy edukacyjnego symulatora historycznego, a nie sposób ochrony współczesnych danych.

## Co warto zapamiętać

- Pierwsza wersja powstała w C++ około 2004–2005 roku. [S1](#s1)
- Zaliczone zadanie i zgodność z urządzeniem to różne kryteria.
- Pierwszy zachowany commit obecnego projektu pochodzi z 20 grudnia 2025 roku. [S2](#s2)
- Obsługa przesuwu wymaga więcej niż tabeli okablowania.
- Testy powinny sprawdzać dokładny wynik i stan, nie tylko fakt zmiany. [S4](#s4)
- Zgodność potwierdzona w testach ma określony zakres.

## Często zadawane pytania

### Czy pierwsza wersja była napisana w Pythonie?

Nie. Pierwszą napisałem w C++ około 2004–2005 roku; do projektu wróciłem przy nauce Pythona. [S1](#s1)

### Kiedy rozpoczęło się obecne repozytorium?

Pierwszy zachowany commit pochodzi z 20 grudnia 2025 roku. Nie ustala to dnia wcześniejszych prywatnych prób. [S2](#s2)

### Czy double-stepping to dwa kroki w jednym naciśnięciu?

Nie. Środkowy wirnik może wykonać krok przy dwóch kolejnych naciśnięciach. W repozytorium są testy dokładnych kolejnych pozycji. [S4](#s4)

### Czy przejście testów dowodzi doskonałej zgodności historycznej?

Nie. Potwierdza sprawdzone przypadki i konfiguracje, a nie każdą maszynę i procedurę. [S4](#s4)

## Źródła

<span id="s1"></span>

**S1.** Łukasz Perek, relacja autora o historii projektu, przekazana 28 grudnia 2026 roku. Wspomnienia dotyczące C++, dat przybliżonych, przerwy, nauki Pythona i odkrycia double-steppingu. Nie są dokumentacją starego programu.

<span id="s2"></span>

**S2.** Repozytorium Enigma M4, [pierwszy commit](https://github.com/wrogistefan/enigma_m4/commit/016a9c0116c09d05f3167fef38430f033b9bd5ae), 20 grudnia 2025 roku. Pierwotne źródło historii repozytorium.

<span id="s3"></span>

**S3.** Repozytorium Enigma M4, [kod i test przesuwu](https://github.com/wrogistefan/enigma_m4/commit/4baf986d41398d34aabdf1abcbd2253c0c9fe371), 21 grudnia 2025 roku; `tests/test_machine.py`, `test_forced_double_step`.

<span id="s4"></span>

**S4.** Repozytorium Enigma M4, 8 grudnia 2026 roku: [regresje mechanizmu przesuwu](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/tests/test_stepping_fidelity.py), `test_successive_keypress_double_step`, oraz [analiza i ograniczenia weryfikacji](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/docs/engineering/ENIGMA_STEPPING_ANALYSIS.md). Źródło dotyczące projektu; odniesienia do mechaniki wskazano w analizie.

Źródła repozytorium sprawdzono 28 grudnia 2026 roku. Wspomnienia autora i zapisy Git są różnymi rodzajami świadectwa. Tekst przygotowano redakcyjnie z pomocą AI na podstawie relacji autora; nie jest dosłowną transkrypcją wypowiedzi.
