plugins {
    id("com.android.application")
}

/** 서명 키: 환경변수 KEYSTORE_PATH / KEYSTORE_PASSWORD / KEY_ALIAS / KEY_PASSWORD 가 있으면 업로드 키로 서명한다. */
val ksPath: String? = System.getenv("KEYSTORE_PATH")
val ksPass: String? = System.getenv("KEYSTORE_PASSWORD")

android {
    namespace = "kr.maxdrive.baekban"
    compileSdk = 35

    defaultConfig {
        applicationId = "kr.maxdrive.baekban"
        minSdk = 24
        targetSdk = 35
        versionCode = (System.getenv("VERSION_CODE") ?: "1").toInt()
        versionName = System.getenv("VERSION_NAME") ?: "1.0.0"
        resValue("string", "app_name", "한끼백반")
    }

    signingConfigs {
        if (ksPath != null && ksPass != null) {
            create("upload") {
                storeFile = file(ksPath)
                storeType = "PKCS12"
                storePassword = ksPass
                keyAlias = System.getenv("KEY_ALIAS") ?: "upload"
                keyPassword = System.getenv("KEY_PASSWORD") ?: ksPass
                enableV1Signing = true
                enableV2Signing = true
            }
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            isShrinkResources = false
            signingConfig = if (ksPath != null && ksPass != null) {
                signingConfigs.getByName("upload")
            } else {
                signingConfigs.getByName("debug")
            }
        }
        getByName("debug") {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    packaging {
        resources.excludes += setOf("META-INF/*.kotlin_module")
    }

    lint {
        abortOnError = false
    }
}

dependencies {
    // Trusted Web Activity (PWA를 전체화면 네이티브 앱처럼 띄운다)
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.6.2")
    // 위치 권한 위임 — 웹의 '내 위치로'가 안드로이드 위치 권한을 쓴다
    implementation("com.google.androidbrowserhelper:locationdelegation:1.1.2")
}
