import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import {
  connectDB
}
from "./db/mongodb.js";

import taskRoutes
from "./routes/task.route.js"

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

connectDB();

app.use(
  "/api",
  taskRoutes
);

app.get(
  "/health",
  (req, res) => {

    res.json({
      success: true,
      message:
        "Server Running",
    });
  }
);

app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );
});