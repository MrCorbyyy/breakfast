import { useState } from "react";
import {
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
import {
  BREAKFAST_ITEMS,
  BreakfastGroup,
  BreakfastProduct,
  CATEGORY_HIGHLIGHTS,
  FOOD_IMAGES,
  SALAD_MIN_BUDGET,
} from "@/data/catalog";
import { useCart } from "@/context/cart-context";
import { CustomizationModal } from "@/components/breakfast-express/customization-modal";

type TabKey = "breakfast" | "salad";
type FilterKey = "all" | BreakfastGroup;

const BREAKFAST_FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "porridge-drinks", label: "Porridge & Drinks" },
  { key: "bread", label: "Bread" },
  { key: "eggs-sausages", label: "Eggs & Sausages" },
];

export default function MenuScreen() {
  const { addBreakfastItem, totalCount } = useCart();
  const [activeTab, setActiveTab] = useState<TabKey>("breakfast");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [liked, setLiked] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<BreakfastProduct | null>(null);

  const visibleBreakfast = BREAKFAST_ITEMS.filter((item) => {
    const matchesFilter =
      activeFilter === "all" || item.group === activeFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        <View style={styles.heroWrap}>
          <Image
            source={
              activeTab === "breakfast"
                ? FOOD_IMAGES.heroBreakfast
                : FOOD_IMAGES.catSalad
            }
            style={styles.heroImage}
            contentFit="cover"
          />
          <View style={[StyleSheet.absoluteFill, styles.heroScrim]} />

          <SafeAreaView edges={["top"]} style={styles.heroTopBar}>
            <TouchableOpacity
              style={styles.circleIconBtn}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={19}
                color={BRAND.colors.textDark}
              />
            </TouchableOpacity>

            <View style={styles.heroRightIcons}>
              <TouchableOpacity
                style={styles.circleIconBtn}
                onPress={() => setLiked((v) => !v)}
              >
                <Ionicons
                  name={liked ? "heart" : "heart-outline"}
                  size={19}
                  color={liked ? BRAND.colors.forest : BRAND.colors.textDark}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.circleIconBtn}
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

          <View style={styles.openPillWrap}>
            <View style={styles.openPill}>
              <Text style={styles.openPillText}>Open Morning Service</Text>
            </View>
          </View>
        </View>

        <View style={styles.sheetTop}>
          <View style={styles.brandLogoCircle}>
            <Image
              source={FOOD_IMAGES.appLogo}
              style={styles.brandLogoImg}
              contentFit="cover"
            />
          </View>

          <View style={styles.vendorNameRow}>
            <Text style={styles.vendorName}>Cici&apos;s Hub</Text>
            <Ionicons
              name="checkmark-circle"
              size={19}
              color={BRAND.colors.forest}
            />
          </View>

          <View style={styles.vendorMetaRow}>
            <Ionicons
              name="location"
              size={13}
              color={BRAND.colors.star}
            />
            <Text style={styles.vendorMeta}>
              Downstairs Pickup · Building Vendor
            </Text>
          </View>

          <View style={styles.ratingMetaRow}>
            <Ionicons name="star" size={13} color={BRAND.colors.star} />
            <Text style={styles.ratingMetaBold}>Fresh</Text>
            <Text style={styles.vendorMeta}>
              · Cash &amp; Mobile Money accepted
            </Text>
          </View>

          {/* Mode Selector Pills */}
          <View style={styles.modeRow}>
            <View style={styles.modePillBlack}>
              <Text style={styles.modePillBlackText}>Pickup</Text>
            </View>
            <View style={styles.modePillGray}>
              <Text style={styles.modePillGrayText}>Single Seller</Text>
            </View>
            <TouchableOpacity
              style={styles.modePillOutline}
              onPress={() => router.push("/salad")}
            >
              <Ionicons
                name="leaf-outline"
                size={14}
                color={BRAND.colors.textDark}
              />
              <Text style={styles.modePillOutlineText}>Build Salad</Text>
            </TouchableOpacity>
          </View>

          {/* Promo / Info Banner Card (matches 20% off card in 2nd phone) */}
          <TouchableOpacity
            style={styles.promoCard}
            activeOpacity={0.85}
            onPress={() => setActiveTab("salad")}
          >
            <View style={styles.promoIconWrap}>
              <Ionicons
                name="pricetag"
                size={18}
                color={BRAND.colors.forest}
              />
            </View>
            <View style={styles.promoCopy}>
              <Text style={styles.promoTitle}>
                Salad Bowls from GH₵{SALAD_MIN_BUDGET}
              </Text>
              <Text style={styles.promoSub} numberOfLines={2}>
                Choose your budget and exclude any ingredient at no extra fuss.
              </Text>
            </View>
          </TouchableOpacity>

          {/* Red Underline Tabs */}
          <View style={styles.underlineTabs}>
            <TouchableOpacity
              style={[
                styles.underlineTab,
                activeTab === "breakfast" && styles.underlineTabActive,
              ]}
              onPress={() => setActiveTab("breakfast")}
            >
              <Text
                style={[
                  styles.underlineTabText,
                  activeTab === "breakfast" && styles.underlineTabTextActive,
                ]}
              >
                Menu
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.underlineTab,
                activeTab === "salad" && styles.underlineTabActive,
              ]}
              onPress={() => setActiveTab("salad")}
            >
              <Text
                style={[
                  styles.underlineTabText,
                  activeTab === "salad" && styles.underlineTabTextActive,
                ]}
              >
                Salad
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.underlineTab}
              onPress={() => router.push("/breakfast")}
            >
              <Text style={styles.underlineTabText}>Breakfast</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentArea}>
          {activeTab === "breakfast" ? (
            <>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitle}>Menu</Text>
                <Text style={styles.itemCountText}>
                  {visibleBreakfast.length} items
                </Text>
              </View>

              {/* Search Menus Bar */}
              <View style={styles.searchBar}>
                <Ionicons
                  name="search"
                  size={17}
                  color={BRAND.colors.textSecondary}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search menus"
                  placeholderTextColor={BRAND.colors.textSecondary}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery("")}>
                    <Ionicons
                      name="close-circle"
                      size={17}
                      color={BRAND.colors.textSecondary}
                    />
                  </TouchableOpacity>
                )}
              </View>

              {/* Black / Soft Gray Filter Pills (matches Burgers/Chicken/Halal) */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterPillsRow}
              >
                {BREAKFAST_FILTERS.map((f) => {
                  const active = activeFilter === f.key;
                  return (
                    <TouchableOpacity
                      key={f.key}
                      style={[
                        styles.filterPill,
                        active && styles.filterPillActive,
                      ]}
                      onPress={() => setActiveFilter(f.key)}
                    >
                      <Text
                        style={[
                          styles.filterPillText,
                          active && styles.filterPillTextActive,
                        ]}
                      >
                        {f.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Menu Item Rows */}
              <View style={styles.listStack}>
                {visibleBreakfast.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.itemRow}
                    activeOpacity={0.85}
                    onPress={() => setSelectedProduct(item)}
                  >
                    <Image
                      source={item.image}
                      style={styles.itemThumb}
                      contentFit="cover"
                    />
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemDesc} numberOfLines={2}>
                        {item.description}
                      </Text>
                      <Text style={styles.itemMeta}>
                        {item.id === "bread-eggs" || item.id === "bread"
                          ? "From GH₵5 · Customize"
                          : item.id === "egg-sausage-combo"
                          ? "1 egg GH₵5 · 2 GH₵8 · Sausage GH₵4"
                          : item.id === "fried-eggs"
                          ? "GH₵5 each · 2 for GH₵8"
                          : item.price !== undefined
                          ? `GH₵${item.price} · Customize`
                          : "Customize"}
                      </Text>
                    </View>
                    <View style={styles.addBtn}>
                      <Ionicons
                        name="add"
                        size={18}
                        color={BRAND.colors.white}
                      />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          ) : (
            <View style={styles.saladCard}>
              <Text style={styles.saladTitle}>Build Your Fresh Salad</Text>
              <Text style={styles.saladDesc}>
                Choose your budget starting from GH₵{SALAD_MIN_BUDGET} and pick
                any ingredients to exclude. Excluding ingredients does not
                reduce the price.
              </Text>

              <View style={styles.chipRow}>
                {CATEGORY_HIGHLIGHTS.salad.map((ing) => (
                  <View key={ing} style={styles.ingChip}>
                    <Ionicons
                      name="checkmark-circle"
                      size={14}
                      color={BRAND.colors.forest}
                    />
                    <Text style={styles.ingChipText}>{ing}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                style={styles.saladBtn}
                activeOpacity={0.9}
                onPress={() => router.push("/salad")}
              >
                <Text style={styles.saladBtnText}>Customize Salad Bowl</Text>
                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color={BRAND.colors.white}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      <CustomizationModal
        product={selectedProduct}
        visible={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        onConfirm={({ quantity, summary, unitPrice, notes }) => {
          if (!selectedProduct) return;
          addBreakfastItem({
            productId: selectedProduct.id,
            name: selectedProduct.name,
            quantity,
            summary,
            unitPrice,
            notes,
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BRAND.colors.white,
  },
  scrollContent: {
    paddingBottom: 108,
  },
  heroWrap: {
    width: "100%",
    height: 224,
    backgroundColor: BRAND.colors.textDark,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroScrim: {
    backgroundColor: "rgba(0,0,0,0.34)",
  },
  heroTopBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 8,
  },
  heroRightIcons: {
    flexDirection: "row",
    gap: 8,
  },
  circleIconBtn: {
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
  openPillWrap: {
    position: "absolute",
    bottom: 62,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  openPill: {
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: BRAND.radius.pill,
  },
  openPillText: {
    color: BRAND.colors.textDark,
    fontSize: 11,
    fontWeight: "700",
  },
  sheetTop: {
    backgroundColor: BRAND.colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    alignItems: "center",
    paddingHorizontal: BRAND.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.colors.border,
  },
  brandLogoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: BRAND.colors.white,
    borderWidth: 2.5,
    borderColor: BRAND.colors.forest,
    marginTop: -40,
    justifyContent: "center",
    alignItems: "center",
    ...cardShadow,
  },
  brandLogoImg: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  vendorNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  vendorName: {
    fontSize: 22,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  vendorMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  ratingMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
  },
  ratingMetaBold: {
    fontSize: 12.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  vendorMeta: {
    fontSize: 12.5,
    color: BRAND.colors.textSecondary,
    fontWeight: "500",
  },
  modeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  modePillBlack: {
    backgroundColor: BRAND.colors.textDark,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: BRAND.radius.pill,
  },
  modePillBlackText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.white,
  },
  modePillGray: {
    backgroundColor: BRAND.colors.cream,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BRAND.radius.pill,
  },
  modePillGrayText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  modePillOutline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BRAND.radius.pill,
  },
  modePillOutlineText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  promoCard: {
    width: "100%",
    marginTop: 16,
    backgroundColor: "#FFF5F5",
    borderRadius: BRAND.radius.lg,
    borderWidth: 1,
    borderColor: "#FADDDD",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  promoIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: BRAND.colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  promoCopy: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 13.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  promoSub: {
    fontSize: 11.5,
    lineHeight: 16,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
  },
  underlineTabs: {
    flexDirection: "row",
    width: "100%",
    marginTop: 12,
  },
  underlineTab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 2.5,
    borderBottomColor: "transparent",
  },
  underlineTabActive: {
    borderBottomColor: BRAND.colors.forest,
  },
  underlineTabText: {
    fontSize: 13.5,
    fontWeight: "700",
    color: BRAND.colors.textSecondary,
  },
  underlineTabTextActive: {
    color: BRAND.colors.forest,
  },
  contentArea: {
    paddingHorizontal: BRAND.spacing.xl,
    paddingTop: 16,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  itemCountText: {
    fontSize: 12.5,
    fontWeight: "600",
    color: BRAND.colors.textSecondary,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.pill,
    paddingHorizontal: 14,
    height: 44,
    gap: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: BRAND.colors.textDark,
  },
  filterPillsRow: {
    gap: 8,
    paddingBottom: 14,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BRAND.radius.pill,
    backgroundColor: BRAND.colors.cream,
  },
  filterPillActive: {
    backgroundColor: BRAND.colors.textDark,
  },
  filterPillText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  filterPillTextActive: {
    color: BRAND.colors.white,
  },
  listStack: {
    gap: 10,
  },
  itemRow: {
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
  itemThumb: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: BRAND.colors.cream,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  itemDesc: {
    fontSize: 12,
    lineHeight: 16,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
  },
  itemMeta: {
    fontSize: 11,
    fontWeight: "700",
    color: BRAND.colors.forest,
    marginTop: 4,
  },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
  },
  saladCard: {
    backgroundColor: BRAND.colors.cream,
    borderRadius: BRAND.radius.lg,
    padding: 18,
  },
  saladTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  saladDesc: {
    fontSize: 13,
    lineHeight: 19,
    color: BRAND.colors.textSecondary,
    marginTop: 6,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },
  ingChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: BRAND.colors.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BRAND.radius.pill,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
  },
  ingChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: BRAND.colors.textDark,
  },
  saladBtn: {
    marginTop: 18,
    backgroundColor: BRAND.colors.forest,
    borderRadius: BRAND.radius.pill,
    height: 50,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    ...buttonShadow,
  },
  saladBtnText: {
    fontSize: 14.5,
    fontWeight: "800",
    color: BRAND.colors.white,
  },
});
