package com.kanji.learning.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "kanji")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Kanji {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String character;

    @Column(nullable = false)
    private String meaning;

    @Column(name = "on_reading")
    private String onReading;

    @Column(name = "kun_reading")
    private String kunReading;

    @Column(name = "stroke_count")
    private Integer strokeCount;

    @ManyToOne
    @JoinColumn(name = "bushu_id")
    private Bushu bushu;

    @Column
    private Integer jlpt;

    @Column
    private Integer grade;

    @Column
    private String examples;

    @Column(name = "stroke_order")
    private String strokeOrder;
}
