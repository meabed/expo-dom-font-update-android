# DOM component font is missing after an expo-updates update on Android

Minimal setup for an Expo SDK 58 bug: a DOM component (`'use dom'`) uses a `.ttf` in `@font-face`, and the app also loads the same `.ttf` natively with `useFonts`. After an update is launched on Android, the DOM component's font request fails and the web view falls back to the system font. iOS is fine.

The bug was found in a production app. This repo shows the same setup on a blank template; it has not been built and run end to end here, because that needs an EAS project.

## Files

- `App.tsx`: native `useFonts({ Manrope_400Regular })`, so a release build embeds the `.ttf` in the APK's `res/raw`.
- `components/font-dom.tsx`: a DOM component with `@font-face { src: url(Asset.fromModule(Manrope_400Regular).uri) }`.
- `app.json`: expo-updates with a placeholder URL (`https://u.expo.dev/00000000-0000-0000-0000-000000000000`).

## Steps

1. `npm install`
2. Point expo-updates at your own project: `eas init` and `eas update:configure` (they replace the placeholder URL and add `extra.eas.projectId`).
3. Build and install a release APK on a channel, for example `eas build -p android --profile preview`.
4. Open the app. `isEmbeddedLaunch: true`, and the DOM line is drawn in Manrope (the page is `file:///android_asset/www.bundle/…` and the font sits beside it).
5. Change any text in `App.tsx` and publish an update: `eas update --channel <channel> --message "repro"`.
6. Kill and reopen the app until `isEmbeddedLaunch: false` and `updateId` is set.
7. The DOM line is now drawn in the fallback font. The native line is still Manrope.

## Why

`npx expo export --platform android` lists one asset for both bundles, `assets/bd3f6311d61e60094df4c83d68779675` (`ttf`). The DOM page's JS refers to it by the relative name `bd3f6311d61e60094df4c83d68779675.ttf`, so the browser looks for it beside the page, in the update's directory.

On Android, `EX_UPDATES_COPY_EMBEDDED_ASSETS` is false by default, so `DatabaseLauncher.embeddedAssetFileMap` does not copy an asset the APK already holds. It maps it to the APK instead (logcat):

```
embeddedAssetFileMap: bd3f6311d61e60094df4c83d68779675,ttf => file:///android_res/raw/node_modules_expogooglefonts_manrope_400regular_manrope_400regular.ttf
```

No `bd3f6311d61e60094df4c83d68779675.ttf` exists beside the update's DOM page, so the `@font-face` request fails.

## Workaround

Resolve the font URI on the native side, where `Asset.fromModule(font).uri` follows expo-updates' asset map, and pass it to the DOM component as a prop instead of resolving it inside the page.
