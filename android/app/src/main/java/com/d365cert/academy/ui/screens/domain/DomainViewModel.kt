package com.d365cert.academy.ui.screens.domain

import androidx.lifecycle.SavedStateHandle
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.d365cert.academy.content.ContentLoader
import com.d365cert.academy.content.model.Domain
import com.d365cert.academy.content.model.Lesson
import com.d365cert.academy.data.repository.ProgressRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import javax.inject.Inject

data class DomainUiState(
    val domain: Domain?              = null,
    val lessons: List<Lesson>        = emptyList(),
    val completedLessons: List<String> = emptyList(),
)

@HiltViewModel
class DomainViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val repo: ProgressRepository,
    private val content: ContentLoader,
) : ViewModel() {

    private val domainId: String = savedStateHandle["domainId"] ?: ""

    val uiState: StateFlow<DomainUiState> = repo.progress.map {
        DomainUiState(
            domain           = content.domains.find { d -> d.id == domainId },
            lessons          = content.lessonsForDomain(domainId),
            completedLessons = repo.completedLessons(),
        )
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), DomainUiState())
}
