package com.d365cert.academy.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val AppColorScheme = lightColorScheme(
    primary          = Primary,
    secondary        = Accent,
    background       = BgSurface,
    surface          = androidx.compose.ui.graphics.Color.White,
    error            = Danger,
    onPrimary        = androidx.compose.ui.graphics.Color.White,
    onBackground     = TextMain,
    onSurface        = TextMain,
)

@Composable
fun D365CertTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = AppColorScheme,
        content     = content,
    )
}
