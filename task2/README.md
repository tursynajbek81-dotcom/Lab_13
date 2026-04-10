# Lab 13.2: Bottom Tab Navigation

Student Name: ____________________
Date: _______

## Overview
This task adds bottom tab navigation and nested stack navigation for app-wide sections.

## Files
- `App.tsx`: Loads `AppNavigator`.
- `src/navigation/AppNavigator.tsx`: Defines bottom tabs and nested stack navigators.
- `src/navigation/types.ts`: Defines both `RootStackParamList` and `TabParamList`.
- `src/screens/HomeScreen.tsx`: Home screen used inside the Home tab.
- `src/screens/SearchScreen.tsx`: Search tab screen with filtering and mock results.
- `src/screens/NotificationsScreen.tsx`: Notifications tab screen with read/unread state.
- `src/screens/ProfileScreen.tsx`: Profile screen inside the Profile tab.
- `src/screens/SettingsScreen.tsx`: Settings screen reachable from stacks.

## Navigation Features
- `BottomTab.Navigator` provides four tabs: Home, Search, Notifications, Profile.
- `Ionicons` tab icons are used with a notification badge on the Notifications tab.
- Each main tab hosts a stack navigator for nested screen flows.
- Type-safe navigation is enabled through shared TypeScript parameter lists.
