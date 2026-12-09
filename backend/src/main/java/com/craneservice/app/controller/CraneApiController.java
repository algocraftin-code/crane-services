package com.craneservice.app.controller;

import com.craneservice.app.common.error.BadRequestException;
import com.craneservice.app.dto.AdminLoginRequest;
import com.craneservice.app.dto.CreateCraneRequest;
import com.craneservice.app.dto.CreateQuoteRequest;
import com.craneservice.app.entity.Crane;
import com.craneservice.app.entity.QuoteRequest;
import com.craneservice.app.security.AdminTokenService;
import com.craneservice.app.service.CraneFleetService;
import jakarta.validation.Valid;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class CraneApiController {

    private final CraneFleetService fleetService;
    private final AdminTokenService tokenService;

    @Value("${app.admin.username:admin}")
    private String adminUsername;

    @Value("${app.admin.password:admin123}")
    private String adminPassword;

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of("status", "UP", "service", "crane-dispatch-api");
    }

    @PostMapping("/admin/login")
    public ResponseEntity<Map<String, String>> adminLogin(@Valid @RequestBody AdminLoginRequest req) {
        boolean userMatch = MessageDigest.isEqual(
                req.username().trim().getBytes(StandardCharsets.UTF_8),
                adminUsername.getBytes(StandardCharsets.UTF_8));
        boolean passMatch = MessageDigest.isEqual(
                req.password().getBytes(StandardCharsets.UTF_8),
                adminPassword.getBytes(StandardCharsets.UTF_8));
        if (!userMatch || !passMatch) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid admin credentials"));
        }
        return ResponseEntity.ok(Map.of(
                "token", tokenService.issueToken(adminUsername),
                "username", adminUsername));
    }

    @GetMapping("/cranes")
    public List<Crane> getAllCranes() {
        return fleetService.listCranes();
    }

    @PostMapping("/cranes")
    @ResponseStatus(HttpStatus.CREATED)
    public Crane addCrane(@Valid @RequestBody CreateCraneRequest crane) {
        return fleetService.registerCrane(crane);
    }

    @PatchMapping("/cranes/{id}/status")
    public Crane updateCraneStatus(@PathVariable Long id, @RequestParam String status) {
        return fleetService.updateCraneStatus(id, status);
    }

    @PatchMapping("/cranes/{id}/image")
    public Crane updateCraneImage(@PathVariable Long id, @RequestBody Map<String, String> body) {
        if (body == null || !body.containsKey("imageUrl")) {
            throw new BadRequestException("imageUrl is required");
        }
        return fleetService.updateCraneImage(id, body.get("imageUrl"));
    }

    @DeleteMapping("/cranes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCrane(@PathVariable Long id) {
        fleetService.deleteCrane(id);
    }

    @PostMapping("/quotes")
    @ResponseStatus(HttpStatus.CREATED)
    public QuoteRequest submitQuote(@Valid @RequestBody CreateQuoteRequest quote) {
        return fleetService.submitQuote(quote);
    }

    @GetMapping("/quotes")
    public List<QuoteRequest> getAllQuotes() {
        return fleetService.listQuotes();
    }

    @PatchMapping("/quotes/{id}/status")
    public QuoteRequest updateStatus(@PathVariable Long id, @RequestParam String status) {
        return fleetService.updateQuoteStatus(id, status);
    }
}
