import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product.js";


dotenv.config();

const categories = [
  "Electronics",
  "Fashion",
  "Books",
  "Sports",
  "Home",
  "Beauty",
];

const generateProducts = (count) => {
  const products = [];

  for (let i = 1; i <= count; i++) {
    const category =
      categories[
        Math.floor(Math.random() * categories.length)
      ];

    const randomDate = new Date(
      Date.now() -
        Math.floor(
          Math.random() *
            365 *
            24 *
            60 *
            60 *
            1000
        )
    );

    products.push({
      name: `${category} Product ${i}`,
      category,
      price: Math.floor(Math.random() * 5000) + 100,
      createdAt: randomDate,
      updatedAt: randomDate,
    });
  }

  return products;
};

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Product.deleteMany({});

    const products = generateProducts(200000);

    const BATCH_SIZE = 5000;

    for (
      let i = 0;
      i < products.length;
      i += BATCH_SIZE
    ) {
      const batch = products.slice(
        i,
        i + BATCH_SIZE
      );

      await Product.insertMany(batch);

      console.log(
        `Inserted ${i + batch.length} products`
      );
    }

    console.log("Seeding Complete");

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();
