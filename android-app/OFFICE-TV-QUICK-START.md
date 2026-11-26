# QualiPro Office TV — office setup

## Calendar (Google Calendar)

1. Create a **dedicated office display calendar** in Google Calendar and add the office events from your phone or computer. Do not use a personal calendar. Google Calendar embedding may require making the dedicated calendar public; do not enable that for a calendar containing private events.
2. In Google Calendar on a computer, open **Settings → [office calendar] → Access permissions for events** as appropriate, then **Integrate calendar → Public URL to this calendar** / **Embed code**. Copy the URL from the `src="…"` in the embed code (it begins `https://calendar.google.com/calendar/embed?...`).
3. On the display, open **Office Calendar** from the home tiles and paste the URL into the setup field. Tap **SAVE CALENDAR**. The URL is saved on that display, so this does not need a rebuild. The calendar refreshes every 60 minutes; use REFRESH for an immediate reload. You can also set the default in `src/config/calendar.ts` before building.

The app currently ships with an intentionally blank URL and a setup prompt. No calendar or calendar ID is connected yet. The display validates that the URL is a Google Calendar embed URL.

## Gallery media

- Put photos in `public/media/images/` (JPG, PNG, WebP supported by Android WebView).
- Put videos in `public/media/videos/` (MP4/H.264 is the safest Android choice).
- Add each filename to `MEDIA_ITEMS` in `src/config/media.ts`, for example:

```ts
{ filename: 'welcome.jpg', type: 'image', title: 'Welcome', duration: 12 },
{ filename: 'team.mp4', type: 'video', title: 'Our team', order: 2 },
```

`duration` controls how long a still image appears in slideshow mode; omitted images use 12 seconds. Videos advance when playback ends. Files are ordered by `order`, then by their list position. Files must be listed in the config. Adding media to the installed app requires rebuilding/reinstalling the APK; the app package does not read the development laptop's folders directly.

## Build and install (from this folder)

```bash
npm ci
npm run android:sync
cd android
./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Enable Developer options/USB debugging on the Samsung display, connect it to the computer, and accept its debugging prompt. The build output is `android/app/build/outputs/apk/debug/app-debug.apk`.
