# Zählerbuch

Eine kleine Web-App zum Ablesen von Strom-, Heizstrom- und Gaszählern, auch für mehrere Haushalte. Sie braucht kein Konto, keinen Server und kein Claude. Alle Daten bleiben auf dem Gerät der jeweiligen Person.

Aktuelle Version: **2.3** (Rechnung einlesen, frühere Verträge, automatisch scannen)

## Inhalt dieses Ordners

| Datei | Zweck |
|---|---|
| `index.html` | Die komplette App (Design, Rechnung, Anleitung, Neuigkeiten) |
| `manifest.webmanifest` | Damit man die App auf dem Handy installieren kann |
| `sw.js` | Damit die App auch ohne Internet startet |
| `icon*.png`, `icon.svg` | App-Symbol (Petrol mit Zähler-Ring und Blitz) |
| `ocr/` | Texterkennung fürs Scannen (Tesseract.js, Apache-2.0) und PDF-Leser fürs Rechnung-Einlesen (pdf.js 6.5.438, Apache-2.0, `pdf.min.js` und `pdf.worker.min.js`). Wird erst bei Bedarf geladen |

## Online stellen (GitHub Pages)

Die App liegt unter `https://jeremiasrex.github.io/<repository>/`. Diesen Link verschickst du an Freunde und Familie.

## Ein Update veröffentlichen

1. Im Repository auf **Add file → Upload files** gehen.
2. Die geänderten Dateien aus diesem Ordner hineinziehen und **Commit changes** klicken.
3. Nach ein bis zwei Minuten ist die neue Version online. Wer die App das nächste Mal mit Internet öffnet, bekommt sie automatisch.

Bei jedem Update mit neuen Funktionen in `index.html` die Konstante `VERSION` erhöhen und oben in `CHANGELOG` einen Eintrag ergänzen. Dann sehen alle Nutzer beim nächsten Öffnen das Fenster „Neu im Zählerbuch“. In `sw.js` die Zahl in `CACHE` ebenfalls erhöhen.

**Wichtig:** Den Namen des Repositorys nicht ändern. Die Daten der Nutzer hängen an der Adresse.

## Gut zu wissen

- **Jede Person hat ihre eigenen Daten.** Auch wenn alle denselben Link nutzen, sieht niemand die Daten der anderen.
- **Aufbau:** Auf dem Handy vier Tabs unten (Übersicht, Verlauf mit Statistik, Verträge, Mehr) und das Plus oben rechts zum Ablesen. Am Computer ab etwa 1000 Pixel Breite eine Seitenleiste mit allen Zählern und dem Knopf „Zähler ablesen“.
- **Mehrere Zähler:** Unter *Mehr → Haushalte und Zähler* lassen sich Strom, Heizstrom (auch mit zwei Zählwerken HT/NT) und Gas anlegen, gruppiert nach Haushalten.
- **Geräte synchronisieren (freiwillig):** Unter *Mehr → Mehrere Geräte* lässt sich ein Verbindungscode erzeugen. Damit gleichen sich Handy und Computer automatisch ab, Ende-zu-Ende-verschlüsselt. Der Server liegt bei Cloudflare (`zaehlerbuch-sync.zzg8m8pj2z.workers.dev`), sein Code und die Einrichtung stehen im Ordner `sync-server`.
- **Jahresrechnung:** Im Verlauf (oder direkt auf der Übersicht) lässt sich die echte Rechnung eintragen. Das Zählerbuch vergleicht sie mit seiner Berechnung.
- **Zähler scannen:** Beim Ablesen neben jedem Feld. Kamera und Erkennung laufen nur auf dem Gerät, kein Bild wird hochgeladen. Zahlenrollen (weiße Ziffern im schwarzen Zählwerk) und digitale Anzeigen liest die App mit eigener Erkennung: 140 Ziffernvorlagen sind in `index.html` eingebaut, der Stand wird mit dem bisherigen Verbrauch abgeglichen. Für andere Zähler gibt es Tesseract als Rückfall (Ordner `ocr/`, rund 11 MB, wird beim ersten Scannen geladen und dann offline gespeichert). Der Knopf „Licht“ schaltet die Lampe des Handys ein, wo der Browser das erlaubt (Chrome auf Android, Safari ab iOS 17.4); sonst weist die App bei Dunkelheit auf ein Foto mit Blitz hin. Seit 2.3 löst die Kamera selbst aus, sobald derselbe plausible Stand mehrmals hintereinander erkannt wurde (ohne bisherigen Verlauf: viermal). Findet sie gut 3 Sekunden lang keine Ziffern, kommt der Hinweis auf „Licht“, nach 9 Sekunden der Hinweis, näher ranzugehen oder selbst auszulösen. Das funktioniert auch dann, wenn die Kamera ein dunkles Bild automatisch aufhellt.
- **Rechnung einlesen:** Unter *Verträge*, im *Verlauf* bei „Jahresrechnung eintragen“ und unter *Mehr*. PDF-Rechnungen liest pdf.js, Fotos und Screenshots Tesseract, beides nur auf dem Gerät. Erkannt werden Abrechnungszeitraum, Zählerstände (Tabellen „von – bis, Stand alt – Stand neu“ und Kundenportale „am … abgelesen, Zählerstand: …“), Arbeits- und Grundpreis (aus der Kostentabelle, netto wird mit der MwSt. der Rechnung umgerechnet), Abschläge aus der Zahlungsübersicht, Sofort- und Neukundenbonus, Ergebnis, Gesamtkosten, Verbrauch, Anbieter, Tarif, Vertrags- und Zählernummer und Kündigungsfrist. Die Preisübersicht einer Schlussrechnung wird ignoriert, wenn ihr Preisstand nach dem Rechnungszeitraum liegt (das sind dann schon die neuen Preise). Vor dem Übernehmen zeigt eine Prüfseite alles mit Häkchen. Gibt es beim gleichen Anbieter schon einen Vertrag, wird er ergänzt statt doppelt angelegt.
- **Frühere Verträge:** Unter *Verträge → Früheren Vertrag nachtragen*. Liegen Ablesungen vor dem ersten Vertrag, erscheint ein Hinweis in Übersicht, Verlauf und Verträge, denn ohne Vertrag gibt es für diese Zeit kein Abrechnungsjahr. Ein Vertrag endet in der Anbieter-Historie automatisch am Tag vor dem nächsten.
- **Gas:** Abgelesen wird in m³, gerechnet in kWh. Der Umrechnungsfaktor (Brennwert × Zustandszahl) steht auf der Gasrechnung.
- **Sicherung:** In der App unter *Mehr → Sicherung speichern*. Mit dieser Datei zieht man auf ein neues Gerät um.
- **iPhone:** Die App **vor** dem Eintragen über *Teilen → Zum Home-Bildschirm* installieren. Die installierte App hat einen eigenen Speicher, getrennt von Safari.
- **Ältere Sicherungen** (alle früheren Versionen) werden beim Laden automatisch ins neue Format umgewandelt.
- **Datenformat der Sicherung:** JSON mit `profil`, `haushalte` und `zaehler`. Jeder Zähler hat `vertraege` (Anbieter, Laufzeit, Frist, Boni, Preise, Checkliste) und `readings` (Datum, Stand, bei Zweitarif zusätzlich `standNT`). Eine CSV mit den Spalten `Datum;Stand` wird in den gerade gewählten Zähler geladen.
