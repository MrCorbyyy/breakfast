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
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, buttonShadow, cardShadow } from "@/constants/brand";
import { useCart } from "@/context/cart-context";

export default function ProfileScreen() {
  const { profile, updateProfile, signOut } = useCart();
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [floorOffice, setFloorOffice] = useState(profile.floorOffice);

  const handleSave = () => {
    updateProfile({
      name: name.trim(),
      phone: phone.trim(),
      floorOffice: floorOffice.trim(),
    });
    Alert.alert("Saved", "Your pickup details have been updated.");
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Bold Red Header Block */}
      <View style={styles.redHeader}>
        <SafeAreaView edges={["top"]}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={28} color={BRAND.colors.forest} />
            </View>
            <View style={styles.avatarCopy}>
              <Text style={styles.userName}>
                {profile.name || "Cici's Hub Guest"}
              </Text>
              <Text style={styles.userMeta}>
                {profile.floorOffice || "Pickup member · Downstairs"}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Pickup Details</Text>
          <Text style={styles.sectionSub}>
            Saved for faster checkout every morning.
          </Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor={BRAND.colors.textSecondary}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 024 000 0000"
            placeholderTextColor={BRAND.colors.textSecondary}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <Text style={styles.label}>Floor / Office</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 2nd Floor, Operations"
            placeholderTextColor={BRAND.colors.textSecondary}
            value={floorOffice}
            onChangeText={setFloorOffice}
          />

          <TouchableOpacity
            style={styles.saveBtn}
            activeOpacity={0.9}
            onPress={handleSave}
          >
            <Text style={styles.saveBtnText}>Save Details</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.authLinkCard}
          activeOpacity={0.85}
          onPress={() => {
            signOut();
            router.replace("/auth" as never);
          }}
        >
          <View style={styles.authLinkIcon}>
            <Ionicons
              name="log-out-outline"
              size={20}
              color={BRAND.colors.forest}
            />
          </View>
          <View style={styles.infoCopy}>
            <Text style={styles.authLinkTitle}>Log Out</Text>
            <Text style={styles.authLinkSub}>
              Return to the Sign In / Create Account screen.
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={BRAND.colors.textSecondary}
          />
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons
              name="fast-food-outline"
              size={20}
              color={BRAND.colors.forest}
            />
          </View>
          <View style={styles.infoCopy}>
            <Text style={styles.infoTitle}>Cici&apos;s Hub</Text>
            <Text style={styles.infoSub}>
              Single-vendor pickup ordering for breakfast and fresh salad.
              Payments accepted: Cash &amp; Mobile Money.
            </Text>
          </View>
        </View>
      </ScrollView>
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
    paddingTop: 14,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarCopy: {
    flex: 1,
  },
  userName: {
    fontSize: 19,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  userMeta: {
    fontSize: 12.5,
    color: "rgba(255,255,255,0.84)",
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 18,
    paddingBottom: 104,
    gap: 14,
  },
  formCard: {
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  sectionSub: {
    fontSize: 12,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
    marginBottom: 6,
  },
  label: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
    marginTop: 12,
    marginBottom: 6,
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
  saveBtn: {
    marginTop: 20,
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.pill,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    ...buttonShadow,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  infoCard: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
    backgroundColor: BRAND.colors.forestSoft,
    borderRadius: BRAND.radius.lg,
    padding: 14,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  infoCopy: {
    flex: 1,
  },
  authLinkCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  authLinkIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: BRAND.colors.forestSoft,
    justifyContent: "center",
    alignItems: "center",
  },
  authLinkTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  authLinkSub: {
    fontSize: 11.5,
    color: BRAND.colors.textSecondary,
    marginTop: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: BRAND.colors.forestDark,
  },
  infoSub: {
    fontSize: 12,
    lineHeight: 17,
    color: BRAND.colors.textDark,
    marginTop: 2,
  },
});
