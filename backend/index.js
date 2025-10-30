import dbConnection from "./connections/connection.js";
import express from "express";
// import bodyParser from "body-parser";
import routes from "./routes/routes.js";
import dotenv from "dotenv";
import cors from "cors";
import "./worker/otpCleaner.js";
import cookieParser from "cookie-parser";

dotenv.config();
const Port = process.env.PORT;

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://calorific-knifelike-kalyn.ngrok-free.dev/",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// app.use(bodyParser.json());

dbConnection();

app.use("/", routes);

app.listen(Port, () => {
  console.log(`Server conneced successfully on http://localhost:${Port}`);
});
