import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, cardShadow } from "@/constants/brand";
import { FOOD_IMAGES } from "@/data/catalog";
import { useCart } from "@/context/cart-context";

type BrandHeaderProps = {
  showBack?: boolean;
  title?: string;
  subtitle?: string;
  rightAction?: "cart" | "none";
};

export function BrandHeader({
  showBack = false,
  title,
  subtitle,
  rightAction = "cart",
}: BrandHeaderProps) {
  const { totalCount } = useCart();

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity
            style={styles.iconButton}
            activeOpacity={0.8}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={20}
              color={BRAND.colors.textDark}
            />
          </TouchableOpacity>
        ) : (
          <Image
            source={FOOD_IMAGES.appLogo}
            style={styles.logoMark}
            contentFit="cover"
          />
        )}

        <View style={styles.titleBlock}>
          <Text style={styles.brandName} numberOfLines={1}>
            {title ?? "Cici's Hub"}
          </Text>
          <Text style={styles.tagline} numberOfLines={1}>
            {subtitle ?? "Freshness Every Morning"}
          </Text>
        </View>
      </View>

      {rightAction === "cart" ? (
        <TouchableOpacity
          style={styles.cartButton}
          activeOpacity={0.85}
          onPress={() => router.push("/cart")}
        >
          <Ionicons
            name="bag-outline"
            size={21}
            color={BRAND.colors.textDark}
          />
          {totalCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {totalCount > 99 ? "99+" : totalCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      ) : (
        <View style={styles.spacer} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: BRAND.spacing.md,
    paddingBottom: BRAND.spacing.md,
    backgroundColor: BRAND.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.colors.border,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
    paddingRight: 12,
  },
  logoMark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BRAND.colors.forest,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BRAND.colors.cream,
    justifyContent: "center",
    alignItems: "center",
  },
  titleBlock: {
    flex: 1,
  },
  brandName: {
    fontSize: 17,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    letterSpacing: -0.2,
  },
  tagline: {
    fontSize: 11.5,
    fontWeight: "500",
    color: BRAND.colors.textSecondary,
    marginTop: 1,
  },
  cartButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BRAND.colors.cream,
    justifyContent: "center",
    alignItems: "center",
    ...cardShadow,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: BRAND.colors.white,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  spacer: {
    width: 42,
  },
});
