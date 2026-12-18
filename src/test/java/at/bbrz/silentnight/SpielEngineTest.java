package at.bbrz.silentnight;

import org.junit.jupiter.api.Test;

import static at.bbrz.silentnight.Spiel.Status.*;
import static org.junit.jupiter.api.Assertions.*;

class SpielEngineTest {
    private final SpielEngine engine = new SpielEngine(new WeihnachtsService());

    @Test
    void aufDemRueckwegKehrtSichDieRichtungUm() {
        assertEquals(Ort.KATZE, Spiel.start().ziel());
        Spiel zurueck = new Spiel(Ort.KIND, 0, 10, 0, true, LAEUFT, "", null);
        assertEquals(Ort.KATZE, zurueck.ziel());
    }

    @Test
    void aufDerLaermgrenzeWachtDieKatzeAuf() {
        Spiel laut = new Spiel(Ort.KAMIN, 1, 21, 2, false, LAEUFT, "", null);
        Spiel ende = engine.zug(laut, Aktion.RENNEN);
        assertEquals(ENTDECKT, ende.status());
        assertEquals(ende, engine.zug(ende, Aktion.WARTEN));
    }

    @Test
    void mitternachtBeendetDieRunde() {
        Spiel knapp = new Spiel(Ort.KAMIN, 0, 1, 2, false, LAEUFT, "", null);
        assertEquals(ZU_SPAET, engine.zug(knapp, Aktion.WARTEN).status());
    }
}
