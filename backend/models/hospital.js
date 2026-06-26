const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  distance: {
    type: Number,
  },
  services: [
    {
      name: String,
      price: Number,
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model("Hospital", hospitalSchema);