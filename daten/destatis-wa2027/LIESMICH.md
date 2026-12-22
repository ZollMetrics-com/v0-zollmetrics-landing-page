# Warenverzeichnis für die Außenhandelsstatistik 2027 (Destatis)

Quelldateien für `scripts/warennummern-2027.mjs`. Das Skript erzeugt daraus `lib/warennummern-2027.json`.
Die Dateien sind unverändert, so wie Destatis sie anbietet.

| Datei | Inhalt | Stand laut Destatis | Herkunft |
| --- | --- | --- | --- |
| `Gegenueberstellung_numerisch_WA2027.xlsx` | Numerische Gegenüberstellung der geänderten Warennummern 2027 zu 2026 | November 2026 | https://www.destatis.de/DE/Methoden/Klassifikationen/Aussenhandel/Downloads/wa-gegenueberstellung-2027-2026.html |
| `SOVA_alle_gueltigen_Warennummern_WA2027.xlsx` | Liste der gültigen Warennummern 2027, aus der Sova-Leitdatei (ZIP) | 26.11.2026 | https://www.destatis.de/DE/Methoden/Klassifikationen/Aussenhandel/sova-leitdatei.html |

Abgerufen am 22.12.2026.

Quelle: Statistisches Bundesamt (Destatis), 2026. Vervielfältigung und Verbreitung, auch auszugsweise, mit
Quellenangabe gestattet. Auf der Website zeigen wir die Daten in veränderter Form (eigene Darstellung).

## Neue Ausgabe einspielen

1. Beide Dateien bei Destatis laden und hier ersetzen. Die Dateinamen müssen gleich bleiben.
2. Stand und Abrufdatum oben im Skript und in `lib/quellen.ts` anpassen.
3. `node scripts/warennummern-2027.mjs` ausführen. Das Skript bricht ab, wenn der Aufbau nicht passt.
4. `npm test` ausführen.
