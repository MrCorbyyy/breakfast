import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BRAND } from "@/constants/brand";
import { useCart } from "@/context/cart-context";

type TabMeta = {
  label: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
};

const TAB_META: Record<string, TabMeta> = {
  index: {
    label: "Food",
    activeIcon: "home",
    inactiveIcon: "home-outline",
  },
  menu: {
    label: "Menu",
    activeIcon: "search",
    inactiveIcon: "search-outline",
  },
  orders: {
    label: "Orders",
    activeIcon: "receipt",
    inactiveIcon: "receipt-outline",
  },
  cart: {
    label: "Carts",
    activeIcon: "cart",
    inactiveIcon: "cart-outline",
  },
  profile: {
    label: "Account",
    activeIcon: "person",
    inactiveIcon: "person-outline",
  },
};

const ROUTE_PATHS: Record<string, string> = {
  index: "/(tabs)",
  menu: "/(tabs)/menu",
  orders: "/(tabs)/orders",
  cart: "/(tabs)/cart",
  profile: "/(tabs)/profile",
};

export function FloatingTabBar({
  state,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { totalCount } = useCart();

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, Platform.OS === "ios" ? 16 : 12) },
      ]}
    >
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const meta = TAB_META[route.name];
          if (!meta) return null;

          const isFocused = state.index === index;
          const color = isFocused
            ? BRAND.colors.forest
            : BRAND.colors.textSecondary;

          const onPress = () => {
            if (navigation?.emit) {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
              return;
            }
            if (!isFocused) {
              const target = ROUTE_PATHS[route.name] ?? "/(tabs)";
              router.navigate(target as never);
            }
          };

          const onLongPress = () => {
            if (navigation?.emit) {
              navigation.emit({
                type: "tabLongPress",
                target: route.key,
              });
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              onLongPress={onLongPress}
              activeOpacity={0.85}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
            >
              <View style={styles.iconWrap}>
                <Ionicons
                  name={isFocused ? meta.activeIcon : meta.inactiveIcon}
                  size={21}
                  color={color}
                />
                {route.name === "cart" && totalCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {totalCount > 99 ? "99+" : totalCount}
                    </Text>
                  </View>
                )}
              </View>
              <Text
                style={[styles.label, isFocused && styles.labelActive]}
                numberOfLines={1}
              >
                {meta.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 14,
    right: 14,
    alignItems: "center",
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: BRAND.colors.white,
    borderRadius: 34,
    paddingHorizontal: 6,
    paddingVertical: 6,
    width: "100%",
    borderWidth: 1,
    borderColor: "#EFEFF2",
    elevation: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 28,
    gap: 2,
  },
  tabItemActive: {
    backgroundColor: "#F2F2F4",
  },
  iconWrap: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: BRAND.colors.white,
  },
  badgeText: {
    color: BRAND.colors.white,
    fontSize: 9,
    fontWeight: "800",
  },
  label: {
    fontSize: 10.5,
    fontWeight: "600",
    color: BRAND.colors.textSecondary,
  },
  labelActive: {
    color: BRAND.colors.forest,
    fontWeight: "700",
  },
});
