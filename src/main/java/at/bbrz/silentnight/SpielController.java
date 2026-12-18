package at.bbrz.silentnight;

import java.util.Arrays;
import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.annotation.SessionScope;

@RestController
@SessionScope
@RequestMapping("/api/spiel")
public class SpielController {
    private final SpielEngine engine;
    private final WeihnachtsService regeln;
    private Spiel spiel = Spiel.start();

    public SpielController(SpielEngine engine, WeihnachtsService regeln) {
        this.engine = engine;
        this.regeln = regeln;
    }

    public record Antwort(Spiel spiel, Ort ziel, List<Integer> grenzen) {}

    @GetMapping
    public synchronized Antwort stand() {
        return new Antwort(spiel, spiel.ziel(), Arrays.stream(Ort.values()).map(Ort::grenze).toList());
    }

    @PostMapping("/neu")
    public synchronized Antwort neu() {
        spiel = Spiel.start();
        return stand();
    }

    @PostMapping("/zug/{aktion}")
    public synchronized Antwort zug(@PathVariable Aktion aktion) {
        spiel = engine.zug(spiel, aktion);
        return stand();
    }

    @PostMapping("/auto")
    public synchronized Antwort auto() {
        // TODO 6: Lass den WeihnachtsService die Aktion für den aktuellen
        // Spielstand wählen. Führe sie wie einen manuellen Zug aus.
        return zug(Aktion.RENNEN);
    }
}
