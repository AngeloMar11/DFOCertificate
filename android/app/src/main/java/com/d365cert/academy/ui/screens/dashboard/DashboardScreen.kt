package com.d365cert.academy.ui.screens.dashboard

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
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
import com.d365cert.academy.content.model.Domain
import com.d365cert.academy.ui.theme.*

@Composable
fun DashboardScreen(
    onDomainClick: (String) -> Unit,
    vm: DashboardViewModel = hiltViewModel(),
) {
    val state by vm.uiState.collectAsState()

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(BgSurface),
        contentPadding = PaddingValues(bottom = 24.dp),
    ) {
        item { HeroHeader(state) }
        item {
            Text(
                "Dominios del examen",
                fontWeight = FontWeight.ExtraBold,
                fontSize   = 14.sp,
                color      = TextMain,
                modifier   = Modifier.padding(horizontal = 16.dp, vertical = 12.dp),
            )
        }
        items(state.domains) { domain ->
            val completed = state.completedLessons.count { it.startsWith(domain.id) }
            DomainCard(
                domain    = domain,
                completed = completed,
                onClick   = { onDomainClick(domain.id) },
            )
        }
    }
}

@Composable
private fun HeroHeader(state: DashboardUiState) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .background(
                Brush.linearGradientBrush(
                    colors = listOf(Color(0xFF0A1628), Color(0xFF0A3D73)),
                )
            )
            .padding(horizontal = 16.dp, vertical = 24.dp),
    ) {
        Column {
            // Nav bar
            Row(
                modifier            = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment   = Alignment.CenterVertically,
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(Brush.linearGradientBrush(listOf(Primary, Color(0xFF3B9EFF)))),
                        contentAlignment = Alignment.Center,
                    ) {
                        Text("365", color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.Black)
                    }
                    Spacer(Modifier.width(8.dp))
                    Text("Cert Academy", color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 16.sp)
                }
            }

            Spacer(Modifier.height(20.dp))

            // Cert badge
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = Color(0x26FFB900),
                modifier = Modifier.padding(bottom = 8.dp),
            ) {
                Text(
                    "  MB-500  ",
                    color = Accent,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.ExtraBold,
                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 4.dp),
                )
            }

            Text(
                "Finance & Operations",
                color = Color.White,
                fontSize = 22.sp,
                fontWeight = FontWeight.Black,
            )
            Text(
                "Apps Developer",
                color = Color(0xFF93C5FD),
                fontSize = 22.sp,
                fontWeight = FontWeight.Black,
            )

            Spacer(Modifier.height(20.dp))

            // Progress bar + stats
            ProgressHeaderCard(state)
        }
    }
}

@Composable
private fun ProgressHeaderCard(state: DashboardUiState) {
    val p = state.progress
    Surface(
        shape    = RoundedCornerShape(16.dp),
        color    = Color(0x1AFFFFFF),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier              = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
            ) {
                Column {
                    Text(p.level, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 14.sp)
                    Text(
                        "${p.xpTotal} XP" + (state.xpToNext?.let { " · ${it} para siguiente" } ?: ""),
                        color    = Color(0xFF93C5FD),
                        fontSize = 11.sp,
                    )
                }
                HeartsRow(p.hearts)
            }

            Spacer(Modifier.height(12.dp))

            LinearProgressIndicator(
                progress   = { state.levelProgress },
                modifier   = Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp)),
                color      = Accent,
                trackColor = Color(0x33FFFFFF),
            )

            Spacer(Modifier.height(8.dp))

            Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                StatChip("🔥 ${p.streakCount}", "días")
                StatChip("📚 ${state.completedLessons.size}", "completadas")
            }
        }
    }
}

@Composable
private fun HeartsRow(hearts: Int) {
    Row {
        repeat(5) { i ->
            Text(
                if (i < hearts) "❤️" else "🤍",
                fontSize = 14.sp,
            )
        }
    }
}

@Composable
private fun StatChip(value: String, label: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(value, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 12.sp)
        Spacer(Modifier.width(2.dp))
        Text(label, color = Color(0xFF94A3B8), fontSize = 11.sp)
    }
}

@Composable
private fun DomainCard(
    domain: Domain,
    completed: Int,
    onClick: () -> Unit,
) {
    val theme = com.d365cert.academy.ui.theme.domainTheme(domain.id)
    val total = domain.lessonCount

    Surface(
        shape    = RoundedCornerShape(16.dp),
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
            // Domain badge
            Box(
                modifier = Modifier
                    .size(44.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(Brush.linearGradientBrush(listOf(theme.gradientStart, theme.gradientEnd))),
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    domain.id.uppercase(),
                    color      = Color.White,
                    fontSize   = 12.sp,
                    fontWeight = FontWeight.Black,
                )
            }

            Spacer(Modifier.width(12.dp))

            Column(modifier = Modifier.weight(1f)) {
                Text(domain.name, fontWeight = FontWeight.Bold, fontSize = 13.sp, color = TextMain)
                Spacer(Modifier.height(2.dp))
                Text(domain.weight, fontSize = 11.sp, color = TextLight)
                if (total > 0) {
                    Spacer(Modifier.height(6.dp))
                    LinearProgressIndicator(
                        progress   = { completed.toFloat() / total.toFloat() },
                        modifier   = Modifier.fillMaxWidth().height(4.dp).clip(RoundedCornerShape(2.dp)),
                        color      = theme.text,
                        trackColor = theme.tint,
                    )
                    Spacer(Modifier.height(2.dp))
                    Text("$completed / $total lecciones", fontSize = 10.sp, color = TextLight)
                } else {
                    Spacer(Modifier.height(4.dp))
                    Text("Próximamente", fontSize = 10.sp, color = TextLight)
                }
            }

            if (total > 0 && completed == total) {
                Icon(Icons.Filled.CheckCircle, contentDescription = null, tint = Success, modifier = Modifier.size(20.dp))
            }
        }
    }
}

// Compose gradient brush helper
private fun Brush.Companion.linearGradientBrush(colors: List<Color>) =
    linearGradient(colors)
