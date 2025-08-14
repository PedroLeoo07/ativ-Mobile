import { View, Text, Button, StyleSheet} from "react-native"
import { Link } from "expo-router"

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>🏠Página Inicial</Text>
            <Link href="/sobre" asChild>
            <Button title="Ir para Sobre ➡️"></Button>
            </Link>

            <Link href="/contato" asChild>
            <Button title="Ir para Contato 📞"></Button>
            </Link>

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
        padding: 20,
        marginTop: 20,
        gap: 30
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 20,
        gap: 10,
    }
})