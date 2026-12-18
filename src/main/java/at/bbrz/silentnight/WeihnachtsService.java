package at.bbrz.silentnight;

import org.springframework.stereotype.Service;

@Service
public class WeihnachtsService {

    // TODO 1: Schleichen macht +1 Lärm, Rennen +3. Der bisherige Lärm bleibt.
    // Zurzeit trägt Santa Skischuhe. Sogar beim Schleichen ...
    public int schrittLaerm(int bisher, Aktion aktion) {
        return bisher + 3;
    }

    // TODO 2: Eine Minute still stehen senkt den Lärm um 3, mindestens auf 0.
    public int nachWarten(int bisher) {
        return bisher;
    }

    // TODO 3: Ein Keks hilft nur auf dem Weg zu Hund oder Katze.
    // Prüfe auch den Vorrat. Bewegung und Verbrauch übernimmt die SpielEngine.
    public boolean darfFuettern(Spiel spiel) {
        return false;
    }

    // TODO 4: Das Geschenk darf nur einmal und nur am Baum abgelegt werden.
    public boolean darfAblegen(Spiel spiel) {
        return false;
    }

    // TODO 5: Wann hat Santa seine Mission erfüllt?
    // Die Engine prüft vorher schon Lärm und Zeit.
    public boolean missionErfuellt(Ort ort, boolean geliefert) {
        return false;
    }

    // TODO 7: Entwickle deine eigene Strategie. Die Methode entscheidet für EINEN Zug.
    public Aktion autopilot(Spiel spiel) {
        return Aktion.RENNEN;
    }
}
