# Pflegekonzept

Stand 2026-09-27 · bestätigt von Andreas Schmidt am 2026-09-27 · nach Kreuz-Review präzisiert · ergänzt am 2026-10-23: F-Droid-Pflege der Buildwerkzeuge

## Warum ein Pflegekonzept

Eine Website übernimmt eine geänderte Regel mit dem nächsten Deploy. Eine installierte App bleibt auf dem Stand, den der Nutzer zuletzt geladen hat. Rechnet sie mit überholten Regeln, merkt es niemand. Das Pflegekonzept legt fest, wer die Regeln prüft, wann, und wie eine Änderung bei den Nutzern ankommt.

## Verantwortung

| Rolle | Wer |
|---|---|
| Fachlich verantwortlich für Rechtsstand und Freigabe | Andreas Schmidt, BAREMOS IT GmbH |
| Veröffentlichung in den Stores | nach Freigabe durch Andreas Schmidt |

Für Umsetzung und Tests ist vor jedem Merge nach `main` ein Kreuz-Review erforderlich.

Alle Angaben der Software erfolgen ohne Gewähr. Der Hinweis entbindet nicht von der Pflege.

## Vier Angaben, die nicht verwechselt werden dürfen

| Angabe | Bedeutung | Form |
|---|---|---|
| Version der App und der Pakete | technischer Stand der Software | Versionsnummer |
| Regelversion | Stand der Fristenregeln im Rechenkern | Versionsnummer, beim Start 1.9.0 |
| Rechtsstand | Tag, bis zu dem die Rechtslage geprüft und bestätigt ist | Datum JJJJ-MM-TT |
| Geltungsbeginn | Tag, ab dem eine geänderte Regel anzuwenden ist | Datum JJJJ-MM-TT |

Der Rechtsstand wird als Datum im ISO-Format geführt. Eine Angabe wie „Juli 2026" reicht nicht, weil sie keinen Tag nennt. Für die Anzeige gibt es zusätzlich einen Text.

## Prüfanlässe

| Anlass | Zeitpunkt | Gegenstand |
|---|---|---|
| Regelprüfung | vierteljährlich | Änderungen an VgV, VOB/A, SektVO, VSVgV, KonzVgV, UVgO, GWB |
| EU-Schwellenwerte | alle zwei Jahre zum 1. Januar gerader Jahre, nächster Wechsel 01.01.2028 | Die App enthält keine Beträge. Zu prüfen ist nur, ob ein Text der App oder des Stores auf Beträge oder eine Periode verweist. |
| Feiertage | jährlich im vierten Quartal | Feiertagsgesetze der Länder |
| Anlassbezogen | sofort | Gesetzesänderung, Hinweis eines Nutzers, Fehler in einer Berechnung |

Die Ergebnisse einschließlich Quellen, Entscheidungen und verbleibender Prüflücken werden unter [Regelprüfungen](regelpruefungen.md) dokumentiert. Der Eintrag vom 2026-10-22 enthält den VOB/A-2026-Abgleich und die damals offenen Nachprüfungen. Der Eintrag vom 2026-12-10 enthält die Regelversion 1.10.0, die Feiertagsprüfung für 2027 und die zu diesem Tag offenen Punkte.

## Prüfung ohne Befund

Auch eine Regelprüfung ohne Änderung wird festgehalten, mit Datum und geprüften Quellen. Der bestätigte Rechtsstand erreicht installierte Apps aber nur mit einem Update. Deshalb erscheint **mindestens einmal in zwölf Monaten** ein Update mit aktuellem Rechtsstand, auch wenn sich keine Regel geändert hat. Sonst würde der Hinweis auf eine veraltete Installation erscheinen, obwohl die Regeln stimmen.

## Ablauf einer fachlichen Änderung

1. Quelle prüfen und festhalten: Fundstelle, Datum, Geltungsbeginn.
2. Änderung im Rechenkern mit Test, der die neue Regel belegt.
3. Regelversion und Rechtsstand anheben.
4. Kreuz-Review, Freigabe durch den fachlich Verantwortlichen.
5. Veröffentlichung der Pakete.
6. Website aktualisieren.
7. Android-Release für Google Play und F-Droid.

Eine fachliche Änderung gilt erst als abgeschlossen, wenn Schritt 6 und 7 erledigt sind.

## F-Droid bei jeder neuen Fassung

Vor dem Android-Release sind die Werkzeuge im F-Droid-Build-Eintrag gegen `package-lock.json` des dort genannten Build-Commits zu prüfen:

