import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import db from "./config/db.config.js";
import UserRoute from "./route/user.route.js";
import { responseMiddleware } from "./middlewares/user.middleware.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(responseMiddleware);
app.use("/api/users", UserRoute);

const startServer = async () => {
  try {
    await db.authenticate();
    await db.sync();
    console.log("db connected");
    app.listen(process.env.PORT, () => {
      console.log(`app running`);
    });
  } catch (error) {
    console.log(error.message);
  }
};

startServer();
