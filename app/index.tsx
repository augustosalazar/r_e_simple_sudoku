import Block from "@/components/Block";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.container}>
        <View
          style={{
            height: 100,
            justifyContent: "center",
            paddingHorizontal: 16,
            elevation: 4,
            backgroundColor: "#D8B1F0"
          }}
        >
          <Text
            style={{
              color: "black",
              fontSize: 24
            }}
          >
            Sudoku for Kids!
          </Text>
        </View>

        <View
          style={{
            flex: 0.2,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "white"
          }}
        ></View>

        <View style={{ flex: 0.5, marginLeft: 20, marginRight: 20 }}>
          <View style={styles.blockRow}>
            <Block rows={[[1, 2], [1, 4]]} />
            <Block rows={[[4, 5], [7, 8]]} />
          </View>

          <View style={styles.blockRow}>
            <Block rows={[[8, 9], [10, 11]]} />
            <Block rows={[[13, 14], [15, 16]]} />
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            flex: 0.2,
            justifyContent: "space-around",
            alignItems: "center"
          }}
        >
          <Text>Option 1</Text>
          <Text>Option 2</Text>
          <Text>Option 3</Text>
          <Text>Option 4</Text>
        </View>
      </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5"
  },
  blockRow: {
    flex: 0.5,
    flexDirection: "row",
    borderWidth: 2,
    borderColor: "#D8B1F0"
  },
});
