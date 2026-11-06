import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import { COLORS, FONTS, RADIUS, SPACING, TYPOGRAPHY } from "../../theme";

type SectionIntroProps = {
  title: string;
  subtitle?: string;
  icon?: string;
  eyebrow?: string;
};

const SectionIntro = ({
  title,
  subtitle,
  icon = "form",
  eyebrow,
}: SectionIntroProps) => (
  <View accessibilityRole="header" style={styles.container}>
    <View style={styles.icon}>
      <AntDesign name={icon} size={20} color={COLORS.primary} />
    </View>
    <View style={styles.content}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primaryFaded,
    width: "100%",
  },
  icon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  content: { flex: 1, marginLeft: 12 },
  eyebrow: {
    color: COLORS.primary,
    fontFamily: FONTS.SemiBold,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  title: { ...TYPOGRAPHY.h3, color: COLORS.primaryDark },
  subtitle: {
    ...TYPOGRAPHY.caption,
    marginTop: SPACING.xs,
    color: COLORS.textSecondary,
  },
});

export default SectionIntro;
