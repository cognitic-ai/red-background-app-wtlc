import { ScrollView, Text } from "react-native";

export default function IndexRoute() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        padding: 16,
        backgroundColor: "red",
      }}
    >
      <Text>Hello world</Text>
    </ScrollView>
  );
}
