# Joa Casino Royal Ice

React Native + TypeScript app using React Navigation, local images, and AsyncStorage.

## Run

Use Node 22.11 or newer.

```sh
npm install
cd ios
pod install
cd ..
npm start
```

In another terminal:

```sh
npm run ios
```

For Android, configure the Android SDK and JDK 17, then run `npm run android`.

## Features

- Four-second WebView loading animation and three-page onboarding.
- Eight ice arenas with full descriptions, future date/time selection, guest limits, and private-session pricing.
- Locally stored tickets with QR codes, sharing, used status, and automatic expiry grouping.
- Sixteen menu items, search, category filters, cart quantities, pickup selection, and saved order QR codes.
- Six attractions with full descriptions and links to the palace overview.
- Six lessons with instructions, bookmarks, completion tracking, and next-lesson navigation.
- Scrollable schematic palace map with search, categories, selectable locations, and zoom controls.
- English-language article, video, and PDF library with search, format filters, persistent bookmarks, sharing, and links to the original publisher.
- Responsive layouts for narrow phones and wider foldable windows, with a navigation rail and two-column collections where space permits. Layout is recalculated when window size or text scaling changes.
- Frost particles, entrance transitions, and spring feedback. Motion respects Reduce Motion, screen focus, and app background state.
- Settings, introduction replay, safety information, and confirmed local-data deletion.

All user records start empty. Only the supplied venue catalog is bundled. All images come from `src/assets`.

Bookings and orders are stored locally. No venue backend, availability service, payment processor, or kitchen submission endpoint was supplied. QR codes contain the saved record and do not constitute venue-issued admission or payment confirmation. The map is a schematic overview, not an indoor positioning service.

## Structure

- `src/components`: shared visual elements and theme
- `src/data`: supplied arena, menu, attraction, and lesson content; local image references
- `src/navigation`: typed stack and tab navigation
- `src/screens`: feature screens
- `src/state`: serialized AsyncStorage persistence and shared application state
- `src/utils`: date, pricing, and record helpers
- `__tests__`: persistence, recovery, date, and pricing checks

## Checks

```sh
npx tsc --noEmit
npm test -- --runInBand
npm run lint
```

Learning links come from [Learn to Skate USA](https://www.learntoskateusa.com/adults) and [U.S. Figure Skating](https://usfigureskating.org/sports/2025/10/15/learn-to-skate.aspx). Videos open externally; video playback requires an internet connection.

Assets use descriptive English filenames. Unused images and the React Native new-app-screen dependency have been removed. Existing saved data migrates automatically to include a separate resource bookmark list.

The iOS app uses `UISceneDelegate` with a scene-bound window so it can launch under iOS 27 and resize with the active scene. Foldable layouts respond to window dimensions rather than model-name detection.
