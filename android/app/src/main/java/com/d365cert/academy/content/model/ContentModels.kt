package com.d365cert.academy.content.model

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable

@Serializable
data class Domain(
    val id: String,
    val name: String,
    val weight: String,
    val color: String,
    val lessonCount: Int,
)

@Serializable
data class LessonBlock(
    val type: String,
    val content: String,
)

@Serializable
data class QuizQuestion(
    val id: String,
    val question: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanation: String,
    val difficulty: String,
)

@Serializable
data class Lesson(
    val id: String,
    val domainId: String,
    val title: String,
    val order: Int,
    val xpReward: Int,
    val estimatedMinutes: Int,
    val content: List<LessonBlock>,
    val quiz: List<QuizQuestion>,
)
