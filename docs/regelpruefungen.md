# Regelprüfungen

Die Protokolle dokumentieren Umfang, Quellen, Ergebnisse und Prüflücken nach dem [Pflegekonzept](pflegekonzept.md). Fachliche Freigabe und Veröffentlichung werden gesondert festgehalten.

## Regelprüfung vom 2026-12-10

### Anlass, Umfang und Quellen

Die Prüfung hat drei Anlässe:

1. Pakete und App übernehmen die Regelversion **1.10.0**. Der Fristenrechner auf www.baremos.de rechnet mit diesem Stand seit dem 2026-11-28.
2. Die regelmäßige Regelprüfung nach dem [Pflegekonzept](pflegekonzept.md), fällig bis 2027-01-22, ist vorgezogen.
3. Die jährliche Feiertagsprüfung für 2027, fällig bis 2026-12-31, ist enthalten.

**Zur Zählung:** Die Website führte vom 2026-11-27 bis zum 2026-11-28 eine eigene Regelversion 1.9.1. Sie hatte einen anderen Inhalt als die Regelversion 1.9.1 mit Rechtsstand 2026-10-22, die die Pakete 0.1.1 und die App-Fassung 1.1.0 verwenden. Mit 1.10.0 bezeichnet dieselbe Nummer in Website, Paketen und App wieder denselben Regelstand.

Am **2026-12-10** unmittelbar gelesen und verglichen:

