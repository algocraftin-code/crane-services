package com.craneservice.app.repository;
import com.craneservice.app.entity.Crane;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CraneRepository extends JpaRepository<Crane, Long> {}
