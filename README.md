# Silent Night · Bloß niemanden aufwecken!

Es ist 23:36 Uhr. Santa steckt im Kamin und hat noch genau ein Geschenk im Sack.
Bis Mitternacht muss er zum Baum und wieder zurück. Leider trägt er Skischuhe.

## Dein Auftrag

In `src/main/java/at/bbrz/silentnight/` findest du den **WeihnachtsService**. Dort stehen fast alle TODOs. Beginne mit Aufgabe 1. Nach jeder Änderung speicherst du, startest die Java-Anwendung neu und lädst die Seite neu. **R** beginnt eine neue Partie mit dem aktuell laufenden Code.

Die Uhr läuft nur bei gültigen Zügen. Du startest mit zwei Keksen und 24 Minuten. Am Bildschirm siehst du das nächste Ziel und seine Lärmgrenze. Schon **bei Gleichstand** geht der Alarm los.

| Hinweg | Kamin | Katze | Kind | Hund | Oma | Baum |
| --- | --- | --- | --- | --- | --- | --- |
| Alarm ab | 8 | 4 | 5 | 3 | 5 | 8 |

Am Baum legst du das Geschenk ab. Dann geht es in umgekehrter Reihenfolge zurück. Du kannst direkt im Browser spielen oder die Tasten 1 bis 5 verwenden. Das Fragezeichen öffnet die Spielhilfe.

| Aufgabe | Was soll dein Java-Code entscheiden? | Probiere es aus |
| --- | --- | --- |
| 1 · Schritte | Beim Schleichen (1) kommt 1 Lärm dazu, beim Rennen (2) kommen 3 dazu. | Zweimal schleichen. Du stehst jetzt beim Kind mit 2 Lärm. |
| 2 · Warten | Warten (3) baut 3 Lärm ab. Unter 0 geht es nicht. | Warte beim Kind und schleiche zum Hund. |
| 3 · Kekse | Ein Keks (4) funktioniert bei einem Vorrat über 0 und nur, wenn als Nächstes Katze oder Hund kommt.
| 4 · Bescherung | Ablegen (5) geht nur am Baum, solange das Geschenk noch im Sack ist. | Lege es ab. Wohin führt jetzt der nächste Schritt? |
| 5 · Sieg | Santa muss mit abgelegtem Geschenk am Kamin ankommen. | Spiele eine ganze Runde. Schaffst du es vor oder genau um Mitternacht? |

Die `SpielEngine` kümmert sich schon um Bewegung, Alarm, Zeit und Verbrauch. Schleichen kostet zwei Minuten, jede andere Aktion eine. Der Keks bringt dich direkt zum Tier und senkt den Lärm auf 0. Geschenkpapier raschelt und erhöht den Lärm um 1.