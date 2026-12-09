package com.craneservice.app.service;

import com.craneservice.app.common.error.BadRequestException;
import com.craneservice.app.common.error.NotFoundException;
import com.craneservice.app.dto.CreateCraneRequest;
import com.craneservice.app.dto.CreateQuoteRequest;
import com.craneservice.app.entity.Crane;
import com.craneservice.app.entity.QuoteRequest;
import com.craneservice.app.repository.CraneRepository;
import com.craneservice.app.repository.QuoteRequestRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Domain service managing crane fleet inventory and customer dispatch quotations. */
@Service
@RequiredArgsConstructor
public class CraneFleetService {

    private static final Set<String> ALLOWED_CRANE_STATUSES = Set.of("AVAILABLE", "ON_DUTY", "MAINTENANCE");
    private static final Set<String> ALLOWED_QUOTE_STATUSES = Set.of("NEW", "CONTACTED", "QUOTED", "CLOSED");

    private final CraneRepository craneRepo;
    private final QuoteRequestRepository quoteRepo;

    public List<Crane> listCranes() {
        return craneRepo.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    @Transactional
    public Crane registerCrane(CreateCraneRequest req) {
        String normalizedStatus = (req.status() == null || req.status().isBlank())
                ? "AVAILABLE"
                : req.status().trim().toUpperCase();
        if (!ALLOWED_CRANE_STATUSES.contains(normalizedStatus)) {
            throw new BadRequestException("Unsupported crane status: " + req.status());
        }

        Crane crane = new Crane();
        crane.setModelName(req.modelName().trim());
        crane.setType(req.type().trim().toUpperCase());
        crane.setCapacity(req.capacity().trim());
        crane.setBoomLength(req.boomLength() != null ? req.boomLength().trim() : null);
        crane.setStatus(normalizedStatus);
        crane.setDescription(req.description() != null ? req.description().trim() : null);
        crane.setImageUrl(req.imageUrl() != null ? req.imageUrl().trim() : null);
        return craneRepo.save(crane);
    }

    @Transactional
    public Crane updateCraneStatus(Long id, String status) {
        String normalized = status == null ? "" : status.trim().toUpperCase();
        if (!ALLOWED_CRANE_STATUSES.contains(normalized)) {
            throw new BadRequestException("Unsupported crane status: " + status);
        }
        Crane crane = craneRepo.findById(id)
                .orElseThrow(() -> new NotFoundException("Crane not found with id: " + id));
        crane.setStatus(normalized);
        return craneRepo.save(crane);
    }

    @Transactional
    public Crane updateCraneImage(Long id, String imageUrl) {
        if (imageUrl == null || imageUrl.isBlank()) {
            throw new BadRequestException("Image URL is required");
        }
        Crane crane = craneRepo.findById(id)
                .orElseThrow(() -> new NotFoundException("Crane not found with id: " + id));
        crane.setImageUrl(imageUrl.trim());
        return craneRepo.save(crane);
    }

    @Transactional
    public void deleteCrane(Long id) {
        if (!craneRepo.existsById(id)) {
            throw new NotFoundException("Crane not found with id: " + id);
        }
        craneRepo.deleteById(id);
    }

    public List<QuoteRequest> listQuotes() {
        return quoteRepo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @Transactional
    public QuoteRequest submitQuote(CreateQuoteRequest req) {
        QuoteRequest quote = new QuoteRequest();
        quote.setCustomerName(req.customerName().trim());
        quote.setMobileNumber(req.mobileNumber().trim());
        quote.setEmail(req.email() != null ? req.email().trim() : null);
        quote.setServiceRequired(req.serviceRequired());
        quote.setCraneType(req.craneType());
        quote.setProjectLocation(req.projectLocation().trim());
        quote.setRequiredDate(req.requiredDate());
        quote.setRentalDuration(req.rentalDuration());
        quote.setProjectDescription(req.projectDescription());
        quote.setStatus("NEW");
        quote.setCreatedAt(LocalDateTime.now());
        return quoteRepo.save(quote);
    }

    @Transactional
    public QuoteRequest updateQuoteStatus(Long id, String status) {
        String normalized = status == null ? "" : status.trim().toUpperCase();
        if (!ALLOWED_QUOTE_STATUSES.contains(normalized)) {
            throw new BadRequestException("Unsupported quote status: " + status);
        }
        QuoteRequest quote = quoteRepo.findById(id)
                .orElseThrow(() -> new NotFoundException("Quote request not found with id: " + id));
        quote.setStatus(normalized);
        return quoteRepo.save(quote);
    }
}
