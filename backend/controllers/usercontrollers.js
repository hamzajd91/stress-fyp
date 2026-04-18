const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const User = require("../models/users");
const mongoose = require("mongoose");

// @desc    Register a new user
// @route   POST /api/users/signup
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { email, password, name, about, cookies } = req.body;

  // required fields per schema
  if (!email || !password || !name) {
    res.status(400);
    throw new Error(
      "Please provide all required fields (name, email, password)"
    );
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("User already exists");
  }

  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await User.create({
    email,
    password: hashedPassword,
    name,
    about: about || "",
    cookies: cookies ?? false,
    // active will default to false from schema unless provided explicitly
  });

  res.status(201).json({
    _id: newUser._id,
    email: newUser.email,
    name: newUser.name,
    active: newUser.active,
    about: newUser.about,
    cookies: newUser.cookies,
    token: generateToken(newUser._id),
  });
});

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide email and password");
  }

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    res.status(200).json({
      _id: user._id,
      email: user.email,
      name: user.name,
      active: user.active,
      about: user.about,
      cookies: user.cookies,
      moduleData: user.moduleData,
      baseline: user.baseline,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const { name, about, active, cookies, email } = req.body;

  // Only update fields that exist in schema
  if (email && email !== user.email) {
    // If you allow email update, ensure uniqueness
    const emailTaken = await User.findOne({ email });
    if (emailTaken) {
      res.status(400);
      throw new Error("Email is already in use");
    }
    user.email = email;
  }

  user.name = name || user.name;
  user.about = about ?? user.about;
  user.active = active ?? user.active;
  user.cookies = cookies ?? user.cookies;

  const updatedUser = await user.save();

  res.status(200).json({
    _id: updatedUser._id,
    email: updatedUser.email,
    name: updatedUser.name,
    active: updatedUser.active,
    about: updatedUser.about,
    cookies: updatedUser.cookies,
  });
});

// @desc    Delete user by ID
// @route   DELETE /api/users/:id
// @access  Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.status(200).json({ message: "User deleted" });
});

// @desc    Delete all users
// @route   DELETE /api/users
// @access  Admin
const deleteAllUsers = asyncHandler(async (req, res) => {
  await User.deleteMany({});
  res.status(200).json({ message: "All users deleted" });
});

// @desc    Get all users
// @route   GET /api/users
// @access  Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select("-password"); // never return password hashes
  res.status(200).json(users);
});


// @desc    TEMP DEBUG: Get all data from all collections
// @route   GET /api/users/debug/db
// @access  Public (TEMP ONLY)
const debugGetFullDatabase = async (req, res) => {
  try {
    const db = mongoose.connection.db;

    const collections = await db.listCollections().toArray();

    const allData = {};

    for (const col of collections) {
      const name = col.name;
      const data = await db.collection(name).find({}).toArray();
      allData[name] = data;
    }

    res.status(200).json({
      collections: collections.map(c => c.name),
      data: allData,
    });

  } catch (error) {
    console.error("DB DEBUG ERROR:", error);
    res.status(500).json({ message: "Failed to fetch DB data" });
  }
};

// JWT generator
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

module.exports = {
  registerUser,
  loginUser,
  updateUserProfile,
  deleteUser,
  deleteAllUsers,
  getUsers,
  debugGetFullDatabase
};
