import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, buttonShadow, cardShadow } from "@/constants/brand";
import { VENDOR_PAYMENT } from "@/data/catalog";
import { PaymentMethod, useCart } from "@/context/cart-context";
import { BrandHeader } from "@/components/breakfast-express/brand-header";

export default function CheckoutScreen() {
  const {
    profile,
    breakfastItems,
    saladItems,
    breakfastKnownTotal,
    saladTotal,
    hasUnpricedBreakfast,
    totalCount,
    placeOrder,
  } = useCart();

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [floorOffice, setFloorOffice] = useState(profile.floorOffice);
  const [pickupNote, setPickupNote] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Mobile Money");

  const handlePlaceOrder = () => {
    if (totalCount === 0) {
      router.replace("/(tabs)");
      return;
    }
    if (!name.trim() || !phone.trim()) {
      Alert.alert(
        "Missing Details",
        "Please enter your name and phone number so the seller can reach you when your order is ready."
      );
      return;
    }

    const order = placeOrder({
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        floorOffice: floorOffice.trim(),
      },
      paymentMethod,
      pickupNote: pickupNote.trim() || undefined,
    });

    Alert.alert(
      "Order Placed!",
      `Order ${order.id} has been received. Collect it downstairs when ready.`,
      [
        {
          text: "View My Orders",
          onPress: () => router.replace("/(tabs)/orders"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <BrandHeader
          showBack
          title="Checkout"
          subtitle="Pickup downstairs only"
          rightAction="none"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Pickup Banner */}
          <View style={styles.pickupCard}>
            <View style={styles.pickupIcon}>
              <Ionicons
                name="location-outline"
                size={20}
                color={BRAND.colors.gold}
              />
            </View>
            <View style={styles.pickupCopy}>
              <Text style={styles.pickupTitle}>Pickup Only</Text>
              <Text style={styles.pickupText}>
                Your order will be prepared fresh by our vendor and collected
                downstairs when ready. No delivery.
              </Text>
            </View>
          </View>

          {/* Customer Details */}
          <Text style={styles.sectionTitle}>Customer Details</Text>
          <View style={styles.formCard}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Kwame Mensah"
              placeholderTextColor={BRAND.colors.textSecondary}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 024 000 0000"
              placeholderTextColor={BRAND.colors.textSecondary}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <Text style={styles.label}>Floor / Office (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 3rd Floor, Room 304"
              placeholderTextColor={BRAND.colors.textSecondary}
              value={floorOffice}
              onChangeText={setFloorOffice}
            />

            <Text style={styles.label}>Pickup Note (Optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="e.g. Coming down in 10 minutes"
              placeholderTextColor={BRAND.colors.textSecondary}
              value={pickupNote}
              onChangeText={setPickupNote}
              multiline
            />
          </View>

          {/* Payment Methods */}
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentStack}>
            {(["Mobile Money", "Cash"] as PaymentMethod[]).map((method) => {
              const selected = paymentMethod === method;
              return (
                <TouchableOpacity
                  key={method}
                  style={[
                    styles.paymentCard,
                    selected && styles.paymentCardActive,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => setPaymentMethod(method)}
                >
                  <View
                    style={[
                      styles.paymentIcon,
                      selected && styles.paymentIconActive,
                    ]}
                  >
                    <Ionicons
                      name={
                        method === "Mobile Money"
                          ? "phone-portrait-outline"
                          : "cash-outline"
                      }
                      size={20}
                      color={
                        selected ? BRAND.colors.white : BRAND.colors.forest
                      }
                    />
                  </View>
                  <View style={styles.paymentCopy}>
                    <Text style={styles.paymentTitle}>{method}</Text>
                    <Text style={styles.paymentSub}>
                      {method === "Mobile Money"
                        ? "Pay via MoMo when order is confirmed"
                        : "Pay in cash upon pickup downstairs"}
                    </Text>
                  </View>
                  <Ionicons
                    name={selected ? "radio-button-on" : "radio-button-off"}
                    size={22}
                    color={
                      selected
                        ? BRAND.colors.forest
                        : BRAND.colors.textSecondary
                    }
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          {paymentMethod === "Mobile Money" ? (
            <View style={styles.momoBox}>
              <Text style={styles.momoTitle}>
                Send {VENDOR_PAYMENT.network} after placing order
              </Text>
              <View style={styles.momoRow}>
                <Text style={styles.momoLabel}>Number</Text>
                <Text style={styles.momoValue}>
                  {VENDOR_PAYMENT.momoNumber}
                </Text>
              </View>
              <View style={styles.momoRow}>
                <Text style={styles.momoLabel}>Name</Text>
                <Text style={styles.momoValue}>{VENDOR_PAYMENT.momoName}</Text>
              </View>
              <View style={styles.momoRow}>
                <Text style={styles.momoLabel}>Amount</Text>
                <Text style={styles.momoAmount}>
                  GH₵{breakfastKnownTotal + saladTotal}
                </Text>
              </View>
              <Text style={styles.momoHint}>
                Use your Order ID as reference. The vendor confirms payment on
                her phone.
              </Text>
            </View>
          ) : (
            <View style={styles.cashBox}>
              <Ionicons
                name="cash-outline"
                size={16}
                color={BRAND.colors.forest}
              />
              <Text style={styles.cashText}>
                Pay GH₵{breakfastKnownTotal + saladTotal} in cash when you pick
                up downstairs.
              </Text>
            </View>
          )}

          {/* Combined Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Breakfast items</Text>
              <Text style={styles.summaryVal}>
                {breakfastItems.reduce((s, i) => s + i.quantity, 0)} (
                {breakfastKnownTotal > 0 && hasUnpricedBreakfast
                  ? `GH₵${breakfastKnownTotal} + TBC`
                  : breakfastKnownTotal > 0
                  ? `GH₵${breakfastKnownTotal}`
                  : "Price TBC"}
                )
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Salad items</Text>
              <Text style={styles.summaryVal}>
                {saladItems.reduce((s, i) => s + i.quantity, 0)} (GH₵
                {saladTotal})
              </Text>
            </View>
            <View
              style={[
                styles.summaryRow,
                {
                  marginTop: 8,
                  paddingTop: 10,
                  borderTopWidth: 1,
                  borderTopColor: BRAND.colors.border,
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "800",
                  color: BRAND.colors.textDark,
                }}
              >
                Total
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "800",
                  color: BRAND.colors.forest,
                }}
              >
                GH₵{breakfastKnownTotal + saladTotal}
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.placeBtn}
            activeOpacity={0.9}
            onPress={handlePlaceOrder}
          >
            <Text style={styles.placeBtnText}>Place Pickup Order</Text>
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={BRAND.colors.gold}
            />
          </TouchableOpacity>
        </View>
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
    paddingBottom: 24,
  },
  pickupCard: {
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.lg,
    padding: 15,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
    marginBottom: 20,
  },
  pickupIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(217, 164, 65, 0.16)",
    justifyContent: "center",
    alignItems: "center",
  },
  pickupCopy: {
    flex: 1,
  },
  pickupTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  pickupText: {
    fontSize: 12,
    lineHeight: 17,
    color: "rgba(250, 248, 243, 0.84)",
    marginTop: 3,
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    marginBottom: 10,
  },
  formCard: {
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    marginBottom: 20,
    ...cardShadow,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: BRAND.colors.textDark,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.md,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 14,
    color: BRAND.colors.textDark,
  },
  textArea: {
    height: 74,
    paddingTop: 12,
    textAlignVertical: "top",
  },
  paymentStack: {
    gap: 10,
    marginBottom: 20,
  },
  paymentCard: {
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    ...cardShadow,
  },
  paymentCardActive: {
    borderColor: BRAND.colors.forest,
    backgroundColor: BRAND.colors.forestSoft,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: BRAND.colors.cream,
    justifyContent: "center",
    alignItems: "center",
  },
  paymentIconActive: {
    backgroundColor: BRAND.colors.forest,
  },
  paymentCopy: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  paymentSub: {
    fontSize: 11.5,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
  },
  momoBox: {
    backgroundColor: BRAND.colors.forestSoft,
    borderRadius: BRAND.radius.lg,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FADDDD",
  },
  momoTitle: {
    fontSize: 13.5,
    fontWeight: "800",
    color: BRAND.colors.forestDark,
    marginBottom: 8,
  },
  momoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  momoLabel: {
    fontSize: 12.5,
    color: BRAND.colors.textSecondary,
    fontWeight: "600",
  },
  momoValue: {
    fontSize: 13.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  momoAmount: {
    fontSize: 14,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  momoHint: {
    fontSize: 11.5,
    lineHeight: 16,
    color: BRAND.colors.textSecondary,
    marginTop: 6,
  },
  cashBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.md,
    padding: 12,
    marginBottom: 20,
  },
  cashText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: "600",
    color: BRAND.colors.textDark,
  },
  summaryCard: {
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  summaryLabel: {
    fontSize: 13,
    color: BRAND.colors.textSecondary,
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  footer: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 12,
    paddingBottom: 20,
    backgroundColor: BRAND.colors.white,
    borderTopWidth: 1,
    borderTopColor: BRAND.colors.border,
  },
  placeBtn: {
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.md,
    height: 52,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    ...buttonShadow,
  },
  placeBtnText: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
});
