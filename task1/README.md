# Lab 13.1: Stack Navigation

Student Name: ____________________
Date: _______

## Overview
This task implements stack-based navigation using `@react-navigation/native` and `@react-navigation/native-stack`.

## Files
- `App.tsx`: Sets up `NavigationContainer` and `Stack.Navigator`.
- `src/navigation/types.ts`: Defines `RootStackParamList` for type-safe route parameters.
- `src/screens/HomeScreen.tsx`: Home screen with navigation actions to `Profile` and `Settings`.
- `src/screens/ProfileScreen.tsx`: Profile screen that receives `userId` route parameter.
- `src/screens/SettingsScreen.tsx`: Settings screen with toggle options and actions.

## Navigation Features
- `NavigationContainer` wraps the app navigation state.
- `Stack.Navigator` defines `Home`, `Profile`, and `Settings` screens.
- `navigation.navigate()` is used to pass route parameters to the profile screen.
- Header appearance is customized globally.
