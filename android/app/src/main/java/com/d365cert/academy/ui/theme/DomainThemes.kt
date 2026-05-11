package com.d365cert.academy.ui.theme

import androidx.compose.ui.graphics.Color

data class DomainTheme(
    val gradientStart: Color,
    val gradientEnd: Color,
    val tint: Color,
    val text: Color,
)

val DOMAIN_THEMES = mapOf(
    "d1" to DomainTheme(D1Dark1, D1Dark2, D1Tint, D1Dark2),
    "d2" to DomainTheme(D2Dark1, D2Dark2, D2Tint, D2Dark2),
    "d3" to DomainTheme(D3Dark1, D3Dark2, D3Tint, D3Dark2),
    "d4" to DomainTheme(D4Dark1, D4Dark2, D4Tint, D4Dark2),
    "d5" to DomainTheme(D5Dark1, D5Dark2, D5Tint, D5Dark2),
)

fun domainTheme(domainId: String): DomainTheme =
    DOMAIN_THEMES[domainId] ?: DomainTheme(Primary, Primary, BgSurface, Primary)
