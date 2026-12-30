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
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { BRAND, buttonShadow } from "@/constants/brand";
import {
  FOOD_IMAGES,
  SALAD_BUDGET_PRESETS,
  SALAD_INGREDIENTS,
  SALAD_MIN_BUDGET,
} from "@/data/catalog";
import { useCart } from "@/context/cart-context";

export default function SaladScreen() {
  const { addSaladItem, totalCount } = useCart();
  const [budget, setBudget] = useState<number>(SALAD_MIN_BUDGET);
  const [customBudget, setCustomBudget] = useState(String(SALAD_MIN_BUDGET));
  const [excludedIds, setExcludedIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [notes, setNotes] = useState("");

  const toggleIngredient = (id: string) => {
    setExcludedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectPreset = (value: number) => {
    setBudget(value);
    setCustomBudget(String(value));
  };

  const handleCustomBudgetChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    setCustomBudget(cleaned);
    const parsed = parseInt(cleaned, 10);
    if (!Number.isNaN(parsed)) {
      setBudget(parsed);
    }
  };

  const includedIngredients = SALAD_INGREDIENTS.filter(
    (ing) => !excludedIds.includes(ing.id)
  );

  const handleAdd = () => {
    if (budget < SALAD_MIN_BUDGET) {
      Alert.alert(
        "Minimum Budget",
        `Salad orders start from GH₵${SALAD_MIN_BUDGET}.`
      );
      return;
    }
    if (includedIngredients.length === 0) {
      Alert.alert(
        "Select Ingredients",
        "Please keep at least one ingredient in your salad."
      );
      return;
    }

    addSaladItem({
      budget,
      quantity,
      includedIngredients: includedIngredients.map((i) => i.name),
      excludedIngredients: SALAD_INGREDIENTS.filter((i) =>
        excludedIds.includes(i.id)
      ).map((i) => i.name),
      notes: notes.trim() || undefined,
    });

    router.push("/cart");
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* Full-Width Food Photo Header (matches 3rd phone in reference) */}
        <View style={styles.heroWrap}>
          <Image
            source={FOOD_IMAGES.catSalad}
            style={styles.heroImage}
            contentFit="cover"
          />
          <SafeAreaView edges={["top"]} style={styles.heroTopBar}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => router.back()}
            >
              <Ionicons
                name="close"
                size={20}
                color={BRAND.colors.textDark}
              />
            </TouchableOpacity>
            <View style={styles.heroRight}>
              <TouchableOpacity
                style={styles.circleBtn}
                onPress={() => setLiked((v) => !v)}
              >
                <Ionicons
                  name={liked ? "heart" : "heart-outline"}
                  size={19}
                  color={liked ? BRAND.colors.forest : BRAND.colors.textDark}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.circleBtn}
                onPress={() => router.push("/cart")}
              >
                <Ionicons
                  name="bag-outline"
                  size={19}
                  color={BRAND.colors.textDark}
                />
                {totalCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{totalCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </SafeAreaView>
          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Overlapping White Sheet */}
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Fresh Salad Bowl</Text>
            <Text style={styles.priceFrom}>from GH₵{SALAD_MIN_BUDGET}</Text>
          </View>

          <View style={styles.statsRow}>
            <Ionicons name="leaf" size={13} color={BRAND.colors.success} />
            <Text style={styles.statsBold}>Fresh daily</Text>
            <Ionicons name="star" size={13} color={BRAND.colors.star} />
            <Text style={styles.statsMuted}>Pickup downstairs</Text>
          </View>

          <Text style={styles.description}>
            Fresh vegetables, grated carrots, baked beans, boiled eggs, and
            savory corned beef balanced to your chosen budget.
          </Text>

          {/* Budget Selector (matches Style Required segmented section) */}
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionLabel}>Budget</Text>
              <Text style={styles.sectionHint}>
                Minimum GH₵{SALAD_MIN_BUDGET}
              </Text>
            </View>
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          </View>

          <View style={styles.presetRow}>
            {SALAD_BUDGET_PRESETS.map((value) => {
              const selected = budget === value;
              return (
                <TouchableOpacity
                  key={value}
                  style={[
                    styles.presetChip,
                    selected && styles.presetChipActive,
                  ]}
                  onPress={() => handleSelectPreset(value)}
                >
                  <Text
                    style={[
                      styles.presetText,
                      selected && styles.presetTextActive,
                    ]}
                  >
                    GH₵{value}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.customBudgetRow}>
            <Text style={styles.currency}>GH₵</Text>
            <TextInput
              style={styles.budgetInput}
              keyboardType="number-pad"
              value={customBudget}
              onChangeText={handleCustomBudgetChange}
              placeholder="Custom budget (min 20)"
              placeholderTextColor={BRAND.colors.textSecondary}
            />
          </View>

          {/* Ingredients Checklist with Red Square Checkboxes (matches Extras in 3rd phone) */}
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionLabel}>
                Ingredients{" "}
                <Text style={styles.optionalMuted}>
                  ({includedIngredients.length} included)
                </Text>
              </Text>
              <Text style={styles.sectionHint}>
                Uncheck anything you do not want
              </Text>
            </View>
            {excludedIds.length > 0 && (
              <TouchableOpacity onPress={() => setExcludedIds([])}>
                <Text style={styles.clearLink}>Reset</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.policyNote}>
            <Ionicons
              name="information-circle-outline"
              size={16}
              color={BRAND.colors.forest}
            />
            <Text style={styles.policyText}>
              Excluding an ingredient does not reduce the salad price. The
              seller controls the quantities of the remaining ingredients.
            </Text>
          </View>

          {SALAD_INGREDIENTS.map((ing) => {
            const included = !excludedIds.includes(ing.id);
            return (
              <TouchableOpacity
                key={ing.id}
                style={styles.checkRow}
                activeOpacity={0.75}
                onPress={() => toggleIngredient(ing.id)}
              >
                <View style={styles.checkLeft}>
                  <Image
                    source={ing.image}
                    style={[
                      styles.ingImage,
                      !included && styles.ingImageExcluded,
                    ]}
                    contentFit="cover"
                  />
                  <View style={styles.ingCopy}>
                    <Text
                      style={[
                        styles.ingName,
                        !included && styles.ingNameExcluded,
                      ]}
                    >
                      {ing.name}
                    </Text>
                    <Text style={styles.ingNote}>{ing.note}</Text>
                  </View>
                </View>

                <View
                  style={[styles.checkbox, included && styles.checkboxChecked]}
                >
                  {included && (
                    <Ionicons
                      name="checkmark"
                      size={14}
                      color={BRAND.colors.white}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}

          <Text style={styles.noteTitle}>
            Special note <Text style={styles.optionalMuted}>(optional)</Text>
          </Text>
          <TextInput
            style={styles.notesInput}
            placeholder="e.g. dressing on the side..."
            placeholderTextColor={BRAND.colors.textSecondary}
            value={notes}
            onChangeText={setNotes}
            multiline
          />
        </View>
      </ScrollView>

      {/* Bottom Pill Stepper + Bold Red Add to Cart */}
      <View style={styles.footer}>
        <View style={styles.qtyBox}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Ionicons name="remove" size={18} color={BRAND.colors.textDark} />
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => q + 1)}
          >
            <Ionicons name="add" size={18} color={BRAND.colors.textDark} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          activeOpacity={0.9}
          onPress={handleAdd}
        >
          <Text style={styles.addBtnText}>
            Add to cart · GH₵
            {budget >= SALAD_MIN_BUDGET ? budget * quantity : 0}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BRAND.colors.white,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroWrap: {
    width: "100%",
    height: 250,
    backgroundColor: BRAND.colors.textDark,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroTopBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 8,
  },
  heroRight: {
    flexDirection: "row",
    gap: 8,
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.94)",
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadge: {
    position: "absolute",
    top: -3,
    right: -3,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: BRAND.colors.white,
    fontSize: 9.5,
    fontWeight: "800",
  },
  dotsRow: {
    position: "absolute",
    bottom: 34,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  dotActive: {
    width: 16,
    backgroundColor: BRAND.colors.white,
  },
  body: {
    backgroundColor: BRAND.colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -22,
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 20,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  title: {
    fontSize: 23,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    flex: 1,
  },
  priceFrom: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
  },
  statsBold: {
    fontSize: 12,
    fontWeight: "700",
    color: BRAND.colors.textDark,
    marginRight: 6,
  },
  statsMuted: {
    fontSize: 12,
    color: BRAND.colors.textSecondary,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: BRAND.colors.textSecondary,
    marginTop: 8,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 22,
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  optionalMuted: {
    fontSize: 12.5,
    fontWeight: "500",
    color: BRAND.colors.textSecondary,
  },
  sectionHint: {
    fontSize: 11.5,
    color: BRAND.colors.textSecondary,
    marginTop: 1,
  },
  requiredBadge: {
    backgroundColor: BRAND.colors.forestSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BRAND.radius.pill,
  },
  requiredText: {
    fontSize: 11,
    fontWeight: "700",
    color: BRAND.colors.forest,
  },
  clearLink: {
    fontSize: 13,
    fontWeight: "700",
    color: BRAND.colors.forest,
  },
  presetRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  presetChip: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: BRAND.radius.pill,
    backgroundColor: BRAND.colors.white,
    borderWidth: 1.5,
    borderColor: BRAND.colors.border,
  },
  presetChipActive: {
    backgroundColor: BRAND.colors.creamDeep,
    borderColor: BRAND.colors.textDark,
  },
  presetText: {
    fontSize: 13,
    fontWeight: "600",
    color: BRAND.colors.textDark,
  },
  presetTextActive: {
    fontWeight: "800",
  },
  customBudgetRow: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.md,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    paddingHorizontal: 14,
    height: 46,
  },
  currency: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.forest,
    marginRight: 8,
  },
  budgetInput: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  policyNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: BRAND.colors.forestSoft,
    padding: 11,
    borderRadius: BRAND.radius.md,
    marginBottom: 8,
  },
  policyText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 16,
    color: BRAND.colors.forestDark,
    fontWeight: "500",
  },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.colors.border,
    gap: 12,
  },
  checkLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  ingImage: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: BRAND.colors.cream,
  },
  ingImageExcluded: {
    opacity: 0.4,
  },
  ingCopy: {
    flex: 1,
  },
  ingName: {
    fontSize: 14,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  ingNameExcluded: {
    color: BRAND.colors.textSecondary,
    textDecorationLine: "line-through",
  },
  ingNote: {
    fontSize: 11.5,
    color: BRAND.colors.textSecondary,
    marginTop: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: BRAND.colors.border,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: BRAND.colors.forest,
    borderColor: BRAND.colors.forest,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    marginTop: 20,
    marginBottom: 8,
  },
  notesInput: {
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.md,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 70,
    textAlignVertical: "top",
    fontSize: 13,
    color: BRAND.colors.textDark,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: BRAND.colors.white,
    borderTopWidth: 1,
    borderTopColor: BRAND.colors.border,
  },
  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.pill,
    paddingHorizontal: 6,
    height: 48,
    gap: 8,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    minWidth: 18,
    textAlign: "center",
  },
  addBtn: {
    flex: 1,
    height: 48,
    borderRadius: BRAND.radius.pill,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
    ...buttonShadow,
  },
  addBtnText: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
});
