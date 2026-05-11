package com.d365cert.academy.data.entity

import io.objectbox.annotation.Entity
import io.objectbox.annotation.Id

@Entity
data class QuizAttemptEntity(
    @Id var id: Long = 0,
    var questionId: String = "",
    var selectedIndex: Int = 0,
    var isCorrect: Boolean = false,
    var attemptedAt: String = "",
)
