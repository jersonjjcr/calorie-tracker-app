import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import ProgressSection from "@/components/ProgressSection";
import MealSection from "@/components/MealSection";
import CalorieGoalSetup from "@/components/CalorieGoalSetup";
import { foodDatabase } from "@/data/foodDatabase";
import { calculateNutrients } from "@/utils/calculations";
import { Meals } from "@/types/meal";

export default function HomeScreen() {
  const [calorieGoal, setCalorieGoal] = useState<number | null>(null);

  const [meals, setMeals] = useState<Meals>({
    desayuno: [],
    almuerzo: [],
    cena: [],
  });

  const [foodName, setFoodName] = useState("");
  const [grams, setGrams] = useState("");

  useEffect(() => {
    loadGoal();
  }, []);

  const loadGoal = async () => {
    try {
      const savedGoal = await AsyncStorage.getItem("calorieGoal");
      if (savedGoal) {
        setCalorieGoal(Number(savedGoal));
      }
    } catch (error) {
      console.log("Error loading goal:", error);
    }
  };

  const saveGoal = async (goal: number) => {
    try {
      await AsyncStorage.setItem("calorieGoal", goal.toString());
      setCalorieGoal(goal);
    } catch (error) {
      console.log("Error saving goal:", error);
    }
  };

  const addFood = (mealType: keyof Meals) => {
    if (!grams || !foodName) return;

    const foodData =
      foodDatabase.comidas[foodName] ||
      foodDatabase.bebidas[foodName];

    if (!foodData) return;

    const nutrients = calculateNutrients(
      Number(grams),
      foodData.protein,
      foodData.calories
    );

    const newMeals: Meals = {
      ...meals,
      [mealType]: [
        ...meals[mealType],
        {
          name: foodName,
          grams: Number(grams),
          ...nutrients,
        },
      ],
    };

    setMeals(newMeals);
    setFoodName("");
    setGrams("");
  };

  const allMeals = [
    ...meals.desayuno,
    ...meals.almuerzo,
    ...meals.cena,
  ];

  const totalProtein = allMeals.reduce(
    (sum, item) => sum + item.protein,
    0
  );

  const totalCalories = allMeals.reduce(
    (sum, item) => sum + item.calories,
    0
  );

  // 🔥 Si no hay meta configurada
  if (!calorieGoal) {
    return <CalorieGoalSetup onSave={saveGoal} />;
  }

 
  return (
  <View style={styles.screen}>
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <ProgressSection
        protein={totalProtein}
        calories={totalCalories}
        calorieGoal={calorieGoal}
        proteinGoal={180}
      />

      <MealSection
        title="🍳 Desayuno"
        items={meals.desayuno}
        foodName={foodName}
        grams={grams}
        setFoodName={setFoodName}
        setGrams={setGrams}
        onAdd={() => addFood("desayuno")}
      />

      <MealSection
        title="🍗 Almuerzo"
        items={meals.almuerzo}
        foodName={foodName}
        grams={grams}
        setFoodName={setFoodName}
        setGrams={setGrams}
        onAdd={() => addFood("almuerzo")}
      />

      <MealSection
        title="🌙 Cena"
        items={meals.cena}
        foodName={foodName}
        grams={grams}
        setFoodName={setFoodName}
        setGrams={setGrams}
        onAdd={() => addFood("cena")}
      />
    </ScrollView>
  </View>
);

}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#121212",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 100, // 🔥 espacio extra para que siempre pueda bajar
    flexGrow: 1, // 🔥 clave para que el scroll funcione correctamente
  },
});
