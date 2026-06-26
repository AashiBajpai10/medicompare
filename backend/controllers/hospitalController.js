const Hospital = require("../models/hospital");

const getHospitals = async (req, res) => {
  try {
    const { minPrice, maxPrice, minRating, maxDistance, service } = req.query;

    let filter = {};

    if (service) {
      filter["services.name"] = { $regex: service, $options: "i" };
    }

    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }

    if (maxDistance) {
      filter.distance = { $lte: Number(maxDistance) };
    }

    if (minPrice || maxPrice) {
      filter["services.price"] = {};
      if (minPrice) filter["services.price"].$gte = Number(minPrice);
      if (maxPrice) filter["services.price"].$lte = Number(maxPrice);
    }

    const hospitals = await Hospital.find(filter);
    res.status(200).json(hospitals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getHospitalById = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ message: "Hospital not found" });
    }
    res.status(200).json(hospital);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getHospitals, getHospitalById };