# RB Taxi Hodonín – moderní statický web

Kompletní responzivní vícestránkový web připravený pro statický hosting, GitHub Pages, Vercel, Netlify nebo klasický webhosting.

## Obsah
- Moderní mobilní homepage
- Kompletní služby a ceník
- Online objednávka a aplikace
- Letištní transfery
- Lokální SEO stránky
- O nás, kariéra, kontakt, FAQ a reference
- Právní stránky a cookie lišta
- Sitemap.xml, robots.txt a JSON-LD strukturovaná data
- Funkční mobilní menu a orientační kalkulačka ceny

## Lokální spuštění
```bash
python3 -m http.server 8080
```
Potom otevřete `http://localhost:8080`.

## Důležité před produkčním nasazením
1. Zkontrolovat aktuální ceník a ceny tras.
2. Právní texty nechat ověřit podle reálných procesů RB Group s.r.o.
3. Formuláře nyní otevírají e-mailového klienta. Pro ostrý web je vhodné napojit je na backend nebo formulářovou službu.
4. Po nasazení doplnit analytiku pouze po udělení cookie souhlasu.
5. Pokud se web nasadí na jinou doménu, upravit canonical URL v `build.py` a web znovu vygenerovat.

## Regenerace
```bash
python3 build.py
```
