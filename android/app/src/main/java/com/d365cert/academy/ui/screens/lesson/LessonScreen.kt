package com.d365cert.academy.ui.screens.lesson

import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.hilt.navigation.compose.hiltViewModel
import com.d365cert.academy.content.model.LessonBlock
import com.d365cert.academy.domain.GameRules
import com.d365cert.academy.ui.theme.*

@Composable
fun LessonScreen(
    lessonId: String,
    onBack: () -> Unit,
    onFinished: (String) -> Unit,
    vm: LessonViewModel = hiltViewModel(),
) {
    val state by vm.uiState.collectAsState()
    val lesson = state.lesson ?: return
    val theme  = domainTheme(lesson.domainId)

    when (state.phase) {
        LessonPhase.READING -> ReadingPhase(
            state  = state,
            theme  = theme,
            onBack = onBack,
            onStartQuiz = { vm.startQuiz() },
        )
        LessonPhase.QUIZ -> QuizPhase(
            state      = state,
            theme      = theme,
            onBack     = onBack,
            onSubmit   = { vm.submitAnswer(it) },
            onNext     = { vm.next() },
        )
        LessonPhase.DONE -> DoneScreen(
            state      = state,
            theme      = theme,
            onFinished = { onFinished(lesson.domainId) },
        )
        LessonPhase.FAILED -> FailedScreen(
            state   = state,
            onRetry = { vm.retry() },
            onBack  = onBack,
        )
    }
}

/* ── READING ──────────────────────────────────────────────── */
@Composable
private fun ReadingPhase(
    state: LessonUiState,
    theme: DomainTheme,
    onBack: () -> Unit,
    onStartQuiz: () -> Unit,
) {
    val lesson = state.lesson ?: return
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BgSurface),
    ) {
        // Top bar
        Row(
            modifier          = Modifier
                .fillMaxWidth()
                .background(Color.White)
                .padding(horizontal = 4.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Atrás", tint = TextMuted)
            }
            Text(
                lesson.title,
                fontWeight  = FontWeight.Bold,
                fontSize    = 14.sp,
                color       = TextMain,
                modifier    = Modifier.weight(1f),
                maxLines    = 1,
            )
            HeartsBar(state.hearts)
        }

        Column(
            modifier = Modifier
                .weight(1f)
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 12.dp),
        ) {
            // Lesson header
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = theme.tint,
                modifier = Modifier.padding(bottom = 16.dp),
            ) {
                Column(modifier = Modifier.padding(12.dp)) {
                    Text(
                        lesson.title,
                        fontWeight = FontWeight.Black,
                        fontSize   = 20.sp,
                        color      = theme.text,
                    )
                    Spacer(Modifier.height(4.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        Text("⏱ ${lesson.estimatedMinutes} min", fontSize = 12.sp, color = theme.text)
                        Text("⚡ +${lesson.xpReward + 20} XP", fontSize = 12.sp, color = theme.text, fontWeight = FontWeight.Bold)
                    }
                }
            }

            // Content blocks
            lesson.content.forEach { block -> ContentBlock(block, theme) }

            Spacer(Modifier.height(16.dp))
        }

        // Bottom CTA
        Box(modifier = Modifier.padding(16.dp)) {
            if (state.alreadyCompleted) {
                Row(
                    modifier          = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(Icons.Filled.CheckCircle, contentDescription = null, tint = Success, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Ya completaste esta lección", color = Success, fontWeight = FontWeight.Bold)
                }
            } else {
                Button(
                    onClick  = onStartQuiz,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape    = RoundedCornerShape(14.dp),
                    colors   = ButtonDefaults.buttonColors(
                        containerColor = theme.gradientStart,
                    ),
                ) {
                    Text(
                        "Empezar quiz · ${state.dailyQuiz.size} preguntas →",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize   = 14.sp,
                    )
                }
            }
        }
    }
}

