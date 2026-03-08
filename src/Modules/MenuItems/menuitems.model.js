import mongoose from "mongoose";

const MENU_FLAGS = [
  "vegan",
  "vegetarian",
  "glutenFree",
  "dairyFree",
  "nutFree",
  "halal",
  "spicy",
  "containsEgg",
  "containsSeafood"
];

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String },
    price: { type: Number, required: true, min: 0 },
    image: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "SubCategory" },
    available: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    bestSeller: { type: Boolean, default: false },
    // ✅ flags array
    flags: {
      type: [String],
      enum: MENU_FLAGS,
      default: [],
      set: (arr) => Array.from(new Set((arr ?? []).map(String))) // dedupe
    }
  },
  { timestamps: true }
);

menuItemSchema.index({ category: 1, available: 1 });
menuItemSchema.index({ flags: 1 }); // helps flags filtering

export default mongoose.model("MenuItem", menuItemSchema);
export { MENU_FLAGS };
