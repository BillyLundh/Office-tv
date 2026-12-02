# Office TV

This repository contains two independent applications for QualiPro office displays.

## Tizen

Location: [`tizen/`](tizen/)

Target: Samsung Tizen TVs, including the TU85CU8075. The Tizen source, Vite configuration, packaging metadata, assets, and setup instructions are in that folder. See [`tizen/README.md`](tizen/README.md) for Tizen Studio packaging and deployment.

```sh
cd tizen
npm ci
npm run dev
npm run build
```

## Android

Location: [`android-app/`](android-app/)

Target: Samsung WA65C interactive display running Android 11. This is a separate React, TypeScript, Vite, and Capacitor app with its own native Gradle project and dependencies.

```sh
cd android-app
npm ci
npm run dev
npm run build
npm run android:sync
```

To build a debug APK with Docker (Docker Desktop on macOS, including Apple Silicon, or Docker Engine on Linux), run this command from the repository root:

```sh
docker compose run --rm android-builder
```

The first build downloads the build image, Android SDK Platform 36, npm packages, and Gradle dependencies, so it takes longer and requires an internet connection. Later builds reuse Docker's image and Gradle cache. Source files are mounted from the host, and the APK is generated at `android-app/android/app/build/outputs/apk/debug/app-debug.apk`.

The container uses Node.js 22.12, JDK 21, Android SDK Platform 36, and the project's Gradle wrapper (8.14.3). On Apple Silicon, Docker runs the x86_64 Android command-line tools under emulation; Docker Desktop must have Rosetta support enabled if requested by Docker. For troubleshooting and the native development workflow, see [`android-app/README.md`](android-app/README.md).

Each app has its own `package.json` and lockfile. Install dependencies and run build commands from the relevant app folder; there is no shared root package manifest.
