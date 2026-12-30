import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, buttonShadow, cardShadow } from "@/constants/brand";
import { FOOD_IMAGES } from "@/data/catalog";
import { useCart } from "@/context/cart-context";
import { AnimatedWordmark } from "@/components/breakfast-express/animated-wordmark";

type AuthMode = "signin" | "signup";

export default function AuthScreen() {
  const { profile, signIn } = useCart();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [fullName, setFullName] = useState(profile.name);
  const [phoneOrEmail, setPhoneOrEmail] = useState(profile.phone);
  const [floorOffice, setFloorOffice] = useState(profile.floorOffice);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    if (mode === "signup" && !fullName.trim()) {
      Alert.alert("Full name required", "Please enter your full name.");
      return;
    }
    if (!phoneOrEmail.trim()) {
      Alert.alert(
        "Contact required",
        "Please enter your phone number or email."
      );
      return;
    }
    if (password.trim().length < 4) {
      Alert.alert(
        "Password too short",
        "Please enter a password with at least 4 characters."
      );
      return;
    }

    signIn({
      name: mode === "signup" ? fullName.trim() : profile.name || "Cici's Hub Member",
      phone: phoneOrEmail.trim(),
      floorOffice: floorOffice.trim() || profile.floorOffice,
    });

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          {/* Hero Banner with Breakfast Photo */}
          <View style={styles.redHero}>
            <Image
              source={FOOD_IMAGES.authHero}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
            <View style={[StyleSheet.absoluteFill, styles.heroScrim]} />

            <SafeAreaView edges={["top"]}>
              <View style={styles.logoWrap}>
                <AnimatedWordmark width={210} height={60} />
                <Text style={styles.heroTitle}>
                  {mode === "signin"
                    ? "Welcome back!"
                    : "Create your account"}
                </Text>
                <Text style={styles.heroSub}>
                  Order ahead, skip the queue, and pick up fresh downstairs.
                </Text>
              </View>
            </SafeAreaView>
          </View>

          {/* Overlapping Crisp White Card */}
          <View style={styles.card}>
            {/* Sign In / Sign Up Switcher */}
            <View style={styles.segmentWrap}>
              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  mode === "signin" && styles.segmentBtnActive,
                ]}
                activeOpacity={0.85}
                onPress={() => setMode("signin")}
              >
                <Text
                  style={[
                    styles.segmentText,
                    mode === "signin" && styles.segmentTextActive,
                  ]}
                >
                  Sign In
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  mode === "signup" && styles.segmentBtnActive,
                ]}
                activeOpacity={0.85}
                onPress={() => setMode("signup")}
              >
                <Text
                  style={[
                    styles.segmentText,
                    mode === "signup" && styles.segmentTextActive,
                  ]}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

            {mode === "signup" && (
              <View style={styles.field}>
                <Text style={styles.label}>Full name</Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. Ama Mensah"
                    placeholderTextColor={BRAND.colors.textSecondary}
                    value={fullName}
                    onChangeText={setFullName}
                    autoCapitalize="words"
                  />
                </View>
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>Phone number or email</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 024 000 0000"
                  placeholderTextColor={BRAND.colors.textSecondary}
                  value={phoneOrEmail}
                  onChangeText={setPhoneOrEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {mode === "signup" && (
              <View style={styles.field}>
                <Text style={styles.label}>
                  Floor / Office{" "}
                  <Text style={styles.optionalText}>(optional)</Text>
                </Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. 3rd Floor, Room 304"
                    placeholderTextColor={BRAND.colors.textSecondary}
                    value={floorOffice}
                    onChangeText={setFloorOffice}
                  />
                </View>
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor={BRAND.colors.textSecondary}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={19}
                    color={BRAND.colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {mode === "signin" && (
              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() =>
                  Alert.alert(
                    "Reset password",
                    "Contact the Cici's Hub vendor desk or reset password once backend auth is connected."
                  )
                }
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.submitBtn}
              activeOpacity={0.9}
              onPress={handleSubmit}
            >
              <Text style={styles.submitBtnText}>
                {mode === "signin" ? "Sign In" : "Create Account"}
              </Text>
            </TouchableOpacity>

            <View style={styles.switchRow}>
              <Text style={styles.switchMuted}>
                {mode === "signin"
                  ? "New to Cici's Hub?"
                  : "Already have an account?"}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  setMode((prev) => (prev === "signin" ? "signup" : "signin"))
                }
              >
                <Text style={styles.switchAction}>
                  {mode === "signin" ? "Sign Up" : "Sign In"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BRAND.colors.cream,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  redHero: {
    backgroundColor: BRAND.colors.forest,
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 22,
    paddingBottom: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: "hidden",
  },
  heroScrim: {
    backgroundColor: "rgba(226, 32, 38, 0.32)",
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  spacer: {
    width: 38,
  },
  logoWrap: {
    alignItems: "center",
    marginTop: 6,
  },
  wordmark: {
    width: 210,
    height: 60,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: BRAND.colors.white,
    marginTop: 8,
    textAlign: "center",
  },
  heroSub: {
    fontSize: 13,
    lineHeight: 19,
    color: "rgba(255,255,255,0.86)",
    marginTop: 4,
    textAlign: "center",
    maxWidth: 280,
  },
  card: {
    marginHorizontal: BRAND.spacing.xl,
    marginTop: -28,
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    ...cardShadow,
  },
  segmentWrap: {
    flexDirection: "row",
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.pill,
    padding: 4,
    marginBottom: 18,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: BRAND.radius.pill,
    alignItems: "center",
  },
  segmentBtnActive: {
    backgroundColor: BRAND.colors.forest,
  },
  segmentText: {
    fontSize: 13.5,
    fontWeight: "700",
    color: BRAND.colors.textSecondary,
  },
  segmentTextActive: {
    color: BRAND.colors.white,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
    marginBottom: 6,
  },
  optionalText: {
    fontWeight: "500",
    color: BRAND.colors.textSecondary,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.md,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    paddingHorizontal: 14,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: BRAND.colors.textDark,
  },
  forgotBtn: {
    alignSelf: "flex-end",
    marginTop: -2,
    marginBottom: 14,
  },
  forgotText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.forest,
  },
  submitBtn: {
    marginTop: 6,
    height: 50,
    borderRadius: BRAND.radius.pill,
    backgroundColor: BRAND.colors.forest,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    ...buttonShadow,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 18,
  },
  switchMuted: {
    fontSize: 13,
    color: BRAND.colors.textSecondary,
  },
  switchAction: {
    fontSize: 13,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  guestBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    marginTop: 20,
    paddingVertical: 10,
  },
  guestText: {
    fontSize: 13.5,
    fontWeight: "700",
    color: BRAND.colors.textSecondary,
  },
});
