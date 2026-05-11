package com.d365cert.academy.ui.screens.lesson

import androidx.lifecycle.SavedStateHandle
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.d365cert.academy.content.ContentLoader
import com.d365cert.academy.content.model.Lesson
import com.d365cert.academy.content.model.QuizQuestion
import com.d365cert.academy.data.entity.QuizAttemptEntity
import com.d365cert.academy.data.repository.ProgressRepository
import com.d365cert.academy.domain.GameRules
import com.d365cert.academy.domain.XpUtils
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.time.Instant
import javax.inject.Inject

enum class LessonPhase { READING, QUIZ, DONE, FAILED }

data class ShuffledQuestion(
    val original: QuizQuestion,
    val shuffledOptions: List<String>,
    val shuffledCorrectIndex: Int,
)

data class LessonUiState(
    val lesson: Lesson?                      = null,
    val phase: LessonPhase                   = LessonPhase.READING,
    val dailyQuiz: List<ShuffledQuestion>    = emptyList(),
    val quizIndex: Int                       = 0,
    val attempts: List<QuizAttemptEntity>    = emptyList(),
    val xpEarned: Int                        = 0,
    val alreadyCompleted: Boolean            = false,
    val hearts: Int                          = GameRules.HEARTS_MAX,
)

@HiltViewModel
class LessonViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val repo: ProgressRepository,
    private val content: ContentLoader,
) : ViewModel() {

    private val lessonId: String = savedStateHandle["lessonId"] ?: ""

    private val _uiState = MutableStateFlow(LessonUiState())
    val uiState: StateFlow<LessonUiState> = _uiState.asStateFlow()

    init {
        val lesson = content.lesson(lessonId)
        val raw    = if (lesson != null) content.getDailyQuizzes(lesson) else emptyList()
        val shuffled = raw.map { q -> shuffle(q) }
        val progress = repo.current()
        _uiState.value = LessonUiState(
            lesson           = lesson,
            dailyQuiz        = shuffled,
            alreadyCompleted = repo.isLessonCompleted(lessonId),
            hearts           = progress.hearts,
        )
    }

    private fun shuffle(q: QuizQuestion): ShuffledQuestion {
        val indexed = q.options.mapIndexed { i, opt -> opt to (i == q.correctIndex) }
        val shuffled = indexed.shuffled()
        return ShuffledQuestion(
            original            = q,
            shuffledOptions     = shuffled.map { it.first },
            shuffledCorrectIndex = shuffled.indexOfFirst { it.second },
        )
    }

    fun startQuiz() {
        _uiState.update { it.copy(phase = LessonPhase.QUIZ, quizIndex = 0, attempts = emptyList()) }
    }

    fun submitAnswer(selectedIndex: Int) {
        val state    = _uiState.value
        val question = state.dailyQuiz.getOrNull(state.quizIndex) ?: return
        val correct  = selectedIndex == question.shuffledCorrectIndex

        if (!correct) {
            viewModelScope.launch { repo.loseHeart() }
            _uiState.update { it.copy(hearts = maxOf(0, it.hearts - 1)) }
        }

        val attempt = QuizAttemptEntity(
            questionId    = question.original.id,
            selectedIndex = selectedIndex,
            isCorrect     = correct,
            attemptedAt   = Instant.now().toString(),
        )
        _uiState.update { it.copy(attempts = it.attempts + attempt) }
    }

    fun next() {
        val state = _uiState.value
        if (state.quizIndex < state.dailyQuiz.size - 1) {
            _uiState.update { it.copy(quizIndex = it.quizIndex + 1) }
        } else {
            finishLesson()
        }
    }

    private fun finishLesson() {
        val state   = _uiState.value
        val correct = state.attempts.count { it.isCorrect }
        if (correct < GameRules.QUIZ_MIN_PASS) {
            _uiState.update { it.copy(phase = LessonPhase.FAILED) }
            return
        }
        val xp = GameRules.XP_LESSON_COMPLETE +
                (correct * GameRules.XP_QUIZ_CORRECT) +
                GameRules.XP_LESSON_BONUS
        viewModelScope.launch {
            repo.completeLesson(lessonId, state.attempts, xp)
        }
        _uiState.update { it.copy(phase = LessonPhase.DONE, xpEarned = xp) }
    }

    fun retry() {
        val lesson = _uiState.value.lesson ?: return
        val raw    = content.getDailyQuizzes(lesson)
        val shuffled = raw.map { q -> shuffle(q) }
        _uiState.update {
            it.copy(
                phase      = LessonPhase.QUIZ,
                dailyQuiz  = shuffled,
                quizIndex  = 0,
                attempts   = emptyList(),
            )
        }
    }
}
