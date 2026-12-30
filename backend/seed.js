import "dotenv/config";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Product } from "./Product.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  // თუ data/products.json გაქვს, ეს წაიკითხავს; თუ არა, შეცვალე შენი ფაილის გზით
  const filePath = path.resolve(__dirname, "../data/products.json");
  let products = [];

  if (fs.existsSync(filePath)) {
    products = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } else {
    // სწრაფი საწყისი მონაცემები, რომ apios ბაზაში products კოლექცია შეიქმნას
    products = [
      { title: "Sample Product 1", price: 49, description: "Initial seed item" },
      { title: "Sample Product 2", price: 99, description: "Initial seed item" },
    ];
  }

  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log(`Seeded ${products.length} products into ${mongoose.connection.name}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});