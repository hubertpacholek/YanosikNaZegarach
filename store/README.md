# Yanosik na zegarach

Fork [robertnisipeanu/idrive-apps](https://github.com/robertnisipeanu/idrive-apps) z jedną zmianą w
**waze-on-cluster** (0.14.21): mapa CarPlay na zegarach jest bardziej oddalona. Łatka mówi iPhone'owi,
że obszar mapy ma 1920x848 pikseli zamiast 1088x480, więc telefon (np. Yanosik, który nie ma własnego
przybliżenia dla zegarów) rysuje 1,76 raza więcej mapy w każdą stronę, a dekoder zmniejsza obraz do 1088x480 (`native/waze-on-cluster/patch/PATCH.md`, „Edit 4”).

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
