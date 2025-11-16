package com.kanji.learning.controller;

import com.kanji.learning.model.Hiragana;
import com.kanji.learning.repository.HiraganaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/hiragana")
@RequiredArgsConstructor
public class HiraganaController {
    private final HiraganaRepository hiraganaRepository;

    @GetMapping
    public List<Hiragana> getAll() {
        return hiraganaRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Hiragana> getById(@PathVariable Long id) {
        return hiraganaRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}
