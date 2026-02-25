export interface FoodItem {
  name: string;
  grams: number;
  protein: number;
  calories: number;
}

export interface Meals {
  desayuno: FoodItem[];
  almuerzo: FoodItem[];
  cena: FoodItem[];
}