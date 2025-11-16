package com.kanji.learning.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "katakana")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Katakana {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String character;

    @Column(nullable = false)
    private String romaji;

    @Column
    private String example;

    @Column(name = "stroke_order")
    private String strokeOrder;

    @Column
    private Integer position;
}
