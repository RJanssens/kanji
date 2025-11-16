package com.kanji.learning.repository;

import com.kanji.learning.model.ReviewItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewItemRepository extends JpaRepository<ReviewItem, Long> {
    List<ReviewItem> findByUserIdAndNextReviewBefore(String userId, LocalDateTime date);
    List<ReviewItem> findByUserId(String userId);
    Optional<ReviewItem> findByUserIdAndItemTypeAndItemId(String userId, String itemType, Long itemId);
}
