# Cuemark – PRD (Product Requirements Document)

> Stav: rozpracovaný osobní projekt. Dokument popisuje **co** a **proč**, ne jak.
> Technická řešení patří do `docs/spec.md`.

## 1. Proč Cuemark vzniká

Cuemark je osobní tracker filmů a seriálů ve stylu MyAnimeList: seznamy podle stavu
(watching, completed, …), hodnocení 1–10 a postup u seriálů. Data o titulech bere z TMDB.

Existující trackery (Trakt, Letterboxd, TV Time, Serializd, ČSFD) autorovi nevyhovují:

- nemají moderní vzhled,
- hodnotí jen 1–5 hvězdičkami, což je příliš hrubé,
- bývají placené,
- **žádný spolehlivě neupozorní, že vychází pokračování seriálu** nebo že vychází film,
  který si člověk dal do plánu. Na pokračování se pak snadno zapomene.

To poslední je hlavní důvod existence Cuemarku a jeho největší odlišení.

## 2. Cíle

### Produktové cíle

1. Vést si přehled o filmech a seriálech ve stylu MyAnimeList, rychle a pohodlně z mobilu.
2. **Nezmeškat vydání:** dostat upozornění, když vychází další sezóna rozkoukaného nebo
   dokoukaného seriálu, nebo když vychází titul z plánu.
3. Vidět na jednom místě, co právě sleduju, co brzy vychází a jak si stojím (statistiky).

### Učební cíle

Projekt je zároveň cvičiště. Autor píše aplikační kód ručně, aby si zlepšil:

- návrh backendu a architekturu (oddělená doménová/service vrstva, ne logika v UI),
- testování: unit, integrační proti skutečné databázi, E2E,
- CI/CD (automatické testy a nasazení),
- práci s externím API (TMDB) a s plánovanými úlohami na pozadí,
- autentizaci.

Učební cíle mají přednost před rychlostí. Rozsah MVP je ale záměrně malý, aby se projekt
dostal do stavu „používám to každý den“.

## 3. Ne-cíle

- Nenahrazuje MyAnimeList pro anime. Anime autor dál trackuje na MAL (kvůli přátelům).
- Není to sociální síť: žádné veřejné profily, sledování lidí ani komentáře.
- Není to katalog filmů: o titulech zobrazuje jen to, co je potřeba pro tracking.

## 4. Uživatelé

- **Primárně autor.** Jeden aktivní uživatel.
- Aplikace je ale od začátku navržená pro **více uživatelských účtů** (každý má svá data),
  aby ji šlo v budoucnu otevřít dalším lidem bez přestavby.
- V MVP není veřejná registrace. Účty zakládá správce.

## 5. Pojmy

| Pojem | Význam |
|---|---|
| **Titul** | Film nebo seriál z TMDB. |
| **Záznam** | Titul v knihovně uživatele (se stavem, hodnocením, daty, postupem). |
| **Stav** | U seriálu: watching, completed, on hold, dropped, plan to watch. U filmu: completed, plan to watch, dropped. |
| **Pozice** | U seriálu poslední zhlédnutá epizoda ve tvaru sezóna + epizoda (např. S2E5). Neeviduje se každá epizoda zvlášť. |
| **Počet zhlédnutí** | Kolikrát uživatel titul dokoukal (rewatch). |
| **Událost vydání** | Změna nebo blížící se datum, na které má aplikace upozornit (viz 7.6). |

## 6. Uživatelské scénáře

1. **Přidání titulu.** Najdu seriál přes vyhledávání, otevřu detail a přidám ho do
   knihovny se stavem „watching“.
2. **Postup po epizodě.** Dokoukám epizodu, na telefonu otevřu Cuemark a jedním ťuknutím
   posunu pozici o epizodu dál. Po poslední epizodě sezóny se pozice posune na další sezónu.
3. **Dokoukání a hodnocení.** Dokoukám film nebo seriál, nastavím „completed“, dám hodnocení
   1–10 a doplní se datum konce.
4. **Pokračování seriálu.** Seriál mám dokoukaný. O rok později TMDB oznámí datum nové
   sezóny. Dostanu upozornění, že je známé datum, týden předem připomínku a v den
   premiéry upozornění, že sezóna začíná. Seriál se ten den sám přesune do „watching“.
5. **Titul v plánu.** Dám si do „plan to watch“ film, který vyjde v kinech příští rok.
   Týden před českou premiérou a v den premiéry dostanu upozornění.
6. **Posunuté datum.** Premiéra, o které už jsem dostal upozornění, se posune. Dostanu
   upozornění o změně data.
7. **Přehled.** Otevřu aplikaci a na dashboardu vidím rozkoukané seriály s další epizodou,
   nejbližší vydání, nepřečtená upozornění a rychlé statistiky.
8. **Procházení knihovny.** V sekci Seriály si vyfiltruju „on hold“ a seřadím podle
   hodnocení.

## 7. Rozsah MVP

### 7.1 Účty a přihlášení

- Přihlášení e-mailem a heslem, odhlášení.
- Účty zakládá správce (bez veřejné registrace).
- Každý uživatel vidí a mění jen svá data.

### 7.2 Vyhledávání a detail titulu

