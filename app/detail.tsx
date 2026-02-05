import { View, Text, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function DetailPage() {
  const params = useLocalSearchParams<{
    title: string;
    author: string;
    year: string;
    image: string;
  }>();

  return (
    <View style={{ padding: 16 }}>
      <Image source={{ uri: params.image }} style={{ height: 200 }} />
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>{params.title}</Text>
      <Text>{params.author}</Text>
      <Text>{params.year}</Text>
      <Text style={{ marginTop: 10 }}>
        deskripsi.
      </Text>
    </View>
  );
}
