package com.kanji.learning.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "review_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReviewItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String userId;

    @Column(nullable = false)
    private String itemType; // HIRAGANA, KATAKANA, BUSHU, KANJI, VOCABULARY

    @Column(nullable = false)
    private Long itemId;

    @Column(nullable = false)
    private Integer srsLevel = 0; // 0-8 (apprentice, guru, master, enlightened, burned)

    @Column(nullable = false)
    private LocalDateTime nextReview;

    @Column
    private LocalDateTime lastReview;

    @Column(nullable = false)
    private Integer correctCount = 0;

    @Column(nullable = false)
    private Integer incorrectCount = 0;

    @Column
    private LocalDateTime createdAt;

    @Column
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (nextReview == null) {
            nextReview = LocalDateTime.now();
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