- [gesetze-im-internet.de](https://www.gesetze-im-internet.de/): Standangaben von GWB, VgV, SektVO, VSVgV, KonzVgV und BGB sowie der Wortlaut von §§ 134, 135 GWB, §§ 2, 10a, 15 bis 20, 38, 41, 82 VgV, §§ 14 bis 17, 36, 41 SektVO, §§ 11, 12, 20 VSVgV, §§ 17, 18, 20, 27 KonzVgV und §§ 186 bis 188, 193 BGB. 24 dieser Paragrafen lagen aus dem Abruf vom 2026-11-27 und 2026-11-28 im Wortlaut vor; der Vergleich ergab keine Abweichung.
- Die Feiertagsgesetze aller 16 Länder in den amtlichen Landesrechtsportalen, jeweils die Vorschrift mit der Aufzählung der gesetzlichen Feiertage und die Standangabe des Portals.
- Art. 3 der Verordnung (EWG, Euratom) Nr. 1182/71 bei EUR-Lex.
- Die Mitteilung des Bundesministeriums für Wirtschaft und Energie zur Unterschwellenvergabeordnung (Seite vom 2026-12-07) und die dort bereitgestellte Vorabfassung der Neufassung.
- Die Bekanntmachung der Änderung der VOB/A vom 11. März 2025 (BAnz AT 02.04.2025 B7) und die Richtlinie (EU) 2026/2383.

Aus dem Abgleich vom 2026-11-27 und 2026-11-28 übernommen und am 2026-12-10 an den abgelegten Texten erneut belegt: der Wortlaut der VOB/A, Abschnitt 1 (BAnz AT 19.02.2019 B2 mit der Änderung BAnz AT 16.12.2025 B7) und Abschnitt 2 (BAnz AT 24.08.2026 B6). § 2 Satz 2 VgV verweist am 2026-12-10 unverändert auf die Bekanntmachung vom 22. Juli 2026.

Nicht erneut gelesen wurde der Wortlaut der UVgO in der Fassung vom 2. Februar 2017; siehe dazu die Tabelle und die offenen Punkte.

### Änderungen der Regelversion 1.10.0

Die Regelversion 1.10.0 ändert Berechnung, Vorschlagswerte und Eingaben. Jede Änderung nennt ihre Grundlage; die Fundstellen sind am abgelegten Wortlaut belegt.

| Änderung | Grundlage | Neue Eingabe |
|---|---|---|
| Besonderer Zugang zu den Vergabeunterlagen (Bereitstellung auf einem anderen Weg oder Maßnahmen zum Schutz der Vertraulichkeit): Der Fristvorschlag ist fünf Tage länger; eine im Profil hinterlegte Mindest-Angebotsfrist verlängert sich ebenfalls. Im Verhandlungsverfahren ohne Teilnahmewettbewerb nach VgV und SektVO gibt es keine bezifferte Mindest-Angebotsfrist, dort ändert sich nur der Vorschlag. Die Verlängerung entfällt bei einer gesetzlichen Dringlichkeitsfrist. Weitere Ausnahmen nennt der Hinweis des Rechners (bloße Verschwiegenheitserklärung in VgV und SektVO, einvernehmlich festgelegte Frist nach § 15 Abs. 3 SektVO); ob sie vorliegen, prüft die Vergabestelle. Profile VgV, SektVO, VOB/A-EU. | § 41 Abs. 2 Satz 2 und Abs. 3 Satz 2 VgV, § 41 Abs. 3 Satz 2 und Abs. 4 Satz 2 SektVO, § 11b EU Abs. 1 Satz 2 und Abs. 2 Satz 2 VOB/A | Option `besondereZugangsbedingungen` |
| Dringlichkeit getrennt für Teilnahmefrist und Angebotsfrist in VgV und VOB/A-EU mit Teilnahmewettbewerb. Der kürzere Auskunftsabstand hängt an der Dringlichkeit der Angebotsfrist. In der VSVgV bleibt es bei einem Schalter für das beschleunigte Verfahren. | § 16 Abs. 3 und 7, § 17 Abs. 3 und 8, § 20 Abs. 3 VgV; § 10b EU Abs. 5 VOB/A; § 20 Abs. 2 und 3 VSVgV | Option `dringlichkeitTeilnahme`; fehlt sie in einer Projektdatei, gilt der Wert von `dringlichkeit` |
| Ortsbesichtigung: Der Zuschlag von fünf Tagen ist ein Praxiswert, keine gesetzliche Tageszahl. Die Vorschriften nennen keine Ausnahme für die Dringlichkeit; der Rechner schlägt die fünf Tage deshalb auch dann vor und weist im Ergebnis darauf hin. Die VOB/A-EU warnt, wenn die Frist die Mindestfrist nicht übersteigt. | § 20 Abs. 2 VgV, § 10 EU Abs. 2 VOB/A | keine |
| VSVgV: Die elektronisch erstellte und übermittelte Bekanntmachung (Teilnahmefrist sieben Tage kürzer, im beschleunigten Verfahren mindestens zehn statt 15 Tage) und die ab der Veröffentlichung der Bekanntmachung elektronisch frei, direkt und vollständig verfügbaren Vergabeunterlagen und unterstützenden Unterlagen, deren Internetadresse die Bekanntmachung nennt (Angebotsfrist im nicht offenen Verfahren 35 statt 40 Tage; im beschleunigten Verfahren bleibt es bei zehn Tagen), sind zwei Optionen. | § 20 Abs. 2 Satz 2, Abs. 4 Satz 1 und 2 VSVgV | Option `elektronischeBekanntmachung`; fehlt sie in einer Projektdatei, gilt der Wert von `elektronischeAbgabe` |
| VOB/A-EU, offenes Verfahren: Der Rechner prüft den Auskunftsabstand auch bei Dringlichkeit mit sechs Kalendertagen. § 12a EU Abs. 3 Satz 2 nennt vier Kalendertage für das offene Verfahren nur nach einer Vorinformation (§ 10a EU Abs. 2); § 10a EU Abs. 6 Nr. 1 Satz 2 nennt sie für die Verlängerung bei Dringlichkeit nach Absatz 3. Der Rechner legt die längere Frist zugrunde und nennt beide Stellen im Hinweis. | § 12a EU Abs. 3, § 10a EU Abs. 6 Nr. 1 VOB/A | keine |
| VSVgV: Die Vorschrift nennt für Auskünfte sechs Tage für das nicht offene Verfahren und vier Tage für das beschleunigte Verhandlungsverfahren. Der Rechner prüft im nicht offenen Verfahren sechs Kalendertage, auch im beschleunigten Verfahren, und im beschleunigten Verhandlungsverfahren mit Teilnahmewettbewerb vier Kalendertage. Im Verhandlungsverfahren mit Teilnahmewettbewerb außerhalb des beschleunigten Verfahrens und im Verhandlungsverfahren ohne Teilnahmewettbewerb gibt es keine Warnung; der Rechenweg des Termins nennt den Abstand als Planungswert ohne Tageszahl aus der Vorschrift. | § 20 Abs. 5 VSVgV | keine |
| Ausnahme von der Informations- und Wartepflicht, wählbar im Verhandlungsverfahren ohne Teilnahmewettbewerb (VgV, SektVO, VSVgV, VOB/A-EU) für den Fall, dass dieses Verfahren wegen besonderer Dringlichkeit gerechtfertigt ist. Ob der Fall vorliegt, prüft die Vergabestelle. Mit der Ausnahme enthält der Plan keine Bieterinformation und keine Wartefrist. | § 134 Abs. 3 Satz 1 Nr. 1 GWB, § 19 EU Abs. 3 Nr. 1 VOB/A | Option `wartepflichtAusnahme` |
| Die Aufforderung zur Angebotsabgabe liegt frühestens am Tag nach einem Teilnahmeschluss um 24:00 Uhr. Ein früherer fester Termin erzeugt einen Startkonflikt. Mit Abgabe-Uhrzeit bleibt der Tag des Teilnahmeschlusses möglich. Die Regel ist aus dem Fristende mit Ablauf des letzten Tages abgeleitet; die Vorschriften nennen sie nicht ausdrücklich. | § 16 Abs. 4 Satz 1, § 17 Abs. 4 Satz 1 VgV; Art. 3 Abs. 2 Buchst. b der Verordnung (EWG, Euratom) Nr. 1182/71 | keine |
| VOB/A, 1. Abschnitt: Der Vorschlag für die Bindefrist beträgt 30 statt 60 Kalendertage. Eine längere Bindefrist als 30 Kalendertage sieht die Vorschrift nur in begründeten Fällen vor. | § 10 Abs. 4 Satz 3 VOB/A | keine |

Ohne Wirkung auf Termine geändert:

- Eine eingegebene Wartefrist unter der gesetzlichen Dauer führt zu Terminen mit dem Fristtyp „Eingabe“ und neutralen Bezeichnungen. Die Warnung nennt den zehnten oder fünfzehnten Kalendertag nach dem geplanten Versand, ohne Verschiebung auf einen Arbeitstag, und verweist für die Folgen auf § 135 Abs. 1 Nr. 1 GWB.
- Die Warnung zu Auskünften prüft den Abstand zwischen dem geplanten Versandtermin und dem Ende der Angebotsfrist, nicht den eingegebenen Wert.
- Bei elektronisch verkürzten Fristen nennt die Fundstelle beide Absätze, zum Beispiel § 15 Abs. 2 i. V. m. Abs. 4 VgV.
- Die Warnung zur einvernehmlich festgelegten Angebotsfrist folgt § 16 Abs. 6 und § 17 Abs. 7 VgV: mit Einigung keine feste Tageszahl, ohne Einigung mindestens zehn Tage.
- Der Rechenweg der Bieterinformation nennt den unverzüglichen Versand in Textform (§ 134 Abs. 1 GWB); die Bezeichnung des Termins ist unverändert.
- Der Starttermin heißt bei VOB/A-EU und VSVgV mit Bekanntmachung „Absendung der Bekanntmachung oder angegebener späterer Veröffentlichungstag“ (§ 12 EU Abs. 3 Nr. 4 VOB/A, § 20 Abs. 2 Satz 3 VSVgV). Der Textvorschlag aus der Regelprüfung vom 2026-10-22 ist damit umgesetzt.
- Hinweise zu den Verfahren ohne Teilnahmewettbewerb und zu den Verhandlungsverboten sind am Wortlaut der Vorschriften neu gefasst.
- Die Hilfetexte der Felder für optimierte und finale Angebote nennen, was ein leeres Feld im gewählten Verfahren bewirkt.

**Projektdateien:** Das Format bleibt bei Version 1. Neu sind die vier genannten Optionen in `input.optionen` und der Abschnitt `formular` mit `eigeneEingaben` (welche Vorschlagsfelder selbst gefüllt wurden) und `bindefristArt` (Bindefrist als Dauer oder als fester Endtermin). Dateien früherer Stände bleiben lesbar. Beim Öffnen einer Datei vor 1.10.0 nennt die Oberfläche den Versionswechsel.

**Bearbeitungszeiten vor weiteren Angebotsrunden:** Die Oberfläche zeigt, übergibt und speichert die Zeiten für die Bewertung der Erstangebote und für die Anpassung der Vergabeunterlagen für genau die Runden, die der Rechenkern plant, und zieht die Felder schon während der Eingabe in ein Rundenfeld nach. Bisher gingen eigene Werte in zwei Fällen verloren; der Kern rechnete dann mit seinen Vorgaben. Erstens: Ein Rundenfeld war in einem Verfahren mit voreingestellter Angebotsrunde leer; betroffen waren je nach Eingabe die Zeiten für die Anpassung der Vergabeunterlagen und, ohne Präsentation und Bieterverhandlung, die Bewertung der Erstangebote. Zweitens: Nur die finale Runde war mit einer Zahl geplant, ohne Präsentation und Bieterverhandlung; betroffen war die Bewertung der Erstangebote, die Anpassung vor der ersten weiteren Runde ging schon bisher an den Kern. Eine angehakte Bieterverhandlung allein führt die Bewertung der Erstangebote nicht mehr: Ohne weitere Angebotsrunde lässt der Kern die Bieterverhandlung aus. Die Bewertungszeit wird dann nur verwendet, wenn eine Präsentation geplant ist. Die Rechenregeln des Kerns sind unverändert.

**§ 19 EU Abs. 3 VOB/A:** Die Regelprüfung vom 2026-10-22 hielt fest, dass der Kern die Ausnahme nach Nummer 1 nicht berücksichtigt. Seit 1.10.0 ist sie als wählbare Option abgebildet. Nummer 2 (Rahmenvereinbarungen und dynamische Beschaffungssysteme) bleibt außerhalb des Zuschnitts.

**Abweichungen vom Rechenkern der Website:** Termine, Fristtypen, Fundstellen und Konflikte stimmen überein (Gegenrechnung siehe unten). Im Wortlaut weichen vier Textstellen zu drei Themen ab: Die beiden Hinweise zu § 3a VOB/A nennen keine Beträge. Der Rechenweg beim Ende der Wartefrist an einem arbeitsfreien Tag nennt die vorsorgliche Verschiebung entsprechend Art. 3 Abs. 4 der Verordnung (EWG, Euratom) Nr. 1182/71 ohne weitere Nachweise. Die Meldung zu einer unbekannten Version des Dateischemas nennt den Produktnamen „Fristenrechner“. Den Schlusssatz der Warnung bei einer Wartefrist unter der gesetzlichen Dauer führt der Rechenkern der Website seit dem 2026-12-10 im Wortlaut dieser Fassung. Der Rechtsstand der Pakete und der App ist der Tag dieser Prüfung.

### Gegenstände und Ergebnisse

| Gegenstand | Ergebnis und Wirkung auf den Kern | Fundstelle und Belegstatus |
|---|---|---|
| GWB, Teil 4 | Stand unverändert gegenüber der Prüfung vom 2026-10-22: zuletzt geändert durch Art. 9 des Gesetzes vom 20.07.2026 (BGBl. 2026 I Nr. 215). §§ 134 und 135 zeichengleich mit dem Abruf vom 2026-11-28. Keine weitere Anpassung. | [§ 134 GWB](https://www.gesetze-im-internet.de/gwb/__134.html), [§ 135 GWB](https://www.gesetze-im-internet.de/gwb/__135.html); gelesen am 2026-12-10. |
| VgV | Zuletzt geändert durch Art. 1 der Verordnung vom 02.09.2026 (BGBl. 2026 I Nr. 250). §§ 10a, 15 bis 20, 38 und 41 zeichengleich mit dem Abruf vom 2026-11-27 und 2026-11-28; §§ 2 und 82 gelesen. Keine weitere Anpassung. | [VgV](https://www.gesetze-im-internet.de/vgv_2016/); gelesen am 2026-12-10. |
| SektVO | Zuletzt geändert durch Art. 10 des Gesetzes vom 12.05.2026 (BGBl. 2026 I Nr. 137). §§ 14 bis 17, 36 und 41 zeichengleich. Keine weitere Anpassung. | [SektVO](https://www.gesetze-im-internet.de/sektvo_2016/); gelesen am 2026-12-10. |
| VSVgV | Zuletzt geändert durch Art. 2 der Verordnung vom 02.09.2026 (BGBl. 2026 I Nr. 250). §§ 11, 12 und 20 zeichengleich. Keine weitere Anpassung. Zur Richtlinie (EU) 2026/2383 siehe die Beobachtungsliste. | [VSVgV](https://www.gesetze-im-internet.de/vsvgv/); gelesen am 2026-12-10. |
| KonzVgV | Zuletzt geändert durch Art. 11 des Gesetzes vom 12.05.2026 (BGBl. 2026 I Nr. 137). §§ 17, 18, 20 und 27 zeichengleich. Keine weitere Anpassung. | [KonzVgV](https://www.gesetze-im-internet.de/konzvgv/); gelesen am 2026-12-10. |
| VOB/A-EU, Abschnitt 2 | Ausgabe 2026 (BAnz AT 24.08.2026 B6). Keine jüngere Bekanntmachung gefunden; § 2 Satz 2 VgV verweist unverändert auf sie. Keine weitere Anpassung. | Wortlaut aus dem Abruf vom 2026-11-27; [§ 2 VgV](https://www.gesetze-im-internet.de/vgv_2016/__2.html) gelesen am 2026-12-10. Die Suche nach jüngeren Bekanntmachungen im Bundesanzeiger war eingeschränkt. |
| VOB/A, Abschnitt 1 | Fassung 2019 (BAnz AT 19.02.2019 B2). Die Änderungen vom 11.03.2025 (BAnz AT 02.04.2025 B7) und vom 24.11.2025 (BAnz AT 16.12.2025 B7) betreffen nur § 3a; § 10 mit der Bindefrist ist unverändert. Keine jüngere Bekanntmachung gefunden. | Wortlaut aus dem Abruf vom 2026-11-27; BAnz AT 02.04.2025 B7 gelesen am 2026-12-10. Suche eingeschränkt wie vorstehend. |
| UVgO und Länderanwendung | Grundlage des Profils ist die UVgO in der Fassung vom 2. Februar 2017 (BAnz AT 07.02.2017 B1). **Neu:** Die Bundesregierung hat am 2026-12-02 eine Neufassung beschlossen. Sie ist ab dem 2027-07-01 anzuwenden, soweit die Vergaberegelungen des Bundes oder der Länder nichts anderes bestimmen. Die Bekanntgabe im Bundesanzeiger steht aus. Für diese Fassung keine Änderung am Kern: Bis dahin ist die Fassung 2017 anzuwenden, und aus einer Vorabfassung wird keine Regel abgeleitet. Siehe „UVgO-Neufassung“. | [Bundesministerium für Wirtschaft und Energie zur UVgO](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Artikel/Service/unterschwellenvergabeordnung-uvgo.html), Seite vom 2026-12-07 mit Vorabfassung; gelesen am 2026-12-10. |
| Allgemeine Fristenberechnung | BGB zuletzt geändert durch Art. 1 des Gesetzes vom 30.11.2026 (BGBl. 2026 I Nr. 361). §§ 186 bis 188 und 193 gelesen; der Wortlaut entspricht den im Kern verwendeten Regeln. Die in der Prüfung vom 2026-10-22 offene Lücke zu § 193 BGB ist geschlossen. Art. 3 der Verordnung (EWG, Euratom) Nr. 1182/71 gelesen; Absatz 1, Absatz 2 Buchst. b und Absatz 4 entsprechen den im Kern verwendeten Regeln. | [§ 187 BGB](https://www.gesetze-im-internet.de/bgb/__187.html), [§ 188 BGB](https://www.gesetze-im-internet.de/bgb/__188.html), [§ 193 BGB](https://www.gesetze-im-internet.de/bgb/__193.html), [Verordnung (EWG, Euratom) Nr. 1182/71](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:31971R1182); gelesen am 2026-12-10. |
| Gesetzgebung und zukünftige Geltung bis Ende 2027 | Aus Entwürfen, Vorabfassungen und noch nicht umgesetzten Richtlinien wird keine Kernregel abgeleitet. | Siehe Beobachtungsliste. |
| Feiertage 2027 | **Abgeschlossen.** Die Aufzählungen der gesetzlichen Feiertage aller 16 Länder stimmen mit dem Kalender des Kerns überein. Für 2027 wurde kein neuer, entfallener oder einmaliger Feiertag gefunden. Keine Kalenderänderung. | Ländertabelle. |
| Feiertage 2028 | Berlin führt den 17. Juni 2028 als einmaligen Feiertag (§ 1 Abs. 1 Nr. 11 des Berliner Gesetzes über die Sonn- und Feiertage). Der Tag ist ein Sonnabend. Der Kern rechnet Sonnabende nicht als Arbeitstage; berechnete Termine ändern sich nicht. Der Kalender des Kerns führt keine einmaligen Feiertage; die Aufnahme ist für die Feiertagsprüfung 2028 vorgemerkt. | [Gesetz über die Sonn- und Feiertage Berlin](https://gesetze.berlin.de/bsbe/document/jlr-FeiertGBErahmen/part/X); gelesen am 2026-12-10. |
| EU-Schwellenwerte in App- und Store-Texten | Suche nach Betragsangaben und nach einem Verweis auf eine Schwellenwertperiode in `fastlane/metadata`, `app/src`, `packages/kern/src` und `packages/oberflaeche/src` am 2026-12-10 ohne Treffer. Kein Anpassungsbedarf. Keine Aussage über die Höhe geltender Schwellenwerte. | [fachlicher Zuschnitt](zuschnitt-v1.md) |

### Angaben nach Pflegekonzept

| Angabe nach Pflegekonzept | Stand dieser Umsetzung |
|---|---|
| App-/Paketversion | Pakete `@baremos/fristenrechner-kern` und `@baremos/fristenrechner-ui` 0.2.0, veröffentlicht am 2026-12-28. App-Fassung 1.2.0 (`versionCode` 10200): Tag `v1.2.0`, signierte APK seit dem 2026-12-11 im [GitHub-Release v1.2.0](https://github.com/baremos/fristenrechner/releases/tag/v1.2.0); bei Google Play am 2026-12-28 zur Prüfung für die Produktion eingereicht. |
| Regelversion | **1.10.0** |
| Rechtsstand als Datum | **2026-12-10**, mit den in diesem Protokoll ausdrücklich verbleibenden offenen Punkten. |
| Anzeigetext zum Rechtsstand | **Dezember 2026** |

Der Altershinweis der App erscheint für diesen Rechtsstand erstmals am 2027-12-11, abhängig vom Gerätedatum.

### Sichtbare Texte zur Freigabe

Die Regelversion 1.10.0 ändert Hinweise, Warnungen, Rechenwege und Formulartexte. Die Gegenüberstellung von bisherigem und neuem Wortlaut steht in [Texte der Regelversion 1.10.0](texte-regelversion-1.10.0.md). **Freigegeben am 2026-12-11** durch den fachlich Verantwortlichen.

### Feiertage 2027: Länderstand

Gelesen am 2026-12-10. „Stand“ gibt die Standangabe der Quelle wieder. In allen 16 Ländern stimmt die Aufzählung der gesetzlichen Feiertage mit dem Kalender des Kerns überein. Den Tag der Deutschen Einheit führt der Kern bundesweit.

| Land | Quelle | Stand laut Quelle und Besonderheit |
|---|---|---|
| Baden-Württemberg | [Feiertagsgesetz](https://www.landesrecht-bw.de/bsbw/document/jlr-FeiertGBWrahmen/part/X) | Letzte berücksichtigte Änderung: Gesetz vom 01.12.2015 (GBl. S. 1034). |
| Bayern | [Feiertagsgesetz](https://www.gesetze-bayern.de/Content/Document/BayFTG/true) | Zuletzt geändert durch § 1 Abs. 10 der Verordnung vom 26.03.2019 (GVBl. S. 98). Mariä Himmelfahrt gilt nur in Gemeinden mit überwiegend katholischer Bevölkerung, das Friedensfest nur in Augsburg. |
| Berlin | [Gesetz über die Sonn- und Feiertage](https://gesetze.berlin.de/bsbe/document/jlr-FeiertGBErahmen/part/X) | Zuletzt geändert durch Art. 1, 2 und 3 des Gesetzes vom 10.07.2024 (GVBl. S. 460). Einmaliger Feiertag am 17. Juni 2028, siehe oben. |
| Brandenburg | [Feiertagsgesetz](https://bravors.brandenburg.de/gesetze/ftg_2015) | Zuletzt geändert durch Gesetz vom 30.04.2015. Oster- und Pfingstsonntag sind als Feiertage genannt; als Sonntage ändern sie keine Berechnung. |
| Bremen | [Gesetz über die Sonn-, Gedenk- und Feiertage](https://www.transparenz.bremen.de/metainformationen/gesetz-ueber-die-sonn-gedenk-und-feiertage-vom-12-november-1954-296390?asl=bremen203_tpgesetz.c.55340.de&template=20_gp_ifg_meta_detail_d) | Zuletzt geändert durch Geschäftsverteilung des Senats vom 02.09.2025 (Brem.GBl. S. 674). |
| Hamburg | [Feiertagsgesetz](https://www.landesrecht-hamburg.de/bsha/document/jlr-FeiertGHArahmen/part/X) | Zuletzt geändert durch Art. 3 des Gesetzes vom 17.02.2021 (HmbGVBl. S. 75). |
| Hessen | [Hessisches Feiertagsgesetz](https://www.rv.hessenrecht.hessen.de/bshe/document/jlr-FeiertGHE1952rahmen/part/X) | Zuletzt geändert durch Art. 3 des Gesetzes vom 13.12.2012 (GVBl. S. 622). |
| Mecklenburg-Vorpommern | [Feiertagsgesetz](https://www.landesrecht-mv.de/bsmv/document/jlr-FTGMVrahmen/part/X) | Zuletzt geändert durch Gesetz vom 07.07.2022 (GVOBl. M-V S. 427). |
| Niedersachsen | [§ 2 des Niedersächsischen Gesetzes über die Feiertage](https://voris.wolterskluwer-online.de/browse/document/f74bc6e7-6ded-3c2c-9afb-b34620456e56) | Aktuelle Fassung laut Portal ab 29.06.2018. |
| Nordrhein-Westfalen | [Feiertagsgesetz](https://recht.nrw.de/lrgv/gesetz/01012000-bekanntmachung-der-neufassung-des-gesetzes-ueber-die-sonn-und-feiertage/) | Das Portal führt eine einzige Fassung, gültig ab 01.01.2000; die Änderungshistorie endet mit dem Gesetz vom 20.12.1994 (GV. NW. S. 1114). |
| Rheinland-Pfalz | [Feiertagsgesetz](https://landesrecht.rlp.de/bsrp/document/jlr-FeiertGRPrahmen/part/X) | Zuletzt geändert durch Art. 2 des Gesetzes vom 27.10.2009 (GVBl. S. 358). |
| Saarland | [Feiertagsgesetz](https://recht.saarland.de/bssl/document/jlr-FeiertGSL1976rahmen/part/X) | Letzte berücksichtigte Änderung: Art. 2 Nr. 3 des Gesetzes vom 13.10.2015 (Amtsbl. I S. 790). |
| Sachsen | [Gesetz über Sonn- und Feiertage](https://www.revosax.sachsen.de/vorschrift/3997-SaechsSFG) | Zuletzt geändert durch Art. 1 der Verordnung vom 23.04.2025 (SächsGVBl. S. 146); geändert sind §§ 2 und 6, die Aufzählung der Feiertage in § 1 ist unverändert. Fassung gültig ab 07.05.2025. Fronleichnam gilt nur in den durch Rechtsverordnung bestimmten Regionen. |
| Sachsen-Anhalt | [Feiertagsgesetz](https://www.landesrecht.sachsen-anhalt.de/bsst/document/jlr-FeiertGSTrahmen/part/X) | Letzte berücksichtigte Änderung: Art. 5 des Gesetzes vom 04.05.2026 (GVBl. LSA S. 178, 180); geändert sind §§ 1 und 5, eingefügt ist § 2a. Die Aufzählung der Feiertage in § 2 ist unverändert. |
| Schleswig-Holstein | [Gesetz über Sonn- und Feiertage](https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-FeiertGSH2004rahmen/part/X) | Letzte berücksichtigte Änderung: Gesetz vom 21.03.2018 (GVOBl. S. 69). |
| Thüringen | [Feiertagsgesetz](https://landesrecht.thueringen.de/bsth/document/jlr-FeiertGTHrahmen/part/X) | Zuletzt geändert durch Gesetz vom 26.03.2019 (GVBl. S. 22). |

Feiertage, die nur in Teilen eines Landes gelten (Fronleichnam in Sachsen und Thüringen, Mariä Himmelfahrt und das Augsburger Friedensfest in Bayern), zählt der Kern wie bisher nicht als landesweite arbeitsfreie Tage.

### UVgO-Neufassung

Die Neufassung liegt als nicht lektorierte Vorabfassung vor („Ausgabe 2026“, 26 Paragrafen). Die folgenden Angaben sind eine Beobachtung an dieser Vorabfassung; maßgeblich ist die Bekanntgabe im Bundesanzeiger.

- **Fristen:** Die Vorabfassung nennt keine bezifferten Mindestfristen für Teilnahmeanträge und Angebote. Der Auftraggeber legt angemessene Fristen fest (§ 14 Abs. 1); für die Berechnung gelten die §§ 186 bis 193 BGB (§ 14 Abs. 2). Eine Wartefrist enthält sie nicht; Bewerber und Bieter werden über die erfolgte Zuschlagserteilung unterrichtet (§ 22 Abs. 4). Der Rechenweg des UVgO-Profils bliebe danach unverändert.
- **Verfahrensarten:** An die Stelle der bisherigen Bezeichnungen treten das Öffentliche und das Nichtöffentliche Verfahren. Einen Teilnahmewettbewerb gibt es nur im Öffentlichen Verfahren (§ 6 Abs. 1 Satz 2, § 7), Verhandlungen sind in beiden Verfahrensarten möglich (§ 6 Abs. 1 Satz 3, § 8). Die Verfahrensarten des Profils sind danach neu zuzuordnen.
- **Fundstellen und Hinweise:** Die Fundstellen des Profils aus der UVgO ändern sich; die Verweise auf das BGB bleiben. Für die Ortsbesichtigung (§ 13 Abs. 3 der Fassung 2017) und für die Verlängerung bei wesentlichen Änderungen (§ 13 Abs. 4 der Fassung 2017) enthält die Vorabfassung keine ausdrückliche Vorschrift.
- **Nach dem Zuschlag:** Die Vorabfassung nennt Tagesfristen für die Unterrichtung (sieben Tage; auf Verlangen 15 Tage nach Eingang des Antrags; § 22 Abs. 4) und, oberhalb der dort genannten Wertgrenze, für die Vergabebekanntmachung (30 Tage nach Zuschlagserteilung; § 22 Abs. 1). Der Rechner plant keine Unterrichtungs- oder Bekanntmachungstermine nach dem Zuschlag.
- **Übergang:** Vergabeverfahren, die vor dem 2027-07-01 begonnen haben, werden nach der Fassung 2017 zu Ende geführt (§ 26 Abs. 2). Beide Fassungen gelten damit eine Zeit lang nebeneinander; der Anwendungsbeginn hängt von den Vergaberegelungen des Bundes und der Länder ab (§ 26 Abs. 1).

Die Anpassung des UVgO-Profils ist eine anlassbezogene Prüfung nach der Bekanntgabe im Bundesanzeiger.

### Offene Punkte

| Gegenstand | Stand am 2026-12-10 | Quelle |
|---|---|---|
| UVgO-Neufassung | Beschlossen, im Bundesanzeiger noch nicht bekanntgegeben. Nach der Bekanntgabe den Wortlaut lesen, den Anwendungsbeginn in Bund und Ländern feststellen und das Profil anpassen. | [Bundesministerium für Wirtschaft und Energie zur UVgO](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Artikel/Service/unterschwellenvergabeordnung-uvgo.html) |
| UVgO, Fassung 2017 | Der Wortlaut wurde in dieser Prüfung nicht erneut gelesen. Eine Änderung der Fassung 2017 ist nicht bekannt; nach der Mitteilung des Ministeriums ist sie auf Bundesebene bis zum Ablauf des 2027-06-30 anzuwenden. | wie vorstehend |
| Geltungsbeginn der VOB/A-EU, Ausgabe 2026 | Das Bundesgesetzblatt 2026 I Nr. 250 war nicht abrufbar (HTTP 403). Der in der Prüfung vom 2026-10-22 übernommene Geltungsbeginn 2026-09-08 ist weiterhin nicht amtlich nachbestätigt. Auf die Berechnung wirkt das nicht: § 2 Satz 2 VgV verweist in der am 2026-12-10 gelesenen Fassung auf die Ausgabe 2026. | [recht.bund.de](https://www.recht.bund.de/) |
| Landesregelungen unterhalb der Schwellenwerte | Die Hinweise des Rechners nennen Landesvergabegesetze mit eigenen Informations- oder Wartepflichten als Beispiele und empfehlen, das jeweilige Landesrecht zu prüfen. Für Sachsen ist das Beispiel bestätigt (§ 8 des Sächsischen Vergabegesetzes). Für Mecklenburg-Vorpommern, Sachsen-Anhalt und Thüringen ist der geltende Stand nicht bestätigt. | Landesrechtsportale der genannten Länder |
| Anwendung der UVgO in Bremen, Hamburg und Nordrhein-Westfalen | Unverändert offen wie am 2026-10-22: Die dort genannten Änderungen sind nur aus Sekundärquellen bekannt. Der Rechner bildet keine landesspezifischen Anwendungsregeln ab. | Protokoll vom 2026-10-22, Abschnitt „Offene UVgO-Prüflücken“ |

### Beobachtung laufender Vorhaben

Beobachtungsstand vom 2026-12-10; aus diesen Vorhaben werden keine Kernregeln abgeleitet.

| Vorhaben | Stand und Fundstelle |
|---|---|
| UVgO-Neufassung | Am 2026-12-02 beschlossen, anzuwenden ab 2027-07-01, soweit die Vergaberegelungen des Bundes oder der Länder nichts anderes bestimmen; siehe den Abschnitt „UVgO-Neufassung“. |
| Richtlinie (EU) 2026/2383 | Veröffentlicht: Richtlinie vom 21.10.2026 zur Änderung der Richtlinien 2009/43/EG und 2009/81/EG (ABl. L, 2026/2383, 03.11.2026). Sie fasst unter anderem die Fristen in Art. 33 der Richtlinie 2009/81/EG neu. Die Mitgliedstaaten setzen sie bis zum 2027-11-24 um und wenden die Vorschriften ab dem 2028-02-24 an (Art. 3). Bis zur deutschen Umsetzung keine Änderung am VSVgV-Profil. [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2026/2383/oj/deu), gelesen am 2026-12-10. |
| 12. GWB-Novelle | Keine Verkündung gefunden; der bekannte Stand ist ein Entwurf. [BT-Drs. 21/7865](https://dserver.bundestag.de/btd/21/078/2107865.pdf). |
| Energieeffizienz-Umsetzung | Keine Verkündung gefunden. Nach der Verkündung die Änderungen von VgV, SektVO und KonzVgV auf Kernbezug prüfen. [BT-Drs. 21/8027, Artikel 3 bis 6](https://dserver.bundestag.de/btd/21/080/2108027.pdf). |
| EU Public Procurement Act | Laufendes Gesetzgebungsverfahren (2026/0265(COD)); endgültigen Text und Anwendungstermin beobachten. [COM(2026) 590](https://data.consilium.europa.eu/doc/document/ST-12969-2026-INIT/en/pdf). |

### Umsetzungsprüfung und Referenzvergleich

Prüfungen: `npm run check`, `npm test`, `npm run build` und `npm run lizenzen` sind am Stand dieses Protokolls lokal bestanden. Der Browser-Endlauf vom 2026-12-11 am Stand `f93f0d8` (`scripts/browser-lauf.mjs --phase alle --browser beide --diagnose`, Edge 158.0.4370.61 und Chrome 158.0.8127.89, beide ohne Fenster) bestand in beiden Browsern `vertrag` mit 14, `webadapter` mit 20 und `tastatur` mit neun Prüfungen. `darstellung` und der Gesamtlauf endeten nach der Sichtprüfung der Bildbelege mit Rückgabewert `3`: ohne Produktbefund und ohne ungültigen Fall, nur mit den dokumentierten Grenzen zu Browserzoom und nativer Kontrollgrafik. Einzelheiten stehen im [Prüfplan für Bedienung und Barrierefreiheit](testmatrix.md).

Die Referenzen für 1.9.0 und 1.9.1 bleiben als Ausgangsstände erhalten. Der Vergleich der 1 265 Fälle des bisherigen Rasters zwischen 1.9.1 und 1.10.0 ergibt:

| Änderungsklasse, ohne Doppelzählung | Fälle |
|---|---:|
| Geplanter Termin oder Zeitraum verschoben | 0 |
| Früheste zulässige Aufforderung zur Angebotsabgabe einen Tag später, teils zugleich Fundstelle, Fristtyp oder Konflikt geändert | 398 |
| Nur Fundstelle oder Fristtyp und Texte geändert, alle Termine gleich | 130 |
| Ausschließlich Texte einschließlich Rechtsstand geändert | 737 |
| **Summe** | **1 265** |

Die 398 Fälle folgen aus der Regel zum Teilnahmeschluss um 24:00 Uhr; in 36 davon nennt ein schon vorhandener Startkonflikt den neuen frühesten Tag. Geplante Termine verschieben sich im bisherigen Raster nicht.

Terminänderungen entstehen mit den neuen Regeln und Optionen. Gegenproben außerhalb des bisherigen Rasters, Start jeweils am 01.09.2026 in Nordrhein-Westfalen:

| Eingabe | 1.9.1 → 1.10.0 | Grundlage |
|---|---|---|
| VgV, offenes Verfahren, dringlich mit Ortsbesichtigung | Ende der Angebotsfrist 16.09. → 21.09.2026, Zuschlag 23.10. → 27.10.2026 | § 15 Abs. 3, § 20 Abs. 2 VgV; die fünf Tage sind ein Praxiswert |
| VgV, nicht offenes Verfahren, Bewertung der Teilnahmeanträge und Versand je 0 Arbeitstage | Aufforderung 01.10. → 02.10.2026, Ende der Angebotsfrist 26.10. → 27.10.2026; ein fester Versand am 01.10. erzeugt einen Konflikt | § 16 Abs. 4 Satz 1 VgV, Art. 3 Abs. 2 Buchst. b der Verordnung (EWG, Euratom) Nr. 1182/71 |
| VOB/A-EU, offenes Verfahren, dringlich, Auskunft fünf Tage vor Fristende | Termine unverändert; neu erscheint die Warnung zu sechs Kalendertagen | § 12a EU Abs. 3, § 10a EU Abs. 6 Nr. 1 VOB/A |
| VgV, offenes Verfahren, fünf Tage eingegeben, Versand der Auskunft auf den vorherigen Arbeitstag vorgezogen | Termine unverändert; die Warnung entfällt bei sechs tatsächlichen Kalendertagen | § 20 Abs. 3 Satz 1 Nr. 1 VgV |
| VgV, offenes Verfahren, besonderer Zugang zu den Vergabeunterlagen | Ende der Angebotsfrist 01.10. → 06.10.2026 | § 41 Abs. 2 Satz 2, Abs. 3 Satz 2 VgV |
| VgV, nicht offenes Verfahren, nur die Angebotsfrist dringlich | Teilnahmeschluss 16.09. → 01.10.2026, Ende der Angebotsfrist 12.10. → 26.10.2026 | § 16 Abs. 3 und 7 VgV |
| VSVgV, nicht offenes Verfahren, Vergabeunterlagen elektronisch verfügbar, Bekanntmachung nicht elektronisch | Teilnahmeschluss 01.10. → 08.10.2026, Ende der Angebotsfrist 20.11. → 27.11.2026 | § 20 Abs. 4 Satz 1 und 2 VSVgV |
| VgV, Verhandlungsverfahren ohne Teilnahmewettbewerb, Ausnahme gewählt, interne Zeiten und weitere Runden null | Zuschlag 09.10. → 29.09.2026 | § 134 Abs. 3 Satz 1 Nr. 1 GWB |
| VOB/A, 1. Abschnitt, Vorschlag für die Bindefrist als Dauer übernommen | Ende der Bindefrist bei Angebotsabgabe am 22.09.: 21.11. → 22.10.2026 | § 10 Abs. 4 Satz 3 VOB/A |

| Referenzdateien der Regelversion 1.10.0 | Ergebnis |
|---|---|
| `referenz-1.10.0.txt` | 1 283 Fälle: das bisherige Raster mit 1 265 Fällen und 18 Fälle für die neuen Regeln und Optionen, darunter Projektdateien der Regelversion 1.9.1 mit den bisherigen Angaben. |
| `texte-1.10.0.txt` | 361 statt 274 Textmuster. |
| `vorgaben-1.10.0.txt` | 210 Zeilen; jede nennt den Vorschlag für die Bindefrist, 30 Zeilen mit 30 Kalendertagen für die VOB/A, 1. Abschnitt, 180 mit 60. |
| `feiertage-1.10.0.txt` | 80 Zeilen, inhaltlich unverändert; nur die Kopfzeile ist geändert. |
| Rechtsstand 2026-11-28 → 2026-12-10 | Arbeitswert während der Umsetzung war der 2026-11-28. Die Umstellung auf den Tag dieser Prüfung ändert in der Referenz die Kopfzeilen, den Anzeigetext und die Textsummen; alle Termine und Struktursummen bleiben gleich. |
| Excel- und PDF-Referenz | Neu wegen Regelversion, Rechtsstand und geänderter Texte. |

**Gegenrechnung mit dem Rechenkern der Website:** Am 2026-12-10 rechneten der Rechenkern dieser Fassung und der Rechenkern der Website im Stand desselben Tages dieselben 364 145 Eingaben: die 1 265 Fälle des bisherigen Rasters und 362 880 Kombinationen der Optionen einschließlich der vier neuen Angaben. Termine, Fristtypen, Fundstellen, Konflikte und früheste Starttermine sind in allen Fällen gleich, ebenso die Vorschlagswerte, die geltenden Vorschlagsfelder und die Formularangaben beim Speichern und Laden. Im Wortlaut der Berechnung unterscheiden sich drei Textmuster: die beiden Hinweise zu § 3a VOB/A (je 10 404 Fälle) und der Rechenweg beim Ende der Wartefrist an einem arbeitsfreien Tag (38 937 Fälle). Bei der Prüfung von Projektdateien unterscheidet sich eine Meldung: die zu einer unbekannten Version des Dateischemas. Das sind die oben unter „Abweichungen vom Rechenkern der Website“ genannten Stellen. Die Gegenrechnung vergleicht zwei Stände gleichen Ursprungs; sie belegt die Übereinstimmung der Ergebnisse, nicht deren Richtigkeit.

Die ergänzten Tests betreffen die neuen Optionen in Formular und Projektdatei, die Exporte, das Laden von Dateien der Regelversion 1.9.1, die Hilfetexte zu den weiteren Angebotsrunden, die Bearbeitungszeiten vor weiteren Angebotsrunden und den Altershinweis der App ab 2027-12-11.

### Nächste Prüfung und Abschlussstatus

- **Nächste reguläre Regelprüfung spätestens am 2027-03-10** entsprechend dem vierteljährlichen Rhythmus des Pflegekonzepts.
- **UVgO-Neufassung:** anlassbezogene Prüfung nach der Bekanntgabe im Bundesanzeiger, rechtzeitig vor dem 2027-07-01; dabei den Anwendungsbeginn in Bund und Ländern feststellen.
- **Feiertage 2028** im vierten Quartal 2027 prüfen; dabei den einmaligen Berliner Feiertag am 17. Juni 2028 in den Kalender aufnehmen oder die Entscheidung dagegen begründen.
- Die offenen Punkte der Tabelle mit der nächsten Regelprüfung erneut prüfen; bis dahin gelten sie als offen, nicht als erledigt.
- Neue Gesetzesänderungen oder konkrete Fehlerhinweise lösen nach dem Pflegekonzept unabhängig vom Quartalstermin eine anlassbezogene Prüfung aus.
- Textfreigabe am 2026-12-11 erteilt, Kreuz-Review am 2026-12-11 abgeschlossen. Die App-Fassung 1.2.0 steht seit dem 2026-12-11 als signierte APK im GitHub-Release `v1.2.0`. Die Pakete 0.2.0 sind seit dem 2026-12-28 veröffentlicht. Offen sind die Veröffentlichungen der App-Fassung 1.2.0 bei Google Play und F-Droid; die Daten werden nachgetragen. Bis dahin ist die fachliche Änderung kanalübergreifend nicht abgeschlossen.

## Regelprüfung vom 2026-10-22

### Anlass, Umfang und Quellen

Für die App-Fassung 1.0.0 wird der Kern von Regelversion 1.9.0 (Rechtsstand 2026-07-17) auf die VOB/A-EU, Ausgabe 2026, aktualisiert. Der Normabgleich betrifft Abschnitt 2.

Die Recherche vom **2026-10-22** erfasste Änderungen seit dem bisherigen Rechtsstand und erkennbare Regelungen bis Ende 2027. Ergebnisse zu anderen Rechtsgebieten und Länderfragen sind **übernommener Recherchestand**; sie wurden für diese VOB/A-Aktualisierung nicht vollständig erneut geprüft. Die Tabellen unterscheiden bestätigte Befunde und offene Nachprüfungen.

Unmittelbar abgeglichen wurden:

- [BAnz AT 24.08.2026 B6](https://www.bundesanzeiger.de/pub/publication/73xO0rpP1jfX5HRt0Ja/content/73xO0rpP1jfX5HRt0Ja/BAnz%20AT%2024.08.2026%20B6.pdf), insbesondere S. 1 (Ausgabe), S. 26 (§ 12 EU Abs. 3 Nr. 4) und S. 32 (§ 19 EU Abs. 3), sowie die [amtliche Fassung 2019/2023](https://www.verwaltungsvorschriften-im-internet.de/bsvwvbund_31012019_BWI781063060120180001604634.htm). Alle geprüften Kernverweise mit PDF-Seitenbelegen stehen im [Normabgleich](normabgleich-vob-a-2026.md).
- [VgV-Gesamtausgabe](https://www.gesetze-im-internet.de/vgv_2016/BJNR062410016.html), Vollzitat und § 2: Änderungsverordnung vom 02.09.2026, BGBl. 2026 I Nr. 250; aktualisierter Verweis auf die VOB/A-Bekanntmachung.

Der **Geltungsbeginn 2026-09-08** ist aus der Recherche übernommen. Er stützt sich dort auf die [Änderungsverordnung](https://www.recht.bund.de/eli/bund/bgbl-1/2026/250) und den [BMWSB-Erlass vom 14.10.2026, S. 2](https://www.vob-online.de/resource/blob/1291684/f84374f7bec03ffc9fbe3347cb9afbdd/einfuehrungserlass-vob-a-2026-10-14-data.pdf). Beide Belege waren für die erneute Prüfung nicht zugänglich; die unabhängige Bestätigung bleibt offen.

### Gegenstände und Ergebnisse

„Übernommen“ bezeichnet die Recherche vom 2026-10-22; Quellenabruf beziehungsweise Abrufversuch jeweils an diesem Tag.

| Gegenstand | Ergebnis und Wirkung auf den Kern | Fundstelle und Belegstatus |
|---|---|---|
| GWB Teil 4 | Übernommen: Änderung an § 124 Absatz 2 ohne Wirkung auf die berechneten Fristen; bei § 134 Absatz 1–2 keine Änderung gefunden. Keine Anpassung der Wartefrist oder ihres Rechenwegs veranlasst. | [§ 134 GWB](https://www.gesetze-im-internet.de/gwb/__134.html); Gesetz vom 20.07.2026, BGBl. 2026 I Nr. 215, Artikel 9–11; [DIP-Verfahrensnachweis](https://dip.bundestag.de/vorgang/gesetz-zum-b-rokratier-ckbau-in-der-gewerbeordnung-und-dem-energieverbrauchskennzeichnungsgesetz-sowie-anderer-rechtsvorschriften-zur-aufhebung-von-berichtspflichten/327973). BGBl-Direktabruf in der Recherche gescheitert; Einzelheiten der Änderung nur übernommen. |
| VgV | § 2 enthält den aktualisierten VOB/A-Verweis. Übernommen: Bei den unmittelbar vom VgV-Profil verwendeten §§ 15–17, 20 und 82 keine Änderung gefunden. | [VgV-Gesamtausgabe](https://www.gesetze-im-internet.de/vgv_2016/BJNR062410016.html), Vollzitat und § 2 erneut gelesen; Fristnormen aus Recherche übernommen. |
| VOB/A-EU, Abschnitt 2 | **Inhaltliche Änderung:** Ein bei der Übermittlung angegebener späterer Veröffentlichungstag ist der maßgebliche Bezugstag der Fristberechnung. Ausgabeangabe und Profilhinweis werden angepasst. Für die im Kern hinterlegten Fristwerte und vorhandenen Fristverweise ergibt der [Normabgleich](normabgleich-vob-a-2026.md) keine Änderung. | [BAnz AT 24.08.2026 B6](https://www.bundesanzeiger.de/pub/publication/73xO0rpP1jfX5HRt0Ja/content/73xO0rpP1jfX5HRt0Ja/BAnz%20AT%2024.08.2026%20B6.pdf), S. 1, §§ 10a–10c EU auf S. 22–23, § 12 EU Abs. 3 Nr. 4 Satz 4 auf S. 26. Amtlicher Text erneut gelesen; Einzelnachweise im Normabgleich. |
| VOB/A, Abschnitt 1 | Übernommen: Keine zusätzliche Änderung seit 2026-07-17 gefunden. Abschnitt 1 ist nicht Gegenstand der Bekanntmachung 2026 für die Abschnitte 2 und 3 und wird mit dieser Aktualisierung nicht geändert. | [Änderungsbekanntmachung vom 24.11.2025, BAnz AT 16.12.2025 B7](https://www.bundesanzeiger.de/pub/publication/YMf6Lbag7JCWIIZdpXc); Titel und S. 1 der vorstehend verlinkten Bekanntmachung 2026. |
| SektVO und KonzVgV | Übernommen: Keine neue Änderung mit Wirkung auf die verwendeten Fristen gefunden. Keine Änderung im Kern. | [SektVO](https://www.gesetze-im-internet.de/sektvo_2016/BJNR065700016.html), insbesondere §§ 14–15; [KonzVgV](https://www.gesetze-im-internet.de/konzvgv/BJNR068300016.html), insbesondere §§ 18 und 27. Gesamtstände teilweise nur über amtlichen Suchindex geprüft. |
| VSVgV | Übernommen: Änderung des VOB/A-VS-Verweises in § 2; diese Bauaufträge liegen außerhalb des Kernzuschnitts. Bei den verwendeten §-20-Fristen keine Änderung gefunden. | [VSVgV](https://www.gesetze-im-internet.de/vsvgv/BJNR150900012.html), §§ 2 und [20](https://www.gesetze-im-internet.de/vsvgv/__20.html); BGBl. 2026 I Nr. 250. |
| UVgO und Länderanwendung | **Unklar.** Übernommen: Keine nachgewiesene Änderung der implementierten Fristwerte. Eine endgültig bekanntgemachte UVgO-Neufassung und sämtliche Länderfolgen sind nicht bestätigt. Möglicher Anpassungsbedarf an Landeshinweisen bleibt offen; siehe Prüflücken. | [BMWE zur UVgO](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Artikel/Service/unterschwellenvergabeordnung-uvgo.html); [Modernisierungsagenda vom 04.12.2025, Maßnahme 144, Seite 28](https://www.bundesregierung.de/resource/blob/975228/2397654/c57248be7fa2d61ab6d8b12c0f29f05b/2025-12-04-mpk-staatsmodernisierung-data.pdf?download=1). BMWE-Direktabruf in der Recherche HTTP 429, Inhalt nur über Suchindex. |
| Allgemeine Fristenberechnung | Übernommen: Kein neuer Änderungsbefund; die Prüfung von § 193 BGB blieb wegen eines gescheiterten Einzelabrufs unvollständig. Keine daraus abgeleitete Änderung. | [§ 187 BGB](https://www.gesetze-im-internet.de/bgb/__187.html), [§ 188 BGB](https://www.gesetze-im-internet.de/bgb/__188.html), [§ 193 BGB](https://www.gesetze-im-internet.de/bgb/__193.html), [Verordnung (EWG, Euratom) Nr. 1182/71](https://eur-lex.europa.eu/eli/reg/1971/1182/oj/eng). |
| Gesetzgebung und zukünftige Geltung bis Ende 2027 | Übernommen: Weitere Bundes- und EU-Vorhaben wurden beobachtet; aus Entwürfen und noch nicht bestätigten Veröffentlichungs-/Umsetzungsterminen wird keine neue geltende Kernfrist abgeleitet. Beobachtungsbedarf bleibt. | Siehe nachfolgende Beobachtungsliste; kein vorweggenommener Geltungsbeginn. |
| Feiertage 2027 | **Unklar.** Übernommen: Keine neue, entfallene oder einmalige Feiertagsregel gefunden; die lesbaren amtlichen Listen stimmen laut Recherche mit dem Kern überein. Wegen Länder-Prüflücken ist die Prüfung aller 16 Länder nicht abgeschlossen. Keine Kalenderänderung auf Verdacht. | Länderquellen und konkrete Lücken in der nachfolgenden Tabelle. |
| EU-Schwellenwerte in App- und Store-Texten | Übernommene Repository-Prüfung: keine Beträge und kein Verweis auf eine Schwellenwertperiode gefunden. Kein Anpassungsbedarf aus diesem Befund. Keine Aussage über die Höhe geltender Schwellenwerte. | Geprüfte Bereiche laut Recherche: `fastlane/metadata`, `app/src`, `packages`; [fachlicher Zuschnitt](zuschnitt-v1.md). |

### VOB/A-Befund, Entscheidung und Umsetzung

BAnz AT 24.08.2026 B6, S. 1, bezeichnet die Abschnitte 2 und 3 als **Ausgabe 2026**. Abschnitt 2 ersetzt die Fassung 2019 einschließlich der Änderungen vom 16.06.2023 und 06.09.2023.

Die Einarbeitung vor App-Fassung 1.0.0 wurde am 2026-10-22 fachlich entschieden. Die sichtbaren Texte hat der fachlich Verantwortliche am 2026-10-22 freigegeben; das Kreuz-Review ist bestanden. Die Pakete 0.1.1 sind am 2026-10-22 veröffentlicht.

**§ 19 EU Abs. 3 (BAnz AT 24.08.2026 B6, S. 32):** Die neue Nummer 2 betrifft Abrufe aus Rahmenvereinbarungen und dynamischen Beschaffungssystemen. Die Suche in `packages/kern/src` und `docs/zuschnitt-v1.md` sowie die Prüfung der API zeigen: Diese Fälle sind nicht abgebildet; Nummer 2 hat daher keine Wirkung auf den Kern. Nummer 1 übernimmt den Ausnahmetatbestand der besonderen Dringlichkeit aus der Fassung 2019/2023 inhaltlich unverändert (BAnz AT 19.02.2019 B2, S. 46); die Einleitung nennt nun ausdrücklich auch die Wartepflicht. Der Kern berücksichtigt diese Ausnahme bisher nicht: Auch bei `verhandlung_ohne_tnw` mit `dringlichkeit: true` bleiben Bieterinformation und vorbelegte Wartefristen von 10 KT bei elektronischem Versand/Fax beziehungsweise 15 KT bei Postversand erhalten. Die allgemeine Dringlichkeitsoption erfasst den besonderen Zulässigkeitsgrund nicht. Das Verhalten bleibt unverändert; Einzelbelege im [Normabgleich](normabgleich-vob-a-2026.md).

Die Umsetzung ändert Ausgabeangabe, Profilhinweis und Metadaten. Bei ausdrücklich angegebenem späteren Veröffentlichungstag soll dieser im vorhandenen Absendungsfeld eingetragen werden. Fristwerte, Algorithmus und Eingabefelder bleiben unverändert. Passende Bezeichnungen im Rechenweg sind ein noch nicht umgesetzter Textvorschlag.

| Angabe nach Pflegekonzept | Stand dieser Umsetzung |
|---|---|
| App-/Paketversion | Pakete `@baremos/fristenrechner-kern` und `@baremos/fristenrechner-ui` 0.1.1, veröffentlicht am 2026-10-22; die App-Fassung 1.0.0 (`versionCode` 10000) hat einen eigenen Release-Commit (`7ec93f4`), ihre Veröffentlichung steht aus. |
| Regelversion | **1.9.1**: Korrektur und Ergänzung der fachlichen Hinweise ohne Änderung von Fristwerten, Algorithmus, API oder Projektdateischema. |
| Rechtsstand als Datum | **2026-10-22**, mit den in diesem Protokoll ausdrücklich verbleibenden Prüflücken. |
| Anzeigetext zum Rechtsstand | **Oktober 2026** |
| Geltungsbeginn der VOB/A-EU-Änderung | **2026-09-08**, aus der vorliegenden Recherche übernommen; nicht mit Rechtsstand oder Release-Datum gleichzusetzen. |

**1.9.1** kennzeichnet die Korrektur des bestehenden Regelprofils ohne zusätzlichen Funktionsumfang. Das [Pflegekonzept](pflegekonzept.md#ablauf-einer-fachlichen-änderung) verlangt eine neue Regelversion, legt aber keine Patch-/Minor-Regel fest. Beim Import eines Projekts mit 1.9.0 bleiben dessen Herkunftsmetadaten sichtbar; das neu berechnete Ergebnis nennt 1.9.1. Der [Versionsvergleich der Oberfläche](../packages/oberflaeche/src/fristenrechner-ui.ts) arbeitet numerisch. Der besondere Migrationshinweis für Dateien vor 1.9.0 und das [Projektdateiformat](../packages/kern/src/projekt.ts) bleiben unverändert.

Die Pakete 0.1.1 sind am 2026-10-22 veröffentlicht. Die App-Fassung 1.1.0 mit der Regelversion 1.9.1 ist seit dem 2026-11-07 bei Google Play veröffentlicht. Website-Aktualisierung und Veröffentlichung bei F-Droid stehen noch aus. Erst dann ist die fachliche Änderung nach dem Pflegekonzept kanalübergreifend abgeschlossen.

### Sichtbare Texte zur Freigabe

**Freigegeben am 2026-10-22** durch den fachlich Verantwortlichen. Folgende Oberflächentexte ändern sich durch Profilhinweise und Metadaten:

1. Geänderter Profilhinweis für VOB/A-EU:

   > VOB/A-EU: Abgebildet ist der 2. Abschnitt der VOB/A (EU-weite Vergabe von Bauleistungen ab Erreichen des Schwellenwerts), Ausgabe 2026.

2. Neuer Profilhinweis für VOB/A-EU:

   > Wird bei der Übermittlung der Auftragsbekanntmachung an das Amt für Veröffentlichungen der EU ein späterer Tag zur Veröffentlichung angegeben, kommt es für die Fristberechnung auf diesen Tag an (§ 12 EU Abs. 3 Nr. 4 VOB/A). In diesem Fall den angegebenen Veröffentlichungstag als Absendung der Bekanntmachung eintragen.

   Beide Hinweise stehen im [Kernprofil](../packages/kern/src/fristen.ts), werden als Ergebniswarnungen übernommen und in der [Oberfläche](../packages/oberflaeche/src/fristenrechner-ui.ts) bei den Ergebnishinweisen ausgegeben. Die [Exportdaten](../packages/oberflaeche/src/fristenrechner-export-data.ts) geben sie an den Hinweisbereich von [PDF](../packages/oberflaeche/src/fristenrechner-export-pdf.ts) und [Excel](../packages/oberflaeche/src/fristenrechner-export-excel.ts) weiter. Im Eingabebereich erscheint dieser Profilhinweis bislang nicht.

3. Einzelwerte und daraus zusammengesetzte Anzeigen:

   | Stelle | Vollständiger geänderter Wortlaut |
   |---|---|
   | Regelversion | `1.9.1` |
   | Rechtsstand, Anzeigetext | `Oktober 2026` |
   | Rechtsstand, Datum | `2026-10-22` |
   | Ergebnisoberfläche und PDF-Metadaten | `Regelversion: 1.9.1 · Rechtsstand: Oktober 2026 (2026-10-22)` |
   | PDF-Kopf, Rechtsstand | `Rechtsstand: Oktober 2026` |
   | Excel-Zelle zum Rechtsstand | `Oktober 2026 (2026-10-22)` |
   | Excel-Zelle zur Regelversion | `1.9.1` |
   | App-Infoseite | `Regelversion 1.9.1 · Rechtsstand Oktober 2026 (2026-10-22)` |
   | Herkunft einer mit diesem Stand erstellten und wieder geöffneten Projektdatei | `Projektdatei: Rechenkern 1.9.1 · Rechtsstand: Oktober 2026` |
   | Importstatus für eine solche Projektdatei | `Projektdatei geöffnet (Rechenkern 1.9.1, Rechtsstand: Oktober 2026).` |

   Herkunfts- und Importtexte zeigen bei älteren Dateien weiterhin deren gespeicherte Angaben; das berechnete Ergebnis zeigt den aktuellen Kernstand.

4. Hinweis der App bei einem mehr als zwölf Kalendermonate alten Rechtsstand:

   > Diese Fassung rechnet mit dem Rechtsstand Oktober 2026. Seitdem sind mehr als zwölf Monate vergangen. Eine neuere Version des Fristenrechners kann vorliegen. Die Berechnung bleibt möglich.

   Der Text wird in [app/src/pages/index.astro](../app/src/pages/index.astro) zusammengesetzt. Die bestehende [Datumsregel](../app/src/rechtsstand-hinweis.ts) zeigt ihn für den neuen Rechtsstand erstmals am 2027-10-23, abhängig vom Gerätedatum.

**Textvorschlag, nicht umgesetzt:** Bei VOB/A-EU-Fristen ab Bekanntmachung sollte „Tag nach der Absendung zählt als Tag 1“ durch **„Tag nach dem maßgeblichen Startdatum zählt als Tag 1“** mit Verweis auf § 12 EU Abs. 3 Nr. 4 Satz 4 VOB/A (BAnz AT 24.08.2026 B6, S. 26) ergänzt beziehungsweise ersetzt werden. Startbezeichnung und Eingabehilfe wären darauf abzustimmen. Abgrenzung zu Angebotsaufforderungen und Bieterinformationen: [Normabgleich, Fachpunkt 5](normabgleich-vob-a-2026.md#unveränderte-besonderheiten-und-offene-fachpunkte).

### Offene UVgO-Prüflücken

Offene Nachprüfungen aus der Recherche vom 2026-10-22; die genannten Länderänderungen sind noch nicht amtlich bestätigt:

| Gegenstand | Konkret nachzuprüfen | Öffentliche Prüfquelle; Abrufversuch im Rechercheprotokoll 2026-10-22 |
|---|---|---|
| UVgO-Neufassung | Ob nach dem Entwurf vom 30.06.2026 eine endgültige Bekanntmachung vorliegt; erst dann Geltungsbeginn und Auswirkungen auf §§ 13, 46, 54 sowie Hinweise prüfen. Die Ziele 31.12.2026 und 30.06.2027 aus der Modernisierungsagenda sind keine Geltungsbeginne. | [BMWE](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Artikel/Service/unterschwellenvergabeordnung-uvgo.html), [Modernisierungsagenda, Maßnahme 144](https://www.bundesregierung.de/resource/blob/975228/2397654/c57248be7fa2d61ab6d8b12c0f29f05b/2025-12-04-mpk-staatsmodernisierung-data.pdf?download=1). |
| Bremen | Amtlicher Volltext, Inkrafttreten und Übergänge der in der Recherche sekundär gemeldeten Änderung vom 29.09.2026; möglicher Bezug zu landesrechtlichen Hinweisen. Das gemeldete Datum 02.10.2026 ist hier nicht amtlich bestätigt. | [Gesetzblattregister Bremen](https://www.gesetzblatt.bremen.de/gesetzblatt-1459?show=register). |
| Hamburg | Amtlicher Volltext und gestufte Anwendung der sekundär gemeldeten Änderung vom 07.10.2026; die gemeldeten Daten 01.12.2026 und 01.05.2027 sowie Übergänge sind hier nicht amtlich bestätigt. | [Finanzbehörde Hamburg, Vergaberecht](https://www.hamburg.de/politik-und-verwaltung/behoerden/finanzbehoerde/start-vergaberecht-203178). |
| Nordrhein-Westfalen | Amtlicher Wortlaut, Anwendungsbereich und Übergänge des sekundär gemeldeten Erlasses vom 21.09.2026; das gemeldete Anwendungsdatum 01.10.2026 ist hier nicht amtlich bestätigt. | [Landesrecht Nordrhein-Westfalen](https://recht.nrw.de/), gezielte Nachprüfung des Erlasses zu § 55 LHO. |
| Übrige Länder | Das Rechercheprotokoll belegt keine vollständige Prüfung aller landesspezifischen Einführungs- und Abweichungsregeln. Vollständigkeit und Folgen für die allgemeinen Landeshinweise müssen separat bestätigt werden. | Amtliche Landesrechts- und Verkündungsportale; bislang keine vollständige Belegliste. |

### Feiertage 2027: Länderstand und Prüflücken

Übernommener Recherchestand vom 2026-10-22. „Gelesen“ bezieht sich auf diese Recherche; offene Punkte sind anhand der verlinkten Quellen nachzuprüfen.

| Land | Quelle | Stand beziehungsweise verbleibende Lücke |
|---|---|---|
| Baden-Württemberg | [Innenministerium](https://im.baden-wuerttemberg.de/de/service/feiertage) | Feiertagsliste gelesen; jüngster Gesetzesstand nicht bestätigt. |
| Bayern | [Feiertagsgesetz](https://www.gesetze-bayern.de/Content/Document/BayFTG/true) | Volltext gelesen; letzte Änderung laut Vollzitat 26.03.2019. |
| Berlin | [Senatsverwaltung](https://www.berlin.de/sen/inneres/buerger-und-staat/verfassungs-und-verwaltungsrecht/artikel.1435639.php), [Kalenderübersicht](https://www.berlin.de/tourismus/infos/1887651-1721039-feiertage-schulferien.html) | Übersicht einschließlich 2027 gelesen; Gesamtgesetz nicht direkt lesbar. |
| Brandenburg | [BRAVORS](https://bravors.brandenburg.de/gesetze/ftg_2015) | Volltext gelesen; letzte Änderung laut Quelle 30.04.2015. |
| Bremen | [Transparenzportal](https://www.transparenz.bremen.de/metainformationen/gesetz-ueber-die-sonn-gedenk-und-feiertage-vom-12-november-1954-296390?asl=bremen203_tpgesetz.c.55340.de&template=20_gp_ifg_meta_detail_d) | Amtlicher Index mit § 2, Gesamtstand 02.09.2025; Direktabruf HTTP 403. |
| Hamburg | [Landesrecht](https://www.landesrecht-hamburg.de/jportal/portal/page/bshaprod.psml?doc.id=jlr-FeiertGHArahmen&doc.origin=bs&doc.part=X&showdoccase=1&st=lr), [Stadtübersicht](https://www.hamburg.de/leben-in-hamburg/ferien-feiertage-termine-378818) | Gesetzesabruf mit Timeout; vollständige amtliche Prüfung für 2027 offen. |
| Hessen | [Innenministerium](https://innen.hessen.de/Buerger-Staat/Feiertage), [Hessenrecht](https://www.rv.hessenrecht.hessen.de/bshe/document/jlr-FeiertGHE1952rahmen) | Listen 2025/2026 gelesen; jüngster Gesetzesstand und vollständige 2027-Prüfung offen. |
| Mecklenburg-Vorpommern | [Landesrecht](https://www.landesrecht-mv.de/bsmv/?query=DOKNR:jlr-FTGMVrahmen) | Nur JavaScript-Hülle; vollständiger aktueller Normstand offen. |
| Niedersachsen | [Innenministerium](https://www.mi.niedersachsen.de/startseite/themen/allgemeine_angelegenheiten_des_inneren/feiertagsrecht/feiertagsgesetz-61491.html), [VORIS](https://voris.wolterskluwer-online.de/browse/document/cite/3d85ff67-f784-39a8-91f6-acf1563ff465) | Wartungsseite beziehungsweise HTTP 402; Normprüfung offen. |
| Nordrhein-Westfalen | [Feiertagsgesetz](https://recht.nrw.de/lrgv/gesetz/01012000-bekanntmachung-der-neufassung-des-gesetzes-ueber-die-sonn-und-feiertage/), [Entwurf 18/14024](https://www.landtag.nrw.de/portal/WWW/dokumentenarchiv/Dokument/MMD18-14024.pdf) | § 2 nur im amtlichen Index; Entwurf gelesen. Gesamtgesetz und Verkündungsstand des Entwurfs nachprüfen. Laut Recherche betrifft der Entwurf Autowaschanlagen, nicht die Feiertagsliste. |
| Rheinland-Pfalz | [Innenministerium](https://mdi.rlp.de/themen/buerger-und-staat/verfassung-und-verwaltung/sonn-und-feiertagsrecht) | Vollständige Liste einschließlich 2027 gelesen; Publikationsdatum nicht ausgewiesen. |
| Saarland | [Landesrecht](https://recht.saarland.de/bssl/document/jlr-FeiertGSL1976rahmen) | Nur JavaScript-Hülle; Normprüfung offen. |
| Sachsen | [REVOSax](https://www.revosax.sachsen.de/vorschrift/3997-SaechsSFG?follow_successor=no) | Volltext gelesen; Änderung vom 23.04.2025, Fassung seit 07.05.2025. |
| Sachsen-Anhalt | [Landesrecht](https://www.landesrecht.sachsen-anhalt.de/jportal/?max=true&psml=bssahprod.psml&quelle=jlink&query=FeiertG+ST), [Statistisches Landesamt](https://statistik.sachsen-anhalt.de/news/news-details/zahl-der-woche-253) | Gesetz nicht vollständig lesbar; Statistik bestätigt nur 2026. |
| Schleswig-Holstein | [Landesrecht](https://www.gesetze-rechtsprechung.sh.juris.de/perma?j=FeiertG_SH) | Timeout; Normprüfung offen. |
| Thüringen | [Landesrecht](https://landesrecht.thueringen.de/jportal/?max=true&psml=bsthueprod.psml&quelle=jlink&query=FeiertG+TH+%C2%A7+7) | Nur JavaScript-Hülle; Normprüfung offen. |

### Beobachtung laufender Vorhaben

Beobachtungsstand vom 2026-10-22; aus diesen Vorhaben werden noch keine zusätzlichen Kernregeln abgeleitet.

| Vorhaben | Beobachtungsbedarf und Fundstelle |
|---|---|
| 12. GWB-Novelle | Verkündung und endgültigen Inhalt prüfen; der recherchierte Stand ist ein Entwurf. [BT-Drs. 21/7865](https://dserver.bundestag.de/btd/21/078/2107865.pdf). |
| Energieeffizienz-Umsetzung | Endgültige Änderungen von VgV, SektVO und KonzVgV nach Verkündung erneut auf Kernbezug prüfen. [BT-Drs. 21/8027, Artikel 3–6](https://dserver.bundestag.de/btd/21/080/2108027.pdf). |
| EU-Verteidigungs-Omnibus | Amtsblattveröffentlichung, konkrete Fristen und deutsche Umsetzung nachprüfen; die Recherche leitet noch keine sicher anzuwendende deutsche Kernfrist für 2027 ab. [Ratsmitteilung vom 09.10.2026](https://www.consilium.europa.eu/en/press/press-releases/2026/10/09/simplification-council-gives-final-green-light-to-new-laws-boosting-defence-industry-and-readiness/), [PE-CONS 46/26](https://data.consilium.europa.eu/doc/document/PE-46-2026-INIT/en/pdf). |
| EU Public Procurement Act | Weiteres Gesetzgebungsverfahren, endgültigen Text und Anwendungstermin beobachten. [COM(2026) 590, insbesondere Artikel 149](https://data.consilium.europa.eu/doc/document/ST-12969-2026-INIT/en/pdf). |

### Umsetzungsprüfung und Referenzvergleich

Prüfungen: `npm test`, `npm run check` und `npm run lizenzen` sind an diesem Stand vor dem Merge (`97a8860`) bestanden, lokal und in der automatischen Prüfung von Pull Request #17.

Die Referenzen für 1.9.0 bleiben als Ausgangsstand erhalten. Der fachliche Vergleich mit 1.9.1 ergibt:

| Referenzvergleich 1.9.0 → 1.9.1 | Ergebnis |
|---|---|
| `referenz-*.txt`, 1.265 Fälle | Alle Termine einschließlich Zeiträume und alle Struktur-Fingerabdrücke unverändert. Alle 1.265 Text-Fingerabdrücke ändern sich, weil jedes Ergebnis den neuen Rechtsstand trägt; bei VOB/A-EU kommen die geänderten Profilhinweise hinzu. |
| `texte-*.txt` | Ausschließlich „Ausgabe 2019 i. d. F. 2023“ durch „Ausgabe 2026“ ersetzt, Veröffentlichungshinweis hinzugefügt und „Juli 2026“ durch „Oktober 2026“ ersetzt. Keine Rechenweg- oder Normzitatänderung. |
| `vorgaben-*.txt` | Sämtliche Vorschlagswerte unverändert; nur Kopfzeile mit Regelversion/Rechtsstandsdatum geändert. |
| `feiertage-*.txt` | Sämtliche Feiertage unverändert; nur Kopfzeile geändert. Dieser Vergleich schließt die dokumentierten rechtlichen Länder-Prüflücken nicht. |
| Excel-Referenz | `sheet1.xml` unterscheidet sich ausschließlich in den Metadatenzellen B12/B13; daraus folgt die neue ZIP-Prüfsumme. Sonstige XML-Teile bleiben unverändert. |
| PDF-Referenz | Neuer Hash für die neuen Metadaten. Die Gegenprobe setzt nur die Metadaten auf 1.9.0/Juli 2026/2026-07-17 zurück und erreicht den unveränderten bisherigen PDF-Hash. |

Die ergänzten Tests decken den VOB/A-Hinweis für alle vier unterstützten Verfahrensarten und seine Ausgabe in Oberfläche, PDF und Excel ab. Weitere Prüffälle betreffen Versionsvergleiche, den Import von 1.9.0 und den Altershinweis der App ab 2027-10-23.

### Nächste Prüfung und Abschlussstatus

- **Nächste reguläre Regelprüfung spätestens am 2027-01-22** entsprechend dem vierteljährlichen Rhythmus des Pflegekonzepts.
- **Feiertage 2027:** die offenen Länderfragen bis spätestens 2026-12-31 nachprüfen (jährliche Feiertagsprüfung im vierten Quartal nach dem Pflegekonzept).
- **Gezielte Nachprüfung** der offenen UVgO-Länderfragen und des fehlenden Volltextabrufs zu § 193 BGB spätestens mit der nächsten Regelprüfung; bis dahin gelten diese Punkte als offen, nicht als erledigt.
- Den Geltungsbeginn der VOB/A-EU-Änderung beim nächsten erfolgreichen amtlichen Abruf der Änderungsverordnung oder des Ministerialerlasses unabhängig nachbestätigen und hier ergänzen.
- Neue Gesetzesänderungen oder konkrete Fehlerhinweise lösen nach dem Pflegekonzept unabhängig vom Quartalstermin eine anlassbezogene Prüfung aus.
- Die bestehende fehlende Abbildung der Dringlichkeitsausnahme nach § 19 EU Abs. 3 Nr. 1 sowie die [Text- und Modellgrenzen](normabgleich-vob-a-2026.md#unveränderte-besonderheiten-und-offene-fachpunkte) gesondert bewerten.
- Textfreigabe und Kreuz-Review am 2026-10-22 erledigt. Die Pakete 0.1.1 sind am 2026-10-22 veröffentlicht, die App-Fassung 1.1.0 mit der Regelversion 1.9.1 am 2026-11-07 bei Google Play. Die übrigen Veröffentlichungen (Website, F-Droid) mit Datum nachtragen; bis dahin ist die fachliche Änderung kanalübergreifend noch nicht abgeschlossen.
