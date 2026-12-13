# Metin2Mester szerver

Alap: Quantum Core X (https://github.com/MeikelLP/quantum-core-x, MPL-2.0). Fejlesztés alatt álló emulátor,
nem minden Metin2 funkció működik. A csomag még nincs lefordítva és kipróbálva.

## 1. Fordítás GitHubon
1. A repóban nyisd meg az **Actions** fület, és engedélyezd a workflow-kat.
2. Bal oldalt **Metin2Mester build** > **Run workflow**.
3. A sikeres futás alján töltsd le a `metin2mester-win-x64` csomagot, és csomagold ki.

## 2. Játékfájlok
Kell egy TMP4 40250 kompatibilis kliens (ezt a csomag nem tartalmazza).
1. A kliensben: `Eternexus/--dump_proto--/dump_proto.exe` futtatása.
2. A kapott `item_proto` és `mob_proto` a szerver `data` mappájába kerüljön (a `QuantumCore.Single.exe` mellé).
3. Térképek, spawnok és egyéb adatfájlok listája: `docs/docs/Configuration/index.md`.

## 3. Kliens beállítása
Lásd `docs/docs/Getting Started/client.md`. Cím: 127.0.0.1, auth port 11002, játék port 13001.

## 4. Indítás
Futtasd a `QuantumCore.Single.exe` fájlt. Belépés: `admin` / `admin`.
Alapból csak a saját gépedről érhető el. Mielőtt másoknak megnyitod, cseréld le az admin jelszót.

## Pluginok módosítása
A `src/Plugins` mappában vannak, GitHubon böngészőből is szerkeszthetők.
- `/mester`: üdvözlő üzenet
- `/yang`: 1 000 000 yang (admin)

Új parancs: másold le a `MesterCommand.cs` fájlt, adj új osztály- és parancsnevet, majd commit.
Az Actions újrafordítja; töltsd le az új csomagot, és indítsd újra a szervert.
A saját `data` mappádat tartsd meg (a mentett karakterek a `database.db` fájlban vannak benne).

## Jogi megjegyzés
A Metin2 és a játék tartalma a jogtulajdonos (Webzen) szellemi tulajdona. Nyilvános privát szerver üzemeltetése jogsértő lehet.
