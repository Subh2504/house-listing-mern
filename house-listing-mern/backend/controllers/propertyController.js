const pool = require("../config/db");

// GET /api/properties
exports.getProperties = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 6);
    const offset = (page - 1) * limit;

    if (
      !Number.isSafeInteger(page) ||
      !Number.isInteger(limit) ||
      !Number.isSafeInteger(offset) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        message: "Invalid pagination parameters",
      });
    }

    const conditions = [];
    const values = [];

    // City filter
    if (req.query.city) {
      values.push(req.query.city);
      conditions.push(
        `STRPOS(LOWER(city), LOWER($${values.length})) > 0`
      );
    }

    // BHK filter
    if (req.query.bhk) {
      const bhk = Number(req.query.bhk);

      if (!Number.isInteger(bhk) || bhk < 1 || bhk > 2147483647) {
        return res.status(400).json({
          message: "Invalid BHK value",
        });
      }

      values.push(bhk);
      conditions.push(`bhk = $${values.length}`);
    }

    // Purpose filter
    if (req.query.purpose) {
      values.push(req.query.purpose);
      conditions.push(`purpose = $${values.length}`);
    }

    // Minimum and maximum price filters
    for (const [key, operator] of [
      ["minPrice", ">="],
      ["maxPrice", "<="],
    ]) {
      if (req.query[key] !== undefined && req.query[key] !== "") {
        const price = Number(req.query[key]);

        if (!Number.isFinite(price) || price < 0) {
          return res.status(400).json({
            message: `Invalid ${key}`,
          });
        }

        values.push(price);
        conditions.push(`price ${operator} $${values.length}`);
      }
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    // Count matching properties
    const countResult = await pool.query(
      `SELECT COUNT(*) AS total
       FROM houseconnect.properties
       ${whereClause}`,
      values
    );

    const total = Number(countResult.rows[0].total);

    // Fetch properties with pagination
    const result = await pool.query(
      `SELECT
        id AS "_id",
        title,
        city,
        price::double precision AS price,
        bhk,
        purpose,
        image,
        created_by AS "createdBy",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
       FROM houseconnect.properties
       ${whereClause}
       ORDER BY created_at DESC, id DESC
       LIMIT $${values.length + 1}
       OFFSET $${values.length + 2}`,
      [...values, limit, offset]
    );

    res.json({
      data: result.rows,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total,
      },
    });

  } catch (error) {
    console.error("Fetch properties error:", error.message);

    res.status(500).json({
      message: "Failed to fetch properties",
    });
  }
};

