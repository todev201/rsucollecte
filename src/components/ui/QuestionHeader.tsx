import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, FONTS, RADIUS, SPACING, TYPOGRAPHY } from "../../theme";

type QuestionHeaderProps = {
  reference: string;
  label: string;
  required?: boolean;
  hint?: string;
  invalid?: boolean;
};

const QuestionHeader = ({
  reference,
  label,
  required = false,
  hint,
  invalid = false,
}: QuestionHeaderProps) => (
  <View
    accessibilityRole="header"
    style={[styles.container, invalid && styles.containerInvalid]}
  >
    <View style={styles.metaRow}>
      <View style={styles.referenceBadge}>
        <Text style={styles.referenceText}>{reference}</Text>
      </View>
      {required ? (
        <View style={styles.requiredBadge}>
          <Text style={styles.requiredText}>Obligatoire</Text>
        </View>
      ) : null}
    </View>
    <Text style={styles.label}>{label}</Text>
    {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    {invalid ? (
      <Text accessibilityLiveRegion="polite" style={styles.error}>
        Une réponse est requise
      </Text>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    paddingLeft: SPACING.md,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primaryLight,
  },
  containerInvalid: { borderLeftColor: COLORS.error },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  referenceBadge: {
    backgroundColor: COLORS.primaryFaded,
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  referenceText: {
    fontFamily: FONTS.Bold,
    fontSize: 12,
    color: COLORS.primaryDark,
  },
  requiredBadge: {
    marginLeft: SPACING.sm,
    backgroundColor: COLORS.errorLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  requiredText: { fontFamily: FONTS.Medium, fontSize: 11, color: COLORS.error },
  label: { ...TYPOGRAPHY.h4, fontSize: 16, lineHeight: 24 },
  hint: {
    ...TYPOGRAPHY.caption,
    marginTop: SPACING.xs,
    color: COLORS.textSecondary,
  },
  error: {
    ...TYPOGRAPHY.caption,
    marginTop: SPACING.xs,
    color: COLORS.error,
    fontFamily: FONTS.Medium,
  },
});

export default QuestionHeader;
