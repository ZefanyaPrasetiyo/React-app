import { router, useLocalSearchParams } from "expo-router";
import { View, Image, ScrollView } from "react-native";
import data from "../data.json";
import { Card, Chip, IconButton, Text } from "react-native-paper";

export default function Detail() {
  const params = useLocalSearchParams();
  const foodId = params?.id;
  const food = data.foods.find((item) => item.id === foodId) || data.foods[0];
  return (
    <ScrollView>
      <View style={{ height: 250, position: "relative" }}>
        <Image
          source={{ uri: food.image }}
          style={{ width: "100%", height: "100%", resizeMode: "cover" }}
        />
        <IconButton
          icon="arrow-left"
          size={24}
          style={{
            position: "absolute",
            top: 50,
            left: 16,
            backgroundColor: "rgb(0,0,0,0,5",
          }}
          iconColor="#fff"
          onPress={() => {
            router.back();
          }}
        />
      </View>

      <View style={{ padding: 16, marginTop: -40 }}>
        <Card style={{ marginBottom: 16, borderRadius: 16 }}>
          <Card.Content>
            <Text
              variant="headlineMedium"
              style={{
                fontSize: 28,
                fontWeight: "bold",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              {food.name}
            </Text>
            <View style={{ flexDirection: "row", gap: 8, marginBottom: 16 }}>
              <Chip icon="map-marker" style={{ alignSelf: "flex-start" }}>
                {food.origin}
              </Chip>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-around" }}
            >
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
                  Waktu memasak
                </Text>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  {food.cookingTime}
                </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
                  porsi
                </Text>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  {food.servings}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>
      <View style={{ paddingHorizontal: 16, paddingBottom: 32 }}>
        {/* lanjut rumah */}
        <Card style={{ marginBottom: 16, borderRadius: 16 }}>
          <Card.Content>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 8 }}
            >
              Deskripsi
            </Text>
            <Text style={{ fontSize: 14, color: "#444" }}>
              {food.description}
            </Text>
          </Card.Content>
        </Card>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <Chip icon="chef-hat" style={{ backgroundColor: "#ffe6b3" }}>
            Tingkat: {food.difficulty}
          </Chip>
        </View>
        <Card style={{ marginBottom: 16, borderRadius: 16 }}>
          <Card.Content>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 8 }}
            >
              Bahan-bahan
            </Text>
            {food.ingredients.map((item, index) => (
              <Text
                key={index}
                style={{ fontSize: 14, color: "#444", marginBottom: 4 }}
              >
                • {item}
              </Text>
            ))}
          </Card.Content>
        </Card>
        <Card style={{ marginBottom: 16, borderRadius: 16 }}>
          <Card.Content>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 8 }}
            >
              Cara Memasak
            </Text>
            {food.preparation.map((step, index) => (
              <Text
                key={index}
                style={{ fontSize: 14, color: "#444", marginBottom: 4 }}
              >
                {index + 1}. {step}
              </Text>
            ))}
          </Card.Content>
        </Card>
        <Card style={{ marginBottom: 16, borderRadius: 16 }}>
          <Card.Content>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 8 }}
            >
              Informasi Gizi (per porsi)
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-around" }}
            >
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 12, color: "#666" }}>Kalori</Text>
                <Text style={{ fontWeight: "bold" }}>
                  {food.nutrition.calories}
                </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 12, color: "#666" }}>Protein</Text>
                <Text style={{ fontWeight: "bold" }}>
                  {food.nutrition.protein}
                </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 12, color: "#666" }}>Karbo</Text>
                <Text style={{ fontWeight: "bold" }}>
                  {food.nutrition.carbs}
                </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 12, color: "#666" }}>Lemak</Text>
                <Text style={{ fontWeight: "bold" }}>{food.nutrition.fat}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Fakta Menarik */}
        <Card style={{ borderRadius: 16 }}>
          <Card.Content>
            <Text
              variant="titleMedium"
              style={{ fontWeight: "bold", marginBottom: 8 }}
            >
              Fakta Menarik
            </Text>
            {food.funFacts.map((fact, index) => (
              <Text
                key={index}
                style={{ fontSize: 14, color: "#444", marginBottom: 4 }}
              >
                • {fact}
              </Text>
            ))}
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}
