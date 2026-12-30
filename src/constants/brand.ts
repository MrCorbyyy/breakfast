import { Platform, ViewStyle } from "react-native";

export const BRAND = {
  colors: {
    // Primary Bold Red (maps to the uploaded reference UI)
    forest: "#E22026",
    forestDark: "#BA131A",
    forestSoft: "#FDECEC",
    // Surfaces
    cream: "#F7F7F9",
    creamDeep: "#EFEFF2",
    white: "#FFFFFF",
    // Accents
    gold: "#E22026",
    goldSoft: "#FDECEC",
    // Text & Borders
    textDark: "#1A1A1A",
    textSecondary: "#6E6E73",
    border: "#EAEAEF",
    // Semantic
    danger: "#BA131A",
    dangerSoft: "#FDECEC",
    success: "#1F7A4D",
    successSoft: "#E8F5EE",
    star: "#F5A623",
  },
  radius: {
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    pill: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 18,
    xxl: 24,
  },
} as const;

export const cardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  android: {
    elevation: 2,
  },
  default: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
}) as ViewStyle;

export const buttonShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: "#E22026",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
  },
  android: {
    elevation: 4,
  },
  default: {},
}) as ViewStyle;
