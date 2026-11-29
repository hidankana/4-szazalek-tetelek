# Munkafolyamat: Claude + ChatGPT ugyanabban a repóban

**Fő példány:** `4%_tetetelFo.html` a `main` ágon (innen megy az élő oldal és a telefonos app). Mindketten ide írunk (push), és mindig innen olvasunk (pull).

## Szabályok mindkettőjüknek
1. **Módosítás előtt mindig pull**: a legfrissebb `main`-ből indulj.
2. **Csak a kért részt módosítsd**, a többi tartalmat, a CSS-t és a JavaScriptet ne írd át.
3. **Meg kell maradnia:** a `<head>` elején a manifest/ikon hivatkozásoknak és a `</body>` előtti service worker scriptnek, valamint a `manifest.webmanifest`, `sw.js` és az ikon fájloknak.
4. A commit üzenetben röviden írd le, mit változtattál (pl. „13. tétel: kalapácsos hajlítás javítása").
5. Push előtt újra pull; ha közben a másik is írt, először illeszd össze, utána push. Egy fájlt ne írj felül a régi verzióból.
6. Ne dolgozzatok egyszerre ugyanazon a tételen.

## Ha ChatGPT módosított
A felhasználó szól Claude-nak: **„szinkronizálj"**. Claude ekkor pull-ol, megnézi, mi változott (commit lista és különbség), ellenőrzi, hogy a 67 tétel megvan, a telepíthetőséghez tartozó részek épek, és a térkép/mentés működik, majd frissíti a Claude projekt fájlját (`67_tetel_aktualis.html`) is.

## Kész utasítás a ChatGPT-nek (másold be a kérés elé)
> Dolgozz a `hidankana/4-szazalek-tetelek` repó `main` ágán, a `4%_tetetelFo.html` fájlon. Előbb pull-olj. Csak azt módosítsd, amit kérek; a többi tartalmat, a CSS-t és a JavaScriptet ne írd át. A `<head>` elején lévő manifest/ikon hivatkozásokat és a `</body>` előtti service worker scriptet hagyd meg, a `sw.js`, `manifest.webmanifest` és ikon fájlokhoz ne nyúlj. Push előtt pull-olj újra. A commit üzenetben sorold fel, mit változtattál.
