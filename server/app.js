import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
import { dbConnect } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

dbConnect();



app.use("/api/auth", authRoute);


app.get("/", (req, res) => {
    res.status(200).json({
        message: "Server Running...!!!"
    })
})

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`)
})