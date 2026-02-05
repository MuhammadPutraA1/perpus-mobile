import { View, Text, Image } from "react-native";

export default function ProfilePage() {
  return (
    <View style={{ padding: 16, alignItems: "center" }}>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        }}
        style={{ width: 100, height: 100, marginBottom: 10 }}
      />
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Putra</Text>
      <Text>Putra@gmail.com</Text>
    </View>
  );
}
