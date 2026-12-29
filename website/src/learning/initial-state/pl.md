## 1. Cel i przygotowanie

Po tej lekcji odróżnisz pozycję początkową od końcowej i wyjaśnisz, dlaczego odzyskanie wiadomości wymaga odtworzenia całej konfiguracji początkowej. Zacznij od [doświadczenia z powtarzającymi się literami](/pl/learn/practice/repeated-letters/). Nie musisz programować.

Możesz użyć [aplikacji Windows](/pl/projects/) lub przeanalizować tabele i ukryte odpowiedzi bez instalacji. To ćwiczenie nie zawiera jeszcze interaktywnego symulatora w przeglądarce. Teksty są syntetyczne. Historyczna Enigma nie jest narzędziem do ochrony współczesnych danych.

## 2. Przewiduj przed próbą

Wyobraź sobie przetworzenie `HELLOWORLD` od okienek AAA. Po dziesięciu literach okienka pokazują AAK. Chcesz odzyskać wiadomość z wyniku. Który początek wybierzesz: oryginalne AAA, końcowe AAK czy przesunięte o jeden krok AAB? [2](#source-2)

Zapisz wybór i uzasadnienie na kartce. Czy maszyna powinna przejść przez te same stany co poprzednio, czy kontynuować od miejsca zakończenia? Nie musisz odgadywać liter błędnych wyników — sprawdzamy rozumienie stanu, nie pamięć do szyfrogramów.

## 3. Wykonaj trzy porównywalne próby

Wybierz M3, reflektor B, pustą tablicę wtyczkową i wyłącz grupowanie. Od lewej do prawej ustaw wirniki I–II–III, pierścienie AAA i pozycje AAA. W polach aplikacji zapis jest **od prawej do lewej**: wirniki `III,II,I`, pierścienie `0,0,0`, pozycje `A,A,A`. Włącz ślad przetwarzania. [2](#source-2)

1. Przetwórz `HELLOWORLD`. Zapisz wynik `ILBDAAMTAZ` oraz końcowe okienka AAK, czyli `K,A,A` w kolejności aplikacji.
2. Wstaw `ILBDAAMTAZ` jako wejście nowej operacji. **Pozostaw pozycje początkowe `A,A,A`.** Aplikacja sama rozpoczyna każdą niezależną operację od skonfigurowanego początku; końcowe pozycje są informacją o wyniku i nie zastępują tego pola. Nie musisz naciskać przycisku resetującego wszystkie ustawienia.
3. Ponownie użyj tego samego wejścia, ale tym razem ustaw początek `K,A,A` — świadomie sprawdzasz pomysł rozpoczęcia od poprzedniego końca.
4. W ostatniej próbie ustaw `B,A,A`, czyli okienka AAB od lewej do prawej. Poza pozycjami niczego nie zmieniaj. Zapisz trzy wyniki. [2](#source-2)

<details>
<summary>Porównaj wyniki trzech początków</summary>

We wszystkich wierszach wejściem jest `ILBDAAMTAZ`. Okienka w tabeli są zapisane od lewej do prawej. [2](#source-2)

| Początek | Wynik      |
| -------- | ---------- |
| AAA      | HELLOWORLD |
| AAK      | BRAFMCNIPN |
| AAB      | OBCIWCNHTY |

Tylko odtworzenie pierwotnego początku odzyskało wiadomość w tej próbie. Jeśli Twoje wyniki są inne, sprawdź ustawienia i kierunek ich zapisu, zanim zmienisz kolejną rzecz.

</details>

## 4. Dlaczego to działa?

W ustalonej pozycji połączenie działa wzajemnie: jeżeli H daje I, to I daje H w tej samej pozycji. [1](#source-1) W wiadomości trzeba zatem odtworzyć odpowiednią sekwencję stanów, a nie rozpocząć po jej zakończeniu. Poniżej pierwsze trzy kroki naszego przykładu; okienka są zapisane od lewej do prawej, już po ruchu. [2](#source-2)

| Krok | Okienka | Pierwsza próba | Odzyskanie |
| ---- | ------- | -------------- | ---------- |
| 1    | AAB     | H → I          | I → H      |
| 2    | AAC     | E → L          | L → E      |
| 3    | AAD     | L → B          | B → L      |

Obie operacje zaczynają od AAA i dochodzą do tych samych stanów dla kolejnych liter. Zaczynając od AAK, wykonujesz następny krok od AAK zamiast pierwszego kroku od AAA. Nie cofasz automatycznie wirników ani kolejności tekstu. [2](#source-2)

Zgodne okienka nie wystarczą, jeśli zmienisz pierścienie, model, wirniki, ich kolejność, reflektor lub tablicę wtyczkową. W tej lekcji pozostają one jednakowe. Wyniki opisują dokładnie te ustawienia — nie wszystkie warianty maszyny.

## 5. Zastosuj zasadę do nowego początku

Ktoś zmienił wyłącznie początek na **AAB od lewej do prawej** (`B,A,A` w aplikacji), a następnie przetworzył `HELLOWORLD`. Otrzymał `PCDUKQQDPF`. Zanim wykonasz próbę, podaj konfigurację pozwalającą odzyskać wiadomość. Czy należy wrócić do AAA, czy do początku tej nowej operacji? Uzasadnij wybór. [2](#source-2)

<details>
<summary>Sprawdź rozwiązanie zadania</summary>

Wstaw `PCDUKQQDPF` i ustaw pozycje `B,A,A`, pozostawiając całą resztę konfiguracji bez zmian. Wynik to `HELLOWORLD`. Powrót do AAA da tutaj `LRJRVFWUUQ`. Zasada brzmi „odtwórz początek danej operacji”, a nie „zawsze ustaw AAA”. [2](#source-2)

Odpowiedź jest pełna, gdy wskazujesz nowy początek, zachowujesz pozostałe ustawienia i wyjaśniasz, że kolejne litery muszą trafić na odpowiadające sobie stany. Sama znajomość napisu `HELLOWORLD` nie wystarcza.

</details>

## 6. Co zabierasz dalej?

- Początek służy do odtworzenia operacji; koniec opisuje stan po przetworzeniu tekstu.
- W tej aplikacji nowe przetwarzanie startuje od skonfigurowanych pozycji, a nie automatycznie od poprzedniego końca.
- Ta sama operacja przetwarzania pozwala odzyskać tekst przy zgodnej pełnej konfiguracji początkowej.
- Zmieniaj jeden warunek naraz i zapisuj kierunek ustawień.
- Następnie przeczytaj [o ruchu wirników w lekcji podstawowej](/pl/learn/enigma/). Porównaj stan przed naciśnięciem i po nim, zanim przejdziesz do podwójnego kroku.

## Źródła i granice przykładu

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, oryginalna s. 2, opis wzajemności w tej samej pozycji. Transkrypcja: Ralph Erskine, Philip Marks i Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Dostęp: 2026-12-29. Nie jest to źródło naszych wyników programowych.</p>

<p id="source-2">[2] Projekt Enigma M4, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/config.py">MachineConfig</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/desktop/app.py">obsługa aplikacji</a> i <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">test niezależnych operacji</a>. Dostęp i lokalne odtworzenie prób: 2026-12-29. Przykłady dotyczą zachowania tego symulatora, nie historycznych procedur transmisji. Odzyskanie jednej wiadomości nie dowodzi pełnej zgodności historycznej ani bezpieczeństwa szyfru.</p>

Materiał opracowany z pomocą AI na podstawie podanych źródeł i odtworzonych prób. Czas jest orientacyjny; możesz porównać swoje przewidywania z tabelami bez instalacji.
