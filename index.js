import dotenv from "dotenv";
import express from "express";
import connectDB from "./db.js";
const app = express();

dotenv.config();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.json({ nam: "rabidra" });
});

app.listen(process.env.PORT, () => {
  console.log("Server started on ");
  console.log(`http://localhost:${process.env.PORT}`);
});
