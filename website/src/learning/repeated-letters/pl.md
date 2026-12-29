## 1. Co sprawdzisz?

Po tej lekcji wyjaśnisz, dlaczego samo wskazanie litery wejściowej nie wystarcza do przewidzenia wyniku. Odróżnisz pięć kolejnych liter w jednej wiadomości od pięciu osobnych operacji rozpoczynanych z tego samego stanu.

Przyda się znajomość klawiatury, lampek i wirników z [lekcji podstawowej](/pl/learn/enigma/). Możesz użyć [aplikacji Windows](/pl/projects/) albo przejść doświadczenie na podstawie poniższej tabeli. Nie ma tu jeszcze interaktywnego symulatora przeglądarkowego. Wszystkie wiadomości w ćwiczeniu są syntetyczne. Historyczna Enigma nie służy do ochrony współczesnych danych.

## 2. Najpierw przewiduj

Wyobraź sobie wpisanie `AAAAA` w jednej operacji. Czy oczekujesz pięciu takich samych liter wyjściowych? Zapisz swój pomysł i krótkie uzasadnienie na kartce, zanim uruchomisz próbę.

Następnie przewidź drugi przypadek: pięć razy przetwarzasz pojedyncze `A`, zawsze z tych samych ustawień początkowych. Co powinno pozostać takie samo? Nie musisz jeszcze znać konkretnej litery wyniku.

## 3. Ustaw jedną powtarzalną próbę

Wybierz M3, reflektor B i puste połączenia tablicy wtyczkowej. Patrząc od lewej do prawej, wirniki to I–II–III, okienka AAA, a pierścienie AAA. W polach tej aplikacji obowiązuje jednak kolejność **od prawej do lewej**: wirniki `III,II,I`, pozycje `A,A,A`, pierścienie `0,0,0` (0 oznacza A). Wyłącz grupowanie i włącz ślad przetwarzania. Nie zmieniaj pozostałych ustawień między próbami. [2](#source-2)

1. Wpisz `AAAAA` i uruchom jedną operację przetwarzania.
2. Porównaj wynik i ślad z tabelą poniżej. Jeśli się różnią, najpierw sprawdź kolejność wirników, model i ustawienia.
3. Zastąp wiadomość pojedynczym `A` i uruchom pięć osobnych operacji. W tym projekcie każda zaczyna się od skonfigurowanych pozycji początkowych; pole wyniku jest zastępowane. Zapisuj więc każdą literę oddzielnie. [2](#source-2)

<details>
<summary>Sprawdź wyniki obu prób</summary>

Jedna operacja: `AAAAA → BDZGO`. Pięć niezależnych operacji: `A → B` za każdym razem. Zapisane obok siebie wyniki drugiej próby tworzą `BBBBB`. To porównanie dwóch sposobów uruchomienia symulatora, nie dwóch historycznych procedur nadawania depeszy. [2](#source-2)

</details>

## 4. Przeczytaj ślad

Tabela pokazuje okienka **od lewej do prawej**, jak przy patrzeniu na maszynę. Pierścienie i okablowanie pozostają w tej próbie bez zmian. Tabela jest zapisem przykładu z symulatora, nie depeszą historyczną. [2](#source-2)

| Krok | Przed | Po ruchu | Wejście | Wyjście |
| ---- | ----- | -------- | ------- | ------- |
| 1    | AAA   | AAB      | A       | B       |
| 2    | AAB   | AAC      | A       | D       |
| 3    | AAC   | AAD      | A       | Z       |
| 4    | AAD   | AAE      | A       | G       |
| 5    | AAE   | AAF      | A       | O       |

W historycznej maszynie ruch poprzedzał wynik elektryczny. [1](#source-1) W naszym przykładzie pierwsze `A` jest zatem przetwarzane przy AAB, drugie przy AAC. Zmienia się położenie wirnika, a nie jego wewnętrzne przewody. W tych pięciu krokach przesuwa się tylko prawy wirnik. Nie wyciągaj z tak krótkiego odcinka wniosku, że pozostałe nigdy się nie ruszają. [2](#source-2)

Wyjaśnij teraz różnicę między próbami jednym zdaniem zawierającym słowa **„stan początkowy”** i **„kolejny krok”**. Samo przepisanie `BDZGO` nie wyjaśnia wyniku.

## 5. Zmień warunek

Pozostaw wirniki, pierścienie, reflektor i tablicę bez zmian. Zacznij od okienek **AAB od lewej do prawej** — w polu aplikacji wpisz **`B,A,A` od prawej do lewej**. Ponownie przetwórz `AAAAA` w jednej operacji. Przed próbą przewidź pierwszą literę wyniku i wyjaśnij ją za pomocą tabeli. [2](#source-2)

<details>
<summary>Porównaj z odpowiedzią i uzasadnieniem</summary>

Pierwszą literą będzie `D`: po pierwszym ruchu okienka to AAC, czyli stan z drugiego wiersza tabeli. Cały wynik to `DZGOW`. Ostatniego `W` nie da się odczytać z pięciu pokazanych wierszy — wymaga dalszej próby albo dodatkowego kroku śladu. [2](#source-2)

Odpowiedź jest pełna, jeśli wskażesz stan po ruchu oraz wyjaśnisz, dlaczego porównujesz go z drugim wierszem. Jeżeli tylko zgadłeś literę, wróć do różnicy między pozycją początkową a pozycją przy zapaleniu lampki.

</details>

## 6. Co zabierasz dalej?

- Wynik zależy od wejścia i stanu maszyny, a nie tylko od samej litery.
- Jedna wiadomość przechodzi przez kolejne stany; osobna operacja w tym projekcie zaczyna od ustawionej pozycji początkowej.
- Zmiana stanu nie gwarantuje innej litery wyjściowej przy każdym kroku. W próbie z 30 literami `A` litera `B` występuje na wyjściu m.in. na pozycjach 1 i 13. [2](#source-2)
- Kolejność zapisu ustawień musi być jawna: tabela i pola aplikacji mają przeciwne kierunki.
- Następny krok: przeczytaj [o wirnikach](/pl/learn/enigma-rotors/) i rozróżnij obrót całego wirnika od ustawienia pierścienia. Nie zmieniaj obu naraz w jednym doświadczeniu.

## Źródła i granice przykładu

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, „A description of the machine”, oryginalna s. 1. Transkrypcja: Ralph Erskine, Philip Marks i Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Dostęp: 2026-12-29. Źródło zasady kolejności ruchu i wyniku, nie poniższych prób programowych.</p>

<p id="source-2">[2] Projekt Enigma M4, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">test podstawowego wektora i śladu</a> oraz <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/docs/USER_MANUAL.md">instrukcja</a>. Dostęp i lokalne odtworzenie prób: 2026-12-29. Wyniki opisują wymienione ustawienia; nie dowodzą zgodności wszystkich wariantów ani bezpieczeństwa szyfru.</p>

Materiał opracowany z pomocą AI na podstawie podanych źródeł i odtworzonych prób. Czas jest orientacyjny; możesz przejść ćwiczenie bez instalacji, porównując przewidywania z tabelą i odpowiedziami.
