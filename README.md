# fullgas-web

Kódy pre web fullgas.shop (Shoptet).

## widget/fg-ap.js – karta produktu v článku Magazínu

- V článku vlož na samostatný riadok odkaz na produkt a na koniec URL pridaj `#widget`,
  napr. `/prilby-na-motokross-a-enduro/detska-motokrosova-prilba-acerbis-profile-junior-22-06-cierna-zlta/#widget`.
- Skript ho nahradí kartou: fotka, názov, dostupnosť (Skladom / Na objednávku), tlačidlo Pozrieť.
- Vypredaný alebo zmazaný produkt sa nezobrazí. Odkazy bez `#widget` ostanú obyčajné.
- Načítava sa v Shoptet admin → HTML kódy → Hlavička (pätička je skoro plná, limit 8192 znakov):
  `<script src="https://cdn.jsdelivr.net/gh/ktzeurope/fullgas-web@main/widget/fg-ap.js" defer></script>`
- jsDelivr drží súbor v cache až 12 h. Po zmene: https://purge.jsdelivr.net/gh/ktzeurope/fullgas-web@main/widget/fg-ap.js

## shoptet/

Záloha HTML kódov zo Shoptet admin (HTML kódy). Limit Shoptetu je 8192 znakov na pole.
- `hlavicka-header.html` – Hlavička
- `pata-footer.html` – Pätička

Žiadne heslá ani API kľúče sem nedávať – repozitár je verejný.
