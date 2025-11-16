package com.kanji.learning.controller;

import com.kanji.learning.model.Kanji;
import com.kanji.learning.repository.KanjiRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/kanji")
@RequiredArgsConstructor
public class KanjiController {
    private final KanjiRepository kanjiRepository;

    @GetMapping
    public List<Kanji> getAll() {
        return kanjiRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Kanji> getById(@PathVariable Long id) {
        return kanjiRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/jlpt/{level}")
    public List<Kanji> getByJlpt(@PathVariable Integer level) {
        return kanjiRepository.findByJlpt(level);
    }

    @GetMapping("/grade/{grade}")
    public List<Kanji> getByGrade(@PathVariable Integer grade) {
        return kanjiRepository.findByGrade(grade);
    }
}
