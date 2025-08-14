import { View, Text, Button, StyleSheet} from "react-native"
import { Link } from "expo-router"

export default function Contato() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📞Página de Contato</Text>
            <Link href="/produtos" asChild>
            <Button title="Ir para Produtos 🎸"></Button>
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10

    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold"
    }
})