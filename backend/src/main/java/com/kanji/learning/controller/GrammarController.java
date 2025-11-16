package com.kanji.learning.controller;

import com.kanji.learning.model.Grammar;
import com.kanji.learning.repository.GrammarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/grammar")
@RequiredArgsConstructor
public class GrammarController {
    private final GrammarRepository grammarRepository;

    @GetMapping
    public List<Grammar> getAll() {
        return grammarRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Grammar> getById(@PathVariable Long id) {
        return grammarRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/jlpt/{level}")
    public List<Grammar> getByJlpt(@PathVariable Integer level) {
        return grammarRepository.findByJlpt(level);
    }

    @GetMapping("/category/{category}")
    public List<Grammar> getByCategory(@PathVariable String category) {
        return grammarRepository.findByCategory(category);
    }
}
