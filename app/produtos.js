import { View, Text, Button, StyleSheet} from "react-native"
import { Link } from "expo-router"

export default function Produtos() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Página de Produtos 🎸</Text>
            <Link href="/" asChild>
            <Button title="Ir para Home"></Button>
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