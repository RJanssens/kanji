package com.kanji.learning.repository;

import com.kanji.learning.model.Grammar;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GrammarRepository extends JpaRepository<Grammar, Long> {
    List<Grammar> findByJlpt(Integer jlpt);
    List<Grammar> findByCategory(String category);
}
