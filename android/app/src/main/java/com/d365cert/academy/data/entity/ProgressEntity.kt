package com.d365cert.academy.data.entity

import io.objectbox.annotation.Entity
import io.objectbox.annotation.Id

@Entity
data class ProgressEntity(
    @Id var id: Long = 0,
    var xpTotal: Int = 0,
    var streakCount: Int = 0,
    var lastStudyDate: String = "",
    var level: String = "Aprendiz",
    var hearts: Int = 5,
    var lastHeartRegen: String = "",
    var completedLessonsJson: String = "[]",
    var earnedBadgesJson: String = "[]",
)
