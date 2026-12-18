import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'solid' | 'ghost';
};

// Botão usado em todo o app. `ghost` é a versão sem fundo (ações secundárias).
export function PrimaryButton({ label, onPress, variant = 'solid' }: Props) {
  const isSolid = variant === 'solid';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isSolid ? styles.solid : styles.ghost,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, isSolid ? styles.solidLabel : styles.ghostLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  solid: { backgroundColor: colors.primary },
  ghost: { backgroundColor: 'transparent' },
  pressed: { opacity: 0.7 },
  label: { fontSize: 16, fontWeight: '700' },
  solidLabel: { color: colors.onPrimary },
  ghostLabel: { color: colors.textMuted },
});
