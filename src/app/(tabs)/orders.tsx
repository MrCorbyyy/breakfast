import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, buttonShadow, cardShadow } from "@/constants/brand";
import { VENDOR_PAYMENT } from "@/data/catalog";
import { OrderRecord, useCart } from "@/context/cart-context";

type OrderTab = "active" | "completed";

const TRACK_STEPS = ["Received", "Preparing", "Ready for pickup"] as const;

function getStepIndex(status: OrderRecord["status"]) {
  if (status === "Received") return 0;
  if (status === "Preparing") return 1;
  return 2;
}

export default function OrdersScreen() {
  const { orders, totalCount, reorder, markPaymentSent } = useCart();
  const [activeTab, setActiveTab] = useState<OrderTab>("active");

  const filteredOrders = orders.filter((order) =>
    activeTab === "active"
      ? order.status !== "Completed"
      : order.status === "Completed"
  );

  const handleReorder = (order: OrderRecord) => {
    reorder(order);
    router.push("/cart");
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Bold Red Header Block */}
      <View style={styles.redHeader}>
        <SafeAreaView edges={["top"]}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.headerTitle}>My Orders</Text>
              <Text style={styles.headerSub}>
                Track your pickup orders downstairs
              </Text>
            </View>

            <TouchableOpacity
              style={styles.cartBtn}
              onPress={() => router.push("/cart")}
            >
              <Ionicons
                name="bag-outline"
                size={20}
                color={BRAND.colors.white}
              />
              {totalCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{totalCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>

      {/* Red Underline Tabs on Pure White */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "active" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("active")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "active" && styles.tabTextActive,
            ]}
          >
            Active Orders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "completed" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("completed")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "completed" && styles.tabTextActive,
            ]}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      {filteredOrders.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="receipt-outline"
              size={34}
              color={BRAND.colors.forest}
            />
          </View>
          <Text style={styles.emptyTitle}>
            {activeTab === "active" ? "No active orders" : "No past orders yet"}
          </Text>
          <Text style={styles.emptySub}>
            Place a breakfast or salad order and track it here from received to
            ready for pickup downstairs.
          </Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            activeOpacity={0.9}
            onPress={() => router.push("/menu")}
          >
            <Text style={styles.ctaBtnText}>Explore Menu</Text>
            <Ionicons
              name="arrow-forward"
              size={16}
              color={BRAND.colors.white}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {filteredOrders.map((order) => {
            const stepIndex = getStepIndex(order.status);
            const knownTotal = order.breakfastKnownTotal + order.saladTotal;
            const totalLabel =
              knownTotal > 0 && order.hasUnpricedBreakfast
                ? `GH₵${knownTotal} + TBC`
                : knownTotal > 0
                ? `GH₵${knownTotal}`
                : "Price TBC";

            return (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderTop}>
                  <View style={styles.orderIconBox}>
                    <Ionicons
                      name="fast-food-outline"
                      size={20}
                      color={BRAND.colors.forest}
                    />
                  </View>

                  <View style={styles.orderMeta}>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <Text style={styles.orderTime}>
                      {order.createdAt} · {order.paymentMethod} ·{" "}
                      {order.paymentStatus}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      order.status === "Ready for pickup" &&
                        styles.statusBadgeReady,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        order.status === "Ready for pickup" &&
                          styles.statusTextReady,
                      ]}
                    >
                      {order.status}
                    </Text>
                  </View>
                </View>

                {/* 3-Step Pickup Progress Tracker */}
                {order.status !== "Completed" && (
                  <View style={styles.progressWrap}>
                    <View style={styles.progressLineRow}>
                      {TRACK_STEPS.map((label, idx) => {
                        const done = idx <= stepIndex;
                        return (
                          <View key={label} style={styles.progressStep}>
                            <View
                              style={[
                                styles.progressDot,
                                done && styles.progressDotActive,
                              ]}
                            >
                              {done && (
                                <Ionicons
                                  name="checkmark"
                                  size={10}
                                  color={BRAND.colors.white}
                                />
                              )}
                            </View>
                            {idx < TRACK_STEPS.length - 1 && (
                              <View
                                style={[
                                  styles.progressTrack,
                                  idx < stepIndex && styles.progressTrackActive,
                                ]}
                              />
                            )}
                          </View>
                        );
                      })}
                    </View>
                    <View style={styles.progressLabelsRow}>
                      <Text style={styles.progressLabel}>Received</Text>
                      <Text
                        style={[
                          styles.progressLabel,
                          styles.progressLabelCenter,
                        ]}
                      >
                        Preparing
                      </Text>
                      <Text
                        style={[
                          styles.progressLabel,
                          styles.progressLabelRight,
                        ]}
                      >
                        Ready
                      </Text>
                    </View>
                  </View>
                )}

                {order.paymentMethod === "Mobile Money" &&
                  order.paymentStatus === "Pending payment" && (
                    <View style={styles.momoActionCard}>
                      <View style={styles.momoActionCopy}>
                        <Text style={styles.momoActionTitle}>
                          Send GH₵{knownTotal} to {VENDOR_PAYMENT.momoNumber}
                        </Text>
                        <Text style={styles.momoActionSub}>
                          {VENDOR_PAYMENT.momoName} · Ref: {order.id}
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={styles.sentBtn}
                        activeOpacity={0.85}
                        onPress={() => markPaymentSent(order.id)}
                      >
                        <Text style={styles.sentBtnText}>I&apos;ve sent</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                {order.paymentStatus === "Payment sent" && (
                  <View style={styles.awaitingBox}>
                    <Ionicons
                      name="time-outline"
                      size={14}
                      color={BRAND.colors.textDark}
                    />
                    <Text style={styles.awaitingText}>
                      MoMo sent — waiting for vendor confirmation.
                    </Text>
                  </View>
                )}

                {order.status === "Ready for pickup" && (
                  <View style={styles.readyBanner}>
                    <Ionicons
                      name="notifications"
                      size={15}
                      color={BRAND.colors.success}
                    />
                    <Text style={styles.readyBannerText}>
                      Order {order.id} is ready — come downstairs to pick up!
                    </Text>
                  </View>
                )}

                <View style={styles.divider} />

                {order.breakfastItems.map((item) => (
                  <Text key={item.cartId} style={styles.itemLine}>
                    <Text style={styles.itemQty}>{item.quantity}×</Text>{" "}
                    {item.name} — {item.summary}
                  </Text>
                ))}
                {order.saladItems.map((item) => (
                  <Text key={item.cartId} style={styles.itemLine}>
                    <Text style={styles.itemQty}>{item.quantity}×</Text> Fresh
                    Salad (GH₵{item.budget})
                    {item.excludedIngredients.length > 0
                      ? ` · No ${item.excludedIngredients.join(", ")}`
                      : ""}
                  </Text>
                ))}

                <View style={styles.orderFooter}>
                  <View style={styles.pickupRow}>
                    <Text style={styles.totalText}>{totalLabel}</Text>
                    <Text style={styles.pickupNote} numberOfLines={1}>
                      · {order.customer.name}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.reorderBtn}
                    activeOpacity={0.85}
                    onPress={() => handleReorder(order)}
                  >
                    <Ionicons
                      name="refresh"
                      size={13}
                      color={BRAND.colors.forest}
                    />
                    <Text style={styles.reorderText}>Reorder</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BRAND.colors.white,
  },
  redHeader: {
    backgroundColor: BRAND.colors.forest,
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  headerSub: {
    fontSize: 12.5,
    color: "rgba(255,255,255,0.84)",
    marginTop: 2,
  },
  cartBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  tabsRow: {
    flexDirection: "row",
    paddingHorizontal: BRAND.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.colors.border,
    backgroundColor: BRAND.colors.white,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 2.5,
    borderBottomColor: "transparent",
  },
  tabItemActive: {
    borderBottomColor: BRAND.colors.forest,
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: "700",
    color: BRAND.colors.textSecondary,
  },
  tabTextActive: {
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
    fontSize: 20,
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
  ctaBtn: {
    marginTop: 22,
    backgroundColor: BRAND.colors.forest,
    paddingHorizontal: 26,
    height: 48,
    borderRadius: BRAND.radius.pill,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
    ...buttonShadow,
  },
  ctaBtnText: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  scrollContent: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 16,
    paddingBottom: 104,
    gap: 12,
  },
  orderCard: {
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 15,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  orderTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  orderIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: BRAND.colors.forestSoft,
    justifyContent: "center",
    alignItems: "center",
  },
  orderMeta: {
    flex: 1,
  },
  orderId: {
    fontSize: 15.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  orderTime: {
    fontSize: 12,
    color: BRAND.colors.textSecondary,
    marginTop: 1,
  },
  statusBadge: {
    backgroundColor: BRAND.colors.forestSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BRAND.radius.pill,
  },
  statusBadgeReady: {
    backgroundColor: BRAND.colors.successSoft,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  statusTextReady: {
    color: BRAND.colors.success,
  },
  progressWrap: {
    marginTop: 14,
  },
  progressLineRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressStep: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  progressDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: BRAND.colors.creamDeep,
    justifyContent: "center",
    alignItems: "center",
  },
  progressDotActive: {
    backgroundColor: BRAND.colors.forest,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    backgroundColor: BRAND.colors.creamDeep,
    marginHorizontal: 4,
    borderRadius: 2,
  },
  progressTrackActive: {
    backgroundColor: BRAND.colors.forest,
  },
  progressLabelsRow: {
    flexDirection: "row",
    marginTop: 6,
  },
  progressLabel: {
    flex: 1,
    fontSize: 10.5,
    fontWeight: "600",
    color: BRAND.colors.textSecondary,
  },
  progressLabelCenter: {
    textAlign: "center",
  },
  progressLabelRight: {
    textAlign: "right",
  },
  readyBanner: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: BRAND.colors.successSoft,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: BRAND.radius.md,
  },
  readyBannerText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "700",
    color: BRAND.colors.success,
  },
  momoActionCard: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: BRAND.colors.forestSoft,
    padding: 10,
    borderRadius: BRAND.radius.md,
  },
  momoActionCopy: {
    flex: 1,
  },
  momoActionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: BRAND.colors.forestDark,
  },
  momoActionSub: {
    fontSize: 11,
    color: BRAND.colors.textSecondary,
    marginTop: 1,
  },
  sentBtn: {
    backgroundColor: BRAND.colors.forest,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BRAND.radius.pill,
  },
  sentBtnText: {
    fontSize: 11.5,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  awaitingBox: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: BRAND.colors.cream,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: BRAND.radius.md,
  },
  awaitingText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: "600",
    color: BRAND.colors.textDark,
  },
  divider: {
    height: 1,
    backgroundColor: BRAND.colors.border,
    marginVertical: 12,
  },
  itemLine: {
    fontSize: 13,
    lineHeight: 19,
    color: BRAND.colors.textDark,
    marginBottom: 4,
  },
  itemQty: {
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: BRAND.colors.border,
    gap: 10,
  },
  pickupRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 1,
  },
  pickupNote: {
    fontSize: 12,
    color: BRAND.colors.textSecondary,
    fontWeight: "600",
  },
  totalText: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  reorderBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: BRAND.colors.forestSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BRAND.radius.pill,
  },
  reorderText: {
    fontSize: 12,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
});
