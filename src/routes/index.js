const express = require("express");
const authRoutes = require("./authRoutes");
const projectRoutes = require("./projectRoutes");

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is healthy." });
});

router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);

module.exports = router;
