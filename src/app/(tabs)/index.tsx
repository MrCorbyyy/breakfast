import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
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
import { BRAND, cardShadow } from "@/constants/brand";
import {
  BreakfastProduct,
  FOOD_IMAGES,
  POPULAR_CHOICES,
} from "@/data/catalog";
import { useCart } from "@/context/cart-context";
import { CustomizationModal } from "@/components/breakfast-express/customization-modal";
import { AnimatedWordmark } from "@/components/breakfast-express/animated-wordmark";

const QUICK_CATEGORIES = [
  {
    id: "breakfast",
    label: "Breakfast",
    image: FOOD_IMAGES.breadEggs,
    route: "/breakfast" as const,
  },
  {
    id: "porridge",
    label: "Porridge",
    image: FOOD_IMAGES.tomBrown,
    route: "/breakfast" as const,
  },
  {
    id: "tea",
    label: "Tea",
    image: FOOD_IMAGES.tea,
    route: "/breakfast" as const,
  },
  {
    id: "salad",
    label: "Salad",
    image: FOOD_IMAGES.catSalad,
    route: "/salad" as const,
  },
  {
    id: "oats",
    label: "Oats",
    image: FOOD_IMAGES.oats,
    route: "/breakfast" as const,
  },
];

const CAT_ITEM_WIDTH = 68;
const CAT_ITEM_GAP = 14;
const CAT_SET_WIDTH = QUICK_CATEGORIES.length * (CAT_ITEM_WIDTH + CAT_ITEM_GAP);

