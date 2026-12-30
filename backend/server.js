import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { Product } from "./Product.js";
import authRouter, { requireAuth } from "./authRouter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, service: "tbcapios_backend4-1" });
});

// პროდუქტების წაკითხვა (ორივე გზით თავსებადობისთვის)
async function getProductsHandler(_req, res) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to load products", error: err.message });
  }
}

app.get("/products", getProductsHandler);
app.get("/api/products", getProductsHandler);

// დაცული მაგალითი: ახალი პროდუქტის დამატება (Authorization: Bearer <token>)
app.post("/api/products", requireAuth, async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      createdBy: req.user.id,
    });
    res.status(201).json(product);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to create product", error: err.message });
  }
});

app.use("/api/auth", authRouter);
// app.use("/api/upload", uploadRouter);

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI environment variable");
    process.exit(1);
  }

  if (!process.env.JWT_SECRET) {
    console.error("Missing JWT_SECRET environment variable");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
}

start();