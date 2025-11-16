package com.kanji.learning.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "vocabulary")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vocabulary {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String word;

    @Column(nullable = false)
    private String reading;

    @Column(nullable = false)
    private String meaning;

    @Column
    private String romaji;

    @Column
    private Integer jlpt;

    @Column
    private String example;

    @Column(name = "example_translation")
    private String exampleTranslation;

    @Column(name = "part_of_speech")
    private String partOfSpeech;
}
