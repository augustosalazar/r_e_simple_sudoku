import { StyleSheet, Text, View } from "react-native";

export default function NumberBox({ value }: { value: number }) {
  return (
    <View style={styles.numberBox}>
      <Text>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  numberBox: {
    flex: 1,
    margin: 2,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#D8B1F0"
  }
});