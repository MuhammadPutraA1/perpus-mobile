import { View, Text } from "react-native";
import { Card, Switch, Button } from "react-native-paper";
import { useState } from "react";

export default function SettingsPage() {

  return (
    <View style={{ padding: 16 }}>

      <Card style={{ marginBottom: 12 }}>
        <Card.Content>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>User Profile</Text>
          <Text>Nama: User</Text>
          <Text>Email: user@gmail.com</Text>
        </Card.Content>
      </Card>

      
      <Card style={{ marginBottom: 12 }}>
        <Card.Content
          style={{ flexDirection: "row", justifyContent: "space-between" }}
        >
          <Text>History</Text>
        </Card.Content>
      </Card>


      <Card style={{ marginBottom: 12 }}>
        <Card.Content
          style={{ flexDirection: "row", justifyContent: "space-between" }}
        >
          <Text>Notifikasi</Text>
        </Card.Content>
      </Card>


      <Button mode="contained" style={{ marginTop: 10 }}>
        Logout
      </Button>
    </View>
  );
}
