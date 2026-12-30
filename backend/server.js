import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// თუ რეალური როუტები გაქვს, აქ ჩასვი (მაგ. app.use("/api", routes))

const PORT = process.env.PORT || 5000;

app.get("/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(200).json({ ok: true, dbConnected });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT}`);
});

if (!process.env.MONGODB_URI) {
  console.error("MongoDB error: MONGODB_URI is missing");
} else {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB error:", err.message));
}