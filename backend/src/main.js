import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getEnvVar } from "./getEnvVar.js";
import { User } from "./models/user.js";
import { Ingredient } from "./models/ingredient.js";

const PORT = Number.parseInt(getEnvVar("PORT", false), 10) || 3000;
const MONGODB_URI = getEnvVar("MONGODB_URI");
const JWT_SECRET = getEnvVar("JWT_SECRET") || "fallback_secret";

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// --- 1. Recipe Model Definition ---
const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  cuisine: String,
  difficulty: String,
  time: Number,
  desc: String,
  ingredients: [String],
  authorId: String, // Stores the username of the creator
  createdAt: { type: Date, default: Date.now },
});

const Recipe = mongoose.model("Recipe", recipeSchema);

// --- Middleware: Token Verification ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token." });
    }
    req.user = decoded; // This contains the user's ID and Username
    next();
  });
};

// --- Auth Routes ---
app.post("/api/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "Missing fields" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();

    const token = jwt.sign(
      { id: newUser._id, username: newUser.username },
      JWT_SECRET,
      { expiresIn: "24h" },
    );

    res
      .status(201)
      .json({ message: "User registered", token, username: newUser.username });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ error: "Username exists" });
    res.status(500).json({ error: "Registration failed" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: "24h" },
    );
    res.json({ token, username: user.username });
  } catch (err) {
    res.status(500).json({ error: "Login error" });
  }
});

// --- (Inventory & Recipes) ---

// GET: Ingredients belonging to the logged-in user
app.get("/api/inventory", authenticateToken, async (req, res) => {
  try {
    const items = await Ingredient.find({ authorId: req.user.username });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
});

// GET: Recipes belonging to the logged-in user
app.get("/api/recipes", authenticateToken, async (req, res) => {
  try {
    const recipes = await Recipe.find({ authorId: req.user.username }).sort({
      createdAt: -1,
    });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch library archives" });
  }
});

// GET: Smart Search by ID (Private Check)
app.get("/api/inventory/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }

    // Check both collections, but only return if it belongs to THIS user
    let item = await Ingredient.findOne({
      _id: id,
      authorId: req.user.username,
    });

    if (!item) {
      item = await Recipe.findOne({ _id: id, authorId: req.user.username });
    }

    if (!item)
      return res
        .status(404)
        .json({ error: "Record not found or access denied" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Archive retrieval failed" });
  }
});

// POST: Add new ingredient (Protected)
app.post("/api/inventory", authenticateToken, async (req, res) => {
  try {
    const { name, quantity, unit, category } = req.body;
    const newItem = new Ingredient({
      name,
      quantity,
      unit,
      category,
      authorId: req.user.username, // Stamp it with the username
    });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ error: "Save failed" });
  }
});

// POST: Pen a New Recipe (Protected)
app.post("/api/recipes", authenticateToken, async (req, res) => {
  try {
    const { title, cuisine, difficulty, time, desc, ingredients } = req.body;
    const newRecipe = new Recipe({
      title,
      cuisine,
      difficulty,
      time,
      desc,
      ingredients,
      authorId: req.user.username, // Stamp it with the username
    });
    await newRecipe.save();
    res.status(201).json(newRecipe);
  } catch (err) {
    console.error("Recipe Save Error:", err);
    res.status(400).json({ error: "Failed to seal the scroll" });
  }
});

// DELETE: Remove ingredient (Protected & Private)
app.delete("/api/inventory/:id", authenticateToken, async (req, res) => {
  try {
    const deletedItem = await Ingredient.findOneAndDelete({
      _id: req.params.id,
      authorId: req.user.username,
    });
    if (!deletedItem)
      return res.status(404).json({ error: "Item not found or unauthorized" });
    res.json({ message: "Item banished from the pantry" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});

// DELETE: Remove recipe (Protected & Private)
app.delete("/api/recipes/:id", authenticateToken, async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findOneAndDelete({
      _id: req.params.id,
      authorId: req.user.username,
    });
    if (!deletedRecipe)
      return res
        .status(404)
        .json({ error: "Scroll not found or unauthorized" });
    res.json({ message: "Scroll vanished from the archives" });
  } catch (err) {
    res.status(500).json({ error: "Banishment failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
