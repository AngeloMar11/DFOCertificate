package com.d365cert.academy.data.repository

import com.d365cert.academy.data.ObjectBox
import com.d365cert.academy.data.entity.ProgressEntity
import com.d365cert.academy.data.entity.QuizAttemptEntity
import com.d365cert.academy.data.entity.QuizAttemptEntity_
import com.d365cert.academy.domain.GameRules
import com.d365cert.academy.domain.XpUtils
import io.objectbox.kotlin.boxFor
import io.objectbox.query.QueryBuilder
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.withContext
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import java.time.Instant
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class ProgressRepository @Inject constructor() {

    private val progressBox by lazy { ObjectBox.store.boxFor<ProgressEntity>() }
    private val attemptBox  by lazy { ObjectBox.store.boxFor<QuizAttemptEntity>() }

    private val _progress by lazy { MutableStateFlow(getOrCreate()) }
    val progress: Flow<ProgressEntity> by lazy { _progress.asStateFlow() }

    private fun getOrCreate(): ProgressEntity {
        val all = progressBox.all
        return if (all.isNotEmpty()) {
            all.first()
        } else {
            val fresh = ProgressEntity()
            progressBox.put(fresh)
            fresh
        }
    }

    private fun save(entity: ProgressEntity): ProgressEntity {
        progressBox.put(entity)
        _progress.value = entity
        return entity
    }

    fun current(): ProgressEntity = _progress.value

    fun completedLessons(): List<String> =
        Json.decodeFromString(_progress.value.completedLessonsJson)

    fun isLessonCompleted(lessonId: String): Boolean =
        completedLessons().contains(lessonId)

    suspend fun completeLesson(
        lessonId: String,
        quizAttempts: List<QuizAttemptEntity>,
        xpEarned: Int,
    ) = withContext(Dispatchers.IO) {
        val p = current()

        val completed = completedLessons().toMutableList()
        if (!completed.contains(lessonId)) completed.add(lessonId)

        val today = LocalDate.now().format(DateTimeFormatter.ISO_DATE)
        val newStreak = if (p.lastStudyDate == today) {
            p.streakCount
        } else {
            val yesterday = LocalDate.now().minusDays(1).format(DateTimeFormatter.ISO_DATE)
            if (p.lastStudyDate == yesterday) p.streakCount + 1 else 1
        }

        val newXp = p.xpTotal + xpEarned
        val newLevel = XpUtils.getLevelName(newXp)

        attemptBox.put(quizAttempts)

        save(
            p.copy(
                xpTotal              = newXp,
                streakCount          = newStreak,
                lastStudyDate        = today,
                level                = newLevel,
                completedLessonsJson = Json.encodeToString(completed),
            )
        )
    }

    suspend fun loseHeart() = withContext(Dispatchers.IO) {
        val p = current()
        if (p.hearts > 0) {
            save(p.copy(hearts = p.hearts - 1))
        }
    }

    suspend fun regenHearts() = withContext(Dispatchers.IO) {
        val p = current()
        if (p.hearts >= GameRules.HEARTS_MAX) return@withContext
        val now = Instant.now()
        val lastRegen = if (p.lastHeartRegen.isBlank()) now
            else Instant.parse(p.lastHeartRegen)
        val hoursPassed = (now.epochSecond - lastRegen.epochSecond) / 3600
        val heartsToAdd = (hoursPassed / GameRules.HEART_REGEN_HOURS).toInt()
        if (heartsToAdd > 0) {
            val newHearts = minOf(GameRules.HEARTS_MAX, p.hearts + heartsToAdd)
            save(
                p.copy(
                    hearts          = newHearts,
                    lastHeartRegen  = now.toString(),
                )
            )
        }
    }

    fun attemptsForLesson(lessonId: String): List<QuizAttemptEntity> =
        attemptBox.query()
            .startsWith(QuizAttemptEntity_.questionId, lessonId, QueryBuilder.StringOrder.CASE_SENSITIVE)
            .build()
            .find()
}
