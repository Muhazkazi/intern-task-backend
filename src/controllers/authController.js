const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const { signToken } = require("../utils/jwt");
const { User } = require("../models");

const register = asyncHandler(async (req, res) => {
  const existingUser = await User.findOne({ where: { email: req.body.email } });
  if (existingUser) {
    throw new ApiError(400, "Email is already registered.");
  }

  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    passwordHash: req.body.password,
    role: req.body.role || "worker"
  });

  res.status(201).json({
    message: "User account created successfully.",
    userId: user.id
  });
});

const login = asyncHandler(async (req, res) => {
  const user = await User.scope("withPassword").findOne({
    where: { email: req.body.email }
  });

  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = signToken({
    userId: user.id,
    role: user.role
  });

  res.status(200).json({
    message: "Login successful.",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      createdAt: user.createdAt
    }
  });
});

module.exports = { register, login };
