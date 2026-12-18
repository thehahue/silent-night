package at.bbrz.silentnight;

import org.springframework.stereotype.Service;

import static at.bbrz.silentnight.Spiel.Status.*;

@Service
public class SpielEngine {
    private final WeihnachtsService regeln;

    public SpielEngine(WeihnachtsService regeln) {
        this.regeln = regeln;
    }

    public Spiel zug(Spiel spiel, Aktion aktion) {
        if (spiel.status() != LAEUFT) {
            return spiel;
        }

        Ort ort = spiel.ort();
        int minuten = spiel.minuten() - 1;
        int laerm = spiel.laerm();
        int kekse = spiel.kekse();
        boolean geliefert = spiel.geliefert();
        String text;

        switch (aktion) {
            case SCHLEICHEN, RENNEN -> {
                if (ort == spiel.ziel()) {
                    return hinweis(spiel, geliefert ? "Zurück am Kamin. Wo bleibt der Schlitten?"
                            : "Hier steht der Baum. Zeit für die Bescherung!");
                }
                ort = spiel.ziel();
                laerm = regeln.schrittLaerm(laerm, aktion);
                if (aktion == Aktion.SCHLEICHEN) {
                    minuten--;
                }
                text = switch (ort) {
                    case KATZE -> "Minka schnurrt. Santa hält die Luft an.";
                    case KIND -> "Leni murmelt im Schlaf. „Noch fünf Minuten …“";
                    case HUND -> "Brunos Nase zuckt. Die Gummiente bleibt still.";
                    case OMA -> "Oma schnarcht im Dreivierteltakt.";
                    case BAUM -> "Am Baum! Jetzt fehlt nur noch das Geschenk.";
                    case KAMIN -> "Zurück am Kamin. Wo bleibt der Schlitten?";
                };
            }
            case WARTEN -> {
                laerm = regeln.nachWarten(laerm);
                text = laerm < spiel.laerm() ? "Pssst … es wird wieder still." : "Santa übt sich in Geduld.";
            }
            case KEKS -> {
                if (!regeln.darfFuettern(spiel)) {
                    return hinweis(spiel, "Kein Keks für diesen Schritt. Nur Katze und Hund naschen gern.");
                }
                ort = spiel.ziel();
                kekse--;
                laerm = 0;
                text = ort == Ort.HUND ? "Bruno träumt von Vanillekipferln." : "Minka lässt dich für einen Keks vorbei.";
            }
            case ABLEGEN -> {
                if (!regeln.darfAblegen(spiel)) {
                    return hinweis(spiel, geliefert ? "Der Sack ist schon leer!" : "Das Geschenk steckt noch im Sack fest!");
                }
                geliefert = true;
                laerm++;
                text = "Geschenk geliefert! Jetzt leise zurück zum Kamin.";
            }
            default -> throw new IllegalArgumentException("Unbekannte Aktion");
        }

        Spiel.Status status = LAEUFT;
        if (laerm >= ort.grenze()) {
            status = ENTDECKT;
            text = switch (ort) {
                case KATZE -> "Minka faucht. Bruno bellt. Oma holt das Nudelholz!";
                case KIND -> "„Mama! Da ist ein Mann mit einem Sack!“";
                case HUND -> "QUIETSCH! Bruno bellt den ganzen Ort wach.";
                case OMA -> "Oma war nie wirklich eingeschlafen.";
                case BAUM -> "Eine Kugel fällt. Der Baum kippt. Frohe Bescherung!";
                case KAMIN -> "Der halbe Kamin kommt mit. Alle sind wach!";
            };
        } else if (minuten >= 0 && regeln.missionErfuellt(ort, geliefert)) {
            status = GEWONNEN;
            text = "Geschenk geliefert und alle schlafen noch. Ho, ho, ho!";
        } else if (minuten <= 0) {
            status = ZU_SPAET;
            text = "Mitternacht! Die Rentiere sind ohne dich losgeflogen.";
        }
        return new Spiel(ort, laerm, Math.max(0, minuten), kekse, geliefert, status, text, aktion);
    }

    private Spiel hinweis(Spiel s, String text) {
        return new Spiel(s.ort(), s.laerm(), s.minuten(), s.kekse(), s.geliefert(), LAEUFT, text, null);
    }
}
