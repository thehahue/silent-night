package at.bbrz.silentnight;

import org.junit.jupiter.api.Test;

import static at.bbrz.silentnight.Spiel.Status.*;
import static org.junit.jupiter.api.Assertions.*;

// Freiwillige Lernkontrolle. Diese Tests sind im Starter absichtlich noch rot.
// Führe eine einzelne Methode in der IDE oder alle mit ./mvnw -Dtest=MissionCheck test aus.
class MissionCheck {
    private final WeihnachtsService service = new WeihnachtsService();
    private final SpielEngine engine = new SpielEngine(service);

    @Test
    void aufgabe1Schritte() {
        assertEquals(3, service.schrittLaerm(2, Aktion.SCHLEICHEN));
        assertEquals(5, service.schrittLaerm(2, Aktion.RENNEN));
    }

    @Test
    void aufgabe2Warten() {
        assertEquals(0, service.nachWarten(1));
        assertEquals(2, service.nachWarten(5));
    }

    @Test
    void aufgabe3Kekse() {
        assertTrue(service.darfFuettern(Spiel.start()));
        assertTrue(service.darfFuettern(new Spiel(Ort.OMA, 1, 10, 1, true, LAEUFT, "", null)));
        assertFalse(service.darfFuettern(new Spiel(Ort.KIND, 0, 10, 0, false, LAEUFT, "", null)));
        assertFalse(service.darfFuettern(new Spiel(Ort.KATZE, 0, 10, 1, false, LAEUFT, "", null)));
    }

    @Test
    void aufgabe4Geschenk() {
        assertFalse(service.darfAblegen(Spiel.start()));
        assertTrue(service.darfAblegen(new Spiel(Ort.BAUM, 0, 10, 1, false, LAEUFT, "", null)));
        assertFalse(service.darfAblegen(new Spiel(Ort.BAUM, 0, 10, 1, true, LAEUFT, "", null)));
    }

    @Test
    void aufgabe5Sieg() {
        assertFalse(service.missionErfuellt(Ort.KAMIN, false));
        assertFalse(service.missionErfuellt(Ort.BAUM, true));
        assertTrue(service.missionErfuellt(Ort.KAMIN, true));
        for (int zeit = 1; zeit <= 2; zeit++) {
            Spiel letzterSchritt = new Spiel(Ort.KATZE, 0, zeit, 0, true, LAEUFT, "", null);
            assertEquals(zeit == 2 ? GEWONNEN : ZU_SPAET,
                    engine.zug(letzterSchritt, Aktion.SCHLEICHEN).status());
        }
    }

    @Test
    void aufgabe6Und7Autopilot() {
        SpielController controller = new SpielController(engine, service);
        Spiel spiel = controller.neu().spiel();
        for (int i = 0; i < 24 && spiel.status() == LAEUFT; i++) {
            spiel = controller.auto().spiel();
        }
        assertEquals(GEWONNEN, spiel.status(), spiel.meldung());
    }
}
