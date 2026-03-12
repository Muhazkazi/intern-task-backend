const ApiError = require("../utils/apiError");

const errorHandler = (error, req, res, next) => {
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  if (error.name === "SequelizeUniqueConstraintError") {
    return res.status(400).json({ message: "A record with this value already exists." });
  }

  if (error.name === "SequelizeForeignKeyConstraintError") {
    return res.status(400).json({ message: "Referenced record does not exist." });
  }

  if (error.name === "SequelizeValidationError") {
    return res.status(400).json({
      message: "Validation failed.",
      errors: error.errors.map((item) => ({
        path: item.path,
        message: item.message
      }))
    });
  }

  console.error(error);
  return res.status(500).json({ message: "Internal server error." });
};

module.exports = errorHandler;
