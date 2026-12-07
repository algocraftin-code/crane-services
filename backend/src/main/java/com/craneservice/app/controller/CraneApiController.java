package com.craneservice.app.controller;

import com.craneservice.app.entity.Crane;
import com.craneservice.app.entity.QuoteRequest;
import com.craneservice.app.service.CraneFleetService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CraneApiController {

    private final CraneFleetService fleetService;

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of("status", "UP", "service", "crane-dispatch-api");
    }

    @GetMapping("/cranes")
    public List<Crane> getAllCranes() {
        return fleetService.listCranes();
    }

    @PostMapping("/cranes")
    @ResponseStatus(HttpStatus.CREATED)
    public Crane addCrane(@Valid @RequestBody Crane crane) {
        return fleetService.registerCrane(crane);
    }

    @PatchMapping("/cranes/{id}/status")
    public Crane updateCraneStatus(@PathVariable Long id, @RequestParam String status) {
        return fleetService.updateCraneStatus(id, status);
    }

    @DeleteMapping("/cranes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCrane(@PathVariable Long id) {
        fleetService.deleteCrane(id);
    }

    @PostMapping("/quotes")
    @ResponseStatus(HttpStatus.CREATED)
    public QuoteRequest submitQuote(@Valid @RequestBody QuoteRequest quote) {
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
