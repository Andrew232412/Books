# Books App

React Native application for browsing a book library with detailed information about each book.

## Technologies

- **React Native** with **Expo** (SDK 54)
- **TypeScript**
- **Expo Router** for navigation
- **Firebase Remote Config** for fetching book data
- **React Native Firebase** for Firebase integration

## Installation

1. Install dependencies:

```bash
yarn install
```

or

```bash
npm install
```

2. Start the app:

```bash
yarn start
```

or

```bash
npm start
```

## Running

After starting, select a platform:

- **iOS**: Press `i` or select from menu
- **Android**: Press `a` or select from menu
- **Web**: Press `w` or select from menu

## Project Structure

```
modules/
├── home/              # Home screen with book library
├── details/           # Book details screen
└── shared/
    ├── components/    # Reusable components
    │   ├── BookCard/
    │   ├── BookSection/
    │   ├── Carousel/
    │   ├── SplashScreen/
    │   └── BookCoverItem/
    ├── hooks/         # Custom hooks
    ├── services/      # Services (Firebase)
    ├── config/        # Configuration (mock data)
    ├── theme/         # Design system (colors & typography)
    └── types/         # TypeScript types
```

## Theme

The project uses a centralized theme system (`modules/shared/theme/theme.ts`) for colors and typography.

**Example:**

```typescript
import { theme } from "@shared/theme";

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.color.white,
  },
  title: {
    ...theme.typography.bold24,
    color: theme.color.black,
  },
});
```

## Firebase Remote Config

The app uses Firebase Remote Config to fetch book data. Data is stored in the `json_data` parameter as JSON.

### Important: Expo Go Limitations

**Firebase Remote Config only works in native builds** (development build or production build via EAS).

In **Expo Go**, the app automatically falls back to mock data from `modules/shared/config/mockData.ts`. This happens because `@react-native-firebase` requires native modules that are not available in Expo Go.

### Firebase Setup

1. Ensure Firebase configuration files are present:

   - `google-services.json` (for Android)
   - `GoogleService-Info.plist` (for iOS)

2. In Firebase Console, create a Remote Config parameter with key `json_data`

3. Set the value as a JSON string with book data (see format in `modules/shared/config/mockData.ts`)

4. To use Firebase in the app, you need to create a **development build**:

```bash
eas build --profile development --platform ios
# or
eas build --profile development --platform android
```

## Development

The project uses a modular architecture with separation into:

- Components (`.tsx`, `.styles.ts`, `.types.ts`, `index.ts`)
- Services
- Hooks
- Types

All components follow a unified file structure for better code organization.

## Scripts

- `yarn start` - Start Expo dev server
- `yarn android` - Run on Android
- `yarn ios` - Run on iOS
- `yarn web` - Run in browser
- `yarn lint` - Run linter
