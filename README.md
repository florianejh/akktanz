# AKK-Tanzarchiv · WS 2026/27

Die Grundlage ist die „AKK-Tanzkurs - Figurenübersicht.md“ mit acht Abenden vom 28. Oktober bis 16. Dezember 2026. Schreibweisen wie „Chacha“ und „Cha-Cha“ sind zusammengeführt. Wiederholungen bleiben im jeweiligen Kursabend erhalten. Die kurzen Übetipps ergänzen die Notizen.

## Öffnen

1. ZIP gegebenenfalls vollständig entpacken. Unter Windows im Ordner Tanzkurs auf **Start.cmd** doppelklicken. Dafür muss Python 3 über den Befehl `python` erreichbar sein. Alternativ im Ordner `python3 lokal.py` ausführen.
2. Der Browser öffnet die Seite unter http://127.0.0.1:8726/ oder einem freien Ersatzport. Das Konsolenfenster beim Üben geöffnet lassen und danach schließen. Der Server lauscht nur auf diesem Rechner.
3. Tanz und Figur auswählen, dann auf das Titelbild tippen. Erst dann verbindet sich der eingebettete Player mit YouTube. Die Videos benötigen Internet. Unter dem Bild führt ein Link zur Quelle mit derselben Startzeit.

Ohne Server lässt sich index.html direkt öffnen. Dann führt die Wiedergabetaste ebenfalls zu YouTube, weil der Player bei lokalen Dateien die Herkunft der Seite nicht zuverlässig erkennen kann.

Die Merkliste bleibt im lokalen Browserspeicher der jeweiligen Adresse. Ein anderer Browser oder Port hat eine eigene Liste. Auf dem Handy lässt sich die Tanzleiste seitlich verschieben. Die Pfeile blättern innerhalb des Tanzes.

## Statisch veröffentlichen

Nur index.html, stil.css, archiv.js, kurs.js und tanzpaar.png zusammen auf einen statischen HTTPS-Webserver kopieren. Keine Installation oder Kompilierung erforderlich. Das Einbetten von https://www.youtube-nocookie.com muss erlaubt sein. Die Seite verwendet „strict-origin-when-cross-origin“ als Referrer-Richtlinie. Das KI-generierte Titelbild ist eine Illustration, kein Standbild der Lehrvideos.

## Kurs aktualisieren

Alle Inhalte stehen in **kurs.js**. Vor dem Ändern eine Kopie anlegen und als UTF-8 speichern. Nur vertrauenswürdige eigene Inhalte einsetzen, da diese Datei als JavaScript ausgeführt und Text als HTML dargestellt wird. Änderungen in der ursprünglichen Markdown-Datei werden nicht automatisch übernommen.

### Neue Figur

Im passenden Block unter `taenze` eine Zeile in `figuren` kopieren. Beispiel mit dem vorhandenen Samba-Wischer

```js
{"id": 1, "name": "Wischer-Grundschritt", "video": "WiJraXiIihY", "start": 144, "kanal": "Dance Insanity", "tipp": "Leader starten nach links.", "hinweis": ""},
```

- Eine neue positive ID wählen, die in diesem Tanz noch frei ist. Bestehende IDs beibehalten, damit Links, Merkliste und Kursabende gültig bleiben. Die Reihenfolge im Array bestimmt die Anzeige.
- Aus dem YouTube-Link den Wert nach `watch?v=` oder `youtu.be/` übernehmen, ohne weitere Parameter. Für 2 Minuten und 24 Sekunden bei `start` die Zahl 144 eintragen, für den Anfang 0.
- Den Namen des Kanals und einen kurzen Tipp ergänzen. Unter `hinweis` abweichende Varianten erläutern. Typografische Anführungszeichen „…“ im Text vermeiden Konflikte mit den geraden Anführungszeichen im Code.
- Die Figur auch unter `abende` eintragen. Das erste Vorkommen bestimmt das Datum in der Figurenliste.

### Neuer Abend

Vor der letzten schließenden Klammer von `abende` eine Zeile ergänzen. Ein Komma trennt die Einträge. Das folgende Beispiel ist fiktiv.

```js
["2027-01-13", {disco:[1,3], cha:[1,2,3,3,2]}, {cha:"Zweimal die Vorwärts-Promenade üben."}]
```

Datum im Format Jahr-Monat-Tag eintragen und chronologisch sortieren. Nach jedem Tanzkürzel stehen die IDs in Kursreihenfolge. Direkt aufeinanderfolgende Wiederholungen erscheinen als 2×, 3× usw. Der dritte Teil mit Notizen ist optional. Die Pfeile geben die Reihenfolge der Kursnotizen wieder. Einige Abende enthalten einzelne Übungen, andere eine getanzte Folge.

### Neuer Tanz

Einen kompletten Block wie `quick: { name: "Quickstep", figuren: [...] },` innerhalb von `taenze` duplizieren. Ein neues, eindeutiges Kürzel aus Kleinbuchstaben wählen, Anzeigenamen und Figuren ersetzen und das Kürzel unter `abende` verwenden. Die Kürzel disco, termine und merken sind für Startseite und Navigation belegt. Bei Semesterwechsel zusätzlich Kopfzeile in archiv.js und Fußzeile in index.html ändern.

### Nach jeder Änderung

Mit Strg+F5 neu laden, Datum und Reihenfolge prüfen, die Figur über die Suche finden, im Player abspielen und die Startzeit kontrollieren. Ein verfügbarer YouTube-Link garantiert keine Einbettung. Falls das Video gesperrt wurde, in kurs.js Video-ID, Startzeit, Kanal und Hinweis austauschen. Bei leerer Seite die Browserkonsole auf fehlende Kommas oder Anführungszeichen prüfen.

## Einordnung der Videos

Alle Quellen sind bei der jeweiligen Figur verlinkt. Bevorzugt wurden fortlaufende Reihen, etwa kaleiDISCope für Discofox, Egils Smagris für den langsamen Walzer und Dance Insanity für mehrere Lateintänze. Einige Tutorials sind auf Englisch. Startmarken stammen, soweit verfügbar, aus den Videokapiteln. Der Player läuft nach dem Kapitel weiter.

Bei der Auswahl wurden Titel, Beschreibungen und Kapitel mit den Kursnotizen abgeglichen. Die Zuordnung ist keine Bestätigung der Kursleitung. Insbesondere der Sombrero (Armführung aus Salsa), die gefasste Cha-Cha-Promenade (Fußarbeit), die Jive-Verzierungen Twist und Hacken (Bewegungen aus anderen Tänzen) sowie der Discofox-Schmetterling (als gedrehter Grundschritt verstanden) sollten bei Gelegenheit mit dem Kurs abgeglichen werden. Hinweise stehen direkt bei den Figuren.
