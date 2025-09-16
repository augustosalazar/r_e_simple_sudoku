import { StyleSheet, View } from "react-native";
import NumberBox from "./NumberBlock";

export default function Block({ rows }: { rows: number[][] }) {
  return (
    <View style={styles.block}>
      {rows.map((row, i) => (
        <View key={i} style={styles.numberRow}>
          {row.map((num, j) => (
            <NumberBox key={j} value={num} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    flex: 0.5,
    margin: 2
  },
  numberRow: {
    flex: 1,
    flexDirection: "row"
  }
});