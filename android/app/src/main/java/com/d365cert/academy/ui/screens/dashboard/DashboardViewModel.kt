package com.d365cert.academy.ui.screens.dashboard

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.d365cert.academy.content.ContentLoader
import com.d365cert.academy.content.model.Domain
import com.d365cert.academy.data.entity.ProgressEntity
import com.d365cert.academy.data.repository.ProgressRepository
import com.d365cert.academy.domain.XpUtils
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

data class DashboardUiState(
    val progress: ProgressEntity         = ProgressEntity(),
    val domains: List<Domain>            = emptyList(),
    val completedLessons: List<String>   = emptyList(),
    val levelProgress: Float             = 0f,
    val xpToNext: Int?                   = null,
)

@HiltViewModel
class DashboardViewModel @Inject constructor(
    private val repo: ProgressRepository,
    private val content: ContentLoader,
) : ViewModel() {

    val uiState: StateFlow<DashboardUiState> = repo.progress.map { p ->
        DashboardUiState(
            progress         = p,
            domains          = content.domains,
            completedLessons = repo.completedLessons(),
            levelProgress    = XpUtils.getLevelProgress(p.xpTotal),
            xpToNext         = XpUtils.getXpToNextLevel(p.xpTotal),
        )
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), DashboardUiState())

    init {
        viewModelScope.launch { repo.regenHearts() }
    }
}
