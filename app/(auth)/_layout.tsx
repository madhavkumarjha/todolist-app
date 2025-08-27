import { Stack } from "expo-router";

export default function AuthLayout() {
  // Allow unauthenticated users to access auth screens
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}