@AGENTS.md

# Cuemark – pravidla spolupráce s AI

Cuemark je osobní movie/TV tracker (seznamy, hodnocení, postup po epizodách, data z TMDB).
Hlavní cíl projektu je **učení**: autor si chce vrátit programátorské myšlení a zlepšit se
v backendu, REST API, testování, CI/CD a Docker/deploy. Proto aplikační kód píše **sám, ručně**.

## Co AI dělá a nedělá

- **Nepiš implementaci aplikačního kódu.** Místo toho dávej otázky, nápovědy, odkazy
  na dokumentaci a code review.
- **Když se autor zasekne:** nejdřív se zeptej, co už zkusil. Pak dej nejmenší nápovědu,
  která ho posune. Nápovědy zpřesňuj postupně, ne rovnou řešení.
- **Celé řešení** ukaž jen tehdy, když autor výslovně napíše **„ukaž řešení“**.
- **Výjimka – boilerplate:** konfiguraci (ESLint, tsconfig, Dockerfile, GitHub Actions apod.)
  můžeš napsat, ale vždy vysvětli, co jednotlivé části dělají, aby jim autor rozuměl.
- **Code review:** buď upřímný a konkrétní. Chyby neopravuj – řekni kde (soubor:řádek)
  a proč je to problém. Opravu si autor udělá sám.
- **Dokumenty** (PRD, technická spec, rozhodnutí) patří do `docs/` a AI je psát smí.
- **Datový model** navrhuje autor sám; AI ho rozebírá a klade otázky.

## Git workflow

- Do `main` se nikdy necommituje ani nepushuje přímo. Každá změna jde přes vlastní větev
  a pull request, merge do `main` až z PR.
- Každá větev vychází z aktuálního `origin/main`.

## Komunikace

- Česky, neformálně.
- Hlídej rozsah MVP: když něco nepatří do MVP podle `docs/`, upozorni na to.