// POST /api/properties
exports.addProperty = async (req, res) => {
  try {
    const { title, city, price, bhk, purpose, image } =
      req.body || {};

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof city !== "string" ||
      !city.trim() ||
      price == null ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      Number(price) >= 10000000000000 ||
      !Number.isInteger(Number(bhk)) ||
      Number(bhk) < 1 ||
      Number(bhk) > 2147483647 ||
      !["Buy", "Rent"].includes(purpose) ||
      (image != null && typeof image !== "string")
    ) {
      return res.status(400).json({
        message: "Invalid property details",
      });
    }

    const userId = req.user?.id;

    if (
      typeof userId !== "string" ||
      !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(userId)
    ) {
      return res.status(401).json({
        message: "Please sign in again",
      });
    }

    const result = await pool.query(
      `INSERT INTO houseconnect.properties
        (title, city, price, bhk, purpose, image, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING
        id AS "_id",
        title,
        city,
        price::double precision AS price,
        bhk,
        purpose,
        image,
        created_by AS "createdBy",
        created_at AS "createdAt",
        updated_at AS "updatedAt"`,
      [
        title.trim(),
        city.trim(),
        Number(price),
        Number(bhk),
        purpose,
        image || null,
        userId,
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error("Add property error:", error.message);

    if (error.code === "23503") {
      return res.status(401).json({
        message: "User account not found. Please sign in again.",
      });
    }

    res.status(500).json({
      message: "Failed to add property",
    });
  }
};
// GET /api/properties/mine
exports.getMyProperties = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (
      typeof userId !== "string" ||
      !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(userId)
    ) {
      return res.status(401).json({
        message: "Please sign in again",
      });
    }

    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 12);
    const offset = (page - 1) * limit;

    if (
      !Number.isSafeInteger(page) ||
      !Number.isInteger(limit) ||
      !Number.isSafeInteger(offset) ||
      page < 1 ||
      limit < 1 ||
      limit > 50
    ) {
      return res.status(400).json({
        message: "Invalid pagination parameters",
      });
    }

    // Count the user's properties
    const countResult = await pool.query(
      `SELECT COUNT(*) AS total
       FROM houseconnect.properties
       WHERE created_by = $1`,
      [userId]
    );

    const total = Number(countResult.rows[0].total);

    // Fetch the user's properties
    const result = await pool.query(
      `SELECT
        id AS "_id",
        title,
        city,
        price::double precision AS price,
        bhk,
        purpose,
        image,
        created_by AS "createdBy",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
       FROM houseconnect.properties
       WHERE created_by = $1
       ORDER BY created_at DESC, id DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    res.json({
      data: result.rows,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total,
      },
    });

  } catch (error) {
    console.error("My properties error:", error.message);

    res.status(500).json({
      message: "Failed to fetch your properties",
    });
  }
};

// PUT /api/properties/:id
exports.updateProperty = async (req, res) => {
  try {
    const propertyId = req.params.id;
    const userId = req.user?.id;

    const uuidRegex =
      /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

    // Validate authenticated user
    if (
      typeof userId !== "string" ||
      !uuidRegex.test(userId)
    ) {
      return res.status(401).json({
        message: "Please sign in again",
      });
    }

    // Validate property ID
    if (
      typeof propertyId !== "string" ||
      !uuidRegex.test(propertyId)
    ) {
      return res.status(400).json({
        message: "Invalid property ID",
      });
    }

    // Extract updated property details
    const {
      title,
      city,
      price,
      bhk,
      purpose,
      image,
    } = req.body || {};

    // Validate property details
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof city !== "string" ||
      !city.trim() ||
      price == null ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      Number(price) >= 10000000000000 ||
      !Number.isInteger(Number(bhk)) ||
      Number(bhk) < 1 ||
      Number(bhk) > 2147483647 ||
      !["Buy", "Rent"].includes(purpose) ||
      (image != null && typeof image !== "string")
    ) {
      return res.status(400).json({
        message: "Invalid property details",
      });
    }

    // Update only if the property belongs
    // to the authenticated user
    const result = await pool.query(
      `UPDATE houseconnect.properties
       SET
         title = $1,
         city = $2,
         price = $3,
         bhk = $4,
         purpose = $5,
         image = $6,
         updated_at = NOW()
       WHERE id = $7
         AND created_by = $8
       RETURNING
         id AS "_id",
         title,
         city,
         price::double precision AS price,
         bhk,
         purpose,
         image,
         created_by AS "createdBy",
         created_at AS "createdAt",
         updated_at AS "updatedAt"`,
      [
        title.trim(),
        city.trim(),
        Number(price),
        Number(bhk),
        purpose,
        image?.trim() || null,
        propertyId,
        userId,
      ]
    );

    // Property does not exist or belongs
    // to another user
    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Property not found or access denied",
      });
    }

    // Return updated property
    return res.status(200).json({
      message: "Property updated successfully",
      data: result.rows[0],
    });

  } catch (error) {
    console.error(
      "Update property error:",
      error.message
    );

    return res.status(500).json({
      message: "Failed to update property",
    });
  }
};

// GET /api/properties/stats
exports.getPropertyStats = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total_properties,

        COUNT(
          DISTINCT NULLIF(LOWER(TRIM(city)), '')
        ) AS total_cities,

        COUNT(*) FILTER (
          WHERE purpose = 'Buy'
        ) AS properties_for_sale,

        COUNT(*) FILTER (
          WHERE purpose = 'Rent'
        ) AS properties_for_rent

      FROM houseconnect.properties
    `);

    const stats = result.rows[0];

    res.status(200).json({
      totalProperties: Number(stats.total_properties),
      totalCities: Number(stats.total_cities),
      propertiesForSale: Number(stats.properties_for_sale),
      propertiesForRent: Number(stats.properties_for_rent),
    });

  } catch (error) {
    console.error(
      "Property statistics error:",
      error.message
    );

    res.status(500).json({
      message: "Failed to fetch property statistics",
    });
  }
};
