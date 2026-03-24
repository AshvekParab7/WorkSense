import { View, Text, StyleSheet } from "react-native";

export default function MapScreen() {
    return (
        <View style={styles.container}>
            <Text>Maps are not supported on the web version yet.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
