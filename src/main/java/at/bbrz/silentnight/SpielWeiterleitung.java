package at.bbrz.silentnight;

import java.io.IOException;
import java.net.HttpCookie;
import java.net.InetAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.annotation.SessionScope;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

// Für die ursprünglichen Schülerprojekte ohne CORS. Nur der lokale Browser
// darf die vier Spielaufrufe weiterleiten. Die Cookies bleiben pro Ziel getrennt.
@RestController
@SessionScope
public class SpielWeiterleitung {
    private static final HttpClient CLIENT = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(3)).build();
    private static final Set<String> LOKAL = Set.of("localhost", "127.0.0.1", "[::1]", "::1");
    private final Map<URI, String> sitzungen = new HashMap<>();
    private final JsonMapper json;

    public SpielWeiterleitung(JsonMapper json) {
        this.json = json;
    }

    @PostMapping("/api/gast/{befehl}")
    public synchronized SpielController.Antwort weiterleiten(HttpServletRequest request,
            @RequestHeader("X-Spielserver") URI basis, @PathVariable String befehl)
            throws InterruptedException {
        if (!LOKAL.contains(request.getServerName()) || !istLokal(request.getRemoteAddr())
                || request.getHeader("Forwarded") != null || request.getHeader("X-Forwarded-For") != null) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }
        if (basis.getHost() == null || !basis.isAbsolute() || !Set.of("http", "https").contains(basis.getScheme())
                || basis.getPort() > 65535
                || basis.getUserInfo() != null || basis.getQuery() != null || basis.getFragment() != null
                || !basis.getRawPath().matches("(/[A-Za-z0-9._~-]+)*") || !basis.equals(basis.normalize())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        try {
            String pfad = switch (befehl) {
                case "stand" -> "";
                case "neu", "auto" -> "/" + befehl;
                default -> "/zug/" + Aktion.valueOf(befehl).name();
            };
            var aufruf = HttpRequest.newBuilder(URI.create(basis + "/api/spiel" + pfad))
                    .timeout(Duration.ofSeconds(6)).header("Accept", "application/json");
            if (!pfad.isEmpty()) aufruf.POST(HttpRequest.BodyPublishers.noBody());
            if (sitzungen.containsKey(basis)) aufruf.header("Cookie", "JSESSIONID=" + sitzungen.get(basis));
            var antwort = CLIENT.send(aufruf.build(), HttpResponse.BodyHandlers.ofByteArray());
            if (antwort.statusCode() != 200) throw new ResponseStatusException(HttpStatus.BAD_GATEWAY);
            var stand = json.readValue(antwort.body(), SpielController.Antwort.class);
            for (String cookie : antwort.headers().allValues("Set-Cookie")) {
                for (var eintrag : HttpCookie.parse(cookie)) {
                    if ("JSESSIONID".equals(eintrag.getName())) sitzungen.put(basis, eintrag.getValue());
                }
            }
            return stand;
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ungültiger Spielaufruf", e);
        } catch (IOException | JacksonException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Spielserver nicht erreichbar", e);
        }
    }

    private boolean istLokal(String adresse) {
        try {
            return InetAddress.getByName(adresse).isLoopbackAddress();
        } catch (IOException e) {
            return false;
        }
    }
}
