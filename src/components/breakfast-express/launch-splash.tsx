import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { FOOD_IMAGES } from "@/data/catalog";

type LaunchSplashProps = {
  onFinish: () => void;
};

const WORDMARK_LETTERS = "Cici's Hub".split("");

export function LaunchSplash({ onFinish }: LaunchSplashProps) {
  const overlayOpacity = useRef(new Animated.Value(1)).current;

  // Icon fly-in (Telegram-style arc & settle)
  const iconX = useRef(new Animated.Value(-70)).current;
  const iconY = useRef(new Animated.Value(55)).current;
  const iconScale = useRef(new Animated.Value(0.35)).current;
  const iconRotate = useRef(new Animated.Value(-1)).current; // maps -1..1 -> -18deg..0deg
  const ringScale = useRef(new Animated.Value(0.5)).current;
  const ringOpacity = useRef(new Animated.Value(0.65)).current;

  // Staggered letter writing
  const letterAnims = useRef(
    WORDMARK_LETTERS.map(() => new Animated.Value(0))
  ).current;

  // Tagline fade-up
  const taglineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Icon flies in with smooth spring & settles center
    const flyIn = Animated.parallel([
      Animated.timing(iconX, {
        toValue: 0,
        duration: 620,
        easing: Easing.out(Easing.back(1.25)),
        useNativeDriver: true,
      }),
      Animated.timing(iconY, {
        toValue: 0,
        duration: 620,
        easing: Easing.out(Easing.back(1.35)),
        useNativeDriver: true,
      }),
      Animated.spring(iconScale, {
        toValue: 1,
        friction: 6,
        tension: 65,
        useNativeDriver: true,
      }),
      Animated.timing(iconRotate, {
        toValue: 0,
        duration: 620,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    // 2. Ripple ring expands outward on landing
    const ripple = Animated.parallel([
      Animated.timing(ringScale, {
        toValue: 1.9,
        duration: 750,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(ringOpacity, {
        toValue: 0,
        duration: 750,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]);

    // 3. Staggered "Cici's Hub" animated writing
    const writing = Animated.stagger(
      55,
      letterAnims.map((anim) =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 240,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        })
      )
    );

    // 4. Tagline glides in
    const taglineIn = Animated.timing(taglineAnim, {
      toValue: 1,
      duration: 360,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    });

    Animated.sequence([
      flyIn,
      Animated.parallel([ripple, writing]),
      taglineIn,
      Animated.delay(1450),
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 450,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => onFinish());
  }, [
    iconX,
    iconY,
    iconScale,
    iconRotate,
    ringScale,
    ringOpacity,
    letterAnims,
    taglineAnim,
    overlayOpacity,
    onFinish,
  ]);

  const rotateInterpolate = iconRotate.interpolate({
    inputRange: [-1, 0],
    outputRange: ["-22deg", "0deg"],
  });

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        styles.container,
        { opacity: overlayOpacity },
      ]}
      pointerEvents="auto"
    >
      {/* Icon with subtle landing ripple */}
      <View style={styles.iconStage}>
        <Animated.View
          style={[
            styles.rippleRing,
            {
              opacity: ringOpacity,
              transform: [{ scale: ringScale }],
            },
          ]}
        />

        <Animated.View
          style={[
            styles.iconCard,
            {
              transform: [
                { translateX: iconX },
                { translateY: iconY },
                { scale: iconScale },
                { rotate: rotateInterpolate },
              ],
            },
          ]}
        >
          <Image
            source={FOOD_IMAGES.appLogoTransparent}
            style={styles.iconImage}
            contentFit="contain"
          />
        </Animated.View>
      </View>

      {/* Staggered Animated Writing */}
      <View style={styles.lettersRow}>
        {WORDMARK_LETTERS.map((char, idx) => {
          const anim = letterAnims[idx];
          const translateY = anim.interpolate({
            inputRange: [0, 1],
            outputRange: [14, 0],
          });
          return (
            <Animated.Text
              key={`${char}-${idx}`}
              style={[
                styles.letter,
                {
                  opacity: anim,
                  transform: [{ translateY }],
                },
              ]}
            >
              {char}
            </Animated.Text>
          );
        })}
      </View>

      {/* Subtle Tagline */}
      <Animated.View
        style={{
          opacity: taglineAnim,
          transform: [
            {
              translateY: taglineAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [8, 0],
              }),
            },
          ],
        }}
      >
        <Text style={styles.tagline}>Freshness Every Morning</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#E22026",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  iconStage: {
    width: 120,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  rippleRing: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2.5,
    borderColor: "rgba(255, 255, 255, 0.7)",
  },
  iconCard: {
    width: 108,
    height: 108,
    justifyContent: "center",
    alignItems: "center",
  },
  iconImage: {
    width: "100%",
    height: "100%",
  },
  lettersRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
  },
  letter: {
    fontSize: 34,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: -0.4,
  },
  tagline: {
    fontSize: 13,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.86)",
    letterSpacing: 1.2,
    marginTop: 6,
  },
});
