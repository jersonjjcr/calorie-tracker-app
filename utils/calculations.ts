export const calculateNutrients = (
  grams: number,
  proteinPer100g: number,
  caloriesPer100g: number
) => {
  const protein = (grams / 100) * proteinPer100g;
  const calories = (grams / 100) * caloriesPer100g;

  return { protein, calories };
};