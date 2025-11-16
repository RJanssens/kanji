package com.kanji.learning.repository;

import com.kanji.learning.model.Katakana;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface KatakanaRepository extends JpaRepository<Katakana, Long> {
    Optional<Katakana> findByCharacter(String character);
}