@Composable
private fun ContentBlock(block: LessonBlock, theme: DomainTheme) {
    when (block.type) {
        "text" -> Text(
            block.content,
            fontSize   = 14.sp,
            color      = Color(0xFF374151),
            lineHeight = 22.sp,
            modifier   = Modifier.padding(bottom = 12.dp),
        )
        "tip" -> Surface(
            shape    = RoundedCornerShape(14.dp),
            color    = Color(0xFFEFF6FF),
            modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp),
            border   = androidx.compose.foundation.BorderStroke(1.dp, Color(0xFFBFDBFE)),
        ) {
            Row(modifier = Modifier.padding(12.dp)) {
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = Primary,
                    modifier = Modifier.size(24.dp),
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Text("i", color = Color.White, fontWeight = FontWeight.Black, fontSize = 11.sp)
                    }
                }
                Spacer(Modifier.width(10.dp))
                Text(block.content, fontSize = 13.sp, color = Color(0xFF1E3A5F), fontWeight = FontWeight.Medium)
            }
        }
        "warning" -> Surface(
            shape    = RoundedCornerShape(14.dp),
            color    = Color(0xFFFFFBEB),
            modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp),
            border   = androidx.compose.foundation.BorderStroke(1.dp, Color(0xFFFDE68A)),
        ) {
            Row(modifier = Modifier.padding(12.dp)) {
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = Accent,
                    modifier = Modifier.size(24.dp),
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Text("!", color = Color.White, fontWeight = FontWeight.Black, fontSize = 11.sp)
                    }
                }
                Spacer(Modifier.width(10.dp))
                Text(block.content, fontSize = 13.sp, color = Color(0xFF78350F), fontWeight = FontWeight.Medium)
            }
        }
        "code" -> Surface(
            shape    = RoundedCornerShape(14.dp),
            color    = Color(0xFF0D1117),
            modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp),
        ) {
            Column {
                Row(modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)) {
                    listOf(Color(0xFFEF4444), Color(0xFFFFB900), Color(0xFF22C55E)).forEach { c ->
                        Box(modifier = Modifier.size(10.dp).clip(RoundedCornerShape(5.dp)).background(c))
                        Spacer(Modifier.width(4.dp))
                    }
                }
                Text(
                    block.content,
                    fontSize   = 11.sp,
                    color      = Color(0xFF7EE787),
                    fontFamily = androidx.compose.ui.text.font.FontFamily.Monospace,
                    modifier   = Modifier.padding(start = 12.dp, end = 12.dp, bottom = 12.dp),
                )
            }
        }
        "example" -> Surface(
            shape    = RoundedCornerShape(14.dp),
            color    = BgSurface,
            modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp),
            border   = androidx.compose.foundation.BorderStroke(1.dp, Color(0xFFE2E8F0)),
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Text("EJEMPLO", fontSize = 10.sp, fontWeight = FontWeight.ExtraBold, color = TextMuted)
                Spacer(Modifier.height(6.dp))
                Text(
                    block.content,
                    fontSize   = 12.sp,
                    color      = Color(0xFF374151),
                    fontFamily = androidx.compose.ui.text.font.FontFamily.Monospace,
                )
            }
        }
    }
}

