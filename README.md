# fullgas-web

Kódy pre web fullgas.shop (Shoptet).

## widget/fg-ap.js – karta produktu v článku Magazínu

- V článku vlož na samostatný riadok odkaz na produkt a na koniec URL pridaj `#widget`,
  napr. `/prilby-na-motokross-a-enduro/detska-motokrosova-prilba-acerbis-profile-junior-22-06-cierna-zlta/#widget`.
- Skript ho nahradí kartou: fotka, názov, dostupnosť (Skladom / Na objednávku), tlačidlo Pozrieť.
- Vypredaný alebo zmazaný produkt sa nezobrazí. Odkazy bez `#widget` ostanú obyčajné.
- Načítava sa v Shoptet admin → HTML kódy → Hlavička:
  `<script src="https://cdn.jsdelivr.net/gh/ktzeurope/fullgas-web@main/widget/fg-ap.js" defer></script>`
- jsDelivr drží súbory v cache až 12 h. Po zmene premazať: https://purge.jsdelivr.net/gh/ktzeurope/fullgas-web@main/<cesta k súboru>

## css/fg-filter-model.css – filter Kryty pod motor

V kategóriách s filtrom Motocykel (209) a Model (224) ukáže v Modeli len modely zaškrtnutej značky. Novú značku pridaj ako ďalší riadok podľa vzoru. Načítava sa bez blokovania stránky (`media="print" onload`).

## js/fg.js – drobné úpravy

- text pri súhlase Heureka v údajoch zákazníka,
- názov varianty pod obrázkom varianty na detaile produktu.

## Čo ostáva priamo v Shoptete

Len CSS, ktoré musí platiť hneď pri vykreslení (inak by stránka „blikla“): skrytie slidera, prázdnych kategórií, neaktívnych hodnôt filtra, poradie filtrov a CSS variantov s obrázkom.

## shoptet/

Aktuálny obsah HTML kódov v Shoptet admin (HTML kódy). Pri zmene v admine aktualizovať aj tu. Pôvodné verzie sú v histórii commitov.
- `hlavicka-header.html` – Hlavička
- `pata-footer.html` – Pätička

Žiadne heslá ani API kľúče sem nedávať – repozitár je verejný.
