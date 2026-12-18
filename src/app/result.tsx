import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function ResultScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resultado (em construção)</Text>
      <Link href={{ pathname: '/item/[id]', params: { id: 'ak47-redline' } }}>
        Ver detalhes da AK-47 | Redline
      </Link>
      <Link href="/home">Ir para a Home</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 24, fontWeight: '600' },
});
