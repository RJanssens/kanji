package com.kanji.learning.controller;

import com.kanji.learning.model.Vocabulary;
import com.kanji.learning.repository.VocabularyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vocabulary")
@RequiredArgsConstructor
public class VocabularyController {
    private final VocabularyRepository vocabularyRepository;

    @GetMapping
    public List<Vocabulary> getAll() {
        return vocabularyRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Vocabulary> getById(@PathVariable Long id) {
        return vocabularyRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/jlpt/{level}")
    public List<Vocabulary> getByJlpt(@PathVariable Integer level) {
        return vocabularyRepository.findByJlpt(level);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Vocabulary create(@RequestBody Vocabulary vocabulary) {
        return vocabularyRepository.save(vocabulary);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Vocabulary> update(@PathVariable Long id, @RequestBody Vocabulary vocabulary) {
        return vocabularyRepository.findById(id)
            .map(existing -> {
                vocabulary.setId(id);
                return ResponseEntity.ok(vocabularyRepository.save(vocabulary));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (vocabularyRepository.existsById(id)) {
            vocabularyRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
