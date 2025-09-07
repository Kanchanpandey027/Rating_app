import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { sequelize } from "./src/config/db.js";
import authRoutes from "./src/routes/auth.js";
import adminRoutes from "./src/routes/admin.js";
import storesRoutes from "./src/routes/stores.js";
import ratingsRoutes from "./src/routes/ratings.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true, msg: "Rating app backend" }));

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/stores", storesRoutes);
app.use("/stores", ratingsRoutes);

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log("DB authenticated");
    await sequelize.sync({ alter: true });
    console.log("DB synced");

    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

start();