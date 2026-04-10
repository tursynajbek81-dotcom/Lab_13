import { StatusBar } from 'expo-status-bar';
import React from 'react';
import App from './task1/App';

export default function MainApp() {
  return (
    <>
      <App />
      <StatusBar style="auto" />
    </>
  );
}