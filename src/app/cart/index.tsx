import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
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
import { BREAKFAST_ITEMS, FOOD_IMAGES } from "@/data/catalog";
import { useCart } from "@/context/cart-context";

function getBreakfastImage(productId: string) {
  return (
    BREAKFAST_ITEMS.find((item) => item.id === productId)?.image ??
    FOOD_IMAGES.breadEggs
  );
}

export default function CartScreen({ isTab = false }: { isTab?: boolean }) {
  const {
    breakfastItems,
    saladItems,
    breakfastKnownTotal,
    saladTotal,
    hasUnpricedBreakfast,
    totalCount,
    updateBreakfastQty,
    removeBreakfastItem,
    updateSaladQty,
    removeSaladItem,
  } = useCart();

  const knownGrandTotal = breakfastKnownTotal + saladTotal;
  const totalDisplay =
    knownGrandTotal > 0 && hasUnpricedBreakfast
      ? `GH₵${knownGrandTotal} + TBC`
      : knownGrandTotal > 0
      ? `GH₵${knownGrandTotal}`
      : "Price TBC";

  const isEmpty = totalCount === 0;

  const btnScale = useRef(new Animated.Value(1)).current;
  const arrowSlide = useRef(new Animated.Value(0)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isEmpty) return;

    const arrowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(arrowSlide, {
          toValue: 5,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(arrowSlide, {
          toValue: 0,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.03,
          duration: 950,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 1,
          duration: 950,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    arrowLoop.start();
    pulseLoop.start();
    return () => {
      arrowLoop.stop();
      pulseLoop.stop();
    };
  }, [isEmpty, arrowSlide, pulseScale]);

  const handleProceedPressIn = () => {
    Animated.spring(btnScale, {
      toValue: 0.93,
      useNativeDriver: true,
      speed: 35,
      bounciness: 6,
    }).start();
  };

  const handleProceedPressOut = () => {
    Animated.spring(btnScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 25,
      bounciness: 8,
    }).start();
  };

  const handleProceed = () => {
    Animated.sequence([
      Animated.timing(btnScale, {
        toValue: 0.95,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(btnScale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push("/checkout" as never);
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        {/* Crisp White Cart Header */}
        <View style={styles.header}>
          {isTab ? (
            <View style={styles.headerSpacer} />
          ) : (
            <TouchableOpacity
              style={styles.backBtn}
              activeOpacity={0.8}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={BRAND.colors.textDark}
              />
            </TouchableOpacity>
          )}

          <Text style={styles.headerTitle}>Your Cart</Text>

          <View style={styles.countPill}>
            <Text style={styles.countPillText}>{totalCount}</Text>
          </View>
        </View>

        {isEmpty ? (
          <View style={styles.emptyWrap}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="bag-outline"
                size={36}
                color={BRAND.colors.forest}
              />
            </View>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySub}>
              Add breakfast or build a fresh salad to order ahead for pickup
              downstairs.
            </Text>
            <View style={styles.emptyActions}>
              <TouchableOpacity
                style={styles.primaryPillBtn}
                onPress={() => router.push("/breakfast")}
              >
                <Text style={styles.primaryPillBtnText}>Order Breakfast</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryPillBtn}
                onPress={() => router.push("/salad")}
              >
                <Text style={styles.secondaryPillBtnText}>Build Salad</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              {/* Pickup Strip */}
              <View style={styles.pickupStrip}>
                <Ionicons
                  name="location"
                  size={16}
                  color={BRAND.colors.forest}
                />
                <Text style={styles.pickupStripText}>
                  Pickup only · Collect downstairs when ready
                </Text>
              </View>

              {/* Breakfast Section */}
              {breakfastItems.length > 0 && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Breakfast</Text>
                    <TouchableOpacity onPress={() => router.push("/breakfast")}>
                      <Text style={styles.addMore}>+ Add more</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.cardStack}>
                    {breakfastItems.map((item) => (
                      <View key={item.cartId} style={styles.itemCard}>
                        <Image
                          source={getBreakfastImage(item.productId)}
                          style={styles.itemThumb}
                          contentFit="cover"
                        />

                        <View style={styles.itemMain}>
                          <View style={styles.itemTop}>
                            <Text style={styles.itemName} numberOfLines={1}>
                              {item.name}
                            </Text>
                            <TouchableOpacity
                              onPress={() => removeBreakfastItem(item.cartId)}
                              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            >
                              <Ionicons
                                name="close"
                                size={18}
                                color={BRAND.colors.textSecondary}
                              />
                            </TouchableOpacity>
                          </View>

                          <Text style={styles.itemSummary} numberOfLines={2}>
                            {item.summary}
                          </Text>

                          {item.notes && (
                            <Text style={styles.itemNote} numberOfLines={1}>
                              Note: {item.notes}
                            </Text>
                          )}

                          <View style={styles.itemBottom}>
                            {item.unitPrice !== undefined ? (
                              <Text style={styles.priceText}>
                                GH₵{item.unitPrice * item.quantity}
                              </Text>
                            ) : (
                              <Text style={styles.tbcText}>Price TBC</Text>
                            )}

                            <View style={styles.stepper}>
                              <TouchableOpacity
                                style={styles.stepBtn}
                                onPress={() =>
                                  updateBreakfastQty(item.cartId, -1)
                                }
                              >
                                <Ionicons
                                  name="remove"
                                  size={14}
                                  color={BRAND.colors.textDark}
                                />
                              </TouchableOpacity>
                              <Text style={styles.stepVal}>
                                {item.quantity}
                              </Text>
                              <TouchableOpacity
                                style={styles.stepBtnRed}
                                onPress={() =>
                                  updateBreakfastQty(item.cartId, 1)
                                }
                              >
                                <Ionicons
                                  name="add"
                                  size={14}
                                  color={BRAND.colors.white}
                                />
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {/* Salad Section */}
              {saladItems.length > 0 && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Salad</Text>
                    <TouchableOpacity onPress={() => router.push("/salad")}>
                      <Text style={styles.addMore}>+ Add more</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.cardStack}>
                    {saladItems.map((item) => (
                      <View key={item.cartId} style={styles.itemCard}>
                        <Image
                          source={FOOD_IMAGES.catSalad}
                          style={styles.itemThumb}
                          contentFit="cover"
                        />

                        <View style={styles.itemMain}>
                          <View style={styles.itemTop}>
                            <Text style={styles.itemName} numberOfLines={1}>
                              Fresh Salad
                            </Text>
                            <TouchableOpacity
                              onPress={() => removeSaladItem(item.cartId)}
                              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            >
                              <Ionicons
                                name="close"
                                size={18}
                                color={BRAND.colors.textSecondary}
                              />
                            </TouchableOpacity>
                          </View>

                          <Text style={styles.itemSummary} numberOfLines={2}>
                            {item.includedIngredients.join(", ")}
                          </Text>

                          {item.excludedIngredients.length > 0 && (
                            <Text style={styles.excludedText} numberOfLines={1}>
                              No: {item.excludedIngredients.join(", ")}
                            </Text>
                          )}

                          <View style={styles.itemBottom}>
                            <Text style={styles.priceText}>
                              GH₵{item.budget * item.quantity}
                            </Text>

                            <View style={styles.stepper}>
                              <TouchableOpacity
                                style={styles.stepBtn}
                                onPress={() => updateSaladQty(item.cartId, -1)}
                              >
                                <Ionicons
                                  name="remove"
                                  size={14}
                                  color={BRAND.colors.textDark}
                                />
                              </TouchableOpacity>
                              <Text style={styles.stepVal}>
                                {item.quantity}
                              </Text>
                              <TouchableOpacity
                                style={styles.stepBtnRed}
                                onPress={() => updateSaladQty(item.cartId, 1)}
                              >
                                <Ionicons
                                  name="add"
                                  size={14}
                                  color={BRAND.colors.white}
                                />
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {/* Order Summary Card */}
              <View style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Payment Summary</Text>

                {breakfastItems.length > 0 && (
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>
                      Breakfast (
                      {breakfastItems.reduce((s, i) => s + i.quantity, 0)})
                    </Text>
                    <Text style={styles.tbcText}>
                      {breakfastKnownTotal > 0 && hasUnpricedBreakfast
                        ? `GH₵${breakfastKnownTotal} + TBC`
                        : breakfastKnownTotal > 0
                        ? `GH₵${breakfastKnownTotal}`
                        : "Confirmed at pickup"}
                    </Text>
                  </View>
                )}

                {saladItems.length > 0 && (
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>
                      Salad ({saladItems.reduce((s, i) => s + i.quantity, 0)})
                    </Text>
                    <Text style={styles.summaryVal}>GH₵{saladTotal}</Text>
                  </View>
                )}

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Payment options</Text>
                  <Text style={styles.summaryVal}>Cash · Mobile Money</Text>
                </View>
              </View>
            </ScrollView>

            {/* Sticky Bottom Checkout Footer */}
            <View style={[styles.footer, isTab && styles.footerTab]}>
              <View style={styles.totalBlock}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{totalDisplay}</Text>
              </View>

              <Animated.View
                style={{
                  transform: [
                    { scale: Animated.multiply(btnScale, pulseScale) },
                  ],
                }}
              >
                <TouchableOpacity
                  style={styles.checkoutBtn}
                  activeOpacity={0.92}
                  onPressIn={handleProceedPressIn}
                  onPressOut={handleProceedPressOut}
                  onPress={handleProceed}
                >
                  <Text style={styles.checkoutBtnText}>Proceed</Text>
                  <Animated.View
                    style={{ transform: [{ translateX: arrowSlide }] }}
                  >
                    <Ionicons
                      name="arrow-forward"
                      size={17}
                      color={BRAND.colors.white}
                    />
                  </Animated.View>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BRAND.colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: BRAND.colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: BRAND.spacing.xl,
    paddingVertical: 12,
    backgroundColor: BRAND.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.colors.border,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: BRAND.colors.cream,
    justifyContent: "center",
    alignItems: "center",
  },
  headerSpacer: {
    width: 38,
    height: 38,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  countPill: {
    minWidth: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: BRAND.colors.forestSoft,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  countPillText: {
    fontSize: 13,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyIcon: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: BRAND.colors.forestSoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  emptySub: {
    fontSize: 13.5,
    lineHeight: 20,
    color: BRAND.colors.textSecondary,
    textAlign: "center",
    marginTop: 6,
  },
  emptyActions: {
    width: "100%",
    gap: 10,
    marginTop: 24,
  },
  primaryPillBtn: {
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.pill,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    ...buttonShadow,
  },
  primaryPillBtnText: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  secondaryPillBtn: {
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.pill,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryPillBtnText: {
    fontSize: 14.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  scrollContent: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 14,
    paddingBottom: 26,
  },
  pickupStrip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: BRAND.colors.forestSoft,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BRAND.radius.md,
    marginBottom: 18,
  },
  pickupStripText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.forestDark,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  addMore: {
    fontSize: 13,
    fontWeight: "700",
    color: BRAND.colors.forest,
  },
  cardStack: {
    gap: 12,
  },
  itemCard: {
    flexDirection: "row",
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  itemThumb: {
    width: 78,
    height: 78,
    borderRadius: 14,
    backgroundColor: BRAND.colors.cream,
  },
  itemMain: {
    flex: 1,
    justifyContent: "space-between",
  },
  itemTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  itemName: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  itemSummary: {
    fontSize: 12,
    lineHeight: 16,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
  },
  excludedText: {
    fontSize: 11.5,
    color: BRAND.colors.danger,
    marginTop: 2,
    fontWeight: "600",
  },
  itemNote: {
    fontSize: 11.5,
    color: BRAND.colors.forest,
    marginTop: 2,
    fontStyle: "italic",
  },
  itemBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  priceText: {
    fontSize: 15.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  tbcText: {
    fontSize: 12,
    fontWeight: "700",
    color: BRAND.colors.forest,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.pill,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  stepBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  stepBtnRed: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
  },
  stepVal: {
    fontSize: 13.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    minWidth: 16,
    textAlign: "center",
  },
  summaryCard: {
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.lg,
    padding: 16,
    gap: 8,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    marginBottom: 2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 13,
    color: BRAND.colors.textSecondary,
  },
  summaryVal: {
    fontSize: 13.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 14,
    paddingBottom: 24,
    backgroundColor: BRAND.colors.white,
    borderTopWidth: 1,
    borderTopColor: BRAND.colors.border,
    gap: 16,
  },
  footerTab: {
    paddingBottom: 100,
  },
  totalBlock: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: BRAND.colors.textSecondary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    marginTop: 1,
  },
  checkoutBtn: {
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.pill,
    height: 50,
    paddingHorizontal: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    ...buttonShadow,
  },
  checkoutBtnText: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
});
