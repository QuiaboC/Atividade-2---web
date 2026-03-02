import {View, StyleSheet, TouchableOpacity, Text } from "react-native";

export default function Home({ navigation }) {
    return (
        <View style={styles.container}>

            <TouchableOpacity onPress={() => navigation.navigate("tela1")} style={styles.button}>
                <Text style ={{color: "#fff", fontSize:20}}>
                    Tela1
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("tela2")} style={styles.button}>
                <Text style ={{color: "#fff", fontSize:20}}>
                    Tela2
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("tela3")} style={styles.button}>
                <Text style ={{color: "#fff", fontSize:20}}>
                    Tela3
                </Text>
            </TouchableOpacity>
        </View>
    )

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 15,
        justifyContent: "center",
    },
    button: {
        backgroundColor: "#1f74d5",
        alignItems: "center",
        padding: 20,
        marginBottom: 10,
    }
});