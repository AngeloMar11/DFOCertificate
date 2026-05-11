package com.d365cert.academy.ui.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.d365cert.academy.ui.screens.dashboard.DashboardScreen
import com.d365cert.academy.ui.screens.domain.DomainScreen
import com.d365cert.academy.ui.screens.lesson.LessonScreen

object Routes {
    const val DASHBOARD        = "dashboard"
    const val DOMAIN           = "domain/{domainId}"
    const val LESSON           = "lesson/{lessonId}"

    fun domain(id: String)  = "domain/$id"
    fun lesson(id: String)  = "lesson/$id"
}

@Composable
fun AppNavigation() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = Routes.DASHBOARD) {

        composable(Routes.DASHBOARD) {
            DashboardScreen(
                onDomainClick = { id -> navController.navigate(Routes.domain(id)) },
            )
        }

        composable(
            route     = Routes.DOMAIN,
            arguments = listOf(navArgument("domainId") { type = NavType.StringType }),
        ) { back ->
            val domainId = back.arguments?.getString("domainId") ?: return@composable
            DomainScreen(
                domainId    = domainId,
                onBack      = { navController.popBackStack() },
                onLessonClick = { id -> navController.navigate(Routes.lesson(id)) },
            )
        }

        composable(
            route     = Routes.LESSON,
            arguments = listOf(navArgument("lessonId") { type = NavType.StringType }),
        ) { back ->
            val lessonId = back.arguments?.getString("lessonId") ?: return@composable
            LessonScreen(
                lessonId  = lessonId,
                onBack    = { navController.popBackStack() },
                onFinished = { domainId ->
                    navController.navigate(Routes.domain(domainId)) {
                        popUpTo(Routes.DOMAIN) { inclusive = true }
                    }
                },
            )
        }
    }
}
