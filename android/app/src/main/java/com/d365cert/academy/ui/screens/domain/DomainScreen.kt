package com.d365cert.academy.ui.screens.domain

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.hilt.navigation.compose.hiltViewModel
import com.d365cert.academy.content.model.Lesson
import com.d365cert.academy.ui.theme.*

@Composable
fun DomainScreen(
    domainId: String,
    onBack: () -> Unit,
    onLessonClick: (String) -> Unit,
    vm: DomainViewModel = hiltViewModel(),
) {
    val state by vm.uiState.collectAsState()
    val domain = state.domain ?: return
    val theme  = domainTheme(domainId)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BgSurface),
    ) {
        // Header
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(Brush.linearGradient(listOf(theme.gradientStart, theme.gradientEnd)))
                .padding(16.dp),
        ) {
            Column {
                IconButton(onClick = onBack) {
                    Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Atrás", tint = Color.White)
                }
                Spacer(Modifier.height(8.dp))
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = Color(0x33FFFFFF),
                ) {
                    Text(
                        "  ${domain.id.uppercase()}  ",
                        color      = Color.White,
                        fontSize   = 11.sp,
                        fontWeight = FontWeight.ExtraBold,
                        modifier   = Modifier.padding(horizontal = 4.dp, vertical = 3.dp),
                    )
                }
                Spacer(Modifier.height(8.dp))
                Text(domain.name, color = Color.White, fontWeight = FontWeight.Black, fontSize = 20.sp)
                Text(domain.weight, color = Color(0xCCFFFFFF), fontSize = 12.sp, modifier = Modifier.padding(top = 4.dp))

                Spacer(Modifier.height(12.dp))
                val completed = state.completedLessons.count { it.startsWith(domainId) }
                val total     = state.lessons.size
                Text(
                    "$completed / $total lecciones completadas",
                    color    = Color(0xCCFFFFFF),
                    fontSize = 11.sp,
                )
                if (total > 0) {
                    Spacer(Modifier.height(6.dp))
                    LinearProgressIndicator(
                        progress   = { completed.toFloat() / total },
                        modifier   = Modifier.fillMaxWidth().height(5.dp).clip(RoundedCornerShape(3.dp)),
                        color      = Accent,
                        trackColor = Color(0x33FFFFFF),
                    )
                }
            }
        }

        // Lesson list
        LazyColumn(contentPadding = PaddingValues(vertical = 12.dp)) {
            items(state.lessons) { lesson ->
                val done = state.completedLessons.contains(lesson.id)
                LessonCard(lesson = lesson, completed = done, theme = theme, onClick = { onLessonClick(lesson.id) })
            }
        }
    }
}

@Composable
private fun LessonCard(
    lesson: Lesson,
    completed: Boolean,
    theme: DomainTheme,
    onClick: () -> Unit,
) {
    Surface(
        shape    = RoundedCornerShape(14.dp),
        color    = Color.White,
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 4.dp)
            .clickable(onClick = onClick),
        shadowElevation = 1.dp,
    ) {
        Row(
            modifier          = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            // Order badge
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(if (completed) theme.tint else BgSurface),
                contentAlignment = Alignment.Center,
            ) {
                if (completed) {
                    Icon(Icons.Filled.CheckCircle, contentDescription = null, tint = theme.text, modifier = Modifier.size(22.dp))
                } else {
                    Text(
                        lesson.order.toString(),
                        fontWeight = FontWeight.ExtraBold,
                        fontSize   = 14.sp,
                        color      = theme.text,
                    )
                }
            }

            Spacer(Modifier.width(12.dp))

            Column(modifier = Modifier.weight(1f)) {
                Text(lesson.title, fontWeight = FontWeight.Bold, fontSize = 13.sp, color = TextMain)
                Spacer(Modifier.height(3.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("${lesson.estimatedMinutes} min", fontSize = 11.sp, color = TextLight)
                    Text("· +${lesson.xpReward + 20} XP", fontSize = 11.sp, color = theme.text, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}
