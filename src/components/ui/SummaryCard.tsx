import React, { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import {
  COLORS,
  FONTS,
  RADIUS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from "../../theme";

export const SummaryCard = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <View style={styles.icon}>
        <AntDesign name="home" size={18} color={COLORS.primary} />
      </View>
      <View style={styles.headerText}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </View>
    {children}
  </View>
);

export const SummaryGroup = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <View style={styles.group}>
    <Text style={styles.groupTitle}>{title}</Text>
    <View style={styles.groupContent}>{children}</View>
  </View>
);

const displayValue = (value: unknown) => {
  const text =
    value === null || value === undefined ? "" : String(value).trim();
  return text || "Non renseigné";
};

export const SummaryRow = ({
  label,
  value,
  badge = false,
}: {
  label: string;
  value: unknown;
  badge?: boolean;
}) => {
  const normalized = displayValue(value);
  const positive = normalized.toLowerCase() === "oui";
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      {badge ? (
        <View
          style={[
            styles.valueBadge,
            positive ? styles.positiveBadge : styles.neutralBadge,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              positive ? styles.positiveText : styles.neutralText,
            ]}
          >
            {normalized}
          </Text>
        </View>
      ) : (
        <Text style={styles.rowValue}>{normalized}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginTop: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    overflow: "hidden",
    ...SHADOWS.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.primaryFaded,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1, marginLeft: 12 },
  title: { ...TYPOGRAPHY.h3, color: COLORS.primaryDark },
  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  group: { paddingHorizontal: SPACING.md, paddingTop: SPACING.md },
  groupTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: 13,
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: SPACING.xs,
  },
  groupContent: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.borderLight,
  },
  row: {
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  rowLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: 3,
  },
  rowValue: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textPrimary,
  },
  valueBadge: {
    alignSelf: "flex-start",
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  positiveBadge: { backgroundColor: COLORS.successLight },
  neutralBadge: { backgroundColor: COLORS.borderLight },
  badgeText: { fontFamily: FONTS.SemiBold, fontSize: 13 },
  positiveText: { color: COLORS.success },
  neutralText: { color: COLORS.textSecondary },
});
