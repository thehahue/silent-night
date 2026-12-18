package at.bbrz.silentnight;

// Die Reihenfolge entspricht dem Weg durchs Haus.
public enum Ort {
    KAMIN(8), KATZE(4), KIND(5), HUND(3), OMA(5), BAUM(8);

    private final int grenze;

    Ort(int grenze) {
        this.grenze = grenze;
    }

    public int grenze() {
        return grenze;
    }
}
