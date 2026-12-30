import { useEffect, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { BRAND, buttonShadow } from "@/constants/brand";
import {
  BREAD_PREP_OPTIONS,
  BREAD_PRICE_OPTIONS,
  BREAD_TYPE_OPTIONS,
  BreakfastProduct,
  MILK_OPTIONS,
  PRICING,
  SUGAR_OPTIONS,
  calcEggPrice,
  calcPorridgePrice,
  calcSausagePrice,
} from "@/data/catalog";

type CustomizationModalProps = {
  product: BreakfastProduct | null;
  visible: boolean;
  onClose: () => void;
  onConfirm: (payload: {
    quantity: number;
    summary: string;
    unitPrice?: number;
    notes?: string;
  }) => void;
};

const QUICK_QTY_OPTIONS = [1, 2, 3, 4] as const;

export function CustomizationModal({
  product,
  visible,
  onClose,
  onConfirm,
}: CustomizationModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [milk, setMilk] = useState<string>(MILK_OPTIONS[0]);
  const [sugar, setSugar] = useState<string>(SUGAR_OPTIONS[1]);
  const [breadType, setBreadType] = useState<string>(BREAD_TYPE_OPTIONS[0]);
  const [breadPrice, setBreadPrice] = useState<number>(BREAD_PRICE_OPTIONS[0]);
  const [breadPrep, setBreadPrep] = useState<string>(BREAD_PREP_OPTIONS[0]);
  const [eggCount, setEggCount] = useState(1);
  const [sausageCount, setSausageCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (visible) {
      setQuantity(1);
      setMilk(MILK_OPTIONS[0]);
      setSugar(SUGAR_OPTIONS[1]);
      setBreadType(BREAD_TYPE_OPTIONS[0]);
      setBreadPrice(BREAD_PRICE_OPTIONS[0]);
      setBreadPrep(BREAD_PREP_OPTIONS[0]);
      if (product?.id === "bread-eggs") {
        setEggCount(2);
        setSausageCount(0);
      } else if (product?.id === "egg-sausage-combo") {
        setEggCount(1);
        setSausageCount(1);
      } else {
        setEggCount(0);
        setSausageCount(0);
      }
      setLiked(false);
      setNotes("");
    }
  }, [visible, product]);

  if (!product) return null;

  const isPorridge = product.customizationType === "porridge";
  const isDrink = product.customizationType === "drink";
  const isBread = product.customizationType === "bread";
  const isEggCombo = product.customizationType === "egg-combo";
  const isSimple = product.customizationType === "simple";

  const computeUnitPrice = (): number => {
    if (isPorridge || isDrink) {
      return calcPorridgePrice(milk);
    }
    if (isBread) {
      return breadPrice + calcEggPrice(eggCount) + calcSausagePrice(sausageCount);
    }
    if (isEggCombo) {
      return calcEggPrice(eggCount) + calcSausagePrice(sausageCount);
    }
    // Standalone simple items: fried eggs use pair discount across selected quantity
    if (product.id === "fried-eggs") {
      return calcEggPrice(quantity);
    }
    if (product.id === "sausages") {
      return calcSausagePrice(quantity);
    }
    return product.price ?? 0;
  };

  const isSimplePricedByQty =
    isSimple && (product.id === "fried-eggs" || product.id === "sausages");
  const liveUnitPrice = computeUnitPrice();
  const liveTotal = isSimplePricedByQty
    ? liveUnitPrice
    : liveUnitPrice * quantity;

  const handleConfirm = () => {
    const parts: string[] = [];

    if (isPorridge || isDrink) {
      parts.push("Disposable cup with lid", milk, sugar);
      if (milk === "Extra milk") parts.push(`+GH₵${PRICING.extraMilk}`);
    } else if (isBread) {
      parts.push(`${breadType} (GH₵${breadPrice})`, breadPrep);
      if (eggCount > 0)
        parts.push(
          `${eggCount} egg${eggCount > 1 ? "s" : ""} (GH₵${calcEggPrice(
            eggCount
          )})`
        );
      if (sausageCount > 0)
        parts.push(
          `${sausageCount} sausage${
            sausageCount > 1 ? "s" : ""
          } (GH₵${calcSausagePrice(sausageCount)})`
        );
    } else if (isEggCombo) {
      if (eggCount > 0)
        parts.push(
          `${eggCount} egg${eggCount > 1 ? "s" : ""} (GH₵${calcEggPrice(
            eggCount
          )})`
        );
      if (sausageCount > 0)
        parts.push(
          `${sausageCount} sausage${
            sausageCount > 1 ? "s" : ""
          } (GH₵${calcSausagePrice(sausageCount)})`
        );
      if (parts.length === 0) parts.push("1 egg (GH₵5)");
      parts.push("Fried together");
    } else {
      parts.push(`${quantity}× freshly prepared`);
    }

    onConfirm({
      quantity: isSimplePricedByQty ? 1 : quantity,
      summary: parts.join(" · "),
      unitPrice: isSimplePricedByQty
        ? liveTotal
        : Math.max(liveUnitPrice, isEggCombo ? PRICING.eggSingle : 0),
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  const priceLabel = `GH₵${liveUnitPrice}`;
  const ctaLabel = `Add to cart · GH₵${liveTotal}`;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.backdropTap}
          activeOpacity={1}
          onPress={onClose}
        />

        <View style={styles.sheet}>
          {/* Edge-to-edge Photo Header */}
          <View style={styles.heroWrap}>
            <Image
              source={product.image}
              style={styles.heroImage}
              contentFit="cover"
            />
            <View style={styles.heroTopIcons}>
              <TouchableOpacity style={styles.circleBtn} onPress={onClose}>
                <Ionicons
                  name="close"
                  size={20}
                  color={BRAND.colors.textDark}
                />
              </TouchableOpacity>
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
            </View>
            <View style={styles.dotsRow}>
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>

          {/* Curved White Body Overlapping Photo */}
          <View style={styles.curveBody}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              <View style={styles.titleRow}>
                <Text style={styles.title}>{product.name}</Text>
                <Text style={styles.priceTbc}>{priceLabel}</Text>
              </View>

              <View style={styles.statsRow}>
                <Ionicons
                  name="thumbs-up"
                  size={13}
                  color={BRAND.colors.textDark}
                />
                <Text style={styles.statsBold}>Popular</Text>
                <Ionicons name="star" size={13} color={BRAND.colors.star} />
                <Text style={styles.statsMuted}>Made fresh downstairs</Text>
              </View>

              <Text style={styles.description}>{product.description}</Text>

              {product.cupNote && (
                <View style={styles.cupBadge}>
                  <Ionicons
                    name="cafe-outline"
                    size={15}
                    color={BRAND.colors.forest}
                  />
                  <Text style={styles.cupBadgeText}>
                    Served in a standard {product.cupNote.toLowerCase()}
                  </Text>
                </View>
              )}

              {(isPorridge || isDrink) && (
                <>
                  <View style={styles.sectionHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>Milk</Text>
                      <Text style={styles.sectionHint}>
                        Tell the vendor your preference
                      </Text>
                    </View>
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  </View>

                  <View style={styles.segmentedBox}>
                    {MILK_OPTIONS.map((opt) => {
                      const active = milk === opt;
                      return (
                        <TouchableOpacity
                          key={opt}
                          style={[
                            styles.segmentedOption,
                            active && styles.segmentedOptionActive,
                          ]}
                          onPress={() => setMilk(opt)}
                        >
                          <Text
                            style={[
                              styles.segmentedText,
                              active && styles.segmentedTextActive,
                            ]}
                          >
                            {opt === "Extra milk" ? `${opt} (+GH₵4)` : opt}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <View style={styles.sectionHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>Sugar</Text>
                      <Text style={styles.sectionHint}>
                        Choose how sweet you want it
                      </Text>
                    </View>
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  </View>

                  <View style={styles.optionGrid}>
                    {SUGAR_OPTIONS.map((opt) => {
                      const active = sugar === opt;
                      return (
                        <TouchableOpacity
                          key={opt}
                          style={[
                            styles.styleChip,
                            active && styles.styleChipActive,
                          ]}
                          onPress={() => setSugar(opt)}
                        >
                          <Text
                            style={[
                              styles.styleChipText,
                              active && styles.styleChipTextActive,
                            ]}
                          >
                            {opt === "Extra milk" ? `${opt} (+GH₵4)` : opt}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </>
              )}

              {isBread && (
                <>
                  <View style={styles.sectionHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>Bread type</Text>
                      <Text style={styles.sectionHint}>
                        Choose Butter, Sugar or Tea bread
                      </Text>
                    </View>
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  </View>

                  <View style={styles.optionGrid}>
                    {BREAD_TYPE_OPTIONS.map((opt) => {
                      const active = breadType === opt;
                      return (
                        <TouchableOpacity
                          key={opt}
                          style={[
                            styles.styleChip,
                            active && styles.styleChipActive,
                          ]}
                          onPress={() => setBreadType(opt)}
                        >
                          <Text
                            style={[
                              styles.styleChipText,
                              active && styles.styleChipTextActive,
                            ]}
                          >
                            {opt === "Extra milk" ? `${opt} (+GH₵4)` : opt}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <View style={styles.sectionHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>Bread amount</Text>
                      <Text style={styles.sectionHint}>
                        Select GH₵5, GH₵7 or GH₵10 bread
                      </Text>
                    </View>
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  </View>

                  <View style={styles.segmentedBox}>
                    {BREAD_PRICE_OPTIONS.map((amt) => {
                      const active = breadPrice === amt;
                      return (
                        <TouchableOpacity
                          key={amt}
                          style={[
                            styles.segmentedOption,
                            active && styles.segmentedOptionActive,
                          ]}
                          onPress={() => setBreadPrice(amt)}
                        >
                          <Text
                            style={[
                              styles.segmentedText,
                              active && styles.segmentedTextActive,
                            ]}
                          >
                            GH₵{amt}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <View style={styles.sectionHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>How to prepare</Text>
                      <Text style={styles.sectionHint}>
                        Toasted inside bread or packed separately
                      </Text>
                    </View>
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  </View>

                  <View style={styles.optionGrid}>
                    {BREAD_PREP_OPTIONS.map((opt) => {
                      const active = breadPrep === opt;
                      return (
                        <TouchableOpacity
                          key={opt}
                          style={[
                            styles.styleChip,
                            active && styles.styleChipActive,
                          ]}
                          onPress={() => setBreadPrep(opt)}
                        >
                          <Text
                            style={[
                              styles.styleChipText,
                              active && styles.styleChipTextActive,
                            ]}
                          >
                            {opt === "Extra milk" ? `${opt} (+GH₵4)` : opt}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                </>
              )}

              {(isBread || isEggCombo) && (
                <>
                  <View style={styles.extrasHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>
                        {isEggCombo
                          ? "Choose eggs & sausages"
                          : "Fillings / Extras"}{" "}
                        {!isEggCombo && (
                          <Text style={styles.optionalMuted}>(optional)</Text>
                        )}
                      </Text>
                      <Text style={styles.sectionHint}>
                        {eggCount} egg{eggCount === 1 ? "" : "s"} ·{" "}
                        {sausageCount} sausage{sausageCount === 1 ? "" : "s"}
                      </Text>
                    </View>
                    {!isEggCombo && (
                      <TouchableOpacity
                        onPress={() => {
                          setEggCount(0);
                          setSausageCount(0);
                        }}
                      >
                        <Text style={styles.clearLink}>Clear</Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  <View style={styles.extraRow}>
                    <View style={styles.extraLeft}>
                      <View style={styles.extraIcon}>
                        <Ionicons
                          name="egg-outline"
                          size={18}
                          color={BRAND.colors.forest}
                        />
                      </View>
                      <View>
                        <Text style={styles.extraName}>Fried eggs</Text>
                        <Text style={styles.extraSub}>
                          1 = GH₵5 · 2 = GH₵8
                          {eggCount > 0
                            ? ` (GH₵${calcEggPrice(eggCount)})`
                            : ""}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.miniStepper}>
                      <TouchableOpacity
                        style={styles.miniBtn}
                        onPress={() => setEggCount((c) => Math.max(0, c - 1))}
                      >
                        <Ionicons
                          name="remove"
                          size={14}
                          color={BRAND.colors.textDark}
                        />
                      </TouchableOpacity>
                      <Text style={styles.miniVal}>{eggCount}</Text>
                      <TouchableOpacity
                        style={styles.miniBtnRed}
                        onPress={() => setEggCount((c) => c + 1)}
                      >
                        <Ionicons
                          name="add"
                          size={14}
                          color={BRAND.colors.white}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.extraRow}>
                    <View style={styles.extraLeft}>
                      <View style={styles.extraIcon}>
                        <Ionicons
                          name="restaurant-outline"
                          size={18}
                          color={BRAND.colors.forest}
                        />
                      </View>
                      <View>
                        <Text style={styles.extraName}>Sausages</Text>
                        <Text style={styles.extraSub}>
                          GH₵4 each
                          {sausageCount > 0
                            ? ` (GH₵${calcSausagePrice(sausageCount)})`
                            : ""}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.miniStepper}>
                      <TouchableOpacity
                        style={styles.miniBtn}
                        onPress={() =>
                          setSausageCount((c) => Math.max(0, c - 1))
                        }
                      >
                        <Ionicons
                          name="remove"
                          size={14}
                          color={BRAND.colors.textDark}
                        />
                      </TouchableOpacity>
                      <Text style={styles.miniVal}>{sausageCount}</Text>
                      <TouchableOpacity
                        style={styles.miniBtnRed}
                        onPress={() => setSausageCount((c) => c + 1)}
                      >
                        <Ionicons
                          name="add"
                          size={14}
                          color={BRAND.colors.white}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </>
              )}

              {isSimple && (
                <>
                  <View style={styles.sectionHeaderRow}>
                    <View>
                      <Text style={styles.sectionLabel}>Quick quantity</Text>
                      <Text style={styles.sectionHint}>
                        Select how many pieces to fry for you
                      </Text>
                    </View>
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  </View>

                  <View style={styles.quickQtyRow}>
                    {QUICK_QTY_OPTIONS.map((num) => {
                      const active = quantity === num;
                      return (
                        <TouchableOpacity
                          key={num}
                          style={[
                            styles.quickQtyChip,
                            active && styles.quickQtyChipActive,
                          ]}
                          onPress={() => setQuantity(num)}
                        >
                          <Text
                            style={[
                              styles.quickQtyText,
                              active && styles.quickQtyTextActive,
                            ]}
                          >
                            {num}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </>
              )}

              <Text style={styles.noteLabel}>
                Special note{" "}
                <Text style={styles.optionalMuted}>(optional)</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder={
                  isSimple
                    ? "e.g. well done, light salt, add pepper & onion..."
                    : "e.g. extra hot, thick porridge, separate cup..."
                }
                placeholderTextColor={BRAND.colors.textSecondary}
                value={notes}
                onChangeText={setNotes}
                multiline
              />
            </ScrollView>
          </View>

          {/* Bottom Pill Stepper + Red CTA */}
          <View style={styles.footer}>
            <View style={styles.qtyBox}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Ionicons
                  name="remove"
                  size={18}
                  color={BRAND.colors.textDark}
                />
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
              onPress={handleConfirm}
            >
              <Text style={styles.addBtnText}>{ctaLabel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.48)",
    justifyContent: "flex-end",
  },
  backdropTap: {
    flex: 1,
  },
  sheet: {
    backgroundColor: BRAND.colors.white,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    overflow: "hidden",
    maxHeight: "90%",
  },
  heroWrap: {
    width: "100%",
    height: 210,
    backgroundColor: BRAND.colors.textDark,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroTopIcons: {
    position: "absolute",
    top: 14,
    left: 14,
    right: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.94)",
    justifyContent: "center",
    alignItems: "center",
  },
  dotsRow: {
    position: "absolute",
    bottom: 32,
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
  curveBody: {
    backgroundColor: BRAND.colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -22,
    flexShrink: 1,
  },
  scrollContent: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 18,
    paddingBottom: 18,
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
  priceTbc: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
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
    color: BRAND.colors.textSecondary,
    marginTop: 8,
    lineHeight: 19,
  },
  cupBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    backgroundColor: BRAND.colors.forestSoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BRAND.radius.md,
  },
  cupBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: BRAND.colors.forestDark,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 10,
  },
  extrasHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 15.5,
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
  segmentedBox: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    borderRadius: BRAND.radius.pill,
    padding: 4,
    backgroundColor: BRAND.colors.white,
    gap: 4,
  },
  segmentedOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: BRAND.radius.pill,
    alignItems: "center",
  },
  segmentedOptionActive: {
    backgroundColor: BRAND.colors.creamDeep,
  },
  segmentedText: {
    fontSize: 13,
    fontWeight: "600",
    color: BRAND.colors.textSecondary,
  },
  segmentedTextActive: {
    color: BRAND.colors.textDark,
    fontWeight: "800",
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  styleChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BRAND.radius.pill,
    backgroundColor: BRAND.colors.white,
    borderWidth: 1.5,
    borderColor: BRAND.colors.border,
  },
  styleChipActive: {
    backgroundColor: BRAND.colors.creamDeep,
    borderColor: BRAND.colors.textDark,
  },
  styleChipText: {
    fontSize: 12.5,
    fontWeight: "600",
    color: BRAND.colors.textDark,
  },
  styleChipTextActive: {
    fontWeight: "800",
  },
  quickQtyRow: {
    flexDirection: "row",
    gap: 10,
  },
  quickQtyChip: {
    flex: 1,
    height: 44,
    borderRadius: BRAND.radius.md,
    borderWidth: 1.5,
    borderColor: BRAND.colors.border,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  quickQtyChipActive: {
    backgroundColor: BRAND.colors.textDark,
    borderColor: BRAND.colors.textDark,
  },
  quickQtyText: {
    fontSize: 15,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  quickQtyTextActive: {
    color: BRAND.colors.white,
  },
  extraRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.colors.border,
  },
  extraLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  extraIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: BRAND.colors.forestSoft,
    justifyContent: "center",
    alignItems: "center",
  },
  extraName: {
    fontSize: 14,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  extraSub: {
    fontSize: 11.5,
    color: BRAND.colors.textSecondary,
  },
  miniStepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  miniBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND.colors.cream,
    justifyContent: "center",
    alignItems: "center",
  },
  miniBtnRed: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
  },
  miniVal: {
    fontSize: 14,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    minWidth: 14,
    textAlign: "center",
  },
  noteLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    marginTop: 18,
    marginBottom: 8,
  },
  input: {
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.md,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 64,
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
    borderTopWidth: 1,
    borderTopColor: BRAND.colors.border,
    backgroundColor: BRAND.colors.white,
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
    alignItems: "center",
    justifyContent: "center",
    ...buttonShadow,
  },
  addBtnText: {
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
});
