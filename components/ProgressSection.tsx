import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

interface Props {
  protein: number;
  calories: number;
  calorieGoal: number;
  proteinGoal: number;
}

export default function ProgressSection({
  protein,
  calories,
  calorieGoal,
  proteinGoal,
}: Props) {

  const calorieProgress = Math.min((calories / calorieGoal) * 100, 100);
  const proteinProgress = Math.min((protein / proteinGoal) * 100, 100);

  return (
    <View style={styles.container}>

      {/* 🔵 ANILLO CALORÍAS (EXTERNO) */}
      <AnimatedCircularProgress
        size={220}
        width={18}
        fill={calorieProgress}
        tintColor="#FF7B00"
        backgroundColor="#2A2A2A"
        rotation={0}
      >
        {() => (

          /* 🟢 ANILLO PROTEÍNA (INTERNO) */
          <AnimatedCircularProgress
            size={160}
            width={14}
            fill={proteinProgress}
            tintColor="#00FF5E"
            backgroundColor="#1E1E1E"
            rotation={0}
          >
            {() => (
              <View style={styles.centerContent}>
                <Text style={styles.calorieText}>
                  {calories.toFixed(0)} kcal
                </Text>
                <Text style={styles.subText}>
                  de {calorieGoal}
                </Text>

                <Text style={styles.proteinText}>
                  {protein.toFixed(1)} g proteína
                </Text>
                <Text style={styles.subText}>
                  de {proteinGoal}
                </Text>
              </View>
            )}
          </AnimatedCircularProgress>

        )}
      </AnimatedCircularProgress>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },
  centerContent: {
    alignItems: "center",
  },
  calorieText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  proteinText: {
    fontSize: 16,
    marginTop: 10,
    color: "#4ADE80",
  },
  subText: {
    fontSize: 12,
    color: "#aaa",
  },
});