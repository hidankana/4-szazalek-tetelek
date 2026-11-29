# Szabályok Claude számára (4% tételek)

- A **fő példány** ez a repó, a `4%_tetetelFo.html`. Munka előtt mindig húzd le a legfrissebbet (`git pull`), mert a tartalmat a felhasználó a ChatGPT-vel is módosítja.
- A szakmai tartalmat (tételszövegek, izomadatlapok, gyakorlatok) **ne írd át kérés nélkül**. Módosítás után ellenőrizd, hogy a 67 tétel szövege a kért változtatásokon kívül azonos maradt.
- Ne töröld a telepíthetőséghez tartozó részeket: `manifest.webmanifest`, `sw.js`, ikonok, a HTML fejlécében a manifest/ikon hivatkozások és a végén a service worker regisztráció.
- A ChatGPT is pusholja a `main` ágra. Módosítási kérés előtt, vagy ha a felhasználó azt írja: „szinkronizálj", pull után nézd meg a `git log`-ot és a különbséget, és ellenőrizd, hogy megvan a 67 tétel és a telepíthetőséghez tartozó rész. Ha a ChatGPT valamit elrontott (pl. eltűnt a service worker regisztráció), javítsd, és szólj róla.
- Push előtt mindig pull (`git pull --rebase`), hogy ne írd felül a ChatGPT módosítását.
- Push után a projekt dokumentumát (`67_tetel_aktualis.html`) is frissítsd ugyanarra a verzióra.
- Az `index.html` csak átirányít a fő fájlra, ne bántsd.
