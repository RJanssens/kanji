package com.kanji.learning.controller;

import com.kanji.learning.model.Bushu;
import com.kanji.learning.repository.BushuRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bushu")
@RequiredArgsConstructor
public class BushuController {
    private final BushuRepository bushuRepository;

    @GetMapping
    public List<Bushu> getAll() {
        return bushuRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Bushu> getById(@PathVariable Long id) {
        return bushuRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}
