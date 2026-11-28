// authentication => email and password as example
//authorization => role based access control

import express from "express";
import authRoutes from "./routes/auth.route.ts";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

dotenv.config();

const port = process.env.PORT || 7000;
const app = express();

await connectDB();

app.use(express.json());
app.use("/api/auth", authRoutes);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
