package com.kanji.learning.repository;

import com.kanji.learning.model.Bushu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BushuRepository extends JpaRepository<Bushu, Long> {
    Optional<Bushu> findByRadical(String radical);
}
