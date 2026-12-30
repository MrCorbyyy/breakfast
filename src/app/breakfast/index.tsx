import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, buttonShadow, cardShadow } from "@/constants/brand";
import {
  BREAKFAST_ITEMS,
  BreakfastGroup,
  BreakfastProduct,
} from "@/data/catalog";
import { useCart } from "@/context/cart-context";
import { BrandHeader } from "@/components/breakfast-express/brand-header";
import { CustomizationModal } from "@/components/breakfast-express/customization-modal";

const GROUPS: { key: BreakfastGroup; label: string; hint: string }[] = [
  {
    key: "porridge-drinks",
    label: "Porridge & Hot Drinks",
    hint: "Tom Brown, Oats, Wheat, Rice Water, Tea & Lipton · Disposable cup with lid",
  },
  {
    key: "bread",
    label: "Bread",
    hint: "Butter, Sugar or Tea bread · GH₵5, GH₵7 or GH₵10",
  },
  {
    key: "eggs-sausages",
    label: "Eggs & Sausages",
    hint: "Order fried eggs alone, sausages alone, or mix them together",
  },
];

export default function BreakfastScreen() {
  const { addBreakfastItem, totalCount } = useCart();
  const [activeProduct, setActiveProduct] = useState<BreakfastProduct | null>(
    null
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <BrandHeader
          showBack
          title="Breakfast"
          subtitle="Tap an item to customize"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.noteCard}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color={BRAND.colors.forest}
            />
            <Text style={styles.noteText}>
              Customize milk, sugar, bread filling, and quantities. Confirmed
              prices will be updated shortly.
            </Text>
          </View>

          {GROUPS.map((group) => {
            const items = BREAKFAST_ITEMS.filter((i) => i.group === group.key);
            return (
              <View key={group.key} style={styles.groupBlock}>
                <Text style={styles.groupTitle}>{group.label}</Text>
                <Text style={styles.groupHint}>{group.hint}</Text>

                <View style={styles.groupList}>
                  {items.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.card}
                      activeOpacity={0.85}
                      onPress={() => setActiveProduct(item)}
                    >
                      <Image
                        source={item.image}
                        style={styles.image}
                        contentFit="cover"
                      />
                      <View style={styles.cardInfo}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.desc} numberOfLines={2}>
                          {item.description}
                        </Text>
                        <Text style={styles.customizeLabel}>
                          {item.id === "bread-eggs" || item.id === "bread"
                            ? "From GH₵5 · Tap to customize"
                            : item.id === "egg-sausage-combo"
                            ? "1 egg GH₵5 · 2 GH₵8 · Sausage GH₵4"
                            : item.id === "fried-eggs"
                            ? "GH₵5 each · 2 for GH₵8"
                            : item.price !== undefined
                            ? `GH₵${item.price} · Tap to customize`
                            : "Tap to customize"}
                        </Text>
                      </View>
                      <View style={styles.addBtn}>
                        <Ionicons
                          name="add"
                          size={19}
                          color={BRAND.colors.white}
                        />
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            );
          })}
        </ScrollView>

        {totalCount > 0 && (
          <View style={styles.floatingBar}>
            <TouchableOpacity
              style={styles.cartBar}
              activeOpacity={0.92}
              onPress={() => router.push("/cart")}
            >
              <View style={styles.cartCountPill}>
                <Text style={styles.cartCountText}>{totalCount}</Text>
              </View>
              <Text style={styles.cartBarText}>View Cart &amp; Checkout</Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color={BRAND.colors.white}
              />
            </TouchableOpacity>
          </View>
        )}

        <CustomizationModal
          product={activeProduct}
          visible={activeProduct !== null}
          onClose={() => setActiveProduct(null)}
          onConfirm={({ quantity, summary, unitPrice, notes }) => {
            if (!activeProduct) return;
            addBreakfastItem({
              productId: activeProduct.id,
              name: activeProduct.name,
              quantity,
              summary,
              unitPrice,
              notes,
            });
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BRAND.colors.cream,
  },
  container: {
    flex: 1,
    backgroundColor: BRAND.colors.cream,
  },
  scrollContent: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingBottom: 96,
  },
  noteCard: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    backgroundColor: BRAND.colors.forestSoft,
    padding: 12,
    borderRadius: BRAND.radius.md,
    marginBottom: 8,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: BRAND.colors.forest,
    fontWeight: "500",
  },
  groupBlock: {
    marginTop: 18,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  groupHint: {
    fontSize: 12,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
    marginBottom: 12,
  },
  groupList: {
    gap: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: BRAND.colors.creamDeep,
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontSize: 15.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  desc: {
    fontSize: 12,
    lineHeight: 16,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
  },
  customizeLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: BRAND.colors.gold,
    marginTop: 5,
  },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
  },
  floatingBar: {
    position: "absolute",
    left: BRAND.spacing.xl,
    right: BRAND.spacing.xl,
    bottom: 20,
  },
  cartBar: {
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.lg,
    height: 54,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    ...buttonShadow,
  },
  cartCountPill: {
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND.colors.gold,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  cartCountText: {
    fontSize: 13,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  cartBarText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: BRAND.colors.white,
  },
});
