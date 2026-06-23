import Product from "../models/Product.js";
import mongoose from "mongoose";



export const getProducts = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;

    const { cursor } = req.query;

    const snapshotTime =
      req.query.snapshotTime ||
      new Date().toISOString();

    const query = {
      updatedAt: {
        $lte: new Date(snapshotTime),
      },
    };

    if (cursor) {
      query._id = {
        $lt: new mongoose.Types.ObjectId(cursor),
      };
    }

    const products = await Product.find(query)
      .sort({
        updatedAt: -1,
        _id: -1,
      })
      .limit(limit);

    const lastProduct =
      products[products.length - 1];

    return res.status(200).json({
      success: true,
      products,
      nextCursor: lastProduct?._id,
      snapshotTime,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
