import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ["food", "drink"],
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    image: {
      type: String,
      reqired: false
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

categorySchema.virtual("subcategories", {
  ref: "SubCategory",
  localField: "_id",
  foreignField: "category"
});

export default mongoose.model("Category", categorySchema);
