# Office TV Android

Android app for the Samsung WA65C interactive display. React, TypeScript, and Vite provide the interface; Capacitor hosts it in the native Android app. This folder has its own dependencies and an independent native Gradle project.

## Requirements

- Node.js 22.12 or later
- Android Studio with Android SDK Platform 36 or later installed
- JDK 21 for the included Gradle wrapper

## Develop and build the web app

Run these commands from `android-app/`:

```sh
npm ci
npm run dev
npm run build
```

## Build the Android app

### Build with Docker

Install and start Docker Desktop (or Docker Engine with the Compose plugin), then run this command from the repository root:

```sh
docker compose run --rm android-builder
```

The image includes Node.js 22.12, JDK 21, and Android SDK Platform 36. The command installs the locked npm dependencies, runs the existing `android:sync` script, and builds the debug APK with the included Gradle wrapper. The first run downloads the image dependencies and can take several minutes; later builds reuse the image and a persistent Gradle cache. You need an internet connection for dependency downloads.

The APK is available on the host at `android-app/android/app/build/outputs/apk/debug/app-debug.apk`. On Apple Silicon Macs, Docker Desktop runs the Linux x86_64 Android SDK tools through emulation.

If the build fails while downloading dependencies, check the internet connection and rerun the command. If Gradle reports an SDK or license error, rebuild the image with `docker compose build --no-cache android-builder` and rerun the build. On Apple Silicon, ensure Docker Desktop's Rosetta support is enabled if emulation is unavailable.

### Build natively

The Capacitor Android project is already included in `android/`. After installing dependencies, build and sync the web app into the native project:

```sh
npm run android:sync
```

To open the project in Android Studio:

```sh
npm run android:open
```

To build a debug APK from macOS or Linux, set `JAVA_HOME` to a JDK 21 installation, ensure Android Studio's SDK is configured, and run:

```sh
cd android
./gradlew assembleDebug
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

For a release APK, use Android Studio's **Build > Generate Signed Bundle / APK** flow and select APK. Create or select a signing key. Release artifacts are written under `android/app/build/outputs/apk/release/`.

## App details

- Application ID: `com.qualipro.officetv`
- App name: `Office TV`
- The WA65C runs Android 11; the included app supports API 24 and later.
- The app bundles its photo scenes and QualiPro brand assets for offline use.
- Schedule, weather, and announcement content are local sample content.

The Android native project and build output are separate from the Tizen app in `../tizen/`.
