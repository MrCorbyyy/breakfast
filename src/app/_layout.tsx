import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Stack, router, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CartProvider, useCart } from "@/context/cart-context";
import { LaunchSplash } from "@/components/breakfast-express/launch-splash";

function AppShell() {
  const { isAuthenticated } = useCart();
  const segments = useSegments();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const inAuth = segments[0] === "auth";
    if (!isAuthenticated && !inAuth) {
      router.replace("/auth" as never);
    } else if (isAuthenticated && inAuth) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, segments]);

  return (
    <View style={styles.root}>
      <StatusBar style={showSplash ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="auth/index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="breakfast/index" />
        <Stack.Screen name="salad/index" />
        <Stack.Screen name="cart/index" />
        <Stack.Screen name="checkout/index" />
      </Stack>

      {showSplash && <LaunchSplash onFinish={() => setShowSplash(false)} />}
    </View>
  );
}

export default function RootLayout() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
