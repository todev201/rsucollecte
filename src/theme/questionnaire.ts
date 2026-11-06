import { ViewStyle, TextStyle } from "react-native";
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from "./index";

type QuestionnaireStyles = {
  screen: ViewStyle;
  field: ViewStyle;
  input: TextStyle;
  calculatedInput: TextStyle;
  question: TextStyle;
  selectText: TextStyle;
  dropdownText: TextStyle;
  action: ViewStyle;
  actionDisabled: ViewStyle;
  actionText: TextStyle;
};

/**
 * Shared presentation primitives for legacy questionnaire screens.
 * They deliberately contain no visibility, validation or navigation logic.
 */
export const QUESTIONNAIRE_STYLES: QuestionnaireStyles = {
  screen: {
    flex: 1,
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
  field: {
    width: "100%",
    minHeight: 52,
    marginTop: SPACING.xs,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    ...SHADOWS.sm,
  },
  input: {
    width: "100%",
    minHeight: 52,
    marginTop: SPACING.xs,
    marginBottom: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    color: COLORS.textPrimary,
    fontFamily: FONTS.Regular,
    fontSize: 15,
  },
  calculatedInput: {
    backgroundColor: COLORS.infoLight,
    borderColor: COLORS.info,
    color: COLORS.primaryDark,
    fontFamily: FONTS.SemiBold,
  },
  question: {
    color: COLORS.textPrimary,
    textAlign: "left",
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    lineHeight: 23,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  selectText: {
    color: COLORS.textPrimary,
    fontFamily: FONTS.Medium,
    fontSize: 15,
  },
  dropdownText: {
    color: COLORS.textSecondary,
    fontFamily: FONTS.Regular,
    fontSize: 14,
    lineHeight: 21,
  },
  action: {
    minHeight: 50,
    minWidth: 50,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  actionDisabled: { backgroundColor: COLORS.textMuted, shadowOpacity: 0 },
  actionText: {
    color: COLORS.textOnPrimary,
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
  },
};
