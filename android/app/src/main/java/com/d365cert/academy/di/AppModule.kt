package com.d365cert.academy.di

import dagger.Module
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent

@Module
@InstallIn(SingletonComponent::class)
object AppModule
// ContentLoader y ProgressRepository se auto-inyectan via @Inject constructor + @Singleton
