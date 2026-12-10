---
locale: pl
title: Czy Enigma naprawdę została złamana?
subtitle: Matematyczny przełom stał się początkiem ciągłej walki o dostęp do zmieniającej się niemieckiej łączności.
introduction: Wprowadzenie
main: Artykuł
conclusion: Zakończenie
takeaways: Najważniejsze wnioski
bibliography: Bibliografia
illustrations: Proponowane ilustracje
workflow: Proces redakcyjny Enigma.edu.pl
contents: Na tej stronie
reviewNotice: Tekst i ilustracje zatwierdzone przez właściciela. Lokalny podgląd nowej nawigacji; jeszcze nieopublikowany.
series: Seria historyczna / 001
---

## Wprowadzenie

Zdanie „Enigma została złamana” jest prawdziwe, ale może tworzyć mylne wyobrażenie. Przywodzi na myśl drzwi otwarte raz na zawsze, za którymi wszystkie niemieckie tajemnice stały się dostępne. W rzeczywistości kryptolodzy wielokrotnie znajdowali dostęp do określonych systemów łączności, tracili możliwości odczytu po zmianach sprzętu lub procedur i opracowywali kolejne metody. Wiedza o działaniu Enigmy była niezbędna; ustalenie ustawień chroniących depesze danego dnia stanowiło osobny problem. Historia obejmuje niezwykłe przełomy, ale nie ma jednego momentu, po którym cała korespondencja Enigmy stała się czytelna. [P1, s. 554–559](#p1); [P2, rozdz. III–VI](#p2)

To rozróżnienie jest ważne również przy przypisywaniu zasług. Odtworzenie maszyny wojskowej przez Mariana Rejewskiego, metody rozwijane wspólnie z Jerzym Różyckim i Henrykiem Zygalskim oraz późniejsza praca w Bletchley Park należą do jednej, powiązanej historii. Były to różne osiągnięcia odpowiadające na zmienne przeszkody. Wprowadzenie czterowirnikowej morskiej M4 w 1942 roku pokazuje to szczególnie wyraźnie: system już wykorzystywany wywiadowczo mógł ponownie zamknąć dostęp do ważnego strumienia wiadomości. Aby zrozumieć osiągnięcie, trzeba śledzić pracę także po pierwszym sukcesie. [P1, s. 543, 557–559](#p1); [P2, s. 36–54](#p2)

**Sukces przeciwko Enigmie był wspólnym osiągnięciem polskich kryptologów, francuskiego wywiadu oraz brytyjskich zespołów, które później kontynuowały prace w Bletchley Park.** [P1, s. 549–559](#p1); [I1, s. 206–211](#i1)

## Artykuł

### 1. Co oznacza złamanie szyfru?

Szyfr przekształca czytelną wiadomość, czyli **tekst jawny**, w ukryty zapis, czyli **szyfrogram**. Uprawniony odbiorca wykorzystuje tajną informację, nazywaną **kluczem**, aby odwrócić przekształcenie. **Kryptoanaliza** oznacza próbę odzyskania informacji bez otrzymania tajnego klucza. W przypadku Enigmy sukces mógł polegać na odtworzeniu nieznanych połączeń elektrycznych, ustaleniu ustawień albo znalezieniu praktycznego sposobu powtarzania tych ustaleń. Zadania te są powiązane, ale nie są tożsame. Przedstawianie ich jako jednej zagadki ukrywa trudność, z którą kryptolodzy musieli mierzyć się wielokrotnie. [P1, części I–II](#p1); [P2, rozdz. I](#p2)

Enigma łączyła obwody elektryczne z ruchem mechanicznym. Naciśnięcie klawisza kierowało prąd przez koła z wewnętrznymi połączeniami, zwane wirnikami, a następnie z powrotem przez nie za pośrednictwem reflektora; lampka wskazywała otrzymaną literę. Ruch zmieniał podstawienia podczas pisania. Modele wojskowe z łącznicą wtyczkową dodatkowo zamieniały pary liter za pomocą przewodów na przednim panelu. Maszyna nie działała więc jak prosty alfabet, w którym jedna litera zawsze zastępuje inną. Ten krótki opis wyjaśnia zasadę, a nie pełny mechanizm przesuwu wirników. [P1, część I](#p1); [B1, s. 4–5](#b1)

Łączność wymagała zgodnych ustawień. Obejmowały one wybór i kolejność wirników, ustawienia pierścieni, połączenia łącznicy oraz układ początkowy stosowany zgodnie z odpowiednią procedurą. **Sieć** oznacza tutaj grupę korespondentów korzystających ze wspólnego systemu łączności i zasad kluczowania. Poszczególne sieci mogły mieć różne klucze. Ustalenie klucza dla jednej sieci i okresu nie ujawniało automatycznie wiadomości innej sieci ani korespondencji następnego dnia. Nawet klucz dzienny nie był po prostu jednym hasłem: instrukcje określały również sposób przekazywania indywidualnych ustawień depesz. [P2, rozdz. I, części B–C](#p2)

### 2. Rejewski: odtworzenie ukrytej maszyny

Decydujący początkowy atak matematyczny przeprowadzono w polskim Biurze Szyfrów. Rejewski we własnej relacji umieszcza przełom na przełomie lat 1932 i 1933. Wykorzystał matematykę **permutacji**, czyli przestawień opisujących zmianę uporządkowania zbioru liter. Zamiast odgadywać depesze wyłącznie na podstawie języka, badał zależności wynikające z konstrukcji maszyny i sposobu przygotowywania transmisji. Pozwalało to wnioskować o połączeniach wewnętrznych, których nie mógł bezpośrednio obejrzeć w maszynie wojskowej. Rozróżnienie między Enigmą handlową a wojskową było zasadnicze. [P1, wstęp i część I](#p1)

Istotna była również pomoc francuskiego wywiadu. Za pośrednictwem służby Gustave’a Bertranda do strony polskiej dotarły materiały uzyskane od Hansa-Thila Schmidta. Rejewski opisuje informacje o kluczach dostarczone przez Francuzów jako element zadania odtworzenia maszyny. Dokumenty nie zawierały gotowego, uniwersalnego rozwiązania. Dostarczały danych, które analiza matematyczna mogła wykorzystać do rozpoznania konstrukcji. Twierdzenie, że rozwiązanie było wyłącznie samodzielnym rachunkiem albo że same dokumenty wywiadowcze „zdradziły Enigmę”, usuwa istotną część wyjaśnienia. Wynik zależał od połączenia informacji z metodą. [P1, s. 549–554](#p1); [I1, s. 206–207](#i1)

Ważną możliwość stwarzała procedura przekazywania początkowego klucza depeszy. W systemie analizowanym przez Rejewskiego ten sam trzyliterowy klucz wiadomości szyfrowano dwukrotnie. Tworzyło to zależności między pierwszą i czwartą literą szyfrogramu, drugą i piątą oraz trzecią i szóstą. Widoczne litery nie powtarzały się po prostu, ponieważ wirniki się poruszały. Powtórzenie informacji wejściowej dawało jednak strukturę matematyczną. Rozwiązanie mające pomóc odbiorcy skontrolować ustawienie dostarczało zarazem analitykowi danych o mechanizmie ukrywającym tę informację. [P1, część I, punkt 3](#p1)

Odtworzenie połączeń było przełomem, ale nie końcem zadania. Rejewski wyraźnie oddzielał odtworzenie maszyny od dostatecznie szybkiego ustalania kluczy dziennych, umożliwiającego ciągły odczyt. Jego cyklometr pomagał sporządzać katalog charakterystycznych wzorców porównywanych z przechwyconymi wskaźnikami. **Wskaźnik** to informacja towarzysząca depeszy, dzięki której uprawniony odbiorca ustala wymagane ustawienie wiadomości. Katalog zamieniał dużą pracę przygotowawczą w pomoc przy kolejnych poszukiwaniach. Nadal zależał od warunków, w których powstawały obserwowane wzorce. [P1, s. 554–556](#p1)

<div data-article-illustration="cryptologists"></div>

### 3. Różycki i Zygalski: podtrzymywanie dostępu

Różycki i Zygalski uczestniczyli w ciągłej pracy kryptoanalitycznej; ich nazwiska nie są dodatkiem do zakończonego odkrycia. Różycki opracował **metodę zegara**, która w odpowiednich warunkach pomagała rozpoznać wirnik zajmujący szybką, prawą pozycję. Zmniejszało to niepewność przy odzyskiwaniu ustawień. Nie ujawniało samodzielnie wszystkich elementów klucza dziennego. Rejewski wymienia tę metodę wśród sposobów oszczędzających czas i wysiłek obok innych podejść. Jej wartość pokazuje praktyczną zasadę całej historii: zawężenie poszukiwań może być ważnym osiągnięciem, nawet jeśli ich nie kończy. [P1, s. 558](#p1); [A2, s. 72](#a2)

Zygalski opracował perforowane płachty przedstawiające możliwe ustawienia. Nakładanie i przesuwanie ich zgodnie z przechwyconymi danymi pozwalało wskazać obiecujące rozwiązanie przez otwory, które pozostawały wspólnie odsłonięte. Rejewski opisuje ogrom pracy potrzebnej do przygotowania płacht i konieczność zebrania odpowiedniej liczby użytecznych danych. Metoda wykorzystywała zależności zachowane mimo zamiany liter przez łącznicę. Płachty nie były ani wykazem przetłumaczonych depesz, ani narzędziem niewymagającym analizy korespondencji. Przygotowanie fizyczne, rozumowanie matematyczne i odpowiednie przechwycone transmisje były częściami jednego procesu. [P1, s. 556–558](#p1)

Polski zespół opracował również **bombę kryptologiczną**, zmechanizowane narzędzie pomagające odzyskiwać ustawienia. Jego przydatność zależała od cech ówczesnej niemieckiej procedury. Były to uzupełniające się odpowiedzi na zmienny problem, a nie kolejne wersje uniwersalnej maszyny deszyfrującej. Późniejsza brytyjska **bombe** miała pokrewny cel, ale inną zasadę ataku; traktowanie jej jako tej samej maszyny z przetłumaczoną nazwą wprowadza w błąd. Zarówno ciągłość wiedzy, jak i potrzeba nowych wynalazków należą do tej historii. [P1, s. 557–558](#p1); [I3, „The Bombe”](#i3)

<div data-article-illustration="sheets"></div>

### 4. Niemieckie zmiany i przekazanie wiedzy w 1939 roku

Niemieckie zmiany mogły usuwać założenia, na których opierała się skuteczna metoda. 15 września 1938 roku zmiana zasad wskaźnikowych podważyła opisane przez Rejewskiego podejście katalogowe. Klucz wiadomości nadal powtarzano, ale operatorzy stosowali teraz różne pozycje podstawowe dla poszczególnych depesz. W grudniu dwa dodatkowe wirniki powiększyły zestaw, z którego wybierano trzy. Nie oznaczało to maszyny pięciowirnikowej: zwiększyła się liczba możliwych wyborów i kolejności. Rozrost sieci z osobnymi kluczami również powiększał zadanie. Sprzęt, procedury i skala pracy mogły wpływać na możliwość odczytu. [P1, s. 556–559](#p1)

W lipcu 1939 roku polskie Biuro Szyfrów ujawniło przedstawicielom Francji i Wielkiej Brytanii pod Warszawą swoje metody i odtworzone maszyny. Artykuł Rejewskiego z 1980 roku datuje spotkanie na 25 lipca; inne relacje instytucjonalne opisują spotkania z 25–26 lipca. Dlatego stosujemy określenie „lipiec 1939 roku”, zamiast narzucać jeden dzień wielodniowej wymianie. Zasadniczy fakt jest dobrze udokumentowany: alianci otrzymali wyniki wieloletniej polskiej pracy przed niemiecką inwazją na Polskę, w tym wiedzę techniczną i dostęp do zrekonstruowanego sprzętu. [P1, s. 559](#p1); [I2, Henryk Zygalski](#i2); [I4](#i4)

Przekazanie wiedzy stanowiło podstawę dalszej pracy, a nie dostarczenie kluczy do całej przyszłej łączności. Znajomość połączeń i wypracowanych metod oszczędzała odbiorcom konieczności ponownego dokonywania tych odkryć. Nie zatrzymywała niemieckich zmian proceduralnych ani nie usuwała potrzeby przechwytywania transmisji, budowy maszyn i zatrudniania personelu. Klęska Polski nie zakończyła też polskiego wkładu: kryptolodzy kontynuowali pracę we Francji. Współpraca połączyła przedwojenny przełom z wysiłkiem wojennym rozwijanym w nowych warunkach. Wyłanianie jednego narodowego „zwycięzcy” zaciera sposób przekazywania i rozwijania wiedzy. [P1, s. 559](#p1); [I1, s. 207–208](#i1)

### 5. Bletchley Park: od możliwości do stałej służby

W Bletchley Park brytyjska Government Code and Cypher School rozwinęła atak w stałą działalność wywiadowczą. Praca Alana Turinga miała zasadnicze znaczenie dla brytyjskiej bombe; tablica diagonalna Gordona Welchmana zwiększyła jej skuteczność, a Harold Keen i British Tabulating Machine Company zapewnili kluczowe rozwiązania inżynierskie. Bombe sprawdzała konsekwencje **cribu**, czyli przypuszczalnego fragmentu tekstu jawnego odpowiadającego części przechwyconej depeszy. Odrzucała sprzeczne ustawienia znacznie szybciej niż poszukiwania ręczne. Obiecujący wynik wymagał jednak sprawdzenia, zanim stawał się odzyskanym kluczem. [I3, „The Bombe”](#i3); [I1, s. 210–211](#i1)

Crib był uzasadnioną hipotezą, a nie znajomością całej tajnej wiadomości. Powtarzalne formaty, raporty i powiązane komunikaty mogły sugerować prawdopodobną treść. Pomagała właściwość konstrukcyjna: w tych Enigmach z reflektorem litera nie mogła zostać zaszyfrowana jako ona sama. Proponowane dopasowanie zawierające taki przypadek można było więc odrzucić. Jednak właściwość eliminująca część możliwości sama nie ujawniała poprawnych ustawień. Przydatność cribu zależała od jego trafności i relacji, które tworzył na potrzeby sprawdzania. [P2, s. 3 i rozdz. X](#p2); [I3](#i3)

Proces wymagał więcej niż matematyków i maszyny. Operatorzy nasłuchu dostarczali transmisje; personel je rejestrował i porządkował; analitycy przygotowywali ataki; obsługa bomb wykonywała poszukiwania; inni pracownicy sprawdzali wyniki, odszyfrowywali depesze, tłumaczyli je i interpretowali ich znaczenie. Wewnętrzna historia Alexandra pokazuje zależność pracy morskiej od organizacji biurowej, usług kart perforowanych i współpracy między sekcjami. Osiągnięcie tworzył cały łańcuch działania. Opóźnienie lub błąd na jednym etapie mogły zmniejszyć wartość udanych obliczeń wykonanych gdzie indziej. [P2, s. 28–30, 50–53](#p2)

<div data-article-illustration="bombe"></div>

### 6. Dlaczego Enigma morska była osobnym wyzwaniem

**Kriegsmarine**, czyli niemiecka marynarka wojenna, stwarzała problemy, których nie można było rozwiązać przez zastosowanie klucza wojsk lądowych lub lotnictwa. Łączność morska miała własne procedury, dodatkowe wirniki do wyboru i sposoby ukrywania ustawień wiadomości. Opracowany przez Turinga **Banburismus** wykorzystywał dane statystyczne z depesz do zmniejszenia liczby kolejności wirników wymagających prób maszynowych. Było to szczególnie cenne przy niedostatku czasu bomb. Metoda nie czyniła całej korespondencji morskiej czytelną; pomagała organizować trudne poszukiwania w granicach dostępnych zasobów. [P2, rozdz. I–III i IX](#p2)

Ważne były również zdobyte materiały. W 1941 roku przejęte klucze morskie pomogły uzyskać bardziej trwały dostęp do korespondencji nazywanej w Bletchley Park **Dolphin**. Nazwa oznaczała konkretny cel kryptoanalityczny, a nie całą niemiecką łączność morską. Alexander opisuje zarówno wartość zdobytych kluczy, jak i próby odczytu bez kolejnych zdobyczy. Zdobywanie dokumentów i kryptoanaliza były powiązane: materiały mogły zapewniać punkt zaczepienia, wyjaśniać procedury lub służyć rozwijaniu następnych ataków. Sama Enigma bez bieżących ustawień nie gwarantowała ciągłego dostępu. [P2, s. 28–35](#p2)

### 7. M4 i przerwa w odczytywaniu Shark

1 lutego 1942 roku korespondencja U-Bootów określana w Bletchley Park jako **Shark** przeszła na oddzielny klucz czterowirnikowy. Niemiecka nazwa brzmiała **Triton**. M4 otrzymała cienki czwarty wirnik obok cienkiego reflektora, oprócz trzech wirników ruchomych. Dodatkowy wirnik ustawiano ręcznie i nie przesuwał się podczas wpisywania depeszy. To ważne: określenie „cztery wirniki” nie może sugerować czterech ruchomych kół, a wprowadzenia M4 nie należy przedstawiać jako jednoczesnej zmiany we wszystkich niemieckich sieciach Enigmy. [P2, s. 4, 36](#p2); [I5, „Enigma M4”](#i5)

Przerwy nie spowodowała po prostu całkowita nieznajomość nowej maszyny. Alexander podaje, że połączenia dodatkowego wirnika i reflektora odtworzono już na podstawie wcześniejszych transmisji. Zmienił się praktyczny problem odzyskiwania osobnego klucza przy niedostatecznych cribach i ograniczonych możliwościach maszyn. Shark stał się w dużej mierze nieczytelny, podczas gdy Dolphin pozostawał dostępny. Jest to wyjątkowo wyraźna odpowiedź na pytanie z tytułu: można było rozumieć maszynę i odczytywać część powiązanej łączności, a zarazem nie mieć rutynowego dostępu do ważnego operacyjnie strumienia depesz. [P2, s. 36–37](#p2)

„Blackout”, czyli utrata dostępu, jest użytecznym skrótem, ale nie oznacza braku jakiegokolwiek wyjątkowego rozwiązania. Alexander odnotowuje pojedyncze rozwiązane dni kluczowe Shark podczas dotkliwej przerwy. Wykaz odczytanej korespondencji listopadowej nie dowodzi też, że wiadomości czytano w chwili nadania: data transmisji i data odzyskania tekstu są odrębnymi faktami. Jego relacja grupuje sukcesy według okresu korespondencji, natomiast instytucjonalny biogram Harry’ego Hinsleya w Bletchley Park wskazuje 13 grudnia 1942 roku jako dzień przekazania Admiralicji odzyskanych informacji z Shark. Opisy te wymagają kontekstu zamiast pozornie precyzyjnej, jednej daty przełomu. [P2, s. 36, 43–46](#p2); [I6](#i6)

<div data-article-illustration="machines"></div>

### 8. Odzyskanie dostępu nie zakończyło zmagań

30 października 1942 roku ludzie z HMS _Petard_ wydobyli dokumenty szyfrowe z tonącego U-559. Były wśród nich książki krótkich raportów pogodowych i krótkich sygnałów. Miały znaczenie, ponieważ zwięzłe zakodowane meldunki mogły dostarczać przewidywalnego materiału do ataków. Nie były trwałymi wykazami wszystkich przyszłych kluczy Enigmy. Ich wykorzystanie wymagało wiązania transmisji, odtwarzania prawdopodobnej treści raportów i skutecznego prowadzenia poszukiwań maszynowych. Zdobycz stworzyła możliwość, którą istniejąca organizacja analityczna potrafiła wykorzystać. [I7](#i7); [P2, s. 43–51](#p2)

Dostęp odzyskano w grudniu, ale zmiana książki kodowej meldunków pogodowych 10 marca 1943 roku ponownie usunęła ważne źródło cribów. Alexander opisuje przejście na inne krótkie sygnały i podaje 90 rozwiązanych dni kluczowych Shark spośród 112 między tą zmianą a końcem czerwca. Jest to liczba dni kluczowych, a nie twierdzenie o odczytaniu 90 ze 112 pojedynczych wiadomości ani o terminowości każdego rozwiązania. Później sytuację poprawiły rosnące możliwości bomb czterowirnikowych, w tym praca amerykańska, oraz kolejne zmiany metod ataku. Nadal była to adaptacja, nie ostateczne zakończenie zadania. [P2, s. 48–54, 60–61](#p2)

<div data-article-illustration="timeline"></div>

### 9. Odczyt depesz a wykorzystanie informacji

Odzyskana wiadomość nie stawała się automatycznie przewagą operacyjną. Trzeba było ją odebrać, przetworzyć, przetłumaczyć i ocenić, gdy informacje nadal miały znaczenie. Dane o okrętach podwodnych mogły wspierać wyznaczanie tras konwojów, czyli grup statków handlowych płynących pod ochroną, ale samo odszyfrowanie nie przemieszczało statku i nie gwarantowało bezpieczeństwa. Omówienie skracania opóźnień u Alexandra pokazuje, dlaczego szybkość należy do wyjaśnienia sukcesu. Depesza odczytana po zakończeniu opisanego ruchu miała inną bezpośrednią wartość niż odczytana wtedy, gdy decyzje pozostawały możliwe. [P2, s. 50–53](#p2); [I6](#i6)

Zachowanie tych rozróżnień usuwa kilka popularnych mitów. Turing nie zaczynał od zera, a polski przełom nie czynił późniejszych wynalazków zbędnymi. Zdobyta maszyna nie usuwała problemu kluczy. Udany przebieg bombe nie drukował automatycznie wszystkich niemieckich tajemnic. Colossus, kolejna maszyna kojarzona z Bletchley Park, służył do ataku na odmienny szyfr dalekopisowy Lorenza, nie na Enigmę. Korekty te nie umniejszają niczyjego wkładu. Pozwalają ustalić, czego rzeczywiście dokonały poszczególne osoby, zespoły i maszyny. [P1, część II](#p1); [I1, s. 210–213](#i1); [I3](#i3)

## Zakończenie

Enigma rzeczywiście została złamana w praktycznym znaczeniu: nieuprawnieni odbiorcy odzyskiwali klucze i odczytywali znaczne zbiory chronionej korespondencji. Nie została złamana w znaczeniu trwałego, uniwersalnego skrótu zapewniającego natychmiastowy dostęp do każdej depeszy. Rejewski, Różycki i Zygalski stworzyli zasadnicze podstawy; francuski wywiad i przekazanie polskiej wiedzy połączyły je z aliantami; Bletchley Park i partnerzy rozwinęli nowe metody i większe możliwości. Niemieckie zmiany wielokrotnie przekształcały granice tego, co można było osiągnąć. [P1, s. 554–559](#p1); [P2, rozdz. III–VI](#p2)

Najbardziej użyteczne pytanie nie brzmi więc tylko: „Kto złamał Enigmę?”. Warto pytać: jaki system, kiedy, przy jakich danych i wystarczająco szybko do jakiego celu? Pytania te zachowują zarówno skalę osiągnięcia, jak i jego ograniczenia. Zastępują obraz jednego otwartego zamka dokładniejszą historią: ciągłą pracą nad przekształcaniem niepełnych obserwacji w wiarygodny dostęp i utrzymywaniem go mimo zmiany warunków. [P2, rozdz. III–VI](#p2)

## Najważniejsze wnioski

- „Złamanie Enigmy” mogło oznaczać odtworzenie maszyny, odzyskanie klucza lub podtrzymywanie służby wywiadowczej. [P1](#p1); [P2](#p2)
- Początkowy przełom Rejewskiego nie usuwał konieczności odzyskiwania zmiennych ustawień. [P1](#p1)
- Metoda zegara Różyckiego i płachty Zygalskiego pomagały podtrzymywać polski atak. [P1](#p1); [I2](#i2)
- Przekazanie wiedzy w lipcu 1939 roku dało podstawy dalszej pracy aliantów. [P1](#p1); [I4](#i4)
- Brytyjskie bomby sprawdzały możliwości wynikające z cribów; ludzie weryfikowali i wykorzystywali wyniki. [I3](#i3)
- Czwarty wirnik M4 nie poruszał się podczas pisania; trudności z Shark nie oznaczały utraty całej korespondencji Enigmy. [P2](#p2)
- Dostęp odzyskany w grudniu 1942 roku pozostawał podatny na późniejsze zmiany procedur. [P2](#p2); [I6](#i6)
- Należy rozróżniać datę depeszy, datę jej odczytania i użyteczność operacyjną. [P2](#p2)
