const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    city: { type: String, required: true },
    price: { type: Number, required: true },
    bhk: { type: Number, required: true },
    purpose: {
      type: String,
      enum: ["Buy", "Rent"],
      required: true,
    },
    image: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
