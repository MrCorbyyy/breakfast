import { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import { Image } from "expo-image";
import { FOOD_IMAGES } from "@/data/catalog";

type AnimatedWordmarkProps = {
  width?: number;
  height?: number;
  loop?: boolean;
};

export function AnimatedWordmark({
  width = 180,
  height = 48,
  loop = true,
}: AnimatedWordmarkProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;
  const scale = useRef(new Animated.Value(0.94)).current;
  const floatY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 65,
        useNativeDriver: true,
      }),
    ]).start();

    if (!loop) return;

    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, {
          toValue: -2.5,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatY, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    breathe.start();
    return () => breathe.stop();
  }, [opacity, translateY, scale, floatY, loop]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [
          { translateY: Animated.add(translateY, floatY) },
          { scale },
        ],
      }}
    >
      <Image
        source={FOOD_IMAGES.wordmark}
        style={{ width, height }}
        contentFit="contain"
      />
    </Animated.View>
  );
}
