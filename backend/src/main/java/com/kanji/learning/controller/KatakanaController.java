package com.kanji.learning.controller;

import com.kanji.learning.model.Katakana;
import com.kanji.learning.repository.KatakanaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/katakana")
@RequiredArgsConstructor
public class KatakanaController {
    private final KatakanaRepository katakanaRepository;

    @GetMapping
    public List<Katakana> getAll() {
        return katakanaRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Katakana> getById(@PathVariable Long id) {
        return katakanaRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}
