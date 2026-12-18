package at.bbrz.silentnight;

public record Spiel(Ort ort, int laerm, int minuten, int kekse, boolean geliefert,
                    Status status, String meldung, Aktion aktion) {

    public enum Status { LAEUFT, ENTDECKT, ZU_SPAET, GEWONNEN }

    public static Spiel start() {
        return new Spiel(Ort.KAMIN, 0, 24, 2, false, Status.LAEUFT,
                "Leg das Geschenk unter den Baum und schleich zurück zum Kamin!", null);
    }

    public Ort ziel() {
        int schritt = geliefert ? -1 : 1;
        int index = Math.clamp(ort.ordinal() + schritt, 0, Ort.values().length - 1);
        return Ort.values()[index];
    }
}
