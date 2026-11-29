# Munkafolyamat: Claude + ChatGPT ugyanazon a fájlon

**Fő példány:** `4%_tetetelFo.html` ebben a repóban (innen megy az élő oldal és a telefonos app).

## Ha a ChatGPT-vel módosítasz
1. Töltsd le a legfrissebb fájlt a GitHubról (a fájlra kattintva a „Download raw file" ikon), és add oda a ChatGPT-nek.
2. Kérd meg, hogy **csak a kért részt** módosítsa, és a fájl többi részét (különösen a `<head>` elejét és a `</body>` előtti scriptet) hagyja érintetlenül.
3. A kapott fájlt nevezd át `4%_tetetelFo.html`-re, és töltsd fel a GitHubra: *Add file → Upload files → Commit changes*.
4. Szólj Claude-nak: „szinkronizálj". Ő onnan olvassa a legfrissebbet, és frissíti a projekt fájlját is.

## Ha Claude-dal módosítasz
Claude a GitHubról indul, módosít, feltölti, és a projekt fájlját is frissíti. Ilyenkor a ChatGPT-nek a következő módosításnál az új GitHub-verziót add oda.

## Ne dolgozzatok egyszerre két külön példányon
Mindig az utoljára feltöltött verzióból indul a következő módosítás.

## Kész utasítás a ChatGPT-nek (másold be a kérés elé)
> A mellékelt HTML egy 67 tételes edzői tanulófelület. Csak azt módosítsd, amit kérek. A többi tartalmat, a CSS-t és a JavaScriptet ne írd át. A `<head>` elején lévő manifest/ikon hivatkozásokat és a `</body>` előtti service worker scriptet hagyd meg. A módosított teljes fájlt add vissza, ugyanazzal a névvel (`4%_tetetelFo.html`), és sorold fel, mit változtattál.