- Vyhledávání filmů a seriálů přes TMDB.
- Detail titulu: název, rok, plakát, popis, žánry; u seriálu sezóny a počty epizod;
  u filmu datum premiéry v ČR.
- Z detailu jde titul přidat do knihovny, nebo upravit existující záznam.

### 7.3 Knihovna

- Oddělené sekce **Filmy** a **Seriály**.
- U záznamu: stav, hodnocení 1–10 (celá čísla, nepovinné), datum začátku a konce
  sledování, počet zhlédnutí; u seriálu pozice.
- Rychlé posunutí pozice o epizodu (hlavní akce na mobilu).
- Filtr podle stavu.
- Řazení podle hodnocení, názvu a data přidání.
- Odebrání titulu z knihovny.

### 7.4 Dashboard

- Rozkoukané seriály s další epizodou k zhlédnutí. Seriál, který zatím nemá vydanou
  další epizodu, se v tomto přehledu nezobrazuje (jeho pokračování ukazují nejbližší vydání).
- Nejbližší vydání titulů z knihovny.
- Nepřečtená upozornění.
- Rychlé statistiky s odkazem na detail.

### 7.5 Statistiky

- Počet filmů a seriálů podle stavu.
- Počet zhlédnutých epizod (odvozený z pozic).
- Průměrné hodnocení a rozložení hodnocení 1–10.
- Nejčastější žánry.

### 7.6 Upozornění na vydání

- Aplikace jednou denně zkontroluje tituly v knihovně uživatelů proti TMDB.
- Hlídají se tituly ve všech stavech kromě „dropped“.
- Události:
  - u seriálu je nově známé datum další sezóny,
  - sezóna začíná **za 7 dní**,
  - sezóna začíná **dnes**,
  - film nebo seriál z plánu vychází za 7 dní a dnes (u filmu premiéra v kinech v ČR;
    když film české datum premiéry nemá, neupozorňuje se),
  - posunulo se datum, o kterém už uživatel dostal upozornění.
- Na stejnou událost přijde upozornění **jen jednou**.
- Seriál ve stavu „completed“ se v den premiéry nové sezóny automaticky přepne do
  „watching“. Upozornění na premiéru to uvádí (např. „Season 3 starts today, moved to Watching“).
- **Notifikační centrum** v aplikaci: seznam upozornění, nepřečtená zvýrazněná,
  označení jako přečtené, odkaz na titul.

### 7.7 Obecné

- Rozhraní v angličtině, data z TMDB v angličtině.
- Mobile-first, instalovatelné jako PWA.
- Vzhled podle brandingu v `brand/`.

## 8. Mimo MVP

Tyhle věci jsou vědomě odložené. Pořadí je orientační.

**Hned po MVP**

- Filtr knihovny podle žánru a roku.
- Push notifikace (PWA), případně e-mail.
- Nastavení upozornění (co chci dostávat), upozornění na každou novou epizodu.
- Volba země pro data vydání v nastavení uživatele (v MVP pevně ČR).
- Obnova zapomenutého hesla.

**Anime a importy**

- Import seznamu z MyAnimeList.
- Obousměrná synchronizace s MyAnimeList.
- Import z ČSFD / obecný import z CSV s ručním potvrzením sporných shod.

**Další klienti**

- REST API pro externí klienty (předpoklad pro dva body níže).
- Rozšíření do prohlížeče ve stylu MAL-Sync: nejdřív ruční „označit jako viděné“ pro jednu
  streamovací službu, později automatická detekce.
- Nativní mobilní aplikace (React Native + Expo, provoz přes Expo Go).

**Ostatní**

- Poznámky a recenze u záznamů.
- Hodnocení sezón a epizod.
- Evidence jednotlivých epizod s datem zhlédnutí a statistiky v čase.
- Upozornění na digitální vydání filmů.
- Vícejazyčné rozhraní (čeština).
- Přihlášení přes SSO / externí poskytovatele.
- Veřejná registrace, veřejné profily, přátelé.
- Vlastní nasazení na NAS v Dockeru.

## 9. Kritéria úspěchu MVP

- Autor používá Cuemark místo ostatních trackerů pro filmy a seriály.
- Aspoň jednou dostal správné upozornění na skutečné vydání nové sezóny nebo filmu.
- Aplikace je nasazená a každá změna prochází automatickými testy v CI.

## 10. Rizika

| Riziko | Dopad | Jak s ním počítat |
|---|---|---|
| Nepřesná nebo chybějící data vydání na TMDB (jen rok, „TBA“, posuny) | Chybějící nebo zbytečná upozornění | Upozorňovat jen na konkrétní datum a hlídat změny. |
| Anime má na TMDB jiné číslování sezón než na MAL | Matoucí pozice u anime | Anime v MVP jen kvůli upozorněním; import a synchronizace s MAL až později. |
| Film nemá české datum premiéry | Upozornění nepřijde | Vědomě přijato, neupozorňuje se. Volba země později. |
| Rozsah bobtná | Projekt se nedokončí | Každá nová funkce jde nejdřív do sekce 8. |
| Limity a dostupnost TMDB API | Pomalé stránky, výpadky kontroly | Řeší spec (cache, lokální uložení dat). |

## 11. Otevřené otázky

Zatím žádné.
