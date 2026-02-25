import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "dark"];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#00FFB2",
        tabBarInactiveTintColor: "#888",
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: "#121212",
          borderTopWidth: 0,
          height: Platform.OS === "ios" ? 90 : 70,
          paddingBottom: Platform.OS === "ios" ? 25 : 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      {/* 🏠 Diario */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Diario",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={26}
              name="flame.fill"
              color={color}
            />
          ),
        }}
      />

      {/* 📊 Estadísticas */}
      <Tabs.Screen
        name="explore"
        options={{
          title: "Estadísticas",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={26}
              name="chart.bar.fill"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}