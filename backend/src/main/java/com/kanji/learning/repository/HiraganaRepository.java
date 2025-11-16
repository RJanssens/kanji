package com.kanji.learning.repository;

import com.kanji.learning.model.Hiragana;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface HiraganaRepository extends JpaRepository<Hiragana, Long> {
    Optional<Hiragana> findByCharacter(String character);
}
