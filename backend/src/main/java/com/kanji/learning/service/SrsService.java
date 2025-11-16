package com.kanji.learning.service;

import com.kanji.learning.model.ReviewItem;
import com.kanji.learning.repository.ReviewItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SrsService {
    private final ReviewItemRepository reviewItemRepository;

    // SRS intervals in hours for each level
    private static final int[] SRS_INTERVALS = {
        4,      // Level 0 -> 1: 4 hours
        8,      // Level 1 -> 2: 8 hours
        24,     // Level 2 -> 3: 1 day
        48,     // Level 3 -> 4: 2 days
        168,    // Level 4 -> 5: 1 week
        336,    // Level 5 -> 6: 2 weeks
        720,    // Level 6 -> 7: 1 month
        2160    // Level 7 -> 8: 3 months
    };

    public List<ReviewItem> getDueReviews(String userId) {
        return reviewItemRepository.findByUserIdAndNextReviewBefore(userId, LocalDateTime.now());
    }

    public ReviewItem getOrCreateReviewItem(String userId, String itemType, Long itemId) {
        return reviewItemRepository.findByUserIdAndItemTypeAndItemId(userId, itemType, itemId)
            .orElseGet(() -> {
                ReviewItem item = new ReviewItem();
                item.setUserId(userId);
                item.setItemType(itemType);
                item.setItemId(itemId);
                item.setSrsLevel(0);
                item.setNextReview(LocalDateTime.now());
                item.setCorrectCount(0);
                item.setIncorrectCount(0);
                return reviewItemRepository.save(item);
            });
    }

    @Transactional
    public ReviewItem submitReview(Long reviewItemId, boolean correct) {
        ReviewItem item = reviewItemRepository.findById(reviewItemId)
            .orElseThrow(() -> new RuntimeException("Review item not found"));

        item.setLastReview(LocalDateTime.now());

        if (correct) {
            item.setCorrectCount(item.getCorrectCount() + 1);
            // Move up in SRS level
            if (item.getSrsLevel() < SRS_INTERVALS.length) {
                item.setSrsLevel(item.getSrsLevel() + 1);
            }
        } else {
            item.setIncorrectCount(item.getIncorrectCount() + 1);
            // Move down in SRS level (but not below 0)
            item.setSrsLevel(Math.max(0, item.getSrsLevel() - 2));
        }

        // Calculate next review time
        int intervalHours = item.getSrsLevel() > 0 ?
            SRS_INTERVALS[item.getSrsLevel() - 1] : 4;
        item.setNextReview(LocalDateTime.now().plusHours(intervalHours));

        return reviewItemRepository.save(item);
    }

    public List<ReviewItem> getUserProgress(String userId) {
        return reviewItemRepository.findByUserId(userId);
    }
}
