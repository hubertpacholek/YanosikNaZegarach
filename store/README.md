# Yanosik na zegarach

Fork [robertnisipeanu/idrive-apps](https://github.com/robertnisipeanu/idrive-apps) z jedną zmianą w
**waze-on-cluster** (0.14.19): mapa CarPlay na zegarach jest 1,3 raza bardziej oddalona. Łatka mówi iPhone'owi,
że obszar mapy 1088x480 ma 179x79 mm zamiast 138x61 mm, więc telefon (np. Yanosik, który nie ma własnego
przybliżenia dla zegarów) rysuje więcej mapy (`native/waze-on-cluster/patch/PATCH.md`, „Edit 4”).

Ten folder to katalog dla Store z dwoma składnikami: **Maps on cluster** (bez zmian, 0.6.17) i **waze-on-cluster**.
cluster-render zostaje ze źródła autora.

## Instalacja

1. W Store usuń **Maps on cluster**, potem **waze-on-cluster** (od autora).
2. **Store → Ustawienia → Dodaj źródło**, adres
   `https://raw.githubusercontent.com/hubertpacholek/yanosiknazegarach/main/store/catalog.json`.
3. Zainstaluj stamtąd **Maps on cluster** (usługa przyjdzie z nią) i uruchom jednostkę ponownie.

## Budowanie

```sh
node release/release.js build waze-on-cluster robertn_waze_cluster   # release/out/
node native/waze-on-cluster/patch/test/zoom_test.js
```

Paczki w tym folderze są z `release/out/`, adresy w `catalog.json` względne.
