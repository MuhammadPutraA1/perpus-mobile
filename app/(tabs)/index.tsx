import { View, Text, Image, FlatList, TouchableOpacity } from "react-native";
import { Card } from "react-native-paper";
import { router } from "expo-router";

type Book = {
  id: number;
  title: string;
  author: string;
  year: string;
  image: string;
};

const books: Book[] = [
  {
    id: 1,
    title: "Harry Potter",
    author: "J.K Rowling",
    year: "2020",
    image: "https://cdn.gramedia.com/uploads/items/9786020638263.jpg",
  },
  {
    id: 2,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    year: "2018",
    image: "https://upload.wikimedia.org/wikipedia/id/8/8e/Laskar_pelangi_sampul.jpg",
  },
];

export default function HomePage() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        Daftar Buku
      </Text>

      <FlatList
        data={books}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ width: "48%" }}
            onPress={() =>
              router.push({
                pathname: "/detail",
                params: item,
              })
            }
          >
            <Card style={{ marginBottom: 12 }}>
              <Card.Cover source={{ uri: item.image }} />
              <Card.Content>
                <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
                <Text style={{ fontSize: 12 }}>
                  {item.author} - {item.year}
                </Text>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
