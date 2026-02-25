import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { FoodItem } from "@/types/meal";

interface Props {
  title: string;
  items: FoodItem[];
  foodName: string;
  grams: string;
  setFoodName: (value: string) => void;
  setGrams: (value: string) => void;
  onAdd: () => void;
}

export default function MealSection({
  title,
  items,
  foodName,
  grams,
  setFoodName,
  setGrams,
  onAdd,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {items.map((item, index) => (
        <Text key={index} style={styles.item}>
          {item.name} - {item.grams}g ({item.protein.toFixed(1)}g proteína)
        </Text>
      ))}

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Alimento"
          placeholderTextColor="#aaa"
          style={styles.input}
          value={foodName}
          onChangeText={setFoodName}
        />

        <TextInput
          placeholder="Gramos"
          placeholderTextColor="#aaa"
          style={styles.input}
          keyboardType="numeric"
          value={grams}
          onChangeText={setGrams}
        />

        <TouchableOpacity style={styles.button} onPress={onAdd}>
          <Text style={{ fontWeight: "bold" }}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E1E1E",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    color: "white",
    fontSize: 18,
    marginBottom: 10,
  },
  item: {
    color: "#ccc",
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: "row",
    marginTop: 10,
  },
  input: {
    backgroundColor: "#2A2A2A",
    color: "white",
    padding: 8,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
  },
  button: {
    backgroundColor: "#00FFB2",
    width: 35,
    height: 35,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },
});