- Die fünf Tags `rolldown@v<Version>`, `astro-compiler-rs@v<Version>`, `satteri@satteri-v<Version>`, `lightningcss@v<Version>` und `esbuild@v<Version>` müssen den Versionen von Rolldown, `@astrojs/compiler-binding`, Satteri, Lightning CSS und esbuild entsprechen. Die fünf entfernten Linux-Plattformpakete dieser Bindungen und von esbuild müssen dieselbe Version wie ihr Hauptpaket haben.
- `prebuild` ruft dafür `scripts/fdroid/werkzeuge-pruefen.mjs` mit denselben fünf Tags auf und bricht bei einer Abweichung ab. Ändert sich ein Tag, sind die Einträge unter `srclibs` und die Argumente dieses Aufrufs gemeinsam zu ändern, beim Tag von Astro compiler-rs auch die `MaintainerNotes`.
- Das aus dem srclib-Tag gebaute esbuild muss exakt die npm-Version im Lockfile tragen, derzeit 0.28.2. Die Probe vergleicht beide Versionen nach dem Build.
- Ändern sich die Versionen, ist der Build-Eintrag in fdroiddata per Merge Request nachzuziehen. Das Repo-Rezept bleibt in der kanonischen fdroiddata-Form. Rezepttests, `rewritemeta`, `fdroid lint` und die Pipeline mit Binärabgleich müssen zur neuen Fassung passen.

`AutoUpdateMode: Version` ersetzt diesen Pflegeposten nicht. Nach dem Quelltext von fdroidserver 2.4.2 (`checkupdates.py:626, 642–663`) kopiert `checkupdates` den letzten Build-Eintrag per `deepcopy` einschließlich der srclibs und setzt darin Version, Versionscode und Commit neu. Außerdem setzt es `disable` zurück und ändert `sudo` nur bei OpenJDK-11/17-Zeilen oder einem bloßen `apt-get update`. Die srclib-Tags bleiben unverändert. Neue npm-Versionen führen damit nicht automatisch zu neuen srclib-Tags. Die Tests lesen das Lockfile des Build-Commits; ein übersprungener Test wegen fehlender Historie in einem flachen Klon ist kein Nachweis. Einzelheiten stehen im [F-Droid-Nachweis](fdroid-build.md#bei-jeder-neuen-fassung), die bewegliche Astro-Cargo-Auflösung und die Versionskopplung von esbuild unter [Pflegeposten und verbleibende Grenzen](fdroid-build.md#pflegeposten-und-verbleibende-grenzen).

## Dringende Korrekturen

- Jeder Kanal wird einzeln bedient: Pakete, Website, Google Play, F-Droid.
- Pakete und Website warten nicht auf die Freigabe eines Stores.
- Verzögert ein Store die Freigabe, wird das mit Datum festgehalten.
- Die Versionshinweise nennen die Korrektur, ihre Quelle und den Geltungsbeginn.

## Gültigkeit der Daten

- Version 1 enthält keine Werte mit befristeter Geltung. Die Beträge der EU-Schwellenwerte sind nicht Teil der App, die Feiertage werden berechnet. Damit gibt es keinen festen Kalendertermin, zu dem die App wegen ablaufender Werte ein Update braucht.
- Pflegebedarf entsteht durch Änderungen an den Fristenregeln selbst: Vergabeordnungen, GWB, Feiertagsgesetze der Länder.
- Kommt später ein befristeter Wert hinzu, trägt er einen Gültigkeitszeitraum. Maßgeblich ist dann der Zeitpunkt, zu dem das Verfahren eingeleitet wird. Außerhalb des hinterlegten Zeitraums gibt die Software keinen Wert als aktuell aus.

## Hinweis auf veraltete Installationen

Die App greift nicht auf das Netzwerk zu und kann deshalb nicht nach Updates fragen. Sie vergleicht das eingebaute Datum des Rechtsstands mit dem Datum des Geräts.

| Punkt | Festlegung |
|---|---|
| Bedingung | das heutige Datum liegt mehr als zwölf Kalendermonate nach dem Rechtsstand, nicht pauschal 365 Tage |
| Zeitpunkt der Prüfung | beim Start und bei jeder Wiederaufnahme der App |
| Wirkung | ein Hinweis, dass eine neuere Version vorliegen kann. Die Berechnung bleibt möglich. |
| Tests | Monatsende, Schaltjahr, Zeitzonen, verstellte Uhr |

Zwei Grenzen des Hinweises:

1. Er erkennt keine Gesetzesänderung, die jünger ist als zwölf Monate. Dagegen helfen nur die Regelprüfung und ein zügiges Update.
2. Ein falsch eingestelltes Datum des Geräts lässt sich ohne Netzwerk nicht zuverlässig erkennen.

## Nachvollziehbarkeit

- Jede Berechnung und jeder Export nennt Regelversion und Rechtsstand.
- Gespeicherte Projekte bleiben lesbar. Wird ein altes Projekt mit neuer Regelversion neu berechnet, macht die Software den Versionswechsel kenntlich.
- Versionshinweise nennen jede fachliche Änderung mit Quelle.

## Fehlermeldungen

- Öffentlich über die Issues des Repositorys.
- Per E-Mail an die im Impressum der Website genannte Adresse.
