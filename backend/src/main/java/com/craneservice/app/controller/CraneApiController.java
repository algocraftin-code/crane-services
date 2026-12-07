package com.craneservice.app.controller;

import com.craneservice.app.entity.*;
import com.craneservice.app.repository.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CraneApiController {
    private final CraneRepository craneRepo;
    private final QuoteRequestRepository quoteRepo;

    @GetMapping("/cranes")
    public List<Crane> getAllCranes() { return craneRepo.findAll(); }

    @PostMapping("/cranes")
    public Crane addCrane(@RequestBody Crane crane) { return craneRepo.save(crane); }

    @DeleteMapping("/cranes/{id}")
    public void deleteCrane(@PathVariable Long id) { craneRepo.deleteById(id); }

    @PostMapping("/quotes")
    public QuoteRequest submitQuote(@Valid @RequestBody QuoteRequest quote) { return quoteRepo.save(quote); }

    @GetMapping("/quotes")
    public List<QuoteRequest> getAllQuotes() { return quoteRepo.findAll(); }

    @PatchMapping("/quotes/{id}/status")
    public QuoteRequest updateStatus(@PathVariable Long id, @RequestParam String status) {
        QuoteRequest q = quoteRepo.findById(id).orElseThrow();
        q.setStatus(status);
        return quoteRepo.save(q);
    }
}
