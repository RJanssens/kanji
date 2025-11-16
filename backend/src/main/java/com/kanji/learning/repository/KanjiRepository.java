package com.kanji.learning.repository;

import com.kanji.learning.model.Kanji;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KanjiRepository extends JpaRepository<Kanji, Long> {
    Optional<Kanji> findByCharacter(String character);
    List<Kanji> findByJlpt(Integer jlpt);
    List<Kanji> findByGrade(Integer grade);
}
