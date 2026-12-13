# NTL-Labor · Erprobungsstand

Nach npm install und npm run dev auf der Startseite „NTL · Versuchslabor“ öffnen. Direkteinstieg über app.html?labor=MAS%201.1. Die URL eines Lernwegs kann als Klassenlink dienen. Keine Kürzel in URLs eintragen.

## Datenstand 12.12.2026

103 Einträge aus den Herstellerlisten für P9901-4D, P9902-5M und P9902-5P. catalog.json enthält die verlinkten Materialblätter, erkannte Kastenkennungen, Artikelzeilen und Gerätezahlen in der Reihenfolge Netzgerät, Messgerät. Automatische Texterkennung aus der PDF-Textebene kann Zubehör oder Varianten übersehen. Eine Null bedeutet keine erkannte Angabe. Immer mit der aktuellen Stückliste vergleichen. Die Kapazität ist eine Obergrenze für einen einzelnen Versuch. Reservierungen werden nicht synchronisiert.

## Unterricht

Zuordnung anhand Kapitel 3, insbesondere S. 44–45, 60–65 und Kompetenz P3-KOMP-025. Lernziele des Piloten sind eine Vermutung formulieren, Pole unterscheiden, vier Beobachtungen vergleichen und einen Polwechsel begründen. MAS 1.1 ist eine eigene Variante mit zwei Rundstabmagneten P3410-1K. Vor Ort Polmarkierung prüfen. Das NTL-Blatt listet einen Magneten, Kompass und Büroklammern. Elektrik nur nach fachlicher Kontrolle des realen Aufbaus durch die Lehrkraft. ELS 6.1 als Vorführung planen. Zeiten sind Schätzungen. Aufbau, Material, Dauer und Hinweise nach dem ersten Durchgang dokumentieren.

## Grenzen

Die lokale Fassung ist ein Übungsangebot. Gruppenstände sind am Gerät zugänglich, exportierbar und veränderbar. Vornamen oder Kürzel verwenden. Keine vertraulichen Angaben eingeben. Die letzte Gruppe wird im Browser vorgemerkt. JSON enthält Gruppenangaben zum Versuch und Antworten ohne Einzelcheck. Ein PDF pro Gruppe mit Rollen und gemeinsamer Antwort erstellen und in Classroom übergeben. Nach Abschluss löschen. Ohne Netz sind externe NTL-Blätter nicht verfügbar. Auf GitHub verweisen die Materialkarten und die erst auf Wunsch angezeigten Lösungen auf die externen Produkt- und Aufbaufotos von NTL. Die Abschnittsuhr ist pausierbar. Der Magnetversuch benötigt keine Freigabebestätigung.

Für zentrale Abgaben vorab schulischen Betreiber, Authentifizierung, Datenschutz, Aufbewahrung und Zuständigkeit festlegen. Danach getrennte Rollen, serverseitig kontrollierte Klassen- und Gruppenzugehörigkeit, versionierte Eingänge, Wiederholschutz und Löschung mit Testkonten prüfen. Keine echten Schülerdaten in Git. Aktuell kein Backend.

## Schulvariante V3

Alle neun elektrischen Lernwege nutzen das P3130-3M, den P3910-1J und einen Leitungssatz. Die Materialplanung rechnet je Gruppe ein Netzgerät. Die Herstellerlisten und Fotos bleiben als Originale erhalten. Für die neuen Varianten den Aufbau vor Ort prüfen, insbesondere die getrennten Anschlüsse an Mess- und Prüflücken. ELS 1.1, 1.3, 1.6 und 1.7 übernehmen 1,2 V DC von der früheren Quelle. Für ELS 2.1.1 sind 1, 2 und 3 V als didaktische Auswahl innerhalb des Herstellerbereichs vorgesehen. Nur nach Prüfung des realen Lastwiderstands verwenden. ELS 2.6 und 2.9 verwenden 6 V DC, ELS 6.1 3 V DC und ELS 6.2 9 V DC. Die übrigen Katalogeinträge bleiben unveränderte Herstellerreferenzen.

