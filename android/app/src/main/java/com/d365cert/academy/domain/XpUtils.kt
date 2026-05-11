package com.d365cert.academy.domain

object XpUtils {
    private val levels = listOf(
        "Aprendiz"   to 0,
        "Dev Junior" to 50,
        "Developer"  to 150,
        "Senior Dev" to 300,
        "Arquitecto" to 500,
    )

    fun getLevelName(xp: Int): String =
        levels.lastOrNull { xp >= it.second }?.first ?: "Aprendiz"

    fun getXpToNextLevel(xp: Int): Int? {
        val next = levels.firstOrNull { it.second > xp } ?: return null
        return next.second - xp
    }

    fun getLevelProgress(xp: Int): Float {
        val currentMin = levels.lastOrNull { xp >= it.second }?.second ?: 0
        val nextMin    = levels.firstOrNull { it.second > xp }?.second ?: return 1f
        return (xp - currentMin).toFloat() / (nextMin - currentMin).toFloat()
    }
}
