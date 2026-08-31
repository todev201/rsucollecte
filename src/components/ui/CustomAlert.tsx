import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

type AlertButton = {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
};

type AlertConfig = {
  title: string;
  message?: string;
  buttons?: AlertButton[];
  type?: 'info' | 'success' | 'warning' | 'error';
};

let _show: ((config: AlertConfig) => void) | null = null;

export const customAlert = (
  title: string,
  message?: string,
  buttons?: AlertButton[],
  type?: 'info' | 'success' | 'warning' | 'error',
) => {
  if (_show) {
    _show({title, message, buttons, type});
  } else {
    // Fallback si le host n'est pas encore monté
    console.warn('[CustomAlert]', title, message);
  }
};

const ICON_MAP = {
  info:    {name: 'infocirlceo',  color: COLORS.primary},
  success: {name: 'checkcircleo', color: COLORS.success},
  warning: {name: 'exclamationcircleo', color: COLORS.warning},
  error:   {name: 'closecircleo', color: COLORS.error},
};

export const CustomAlertHost = () => {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState<AlertConfig>({title: ''});

  useEffect(() => {
    _show = (cfg) => {
      setConfig(cfg);
      setVisible(true);
    };
    return () => {
      _show = null;
    };
  }, []);

  const dismiss = () => setVisible(false);

  const buttons: AlertButton[] = config.buttons ?? [{text: 'OK', style: 'default'}];
  const alertType = config.type ?? 'info';
  const icon = ICON_MAP[alertType];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={dismiss}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          {/* Icône */}
          <View style={[styles.iconCircle, {backgroundColor: icon.color + '18'}]}>
            <AntDesign name={icon.name} size={32} color={icon.color} />
          </View>

          {/* Titre */}
          <Text style={styles.title}>{config.title}</Text>

          {/* Message */}
          {!!config.message && (
            <Text style={styles.message}>{config.message}</Text>
          )}

          {/* Séparateur */}
          <View style={styles.divider} />

          {/* Boutons */}
          <View style={[styles.btnRow, buttons.length > 1 && styles.btnRowMulti]}>
            {buttons.map((btn, i) => {
              const isDestructive = btn.style === 'destructive';
              const isCancel = btn.style === 'cancel';
              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.btn,
                    buttons.length > 1 && styles.btnFlex,
                    isDestructive && styles.btnDestructive,
                    isCancel && styles.btnCancel,
                    !isDestructive && !isCancel && styles.btnDefault,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => {
                    dismiss();
                    btn.onPress?.();
                  }}>
                  <Text
                    style={[
                      styles.btnText,
                      isDestructive && styles.btnDestructiveText,
                      isCancel && styles.btnCancelText,
                      !isDestructive && !isCancel && styles.btnDefaultText,
                    ]}>
                    {btn.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  card: {
    width: Math.min(width - SPACING.lg * 2, 360),
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    ...SHADOWS.lg,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontFamily: FONTS.Bold,
    fontSize: 17,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  message: {
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: SPACING.sm,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.sm,
  },
  btnRow: {
    width: '100%',
    flexDirection: 'column',
    gap: SPACING.xs,
  },
  btnRowMulti: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  btn: {
    height: 46,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  btnFlex: {
    flex: 1,
    width: undefined,
  },
  btnDefault: {
    backgroundColor: COLORS.primary,
  },
  btnCancel: {
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  btnDestructive: {
    backgroundColor: COLORS.error,
  },
  btnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
  },
  btnDefaultText: {
    color: COLORS.white,
  },
  btnCancelText: {
    color: COLORS.textSecondary,
  },
  btnDestructiveText: {
    color: COLORS.white,
  },
});
