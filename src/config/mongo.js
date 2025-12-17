import mongoose from "mongoose";

export const connectMongo = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/mocksDB");
    console.log("🟢 Conectado a MongoDB");
  } catch (error) {
    console.error("🔴 Error MongoDB:", error);
  }
};
