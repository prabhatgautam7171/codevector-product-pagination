import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import productRoute from "./routes/productRoute.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());


app.use("/products", productRoute);

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log(
        `Server running on port ${
          process.env.PORT || 5000
        }`
      );
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
