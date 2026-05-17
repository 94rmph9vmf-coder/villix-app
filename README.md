# Villix – Szerelvény felmérő

Elektromos szerelvények szobánkénti felmérésére szolgáló webalkalmazás.

---

## Telepítés iPhone-ra (PWA)

### 1. lépés – GitHub fiók
Ha még nincs, regisztrálj a [github.com](https://github.com) oldalon (ingyenes).

### 2. lépés – Új repository létrehozása
1. Kattints a **+** gombra jobb felül → **New repository**
2. Repository name: `villix-app` (vagy bármi)
3. Állítsd **Public**-ra
4. Kattints: **Create repository**

### 3. lépés – Fájlok feltöltése
1. Kattints az **uploading an existing file** linkre
2. Töltsd fel mind a 4 fájlt egyszerre:
   - `elektromos_szerelvenyek.html`
   - `manifest.json`
   - `sw.js`
   - `icon.png`
3. Kattints: **Commit changes**

### 4. lépés – GitHub Pages bekapcsolása
1. Menj a repository **Settings** fülére
2. Bal oldalt kattints: **Pages**
3. Source alatt válaszd: **Deploy from a branch**
4. Branch: **main** → mappa: **/ (root)**
5. Kattints: **Save**
6. ~1-2 perc múlva az oldal elérhető lesz itt:
   `https://FELHASZNÁLÓNÉV.github.io/villix-app/elektromos_szerelvenyek.html`

### 5. lépés – Hozzáadás iPhone főképernyőre
1. Nyisd meg a fenti linket **Safariban** (fontos: csak Safari működik!)
2. Koppints a **Megosztás** gombra (négyzet nyíllal, alul)
3. Válaszd: **Hozzáadás a főképernyőhöz**
4. Adj neki nevet: **Villix**
5. Koppints: **Hozzáadás**

Ezután az alkalmazás úgy nyílik meg mint egy rendes app – teljes képernyőn, böngésző nélkül, **internet nélkül is működik**!

---

## Fájlok

| Fájl | Leírás |
|------|--------|
| `elektromos_szerelvenyek.html` | A fő alkalmazás |
| `manifest.json` | PWA konfiguráció |
| `sw.js` | Offline működés (Service Worker) |
| `icon.png` | App ikon |

---

*Villix – Szakszerű megoldások*
