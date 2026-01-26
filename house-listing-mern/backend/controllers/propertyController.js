const Property = require("../models/Property");

// GET /api/properties
exports.getProperties = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const filters = {};

    if (req.query.city) {
      filters.city = new RegExp(req.query.city, "i");
    }

    if (req.query.bhk) {
      filters.bhk = Number(req.query.bhk);
    }

    if (req.query.purpose) {
      filters.purpose = req.query.purpose;
    }

    if (req.query.minPrice || req.query.maxPrice) {
      filters.price = {};
      if (req.query.minPrice)
        filters.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice)
        filters.price.$lte = Number(req.query.maxPrice);
    }

    const total = await Property.countDocuments(filters);

    const properties = await Property.find(filters)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      data: properties,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch properties" });
  }
};

// POST /api/properties
exports.addProperty = async (req, res) => {
  try {
    const property = new Property({
      ...req.body,
      user: req.user.id,
    });

    await property.save();
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: "Failed to add property" });
  }
};
