import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, radius, spacing } from '@/constants/theme';
import { enablePush, getPushPermission } from '@/services/push';
import { hasSeenPushPrompt, markPushPromptSeen } from '@/services/storage';

// Aviso que pede para ligar as notificações. Aparece no Resultado (momento em que a pessoa
// já viu valor no app), e não na abertura. Só depois do "Ativar" o Android mostra o pedido oficial.
export function PushPrompt() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    async function check() {
      const [permission, seen] = await Promise.all([getPushPermission(), hasSeenPushPrompt()]);
      // No Android 13+, permissão ainda não pedida vem como 'denied' (e ainda dá para pedir),
      // então o critério é: ainda não foi concedida e o cartão ainda não foi respondido.
      setVisible(permission !== 'granted' && !seen);
    }
    void check();
  }, []);

  if (!visible) return null;

  async function answer(accepted: boolean) {
    setVisible(false);
    await markPushPromptSeen();
    if (accepted) {
      try {
        await enablePush();
      } catch (error: unknown) {
        console.warn('[push] falhou ao ativar:', error);
      }
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Quer receber avisos?</Text>
      <Text style={styles.text}>
        Avisamos quando aparecer uma skin ou periférico que combina com o seu perfil.
      </Text>
      <PrimaryButton label="Ativar avisos" onPress={() => void answer(true)} />
      <PrimaryButton label="Agora não" variant="ghost" onPress={() => void answer(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  text: { color: colors.textMuted, fontSize: 15, lineHeight: 22 },
});
