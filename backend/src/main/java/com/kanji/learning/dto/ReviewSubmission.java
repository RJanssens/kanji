package com.kanji.learning.dto;

import lombok.Data;

@Data
public class ReviewSubmission {
    private Long reviewItemId;
    private boolean correct;
}
