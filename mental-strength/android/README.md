# Mental Strength for Android

A small Android app that shows the web app (everything in the folder above this one) in a WebView.
The app's files are copied into the APK when it's built, so it works offline and loads nothing
from the internet. It asks for no permissions.

- Files are served from `https://appassets.androidplatform.net/`, a name Android reserves for this,
  so the page is a secure context: IndexedDB storage, the app lock's Web Crypto and modules all work.
- Phone numbers open the dialler, texts open messages, and websites open in the browser.
- Backups, the readable copy and calendar files are saved through Android's *Save to* screen
  (the page calls `MSAndroid.saveFile`, see `src/ui/download.js`). Restoring uses Android's file picker.
- The back button goes back a screen.
- `index.html` keeps `testing-tools` (remove it there for a release); `install-prompt` is dropped.

## Build

Needs JDK 17+, Gradle 8.13+ and the Android SDK (platform 35, build tools 35).

```
cd mental-strength/android
echo "sdk.dir=/path/to/android-sdk" > local.properties
gradle assembleRelease
```

The APK is `app/build/outputs/apk/release/app-release.apk`.

**Signing.** Put the release key next to this file with a `keystore.properties`:

```
storeFile=mental-strength-release.jks
storePassword=…
keyAlias=mentalstrength
keyPassword=…
```

Both are ignored by git: keep them private and safe. **Every update must be signed with the same key**,
or Android refuses to install it over the old app; the only way round that is uninstalling, which
deletes the app's data. Without `keystore.properties`, the build uses the debug key, which is fine
only for trying it out.

When the web app changes, bump `versionCode` (and `versionName`) in `app/build.gradle`, then build again.
