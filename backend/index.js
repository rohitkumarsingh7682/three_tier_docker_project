import express from "express";
import userrouter from "./router/router.js";
import cors from "cors";
import connectDB from "./mondb/dbConnection.js";

const app = express();
connectDB();


// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

// routes
app.use("/api/user", userrouter);

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});