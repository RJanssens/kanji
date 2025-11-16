package com.kanji.learning.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "bushu")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Bushu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String radical;

    @Column(nullable = false)
    private String meaning;

    @Column
    private String reading;

    @Column(name = "stroke_count")
    private Integer strokeCount;

    @Column
    private String examples;

    @Column
    private String position;
}
