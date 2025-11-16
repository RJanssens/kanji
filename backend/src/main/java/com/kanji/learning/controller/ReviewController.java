package com.kanji.learning.controller;

import com.kanji.learning.dto.ReviewSubmission;
import com.kanji.learning.model.ReviewItem;
import com.kanji.learning.service.SrsService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reviews")
@RequiredArgsConstructor
public class ReviewController {
    private final SrsService srsService;

    @GetMapping("/due")
    public List<ReviewItem> getDueReviews(@AuthenticationPrincipal Jwt jwt) {
        String userId = jwt.getSubject();
        return srsService.getDueReviews(userId);
    }

    @GetMapping("/progress")
    public List<ReviewItem> getProgress(@AuthenticationPrincipal Jwt jwt) {
        String userId = jwt.getSubject();
        return srsService.getUserProgress(userId);
    }

    @PostMapping("/start")
    public ReviewItem startReview(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String itemType,
            @RequestParam Long itemId) {
        String userId = jwt.getSubject();
        return srsService.getOrCreateReviewItem(userId, itemType, itemId);
    }

    @PostMapping("/submit")
    public ReviewItem submitReview(@RequestBody ReviewSubmission submission) {
        return srsService.submitReview(submission.getReviewItemId(), submission.isCorrect());
    }
}
