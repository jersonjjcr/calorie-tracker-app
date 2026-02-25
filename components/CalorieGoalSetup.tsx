import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  onSave: (goal: number) => void;
}

export default function CalorieGoalSetup({ onSave }: Props) {
  const [goal, setGoal] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Establece tu meta diaria de calorías
      </Text>

      <TextInput
        placeholder="Ej: 2500"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={goal}
        onChangeText={setGoal}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (!goal) return;
          onSave(Number(goal));
        }}
      >
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    color: "white",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#2A2A2A",
    color: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#00FFB2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
  },
});
