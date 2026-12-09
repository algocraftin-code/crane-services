package com.craneservice.app.security;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** Issues and verifies short-lived HMAC-SHA256 bearer tokens for admin endpoints. */
@Component
public class AdminTokenService {

    private static final long TTL_SECONDS = 86_400; // 24 hours
    private final byte[] secretBytes;

    public AdminTokenService(@Value("${app.admin.token-secret:}") String configuredSecret) {
        if (configuredSecret != null && configuredSecret.trim().length() >= 16) {
            this.secretBytes = configuredSecret.trim().getBytes(StandardCharsets.UTF_8);
        } else {
            byte[] generated = new byte[32];
            new SecureRandom().nextBytes(generated);
            this.secretBytes = generated;
        }
    }

    public String issueToken(String username) {
        long expiresAt = Instant.now().getEpochSecond() + TTL_SECONDS;
        String payload = username + ":" + expiresAt;
        String encodedPayload = Base64.getUrlEncoder().withoutPadding()
                .encodeToString(payload.getBytes(StandardCharsets.UTF_8));
        String signature = sign(encodedPayload);
        return encodedPayload + "." + signature;
    }

    public boolean isValid(String token) {
        if (token == null || token.isBlank()) {
            return false;
        }
        String[] parts = token.split("\\.", 2);
        if (parts.length != 2) {
            return false;
        }
        String expectedSig = sign(parts[0]);
        if (!MessageDigest.isEqual(
                expectedSig.getBytes(StandardCharsets.UTF_8),
                parts[1].getBytes(StandardCharsets.UTF_8))) {
            return false;
        }
        try {
            String decoded = new String(Base64.getUrlDecoder().decode(parts[0]), StandardCharsets.UTF_8);
            String[] fields = decoded.split(":", 2);
            if (fields.length != 2) {
                return false;
            }
            long expiresAt = Long.parseLong(fields[1]);
            return Instant.now().getEpochSecond() < expiresAt;
        } catch (IllegalArgumentException ex) {
            return false;
        }
    }

    private String sign(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secretBytes, "HmacSHA256"));
            byte[] raw = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(raw);
        } catch (Exception ex) {
            throw new IllegalStateException("Unable to compute token signature", ex);
        }
    }
}
