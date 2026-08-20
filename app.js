import dotenv from "dotenv";
dotenv.config({ quiet: true });

import express from "express";
import { connectDB } from "./src/config/database.js";
import homeRoutes from "./src/routes/home-routes.js";
import authRoutes from "./src/routes/auth-routes.js";

const app = express();
const PORT = process.env.PORT || 9000;

//! DB CONNECTION
connectDB();

//! MIDDLEWARE
app.use(express.json());

//! ROUTES
app.use("/v1/api", homeRoutes); // http://localhost:9000/v1/api
app.use("/v1/api", authRoutes);

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(`Server started at PORT ${PORT}`);
});
