Název projektu: LLM Calculator
Odkaz / kontext: Experimentální webový nástroj ve stylu nikolacrhak.cz

O čem to celé bude:
Web pomáhá rychle rozhodnout, jaký AI model dává nejlepší výsledek pro konkrétní prompt. Místo jednoho modelu na všechno vyhodnotí složitost zadání (délku, klíčová slova, typ úlohy, doplňkové požadavky, počet podkladů), spočítá skóre složitosti a doporučí konkrétní model spolu se zdůvodněním a úrovní náročnosti. Volitelně bere ohled na zvoleného poskytovatele (Cursor, Codex, Claude Code, Antigravity).

Co bude na 5 propojených stránkách:

1. Úvod (`index.html`) – princip směrování podle složitosti promptu, přehled osmi modelů, ukázky situací, loga firem, CTA na analyzátor a funkčnost.
2. Srovnání (`srovnani/index.html`) – tabulka modelů podle hladiny náročnosti, rychlosti, ceny a vhodnosti s `rowspan`.
3. Funkčnost (`funkcnost/index.html`) – jak se skládá skóre (`<ol>`), úrovně náročnosti, tipy na úpravu zadání a znaky náročných promptů (`<ul>`), omezení odhadu.
4. Analyzátor (`analyzator/index.html`) – formulář (`<form>`) s textem promptu, typem úlohy (radio), požadavky (checkbox), počtem podkladů, výběrem poskytovatele a tlačítky; výpočet a doporučení v `scripts/script.js`; `prompt()` při najetí myší doplní počet podkladů.
5. Kontakt (`kontakt/index.html`) – autor, e-mail, odkaz na nikolacrhak.cz, sociální sítě a patička (`<footer>`).

Technický základ pro zadání:

- 5 propojených HTML stránek se společným menu a patičkou (`<footer>`).
- Samostatné soubory `css/style.css` a `scripts/script.js` (základ stylů a skriptů mimo HTML).
- Povinné HTML značky, CSS vlastnosti a JS funkce (`prompt` na událost myši, `getElementById`, výpočet a vrácení výsledku uživateli).
