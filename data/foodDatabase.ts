export interface FoodData {
  protein: number;   // por 100g o 100ml
  calories: number;  // por 100g o 100ml
}

export interface FoodDatabase {
  comidas: Record<string, FoodData>;
  bebidas: Record<string, FoodData>;
}

export const foodDatabase: FoodDatabase = {
  comidas: {
    Huevo: {
      protein: 13,
      calories: 155,
    },
    "Carne de res": {
      protein: 26,
      calories: 250,
    },
    "Carne de cerdo": {
      protein: 27,
      calories: 242,
    },
    "Pechuga de pollo": {
      protein: 31,
      calories: 165,
    },
    Atún: {
      protein: 29,
      calories: 132,
    },
    Queso: {
      protein: 25,
      calories: 400,
    },
    Arroz: {
      protein: 2.7,
      calories: 130,
    },
    Papa: {
      protein: 2,
      calories: 77,
    },
    Pan: {
      protein: 9,
      calories: 265,
    },
    Lentejas: {
      protein: 9,
      calories: 116,
    },
    Frijoles: {
      protein: 8.7,
      calories: 127,
    },
    Avena: {
      protein: 17,
      calories: 389,
    },
    Lechuga: {
      protein: 1.4,
      calories: 15,
    },
    Pepino: {
      protein: 0.7,
      calories: 16,
    },
  },

  bebidas: {
    Leche: {
      protein: 3,
      calories: 60,
    },
    "Leche deslactosada": {
      protein: 3,
      calories: 45,
    },
    "Bebida de almendra": {
      protein: 0.5,
      calories: 13,
    },
    "Bebida de soya": {
      protein: 3,
      calories: 33,
    },
    Yogurt: {
      protein: 10,
      calories: 59,
    },
    "Batido de proteína": {
      protein: 20,
      calories: 120,
    },
    Jugo: {
      protein: 0.5,
      calories: 45,
    },
    Gaseosa: {
      protein: 0,
      calories: 42,
    },
    Agua: {
      protein: 0,
      calories: 0,
    },
  },
};