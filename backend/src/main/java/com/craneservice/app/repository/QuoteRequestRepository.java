package com.craneservice.app.repository;
import com.craneservice.app.entity.QuoteRequest;
import org.springframework.data.jpa.repository.JpaRepository;
public interface QuoteRequestRepository extends JpaRepository<QuoteRequest, Long> {}
