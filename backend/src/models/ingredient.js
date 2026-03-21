import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    default: 0,
  },
  unit: {
    type: String,
    default: "pcs",
  },
  // New Category Field: Maps to your preset icons (protein, grain, condiment, etc.)
  category: {
    type: String,
    required: true,
    default: "protein",
  },
  authorId: {
    type: String,
    required: true,
  },
  src: {
    type: String,
    required: false,
  },
});

export const Ingredient = mongoose.model("Ingredient", ingredientSchema);