Die Abschnittszeiten ersetzen den Gesamtcountdown. Die Zuteilung wird beim ersten Start eines Versuchs gespeichert und beim Fortsetzen wiederverwendet. V3 trennt wegen der Materialänderungen die Versuchsdaten von älteren Ständen.

## V4 · Aufbau und Messgerät

Acht Lernwege zeigen die NTL-Vorlage sofort. MAS 1.1 und ELS 1.1 behalten eine aufrufbare Lösung. Die farbigen Symbole in Guide.tsx verbinden Rollen und Stationen. Die öffentliche Oberfläche nutzt eine schematische VC155-Anzeige. Die lokale Einzelfassung ergänzt das bereitgestellte Foto über das Meta-Element lab-meter. Die gelbe Markierung stellt die gewünschte Schalterstellung dar.

Grundlage für die Bedienung ist die VOLTCRAFT-Bedienungsanleitung VC155, Bestellnummer 124456, Abschnitte Gleichspannungs- und Gleichstrommessung. Für den 10-A-Anschluss gilt in der Übung der strengere Gehäuseaufdruck. ELS 2.1.1 und ELS 6.1 bleiben Vorführungen. Der Strommessbereich 200m ist nur nach Prüfung des maximalen Stroms einschließlich Einschaltspitze vorgesehen.

## V5 · Proben und Magnetismus

ELS 1.7 verwendet sieben Proben aus P3325-1A und fünf Vergleichsproben aus P3325-2A. Vorab nur je ein Stück Zn, Cu, Fe, Me und einen Kohlestab ausgeben. Bleiplatten bleiben bei der Lehrkraft. Die Glühlampe muss mit Kupfer als Kontrolle erkennbar leuchten. Helligkeit und fachliche Einordnung werden getrennt erfasst. Der alte Lernstand von ELS 1.7 ist wegen geänderter Zeilen getrennt.

Die sechs neuen Magnetismus-Lernwege in experiments.ts sind eigene Unterrichtsvorschläge zu den NTL-Materiallisten. Vor dem Unterricht tatsächliche Polmarkierung, Sondenausrichtung und Funktion der Modellteile prüfen. Die Schrift enthält ein ergänztes Gleichspannungssymbol für die PDF-Ausgabe.

## V6 · Magnetismus und Energiewandlung

25 Lernwege zu 103 Originaleinträgen. Der zusätzliche Schulversuch 6.2 übernimmt das Materialfoto von ELS 6.2, hat eine eigene ID und untersucht die schaltbare Magnetwirkung. Die neuen Unterrichtsentwürfe stehen in fields.ts. Die Angaben zum Zeitbedarf sind Schätzungen. Relais und Motor vor der Stunde aufbauen und mechanisch prüfen. Beim Relais je zwei getrennte Versorgungen einplanen.

MAS 1.5, 2.1, 3.4 sind Gruppenaufträge. Die Lehrkraft führt Elektromagnet, Relais, Motor und Transformator vor. Beim Transformator ist die rote Spule mit 1 600 Windungen als Eingang gewählt. Messgeräte am VC155 gemäß Herstelleranleitung im Wechselspannungsbereich 200 V~ für die hier verwendete Kleinspannung einstellen. Für ELS 8.1 und 8.2 ist kein Netzgerät vorgesehen. Der 2000m-V⎓-Bereich dient der qualitativen Anzeige langsamer Änderungen, nicht einer Effektivwertmessung. Wiederholungen und fehlende Anzeige dokumentieren. Eine unabhängige Prüfung der Materialien und Versuchsgrenzen am konkreten Schulgerät ist noch offen.

Quellen sind die Materialblätter in catalog.json und die VC155-Anleitung, technische Daten zu Gleichspannung und Wechselspannung. Browserprüfung mit fiktiven Angaben und dem Messwertpaar 3 V und 1,5 V ist keine praktische Messung.