/* ── QUIZ ─────────────────────────────────────────────────── */
@Composable
private fun QuizPhase(
    state: LessonUiState,
    theme: DomainTheme,
    onBack: () -> Unit,
    onSubmit: (Int) -> Unit,
    onNext: () -> Unit,
) {
    val question    = state.dailyQuiz.getOrNull(state.quizIndex) ?: return
    val attempt     = state.attempts.getOrNull(state.quizIndex)
    val answered    = attempt != null

    var selected by remember(state.quizIndex) { mutableStateOf<Int?>(null) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BgSurface),
    ) {
        // Top bar
        Row(
            modifier          = Modifier
                .fillMaxWidth()
                .background(Color.White)
                .padding(horizontal = 4.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Atrás", tint = TextMuted)
            }
            Text(
                "${state.quizIndex + 1} de ${state.dailyQuiz.size}",
                fontSize = 13.sp,
                color    = TextMuted,
                modifier = Modifier.weight(1f),
            )
            HeartsBar(state.hearts)
        }

        // Progress bar
        LinearProgressIndicator(
            progress   = { state.quizIndex.toFloat() / state.dailyQuiz.size },
            modifier   = Modifier.fillMaxWidth().height(4.dp),
            color      = theme.text,
            trackColor = Color(0xFFE2E8F0),
        )

        Column(
            modifier = Modifier
                .weight(1f)
                .verticalScroll(rememberScrollState())
                .padding(16.dp),
        ) {
            // Quiz badge
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = theme.tint,
                modifier = Modifier.padding(bottom = 12.dp),
            ) {
                Text(
                    "  Quiz  ",
                    color      = theme.text,
                    fontSize   = 11.sp,
                    fontWeight = FontWeight.ExtraBold,
                    modifier   = Modifier.padding(horizontal = 4.dp, vertical = 3.dp),
                )
            }

            Text(
                question.original.question,
                fontWeight = FontWeight.ExtraBold,
                fontSize   = 18.sp,
                color      = TextMain,
                lineHeight = 26.sp,
                modifier   = Modifier.padding(bottom = 20.dp),
            )

            // Options
            question.shuffledOptions.forEachIndexed { idx, opt ->
                OptionItem(
                    text      = opt,
                    index     = idx,
                    selected  = selected == idx,
                    answered  = answered,
                    correct   = answered && idx == question.shuffledCorrectIndex,
                    wrong     = answered && idx == selected && idx != question.shuffledCorrectIndex,
                    onClick   = { if (!answered) selected = idx },
                )
                Spacer(Modifier.height(8.dp))
            }

            // Explanation (after answering)
            if (answered) {
                Spacer(Modifier.height(8.dp))
                val correct = attempt!!.isCorrect
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = if (correct) Color(0xFFDCFCE7) else Color(0xFFFEE2E2),
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Text(
                            if (correct) "✅ ¡Correcto!" else "❌ Incorrecto",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize   = 14.sp,
                            color      = if (correct) Color(0xFF166534) else Color(0xFF991B1B),
                        )
                        Spacer(Modifier.height(4.dp))
                        Text(
                            question.original.explanation,
                            fontSize = 13.sp,
                            color    = if (correct) Color(0xFF166534) else Color(0xFF991B1B),
                        )
                    }
                }
            }

            Spacer(Modifier.height(16.dp))
        }

        // Bottom buttons
        Box(modifier = Modifier.padding(16.dp)) {
            if (!answered) {
                Button(
                    onClick  = { selected?.let { onSubmit(it) } },
                    enabled  = selected != null,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape    = RoundedCornerShape(14.dp),
                    colors   = ButtonDefaults.buttonColors(containerColor = theme.gradientStart),
                ) {
                    Text("Confirmar", fontWeight = FontWeight.ExtraBold, fontSize = 14.sp)
                }
            } else {
                Button(
                    onClick  = onNext,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape    = RoundedCornerShape(14.dp),
                    colors   = ButtonDefaults.buttonColors(containerColor = theme.gradientStart),
                ) {
                    val isLast = state.quizIndex == state.dailyQuiz.size - 1
                    Text(
                        if (isLast) "Finalizar →" else "Siguiente →",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize   = 14.sp,
                    )
                }
            }
        }
    }
}

@Composable
private fun OptionItem(
    text: String,
    index: Int,
    selected: Boolean,
    answered: Boolean,
    correct: Boolean,
    wrong: Boolean,
    onClick: () -> Unit,
) {
    val label = listOf("A", "B", "C", "D").getOrElse(index) { "" }
    val bgColor = when {
        correct -> Color(0xFFDCFCE7)
        wrong   -> Color(0xFFFEE2E2)
        selected && !answered -> Color(0xFFEFF6FF)
        else    -> Color.White
    }
    val borderColor = when {
        correct -> Color(0xFF22C55E)
        wrong   -> Color(0xFFEF4444)
        selected && !answered -> Primary
        else    -> Color(0xFFE2E8F0)
    }

    Surface(
        shape    = RoundedCornerShape(14.dp),
        color    = bgColor,
        modifier = Modifier
            .fillMaxWidth()
            .border(1.5.dp, borderColor, RoundedCornerShape(14.dp))
            .clickable(enabled = !answered, onClick = onClick),
    ) {
        Row(
            modifier          = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Surface(
                shape = RoundedCornerShape(8.dp),
                color = borderColor,
                modifier = Modifier.size(28.dp),
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Text(label, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 12.sp)
                }
            }
            Spacer(Modifier.width(12.dp))
            Text(text, fontSize = 14.sp, color = TextMain, modifier = Modifier.weight(1f))
        }
    }
}

