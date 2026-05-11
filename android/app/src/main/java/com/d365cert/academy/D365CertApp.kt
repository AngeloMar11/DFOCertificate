package com.d365cert.academy

import android.app.Application
import com.d365cert.academy.data.ObjectBox
import dagger.hilt.android.HiltAndroidApp

@HiltAndroidApp
class D365CertApp : Application() {
    override fun onCreate() {
        super.onCreate()
        ObjectBox.init(this)
    }
}
