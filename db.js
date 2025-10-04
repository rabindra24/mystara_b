// db.js
import mongoose from "mongoose";
const connectDB = async () => {
  try {
    const uri = "mongodb+srv://mahatorabindrarm_db_user:Xqq6xxDshn0Ad2zK@cluster0.9u52ujk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
    await mongoose.connect(uri);

    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("Connection error:", err);
    process.exit(1);
  }
};

export default connectDB;