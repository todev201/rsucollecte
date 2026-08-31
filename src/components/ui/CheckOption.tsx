import React from 'react';
import {TouchableOpacity, Text, View, StyleSheet} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS, RADIUS, SPACING} from '../../theme';

type Props = {
  label: string;
  value: boolean;
  onValueChange: (val: boolean) => void;
};

const CheckOption = ({label, value, onValueChange}: Props) => (
  <TouchableOpacity
    style={[styles.container, value && styles.containerSelected]}
    onPress={() => onValueChange(!value)}
    activeOpacity={0.75}>
    <View style={[styles.box, value && styles.boxSelected]}>
      {value && <AntDesign name="check" size={12} color={COLORS.white} />}
    </View>
    <Text style={[styles.label, value && styles.labelSelected]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginRight: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  containerSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryFaded,
  },
  box: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  boxSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  label: {
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  labelSelected: {
    color: COLORS.primary,
  },
});

export default CheckOption;