/* ── DONE ─────────────────────────────────────────────────── */
@Composable
private fun DoneScreen(
    state: LessonUiState,
    theme: DomainTheme,
    onFinished: () -> Unit,
) {
    val correct = state.attempts.count { it.isCorrect }
    val total   = state.dailyQuiz.size
    val perfect = correct == total

    Box(
        modifier         = Modifier.fillMaxSize().background(BgSurface),
        contentAlignment = Alignment.Center,
    ) {
        Surface(
            shape    = RoundedCornerShape(24.dp),
            color    = Color.White,
            modifier = Modifier.padding(24.dp),
            shadowElevation = 4.dp,
        ) {
            Column(
                modifier            = Modifier.padding(28.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(if (perfect) "🏆" else "🎯", fontSize = 52.sp)
                Spacer(Modifier.height(12.dp))
                Text(
                    if (perfect) "¡Perfecto!" else "¡Completado!",
                    fontWeight = FontWeight.Black,
                    fontSize   = 22.sp,
                    color      = TextMain,
                )
                Spacer(Modifier.height(4.dp))
                Text("$correct/$total respuestas correctas", fontSize = 14.sp, color = TextMuted)
                Spacer(Modifier.height(16.dp))
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = Color(0xFFFFB900),
                ) {
                    Text(
                        "  ⚡ +${state.xpEarned} XP ganados  ",
                        color      = Color.White,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize   = 13.sp,
                        modifier   = Modifier.padding(horizontal = 8.dp, vertical = 6.dp),
                    )
                }
                Spacer(Modifier.height(24.dp))
                Button(
                    onClick  = onFinished,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape    = RoundedCornerShape(14.dp),
                    colors   = ButtonDefaults.buttonColors(containerColor = theme.gradientStart),
                ) {
                    Text("Siguiente lección", fontWeight = FontWeight.ExtraBold, fontSize = 14.sp)
                }
            }
        }
    }
}

/* ── FAILED ───────────────────────────────────────────────── */
@Composable
private fun FailedScreen(
    state: LessonUiState,
    onRetry: () -> Unit,
    onBack: () -> Unit,
) {
    val correct = state.attempts.count { it.isCorrect }
    val total   = state.dailyQuiz.size

    Box(
        modifier         = Modifier.fillMaxSize().background(BgSurface),
        contentAlignment = Alignment.Center,
    ) {
        Surface(
            shape    = RoundedCornerShape(24.dp),
            color    = Color.White,
            modifier = Modifier.padding(24.dp),
            shadowElevation = 4.dp,
        ) {
            Column(
                modifier            = Modifier.padding(28.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text("❌", fontSize = 52.sp)
                Spacer(Modifier.height(12.dp))
                Text("Quiz no aprobado", fontWeight = FontWeight.Black, fontSize = 22.sp, color = TextMain)
                Spacer(Modifier.height(4.dp))
                Text("$correct/$total respuestas correctas", fontSize = 14.sp, color = TextMuted)
                Spacer(Modifier.height(4.dp))
                Text(
                    "Necesitás al menos ${GameRules.QUIZ_MIN_PASS}/$total para completar",
                    fontSize  = 12.sp,
                    color     = TextLight,
                    textAlign = TextAlign.Center,
                )
                Spacer(Modifier.height(24.dp))
                Button(
                    onClick  = onRetry,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape    = RoundedCornerShape(14.dp),
                    colors   = ButtonDefaults.buttonColors(containerColor = Danger),
                ) {
                    Icon(Icons.Filled.Refresh, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Reintentar quiz", fontWeight = FontWeight.ExtraBold, fontSize = 14.sp)
                }
                Spacer(Modifier.height(8.dp))
                OutlinedButton(
                    onClick  = onBack,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape    = RoundedCornerShape(14.dp),
                ) {
                    Text("Volver al dominio", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = TextMuted)
                }
            }
        }
    }
}

@Composable
private fun HeartsBar(hearts: Int) {
    Row(modifier = Modifier.padding(end = 12.dp)) {
        repeat(GameRules.HEARTS_MAX) { i ->
            Text(if (i < hearts) "❤️" else "🤍", fontSize = 12.sp)
        }
    }
}
