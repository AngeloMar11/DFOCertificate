package com.d365cert.academy.content

import android.content.Context
import com.d365cert.academy.content.model.Domain
import com.d365cert.academy.content.model.Lesson
import com.d365cert.academy.domain.GameRules
import dagger.hilt.android.qualifiers.ApplicationContext
import kotlinx.serialization.json.Json
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class ContentLoader @Inject constructor(
    @ApplicationContext private val context: Context,
) {
    private val json = Json { ignoreUnknownKeys = true }

    val domains: List<Domain> by lazy {
        val raw = context.assets.open("content/domains.json").bufferedReader().readText()
        json.decodeFromString(raw)
    }

    private val lessonCache = mutableMapOf<String, Lesson>()

    fun lessonsForDomain(domainId: String): List<Lesson> {
        val domain = domains.find { it.id == domainId } ?: return emptyList()
        return (1..domain.lessonCount).mapNotNull { i ->
            val key = "$domainId/lesson-${i.toString().padStart(2, '0')}"
            lessonCache.getOrPut(key) {
                try {
                    val raw = context.assets
                        .open("content/$key.json")
                        .bufferedReader()
                        .readText()
                    json.decodeFromString(raw)
                } catch (e: Exception) {
                    return@mapNotNull null
                }
            }
        }
    }

    fun lesson(lessonId: String): Lesson? {
        val parts = lessonId.split("-lesson-")
        if (parts.size != 2) return null
        val domainId   = parts[0]
        val orderPart  = parts[1].padStart(2, '0')
        val key        = "$domainId/lesson-$orderPart"
        return lessonCache.getOrPut(key) {
            try {
                val raw = context.assets
                    .open("content/$key.json")
                    .bufferedReader()
                    .readText()
                json.decodeFromString(raw)
            } catch (e: Exception) { return null }
        }
    }

    fun getDailyQuizzes(lesson: Lesson): List<com.d365cert.academy.content.model.QuizQuestion> {
        val pool  = lesson.quiz
        val count = GameRules.QUIZ_COUNT
        if (pool.size <= count) return pool
        val day   = (System.currentTimeMillis() / 86_400_000).toInt()
        val start = day % pool.size
        return (0 until count).map { pool[(start + it) % pool.size] }
    }
}