export default function HomeScreen() {
  const { addBreakfastItem, totalCount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<BreakfastProduct | null>(
    null
  );
  const marqueeX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(marqueeX, {
        toValue: -CAT_SET_WIDTH,
        duration: 12000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [marqueeX]);

  const filteredPopular = searchQuery.trim()
    ? POPULAR_CHOICES.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : POPULAR_CHOICES;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* Bold Red Top Hero Block (matches reference left screen) */}
        <View style={styles.redHero}>
          <SafeAreaView edges={["top"]}>
            {/* Top Wordmark + Cart Row */}
            <View style={styles.topRow}>
              <View style={styles.brandBlock}>
                <AnimatedWordmark width={156} height={40} />
                <View style={styles.pickupMetaRow}>
                  <Ionicons
                    name="location"
                    size={12}
                    color="rgba(255,255,255,0.88)"
                  />
                  <Text style={styles.locationName} numberOfLines={1}>
                    Pickup downstairs
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.topCartBtn}
                activeOpacity={0.85}
                onPress={() => router.push("/cart")}
              >
                <Ionicons
                  name="bag-outline"
                  size={20}
                  color={BRAND.colors.white}
                />
                {totalCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {totalCount > 99 ? "99+" : totalCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            {/* White Rounded Search Bar */}
            <View style={styles.searchBar}>
              <Ionicons
                name="search"
                size={18}
                color={BRAND.colors.textSecondary}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="What are you craving today?"
                placeholderTextColor={BRAND.colors.textSecondary}
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
              />
              <TouchableOpacity onPress={() => router.push("/menu")}>
                <Ionicons
                  name="options-outline"
                  size={19}
                  color={BRAND.colors.textDark}
                />
              </TouchableOpacity>
            </View>

            {/* Promo / Hero Banner Inside Red Block */}
            <View style={styles.promoRow}>
              <View style={styles.promoCopy}>
                <Text style={styles.promoTitle}>
                  Good food.{"\n"}No waiting.
                </Text>
                <Text style={styles.promoSub}>
                  Skip the queue &amp; pick up fresh breakfast downstairs.
                </Text>
                <TouchableOpacity
                  style={styles.promoAction}
                  activeOpacity={0.8}
                  onPress={() => router.push("/menu")}
                >
                  <Text style={styles.promoActionText}>Explore Menu</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={15}
                    color={BRAND.colors.white}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.promoImageRing}>
                <Image
                  source={FOOD_IMAGES.heroBreakfast}
                  style={styles.promoImage}
                  contentFit="cover"
                />
              </View>
            </View>
          </SafeAreaView>
        </View>

        {/* Explore Categories (Circular Thumbnails) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore Categories</Text>
          <TouchableOpacity
            style={styles.arrowBtn}
            onPress={() => router.push("/menu")}
          >
            <Ionicons
              name="arrow-forward"
              size={18}
              color={BRAND.colors.textDark}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.marqueeClip}>
          <Animated.View
            style={[
              styles.marqueeTrack,
              { transform: [{ translateX: marqueeX }] },
            ]}
          >
            {[...QUICK_CATEGORIES, ...QUICK_CATEGORIES].map((cat, idx) => (
              <TouchableOpacity
                key={`${cat.id}-${idx}`}
                style={styles.catItem}
                activeOpacity={0.85}
                onPress={() => router.push(cat.route)}
              >
                <View style={styles.catThumbWrap}>
                  <Image
                    source={cat.image}
                    style={styles.catThumb}
                    contentFit="cover"
                  />
                </View>
                <Text style={styles.catLabel} numberOfLines={1}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </View>

        {/* Popular Dishes / Choices (Large Photo Cards) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular choices</Text>
          <TouchableOpacity
            style={styles.arrowBtn}
            onPress={() => router.push("/breakfast")}
          >
            <Ionicons
              name="arrow-forward"
              size={18}
              color={BRAND.colors.textDark}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.popularScroll}
        >
          {filteredPopular.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.popularCard}
              activeOpacity={0.9}
              onPress={() => setActiveProduct(item)}
            >
              <View style={styles.popularImageWrap}>
                <Image
                  source={item.image}
                  style={styles.popularImage}
                  contentFit="cover"
                />
                <View style={styles.favCircle}>
                  <Ionicons
                    name="heart-outline"
                    size={16}
                    color={BRAND.colors.forest}
                  />
                </View>
              </View>

              <View style={styles.popularBody}>
                <View style={styles.popularTitleRow}>
                  <Text style={styles.popularName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <View style={styles.ratingRow}>
                    <Ionicons
                      name="star"
                      size={12}
                      color={BRAND.colors.star}
                    />
                    <Text style={styles.ratingText}>Fresh</Text>
                  </View>
                </View>

                <Text style={styles.popularDesc} numberOfLines={1}>
                  {item.description}
                </Text>

                <View style={styles.popularMetaRow}>
                  <Text style={styles.pickupTag}>Pickup downstairs</Text>
                  <View style={styles.addMiniBtn}>
                    <Ionicons
                      name="add"
                      size={15}
                      color={BRAND.colors.white}
                    />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Salad Spotlight Card */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Build your own</Text>
          <TouchableOpacity
            style={styles.arrowBtn}
            onPress={() => router.push("/salad")}
          >
            <Ionicons
              name="arrow-forward"
              size={18}
              color={BRAND.colors.textDark}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.saladBanner}
          activeOpacity={0.9}
          onPress={() => router.push("/salad")}
        >
          <Image
            source={FOOD_IMAGES.catSalad}
            style={styles.saladThumb}
            contentFit="cover"
          />
          <View style={styles.saladCopy}>
            <View style={styles.saladBadge}>
              <Text style={styles.saladBadgeText}>FROM GH₵20</Text>
            </View>
            <Text style={styles.saladTitle}>Fresh Salad Bowl</Text>
            <Text style={styles.saladSub} numberOfLines={2}>
              Vegetables, carrots, baked beans, eggs &amp; corned beef.
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={BRAND.colors.textSecondary}
          />
        </TouchableOpacity>

        {/* Payment & Pickup Info */}
        <View style={styles.infoFooter}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={BRAND.colors.forest}
          />
          <Text style={styles.infoFooterText}>
            Pickup only · Pay with Cash or Mobile Money · Breakfast &amp; Salad
            in one cart
          </Text>
        </View>
      </ScrollView>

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
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BRAND.colors.white,
  },
  scrollContent: {
    paddingBottom: 104,
  },
  redHero: {
    backgroundColor: BRAND.colors.forest,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    paddingHorizontal: BRAND.spacing.xl,
    paddingBottom: 22,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    marginBottom: 14,
  },
  brandBlock: {
    flex: 1,
    paddingRight: 12,
    justifyContent: "center",
  },
  wordmarkImage: {
    width: 156,
    height: 40,
  },
  pickupMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  locationName: {
    fontSize: 11.5,
    fontWeight: "600",
    color: "rgba(255,255,255,0.88)",
  },
  topCartBtn: {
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
  searchBar: {
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.pill,
    height: 46,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: BRAND.colors.textDark,
  },
  promoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
  },
  promoCopy: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 22,
    lineHeight: 27,
    fontWeight: "800",
    color: BRAND.colors.white,
    letterSpacing: -0.3,
  },
  promoSub: {
    fontSize: 12,
    lineHeight: 17,
    color: "rgba(255,255,255,0.88)",
    marginTop: 6,
  },
  promoAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 12,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BRAND.radius.pill,
  },
  promoActionText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: BRAND.colors.white,
  },
  promoImageRing: {
    width: 118,
    height: 118,
    borderRadius: 59,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.35)",
    overflow: "hidden",
    backgroundColor: BRAND.colors.forestDark,
  },
  promoImage: {
    width: "100%",
    height: "100%",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: BRAND.spacing.xl,
    marginTop: 22,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: BRAND.colors.textDark,
    letterSpacing: -0.2,
  },
  arrowBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: BRAND.colors.cream,
    justifyContent: "center",
    alignItems: "center",
  },
  marqueeClip: {
    overflow: "hidden",
    width: "100%",
  },
  marqueeTrack: {
    flexDirection: "row",
    gap: CAT_ITEM_GAP,
    paddingLeft: BRAND.spacing.xl,
  },
  catItem: {
    alignItems: "center",
    width: CAT_ITEM_WIDTH,
  },
  catThumbWrap: {
    width: 62,
    height: 62,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: BRAND.colors.cream,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
  },
  catThumb: {
    width: "100%",
    height: "100%",
  },
  catLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: BRAND.colors.textDark,
    marginTop: 6,
  },
  popularScroll: {
    paddingHorizontal: BRAND.spacing.xl,
    gap: 12,
  },
  popularCard: {
    width: 226,
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    overflow: "hidden",
    ...cardShadow,
  },
  popularImageWrap: {
    width: "100%",
    height: 132,
    backgroundColor: BRAND.colors.cream,
  },
  popularImage: {
    width: "100%",
    height: "100%",
  },
  favCircle: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.92)",
    justifyContent: "center",
    alignItems: "center",
  },
  popularBody: {
    padding: 12,
  },
  popularTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  popularName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: BRAND.colors.textDark,
  },
  popularDesc: {
    fontSize: 12,
    color: BRAND.colors.textSecondary,
    marginTop: 3,
  },
  popularMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  pickupTag: {
    fontSize: 11.5,
    fontWeight: "700",
    color: BRAND.colors.forest,
  },
  addMiniBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND.colors.forest,
    justifyContent: "center",
    alignItems: "center",
  },
  saladBanner: {
    marginHorizontal: BRAND.spacing.xl,
    backgroundColor: BRAND.colors.white,
    borderRadius: BRAND.radius.lg,
    borderWidth: 1,
    borderColor: BRAND.colors.border,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    ...cardShadow,
  },
  saladThumb: {
    width: 78,
    height: 78,
    borderRadius: 14,
    backgroundColor: BRAND.colors.cream,
  },
  saladCopy: {
    flex: 1,
  },
  saladBadge: {
    alignSelf: "flex-start",
    backgroundColor: BRAND.colors.forestSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BRAND.radius.pill,
    marginBottom: 4,
  },
  saladBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: BRAND.colors.forest,
  },
  saladTitle: {
    fontSize: 15.5,
    fontWeight: "800",
    color: BRAND.colors.textDark,
  },
  saladSub: {
    fontSize: 11.5,
    lineHeight: 16,
    color: BRAND.colors.textSecondary,
    marginTop: 2,
  },
  infoFooter: {
    marginHorizontal: BRAND.spacing.xl,
    marginTop: 18,
    backgroundColor: BRAND.colors.forestSoft,
    borderRadius: BRAND.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoFooterText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: "600",
    color: BRAND.colors.forestDark,
    lineHeight: 16,
  },
});
