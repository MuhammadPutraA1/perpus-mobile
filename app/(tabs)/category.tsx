import { View, Text } from "react-native";
import { Card } from "react-native-paper";

export default function CategoryPage() {
  return (
    <View style={{ padding: 16 }}>
      <Card style={{ marginBottom: 10 }}>
        <Card.Content>
          <Text>Fiksi</Text>
        </Card.Content>
      </Card>
      <Card style={{ marginBottom: 10 }}>
        <Card.Content>
          <Text>Non Fiksi</Text>
        </Card.Content>
      </Card>
      <Card style={{ marginBottom: 10 }}>
        <Card.Content>
          <Text>Novel</Text>
        </Card.Content>
      </Card>
    </View>
  );
}
